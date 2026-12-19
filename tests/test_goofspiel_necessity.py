"""Replicate the census, including off-path subgames and optional distinctions."""
import csv
from fractions import Fraction
from hashlib import sha256
from itertools import combinations, product
import json
from pathlib import Path

import pytest

from aip.puzzles.goofspiel.necessity import (
    _plans, child_threshold, deck, pair_rows, response_plan, round_data,
)
from aip.puzzles.goofspiel.necessity_oracle import minimum_distinctions, verify_tree
from scripts.audit_goofspiel_necessity import audit, budget, context

DATA = Path(__file__).resolve().parents[1] / "research/results/goofspiel_necessity_2026-12-19"


def report():
    return json.loads((DATA / "report.json").read_bytes())


@pytest.mark.parametrize("n", [3, 4, 5])
def test_exhaustive_terminal_replay(n):
    data, table = audit(n)
    assert json.loads(json.dumps(data)) == report()["sizes"][n-3]
    assert data["terminal_oracle"]["minimum_via_partition"] == data["totals"]["sparsest"]
    if n == 4:
        assert table.encode() == (DATA / "pairs4.csv").read_bytes()
        assert sha256(table.encode()).hexdigest() == data["csv_sha256"]
        assert all(x["passed"] and x["exploitability"] == 0
                   for x in data["independent_br"]["profiles"].values())


def test_series_of_sets_and_counterexample_per_id():
    with (DATA / "pairs4.csv").open() as stream:
        rows = list(csv.DictReader(stream))
    members = {k: {i for i, row in enumerate(rows) if int(row[k])}
               for k in ("root", "local", "spe", "smallest", "largest", "uniform", "witness", "sparsest")}
    assert members["root"] < members["local"] < members["spe"] < set(range(4056))
    assert [len(members[k]) for k in ("root", "local", "spe")] == [97, 1702, 2386]
    shared = members["smallest"] & members["largest"] & members["uniform"]
    assert len(shared) == 2387 and shared & members["witness"] == members["spe"]
    index, = shared - members["spe"]
    row = rows[index]
    assert (row["history"], row["prize"], row["bid_a"], row["bid_b"]) == ("3-1-2", "2", "2", "3")
    assert (row["optimal_a"], row["optimal_b"]) == ("3", "1 3 4")
    assert len(members["sparsest"]) == 2409 and members["spe"] < members["sparsest"]


def test_reject_wrong_ids_and_wrong_criterion_even_at_fixed_count():
    rows = list(pair_rows(3))
    with pytest.raises(ValueError, match="history mismatch"):
        verify_tree(3, reversed(rows))
    for at in (5, 6, 7):
        broken = list(rows)
        broken[0] = (*rows[0][:at], not rows[0][at], *rows[0][at+1:])
        with pytest.raises(ValueError):
            verify_tree(3, broken)
    with pytest.raises(ValueError):
        deck(6)


def test_local_vs_node_optimality_and_strict_threshold():
    cards = deck(4)
    data = round_data(cards, cards, cards, 1)
    assert data.matrix == ((-1, -2, 1, 3), (-1, -1, -2, 1),
                           (-4, -1, -1, -2), (-8, -4, -2, -1))
    assert data.minimizers == ((2,), (3,), (1,), (1,))
    row = next(r for r in pair_rows(4) if r[:3] == ((), 1, (1, 4)))
    assert row[5:8] == (False, False, True)
    with pytest.raises(ValueError, match="no common"):
        response_plan(data, "witness", (), 1, cards, row[:3])
    assert child_threshold(data.matrix, -2, 3, 0, 0) is None
    assert child_threshold(data.matrix, -2, 0, 1, 0) == 0
    assert child_threshold(data.matrix, -2, 0, 1, Fraction(1, 2)) == Fraction(3, 2)


def test_pairwise_optional_is_not_jointly_optional():
    a, _, data = context(((1, 1, 4),), 2, 4)
    assert a == (2, 3, 4) and data.minimizers == ((2,), (1, 2), (1,))
    assert minimum_distinctions(data.minimizers) == 2
    options = [s for k in range(1, 4) for s in combinations(range(3), k)]
    for sets in product(options, repeat=3):
        sparse = _plans(sets)["sparsest"]
        assert minimum_distinctions(sets) == sum(x != y for x, y in combinations(sparse, 2))


def test_static_ranking_gap_survives_all_ties():
    rows = budget()
    assert json.loads(json.dumps(rows)) == report()["budget"]
    assert [r["optimal"] for r in rows] == ["5/26", "1/3", "7/18", "5/14"]
    assert all(r["partitions"] == 7 and r["greedy"]["gap"] == "0" for r in rows)
    assert rows[2]["static"]["gap"] == "1/72"
    assert rows[2]["static"]["tie_range"] == ["3/8", "3/8"]
