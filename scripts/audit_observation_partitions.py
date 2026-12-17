"""Offline aligned-partition controls and exhaustive four-round repair values."""
from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict
from fractions import Fraction
from hashlib import sha256
from itertools import combinations
import json
from pathlib import Path

from aip.core import (
    CFRGameProperties, FullTreeBestResponseEvaluator, compile_sequence_form,
    run_independent_evaluation, solve_sequence_form,
)
from aip.core.observation_partition import Decision, compare_partitions
from aip.puzzles.goofspiel.commitment_solver import equilibrium_profile
from aip.puzzles.goofspiel.full_commitment import (
    FullGoofspielCommitmentGame, _OBSERVATION_SPEC,
)
from aip.puzzles.goofspiel.repair_value import CARDS, RepairedGame, restore
from aip.puzzles.liars_dice.cfr import OneDieLiarDiceCFRGame
from aip.puzzles.liars_dice.semantics import one_die_observation_records, one_die_observation_spec

DESIGN = Path(__file__).resolve().parents[1] / "configs/observation_partition_2026-12-17.json"
DIGEST = "226fe2af21dd89318364a2e828bfd2fb2352bb07a9ff8740ad361d680434f093"


def require(ok, message):
    if not ok:
        raise ValueError(message)


def enumerate_tree(game):
    """Path IDs never depend on a candidate class label or policy reach."""
    stack = [((), game.initial_state())]
    decisions = {}
    count = 0
    while stack:
        path, state = stack.pop()
        count += 1
        require(count <= 150000, "tree limit exceeded")
        if game.is_terminal(state):
            continue
        if game.current_player(state) is None:
            moves = tuple(x for x, _ in game.chance_outcomes(state))
        else:
            decisions[path] = state
            moves = game.legal_actions(state)
        require(moves and len(set(moves)) == len(moves), "ambiguous path")
        stack.extend((path + (x,), game.next_state(state, x)) for x in reversed(moves))
    return count, decisions


class BitGame:
    """Augment the SAME game in both arms. The coin never enters transitions or utility."""
    def __init__(self, base, visible):
        self.base = base
        self.visible = visible

    def initial_state(self):
        return None

    def is_terminal(self, s):
        return s is not None and self.base.is_terminal(s[1])

    def current_player(self, s):
        return None if s is None else self.base.current_player(s[1])

    def chance_outcomes(self, s):
        if s is None:
            return ((0, Fraction(1, 2)), (1, Fraction(1, 2)))
        return self.base.chance_outcomes(s[1])

    def legal_actions(self, s):
        return () if s is None else self.base.legal_actions(s[1])

    def next_state(self, s, action):
        if s is None:
            if action not in (0, 1):
                raise ValueError("invalid coin")
            return action, self.base.initial_state()
        return s[0], self.base.next_state(s[1], action)

    def information_set(self, s):
        observed = s[0] if self.visible and self.current_player(s) == 1 else None
        return self.base.information_set(s[1]), observed

    def utility_player_zero(self, s):
        return self.base.utility_player_zero(s[1])


def verify(game, policy, value, tolerance):
    evaluator = FullTreeBestResponseEvaluator(game, evaluator_id="partition_full_tree_v1")
    report = run_independent_evaluation(evaluator, policy, maximum_exploitability=tolerance)
    require(report.passed and abs(report.expected_value_to_player_0 - value) <= tolerance,
            "full-tree best responses or value disagree")
    return {
        "histories": evaluator.audit.histories,
        "expected_value_p0": report.expected_value_to_player_0,
        "br_p0": report.best_response_player_0, "br_p1": report.best_response_player_1,
        "exploitability": report.exploitability, "passed": report.passed,
    }


def controls(game, decisions, design, policy, value):
    dice = isinstance(game, OneDieLiarDiceCFRGame)
    if dice:
        spec = one_die_observation_spec()
        reference = {r.state: spec.project(r.field_mapping(), r.acting_player)
                     for r in one_die_observation_records()}
        require(reference.keys() == set(decisions.values()), "dice reference domain drift")
    else:
        spec = _OBSERVATION_SPEC
        reference = {s: spec.project({f: getattr(s, f) for f in spec.all_fields},
                                     game.current_player(s)) for s in decisions.values()}

    def key(s, arm):
        original = game.information_set(s)
        if arm == "rename":
            return "renamed", original
        if arm == "leak":
            if dice:
                return s.dice, s.bids
            if game.current_player(s) == 1:
                return original + (s.pending_player_0_card,)
        if arm in ("loss", "equal_count"):
            if dice:
                return (s.bids if arm == "loss" else
                        (s.dice[1 - game.current_player(s)], s.bids))
            if not s.history and game.current_player(s) == 1:
                return ("opening", None if arm == "loss" else s.pending_player_0_card)
        return original

    def rows(adapter, domain, projection):
        for path, s in domain.items():
            yield Decision(path, adapter.current_player(s), adapter.legal_actions(s), projection(s))

    results = {}
    for arm, expected in design["expected_split_merge"].items():
        if arm.startswith("bit_"):
            adapter = BitGame(game, arm == "bit_visible")
            domain = {(coin,) + h: (coin, s) for coin in (0, 1) for h, s in decisions.items()}
            ref = rows(adapter, domain, lambda s: reference[s[1]])
            candidate = rows(adapter, domain, adapter.information_set)
        else:
            adapter, domain = game, decisions
            ref = rows(game, domain, reference.__getitem__)
            candidate = rows(game, domain, lambda s: key(s, arm))
        audit = compare_partitions(domain, ref, candidate)
        require([bool(audit.split_pairs), bool(audit.merge_pairs)] == expected, arm)
        if arm == "equal_count":
            require(audit.reference_classes == audit.candidate_classes, "count drift")
        if arm == "leak":
            require(audit.reference_same_pairs == audit.split_pairs == (5220 if dice else 4056),
                    "disagrees with frozen forward audit")
        results[arm] = dict(asdict(audit), equivalent=audit.equivalent)
        if isinstance(adapter, BitGame):
            lifted = {(adapter.current_player(s), adapter.information_set(s)):
                      policy[game.current_player(s[1]), game.information_set(s[1])]
                      for s in domain.values()}
            br = verify(adapter, lifted, value, design["max_exploitability"])
            require(br["histories"] == 2 * (4141 if dice else 68245) + 1, "bit domain drift")
            results[arm]["independent"] = br
    return results


