from importlib import import_module
from itertools import product
from pathlib import Path

import pytest


@pytest.fixture
def probe(monkeypatch):
    monkeypatch.syspath_prepend(str(Path(__file__).resolve().parents[1] / "scripts"))
    return import_module("probe_workshop_visibility")


def test_complete_selection_and_costs(probe):
    report = probe.build()
    assert report["cases"] == {"case_281": 5, "case_608": 7}
    assert sum(r["player_1_also_loses_field"] for r in report["rows"]) == 2
    for r in report["rows"]:
        omitted = r["case_id"] == "case_281"
        assert r["field"] == ("public_label" if omitted else "handbook")
        result = r["guess_bit"]
        assert result["reference_value"] == (1 if omitted else 0.5)
        assert result["candidate_value"] == (0.5 if omitted else 1)
        assert result["best_value_playable_in_both"] == 0.5
        assert result["candidate_optima_all_playable"] is omitted
        assert result["reference_improvement_over_common"] == (0.5 if omitted else 0)
        assert result["candidate_advantage_over_common"] == (0 if omitted else 0.5)


def test_payoff_irrelevance_and_identical_permissions(probe):
    for reference, candidate in product((False, True), repeat=2):
        result = probe.compare(reference, candidate, relevant=False)
        assert result["best_value_playable_in_both"] == 1
        assert result["candidate_optima_all_playable"]
        assert result["candidate_advantage_over_common"] == result["reference_improvement_over_common"] == 0
        if reference == candidate:
            result = probe.compare(reference, candidate)
            assert result["reference_value"] == result["candidate_value"] == result["best_value_playable_in_both"]


def test_projection_rejects_inapplicable_cases(probe):
    with pytest.raises(ValueError, match="one changed field"):
        probe.project([[[], []], [[], []]], [[[], []], [["a", "b"], []]])
    with pytest.raises(ValueError, match="remembered"):
        probe.project([[["a"], []], [["a"], []]], [[["a"], []], [[], []]])
