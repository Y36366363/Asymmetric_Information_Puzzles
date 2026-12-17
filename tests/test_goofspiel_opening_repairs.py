"""Numerical cross-check independent of the exact block and propagation code."""
from fractions import Fraction
from functools import lru_cache
from itertools import product
import json
from pathlib import Path

import pytest

from aip.puzzles.goofspiel.full_commitment import FullGoofspielCommitmentGame


def test_opening_repairs_against_normal_form_lp():
    np = pytest.importorskip("numpy")
    linprog = pytest.importorskip("scipy.optimize").linprog
    game = FullGoofspielCommitmentGame(leak_player_0_commitment=True)

    @lru_cache(maxsize=None)
    def continuation(state):
        if game.is_terminal(state):
            return Fraction(game.utility_player_zero(state))
        actor = game.current_player(state)
        if actor is None:
            return sum(p * continuation(game.next_state(state, x))
                       for x, p in game.chance_outcomes(state))
        choose = max if actor == 0 else min
        return choose(continuation(game.next_state(state, x)) for x in game.legal_actions(state))

    def value(prize, edges):
        state = game.next_state(game.initial_state(), prize)
        pending = [game.next_state(state, x) for x in game.cards]
        # A column is a complete response plan. Direct equality checks suffice
        # here, without computing the connected components used by the solver.
        plans = [a for a in product(game.cards, repeat=4)
                 if all(a[x-1] == a[y-1] for x, y in edges)]
        payoff = np.array([[float(continuation(game.next_state(s, bid)))
                            for s, bid in zip(pending, plan, strict=True)] for plan in plans])
        result = linprog(
            [0, 0, 0, 0, -1], A_ub=np.column_stack([-payoff, np.ones(len(plans))]),
            b_ub=np.zeros(len(plans)), A_eq=[[1, 1, 1, 1, 0]], b_eq=[1],
            bounds=[(0, 1)] * 4 + [(None, None)], method="highs",
        )
        assert result.success
        return -result.fun

    report = Path(__file__).resolve().parents[1] / "research/results/observation_partition_2026-12-17.json"
    sensitivity = json.loads(report.read_bytes())["sensitivity"]
    baseline = {p: value(p, []) for p in game.cards}
    assert sum(baseline.values()) / 4 == -2
    assert len(sensitivity["opening_singles"]) == 24
    assert len(sensitivity["opening_interactions"]) == 60
    for row in sensitivity["opening_singles"] + sensitivity["opening_interactions"]:
        p = row["prize"]
        edges = row["edges"] if "edges" in row else [row["edge"]]
        actual = (value(p, edges) - baseline[p]) / 4
        expected = Fraction(row.get("root_gain", row.get("joint_gain")))
        assert abs(actual - float(expected)) < 1e-10
    continuation.cache_clear()