def singles(decisions, baseline):
    for state in decisions.values():
        if state.pending_player_0_card is not None:
            continue
        for edge in combinations(state.player_0_cards, 2):
            history, prize = state.history, state.current_prize
            repair = restore(history, prize, (edge,))
            gain = repair.value - baseline
            require(gain >= 0 and repair.local_gain >= 0 and repair.value <= 0, "value bounds")
            yield {"history": history, "prize": prize, "edge": edge,
                   "local_gain": str(repair.local_gain), "root_gain": str(gain)}


def histogram(values):
    return {str(k): v for k, v in sorted(Counter(map(Fraction, values)).items())}


def sensitivity(decisions, tolerance, detail_path=None):
    leaked = FullGoofspielCommitmentGame(leak_player_0_commitment=True)
    base, _, profile = equilibrium_profile(leaked, decisions.values())
    require(base == -2, "full leak anchor")
    rows = list(singles(decisions, base))
    require(len({(r["history"], r["prize"], r["edge"]) for r in rows}) == len(rows) == 4056,
            "incomplete edge census")
    opening = {(r["prize"], r["edge"]): Fraction(r["root_gain"]) for r in rows if not r["history"]}
    require(opening[1, (1, 2)] == Fraction(3, 16), "known single repair anchor")
    interactions = []
    for prize in CARDS:
        for e, f in combinations(combinations(CARDS, 2), 2):
            joint = restore((), prize, (e, f)).value - base
            require(joint >= max(opening[prize, e], opening[prize, f]), "nonmonotone repair")
            interactions.append({
                "prize": prize, "edges": [e, f], "overlap": bool(set(e) & set(f)),
                "joint_gain": str(joint),
                "interaction": str(joint - opening[prize, e] - opening[prize, f]),
            })

    checks = {}
    examples = {
        "known": next(r for r in rows if not r["history"] and r["prize"] == 1 and r["edge"] == (1, 2)),
        "maximum": max(rows, key=lambda r: Fraction(r["root_gain"])),
        "later_zero": next(r for r in rows if r["history"] and r["root_gain"] == "0"
                           and r["local_gain"] != "0"),
    }
    for label, row in examples.items():
        args = row["history"], row["prize"], (row["edge"],)
        adapter, plan = RepairedGame(*args), restore(*args)
        checks[label] = dict(row, independent=verify(
            adapter, adapter.profile(profile, plan), plan.value, tolerance))
    detail = "".join(json.dumps(r, sort_keys=True) + "\n" for r in rows).encode()
    if detail_path:
        detail_path.write_bytes(detail)
    by_round = {}
    for index in range(4):
        subset = [r for r in rows if len(r["history"]) == index]
        by_round[str(index + 1)] = {
            "edges": len(subset), "root_gain": histogram(r["root_gain"] for r in subset),
            "positive_local_zero_root": sum(r["local_gain"] != "0" and r["root_gain"] == "0"
                                            for r in subset),
        }
    return {
        "full_leak_value": str(base), "singles": len(rows), "singles_sha256": sha256(detail).hexdigest(),
        "positive_root": sum(r["root_gain"] != "0" for r in rows),
        "zero_root": sum(r["root_gain"] == "0" for r in rows),
        "positive_local_zero_root": sum(s["positive_local_zero_root"] for s in by_round.values()),
        "interaction_counts": {
            label: dict(Counter("negative" if x < 0 else "positive" if x > 0 else "zero"
                                for x in (Fraction(r["interaction"]) for r in interactions
                                          if r["overlap"] == overlap)))
            for label, overlap in [("overlap", True), ("disjoint", False)]
        },
        "by_round": by_round, "opening_singles": [r for r in rows if not r["history"]],
        "opening_interactions": interactions, "br_examples": checks,
    }


def run(detail_path=None):
    raw = DESIGN.read_bytes()
    require(sha256(raw).hexdigest() == DIGEST, "design drift")
    design = json.loads(raw)
    output = {"design_sha256": DIGEST}
    for name, game in [("one_die", OneDieLiarDiceCFRGame()),
                       ("four_round", FullGoofspielCommitmentGame())]:
        count, decisions = enumerate_tree(game)
        if name == "one_die":
            form = compile_sequence_form(game, game_properties=CFRGameProperties(2, True, True, True),
                                         sparse=True, maximum_histories=10000, maximum_nonzeros=100000)
            policy = solve_sequence_form(form, backend="scipy_highs", time_limit=30).policy
            value = Fraction(1, 2)
        else:
            value, _, policy = equilibrium_profile(game, decisions.values())
            require(value == 0, "hidden value drift")
            output["sensitivity"] = sensitivity(decisions, design["max_exploitability"], detail_path)
        output[name] = {"base_histories": count, "controls": controls(game, decisions, design, policy, value)}
    return output


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--singles", type=Path, help="write the complete exact JSONL census")
    print(json.dumps(run(parser.parse_args().singles), indent=2, sort_keys=True, allow_nan=False))
