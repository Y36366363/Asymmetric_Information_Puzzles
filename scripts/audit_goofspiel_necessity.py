"""Offline replication of root, prize-local and SPE information requirements."""
from __future__ import annotations

import argparse
from collections import Counter
import csv
from fractions import Fraction
from hashlib import sha256
from io import StringIO
from itertools import combinations
import json
from math import comb, factorial
from pathlib import Path
import subprocess
import sys
import time

from aip.core import FullTreeBestResponseEvaluator, run_independent_evaluation
from aip.puzzles.goofspiel.full_commitment import FullGoofspielCommitmentGame
from aip.puzzles.goofspiel.necessity import POLICIES, deck, pair_rows, response_plan, round_data
from aip.puzzles.goofspiel.necessity_oracle import minimum_distinctions, verify_tree
from aip.puzzles.goofspiel.repair_value import components, restore

ROOT = Path(__file__).resolve().parents[1]
DESIGN = ROOT / "configs/goofspiel_information_necessity_2026-12-19.json"
BEFORE = ROOT / "research/results/observation_partition_2026-12-17.json"
DIGEST = "d6073625eee1b8c489ebd306cca9bf79d61ed362f12d2bf30060e88eebd675cc"
COLUMNS = ("pairs", "root", "local", "spe", *POLICIES, "common_three")


def require(ok, label):
    if not ok:
        raise ValueError(label)


def design():
    require(sha256(DESIGN.read_bytes()).hexdigest() == DIGEST, "design changed")
    return json.loads(DESIGN.read_bytes())


def context(history, prize, n):
    a, b, prizes = (tuple(x for x in deck(n) if all(t[i] != x for t in history))
                    for i in (1, 2, 0))
    return a, b, round_data(a, b, prizes, prize)


