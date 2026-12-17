"""Partition counts, mutation controls and independent exact single-repair checks."""
from dataclasses import replace
from fractions import Fraction
from functools import lru_cache
from itertools import combinations, product
import json
from pathlib import Path

import pytest

from aip.core.observation_partition import Decision, compare_partitions
from aip.puzzles.goofspiel.full_commitment import FullGoofspielCommitmentGame
from aip.puzzles.goofspiel.repair_value import components, restore
from scripts import audit_observation_partitions as experiment


def test_all_binary_projections_against_unordered_pair_enumeration():
    domain = range(5)
    # Same labels across actors must never introduce cross-actor pairs.
    projections = [[Decision(i, int(i == 4), (1, 2), x) for i, x in enumerate(keys)]
                   for keys in product(range(2), repeat=5)]
    for ref, alt in product(projections, repeat=2):
        rows = [replace(row, actions=(2, 1)) for row in reversed(alt)]
        result = compare_partitions(domain, ref, rows)
        def same(table, pair):
            i, j = pair
            return table[i].observation == table[j].observation
        pairs = [p for p in combinations(domain, 2) if ref[p[0]].player == ref[p[1]].player]
        splits = [p for p in pairs if same(ref, p) and not same(alt, p)]
        merges = [p for p in pairs if same(alt, p) and not same(ref, p)]
        assert result.split_pairs == len(splits) and result.merge_pairs == len(merges)
        assert result.reference_same_pairs + result.reference_distinct_pairs == len(pairs)
        assert result.split_witness in (splits or [None])
        assert result.merge_witness in (merges or [None])
        assert result.equivalent == (not splits and not merges)


def test_fail_closed_on_incomplete_duplicate_or_incompatible_domain():
    x, y = Decision(0, 0, (1,), "a"), Decision(1, 0, (1,), "b")
    for domain, ref, alt in [
        ([], [], []), ([0, 0], [x], [x]), ([0, 1], [x], [x]),
        ([0, 1], [x, y], [x, x]), ([0, 1], [x, y], [x, replace(y, player=1)]),
        ([0, 1], [x, y], [x, replace(y, actions=(2,))]),
        ([0, 1], [x, y], [x, replace(y, actions=(2,), observation="a")]),
        ([0], [x], [replace(x, actions=(1, 1))]),
    ]:
        with pytest.raises(ValueError):
            compare_partitions(domain, ref, alt)


def test_closure_anchor_and_invalid_repairs():
    assert components((1, 2, 3, 4), ((1, 4), (2, 4))) == ((1, 2, 4), (3,))
    assert restore((), 1, ((1, 2),)).value == Fraction(-29, 16)
    assert restore((), 1, ((1, 4),)).value == restore((), 1, ((2, 4),)).value == -2
    assert restore((), 1, ((1, 4), (2, 4))).value == Fraction(-29, 16)
    for history, prize, edge in [
        ((), 0, (1, 2)), ((), 2, (4, 4)), (((1, 1, 1),), 2, (1, 2)),
        (((1, 1, 1), (2, 1, 2)), 3, (3, 4)),
    ]:
        with pytest.raises(ValueError):
            restore(history, prize, (edge,))


def _two_row_value(first, second):
    # Independently maximize the lower envelope at endpoints and intersections.
    lines = [(x - y, y) for x, y in zip(first, second, strict=True)]
    candidates = {Fraction(0), Fraction(1)}
    for (a, b), (c, d) in combinations(lines, 2):
        if a != c:
            candidates.add((d - b) / (a - c))
    return max(min(a*p + b for a, b in lines) for p in candidates if 0 <= p <= 1)


def test_every_single_repair_against_independent_game_tree():
    # Use only actual transitions and terminal scores, including past prizes.
    # Re-evaluate all ancestors without using the delta propagation formula.
    game = FullGoofspielCommitmentGame(leak_player_0_commitment=True)
    @lru_cache(maxsize=None)
    def base(s):
        if game.is_terminal(s):
            return Fraction(game.utility_player_zero(s))
        return node(s, base)

    def node(s, child):
        p = game.current_player(s)
        if p is None:
            return sum(prob * child(game.next_state(s, x)) for x, prob in game.chance_outcomes(s))
        return (max if p == 0 else min)(child(game.next_state(s, x)) for x in game.legal_actions(s))

    def replay(path, edge):
        def visit(s, i):
            if i == len(path):
                def row(x):
                    pending = game.next_state(s, x)
                    return [base(game.next_state(pending, y)) for y in game.legal_actions(pending)]
                other = [min(row(x)) for x in game.legal_actions(s) if x not in edge]
                return max([_two_row_value(*map(row, edge)), *other])
            changed = game.next_state(s, path[i])
            return node(s, lambda t: visit(t, i + 1) if t == changed else base(t))
        return visit(game.initial_state(), 0)

    _, decisions = experiment.enumerate_tree(game)
    root = base(game.initial_state())
    rows = list(experiment.singles(decisions, root))
    assert len(rows) == 4056 and root == -2
    for r in rows:
        path = tuple(x for triple in r["history"] for x in triple) + (r["prize"],)
        assert replay(path, r["edge"]) == root + Fraction(r["root_gain"])
    base.cache_clear()


def test_frozen_full_controls_and_sensitivity(tmp_path):
    pytest.importorskip("scipy")
    expected = json.loads((Path(__file__).resolve().parents[1] /
        "research/results/observation_partition_2026-12-17.json").read_bytes())
    details = tmp_path / "singles.jsonl"
    result = json.loads(json.dumps(experiment.run(details)))
    assert len(details.read_text().splitlines()) == 4056
    for name in ("one_die", "four_round"):
        for arm in ("bit_hidden", "bit_visible"):
            actual = result[name]["controls"][arm].pop("independent")
            frozen = expected[name]["controls"][arm].pop("independent")
            assert actual["passed"] and actual == pytest.approx(frozen, abs=1e-10, rel=0)
    assert result == expected