def census(n, config):
    counts = [Counter(dict.fromkeys(COLUMNS, 0)) for _ in range(n)]
    exceptions = []
    if n == 4:
        exceptions = [(h, p, e) for h, p, e, _, _, _, _, spe, uses in pair_rows(n)
                      if all(uses[:3]) and not spe]
        require(len(exceptions) == 1, "optional-pair multiplicity")
    old = sha256()
    out = StringIO()
    writer = csv.writer(out, lineterminator="\n")
    writer.writerow(("history", "prize", "bid_a", "bid_b", "optimal_a", "optimal_b",
                     *COLUMNS[1:], "witness"))
    ids = sha256()
    for h, p, edge, left, right, root, local, spe, uses in pair_rows(n):
        require(root <= local <= spe, "non-nested necessity")
        common = all(uses[:3])
        flags = tuple(map(int, (True, root, local, spe, *uses, common)))
        counts[len(h)].update(dict(zip(COLUMNS, flags, strict=True)))
        key = (h, p, edge)
        if spe:
            ids.update((repr(key) + "\n").encode("ascii"))
        if n == 4:
            witness = uses[0]
            if exceptions and (h, p) == exceptions[0][:2]:
                a, _, data = context(h, p, n)
                plan = response_plan(data, "witness", h, p, a, exceptions[0])
                witness = plan[a.index(edge[0])] != plan[a.index(edge[1])]
            writer.writerow((";".join("-".join(map(str, t)) for t in h), p, *edge,
                             " ".join(map(str, left)), " ".join(map(str, right)), *flags[1:], int(witness)))
            repair = restore(h, p, (edge,))
            require((root, local) == (repair.value > -2, repair.local_gain > 0), "old repair drift")
            record = dict(history=h, prize=p, edge=edge, root_gain=str(repair.value + 2),
                          local_gain=str(repair.local_gain))
            old.update((json.dumps(record, sort_keys=True) + "\n").encode())

    totals = {k: sum(row[k] for row in counts) for k in COLUMNS}
    for depth, row in enumerate(counts):
        m = n - depth
        require(row["pairs"] == (factorial(n)//factorial(m))**3 * m * comb(m, 2),
                "ordered history multiplicity")
    result = dict(size=n, by_round=counts, totals=totals, spe_id_sha256=ids.hexdigest(),
                  simultaneous_gap=totals["sparsest"] - totals["spe"])
    if n == 4:
        require(old.hexdigest() == config["old_census_sha256"], "previous census changed")
        require(all(totals[k] == v for k, v in config["four_anchors"].items()), "anchor drift")
        result["old_census_sha256"] = old.hexdigest()
        result["optional_pair"] = exceptions[0]
    return result, out.getvalue()


def full_profiles(n, exception, tolerance):
    game = FullGoofspielCommitmentGame(leak_player_0_commitment=True)
    game.cards = deck(n)
    oracle = FullTreeBestResponseEvaluator(game, evaluator_id="leaked_necessity_br_v1")
    names = POLICIES + (("witness",) if exception else ())
    profiles = {name: {} for name in names}
    actual = Counter()
    common = conflicts = lower_bound = 0
    stack = [game.initial_state()]
    while stack:
        state = stack.pop()
        if game.is_terminal(state):
            continue
        for p, _ in game.chance_outcomes(state):
            start = game.next_state(state, p)
            a, b = start.player_0_cards, start.player_1_cards
            data = round_data(a, b, start.remaining_prizes, p)
            plans = {k: response_plan(data, k, state.history, p, a, exception) for k in names}
            for name, profile in profiles.items():
                profile[0, game.information_set(start)] = {x: int(x == data.first) for x in a}
            for i, x in enumerate(a):
                pending = game.next_state(start, x)
                for name, profile in profiles.items():
                    support = plans[name][i]
                    require(support and set(support) <= set(data.minimizers[i]), "off-path error")
                    profile[1, game.information_set(pending)] = {
                        y: Fraction(y in support, len(support)) for y in b}
                stack.extend(game.next_state(pending, y) for y in b)
            necessary = 0
            for i, j in combinations(range(len(a)), 2):
                differences = {k: plan[i] != plan[j] for k, plan in plans.items()}
                actual.update(differences)
                common += all(differences[k] for k in names if k != "sparsest")
                necessary += set(data.minimizers[i]).isdisjoint(data.minimizers[j])
            optimum = minimum_distinctions(data.minimizers)
            lower_bound += optimum
            conflicts += optimum > necessary

    require(lower_bound == actual["sparsest"], "pure plan and partition optima disagree")
    reports = {}
    for name, profile in profiles.items():
        r = run_independent_evaluation(oracle, profile, maximum_exploitability=tolerance)
        require(r.passed, "independent best response failed")
        reports[name] = dict(distinguished=actual[name], value=r.expected_value_to_player_0,
                             br0=r.best_response_player_0, br1=r.best_response_player_1,
                             exploitability=r.exploitability, passed=r.passed)
    return dict(profiles=reports, intersection_excluding_sparsest=common,
                minimum_via_partition=lower_bound, conflicting_contexts=conflicts)


def audit(n, measurements=None):
    start = time.perf_counter()
    config = design()
    result, rows = census(n, config)
    check = verify_tree(n, pair_rows(n))
    result["terminal_oracle"] = check
    require(check["matched_pair_ids"] == result["totals"]["pairs"], "oracle coverage")
    if measurements is not None:
        import resource
        rss = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss
        measurements["census_and_terminal_oracle_seconds"] = round(time.perf_counter() - start, 3)
        measurements["census_and_terminal_oracle_peak_bytes"] = rss if sys.platform == "darwin" else rss*1024
    if n <= 4:
        full = full_profiles(n, result.get("optional_pair"), config["max_exploitability"])
        for name, row in full["profiles"].items():
            require(row["value"] == float(Fraction(check["value"])), "profile value drift")
            if name != "witness":
                require(row["distinguished"] == result["totals"][name], "actual policy drift")
        if n == 4:
            require(full["intersection_excluding_sparsest"] == result["totals"]["spe"],
                    "four-policy intersection")
            require(full["profiles"]["witness"]["distinguished"] ==
                    sum(int(r["witness"]) for r in csv.DictReader(StringIO(rows))), "witness drift")
            result["csv_sha256"] = sha256(rows.encode()).hexdigest()
        result["independent_br"] = full
    return result, rows


def budget():
    prior = json.loads(BEFORE.read_bytes())["sensitivity"]
    require(prior["singles_sha256"] == design()["old_census_sha256"], "budget source drift")
    output = []
    for prize in deck(4):
        gains = {tuple(r["edge"]): Fraction(r["root_gain"]) for r in prior["opening_singles"]
                 if r["prize"] == prize}
        joint = {tuple(map(tuple, r["edges"])): Fraction(r["joint_gain"])
                 for r in prior["opening_interactions"] if r["prize"] == prize}
        require(set(joint) == set(combinations(sorted(gains), 2)), "two-edge coverage")
        closed = {}
        for edges, gain in joint.items():
            blocks = components(deck(4), edges)
            require(len(blocks) == 2 and closed.setdefault(blocks, gain) == gain, "closure mismatch")
        require(len(closed) == 7, "two-block partition count")
        firsts = [e for e in sorted(gains) if gains[e] == max(gains.values())]
        row = dict(prize=prize, optimal=str(max(closed.values())), partitions=len(closed))
        for name in ("static", "greedy"):
            choices = []
            for first in firsts:
                def score(e):
                    if name == "static":
                        return gains[e]
                    return joint[tuple(sorted((first, e)))] - gains[first]
                others = sorted(set(gains) - {first})
                top = max(map(score, others))
                choices.extend((first, e) for e in others if score(e) == top)
            values = [joint[tuple(sorted(pair))] for pair in choices]
            row[name] = dict(edges=choices[0], gain=str(values[0]),
                             gap=str(max(closed.values()) - values[0]),
                             tie_range=[str(min(values)), str(max(values))])
        output.append(row)
    return output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--size", type=int, choices=(3, 4, 5), help=argparse.SUPPRESS)
    args = parser.parse_args()
    path = args.output
    path.mkdir(exist_ok=True, parents=True)
    if args.size:
        import resource
        start = time.perf_counter()
        timing = {}
        data, rows = audit(args.size, timing)
        rss = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss
        measurement = dict(**timing, n=args.size, wall_seconds=round(time.perf_counter()-start, 3),
                           peak_rss_bytes=rss if sys.platform == "darwin" else rss * 1024,
                           platform=sys.platform, python=sys.version.split()[0])
        if args.size == 4:
            (path / "pairs4.csv").write_bytes(rows.encode())
        print(json.dumps([data, measurement]))
        return
    runs, timings = [], []
    for n in design()["sizes"]:
        run = subprocess.check_output([sys.executable, __file__, "--size", str(n),
                                       "--output", str(path)], text=True)
        data, measurement = json.loads(run)
        runs.append(data)
        timings.append(measurement)
    report = dict(design_sha256=DIGEST, sizes=runs, budget=budget())
    for name, obj in [("report", report), ("resources", timings)]:
        (path / f"{name}.json").write_text(json.dumps(obj, sort_keys=True, indent=2) + "\n")
    print(json.dumps(timings))


if __name__ == "__main__":
    main()
