"""Regressions for the four-round research game and its observation mutation.

Deterministic paths below test rules, not experimental equilibrium values.
Numerical integration is shared through one module-scoped audit invocation.
"""
from fractions import Fraction
from hashlib import sha256
import json
from pathlib import Path

import pytest

from aip.core import audit_observation_invariance
from aip.puzzles.goofspiel.full_commitment import (
    FullGoofspielCommitmentGame,
    full_commitment_observation_contract,
    paired_decision_states,
)
from scripts import audit_goofspiel_full_commitment as audit_runner


ROOT = Path(__file__).resolve().parents[1]
PREREGISTRATION = ROOT / "configs/goofspiel_four_round_commitment_preregistration_2026-12-08.json"
OLD_SLICE_RESULT = ROOT / "research/results/game_spec_observation_slice_2026-10-17.json"
OLD_SLICE_SHA256 = "b33c7b4c5e7038a4fe9f406b95181a0f9154256393c6253099fb9244e55856f3"


def _resolve_round(game, state, prize, bid_zero, bid_one):
    state = game.next_state(state, prize)
    state = game.next_state(state, bid_zero)
    return game.next_state(state, bid_one)


def _play_prefix(game, rounds):
    state = game.initial_state()
    for prize, bid_zero, bid_one in rounds:
        state = _resolve_round(game, state, prize, bid_zero, bid_one)
    return state


def test_hidden_commitment_does_not_expose_pending_bid_through_inventory():
    hidden = FullGoofspielCommitmentGame()
    leaked = FullGoofspielCommitmentGame(leak_player_0_commitment=True)
    initial = hidden.initial_state()
    revealed = hidden.next_state(initial, 2)
    pending_low = hidden.next_state(revealed, 1)
    pending_high = hidden.next_state(revealed, 4)

    assert hidden.current_player(revealed) == 0
    assert hidden.current_player(pending_low) == hidden.current_player(pending_high) == 1
    assert pending_low != pending_high
    for state in (pending_low, pending_high):
        assert state.history == initial.history
        assert state.player_0_cards == initial.player_0_cards
        assert state.player_1_cards == initial.player_1_cards
        assert state.remaining_prizes == initial.remaining_prizes
        assert hidden.legal_actions(state) == initial.player_1_cards
    assert hidden.information_set(pending_low) == hidden.information_set(pending_high)
    assert leaked.information_set(pending_low) != leaked.information_set(pending_high)
    assert hidden.information_set(revealed) == leaked.information_set(revealed)


def test_mutation_changes_only_player_one_information_at_the_same_history():
    hidden = FullGoofspielCommitmentGame()
    leaked = FullGoofspielCommitmentGame(leak_player_0_commitment=True)
    pairs = [(hidden.initial_state(), leaked.initial_state())]
    while pairs:
        left, right = pairs.pop()
        assert left == right
        assert hidden.is_terminal(left) == leaked.is_terminal(right)
        assert hidden.current_player(left) == leaked.current_player(right)
        assert hidden.legal_actions(left) == leaked.legal_actions(right)
        assert hidden.chance_outcomes(left) == leaked.chance_outcomes(right)
        if hidden.is_terminal(left):
            assert hidden.utility_player_zero(left) == leaked.utility_player_zero(right)
            continue
        actor = hidden.current_player(left)
        if actor == 0:
            assert hidden.information_set(left) == leaked.information_set(right)
        # Follow one complete deterministic path; exhaustive arm equality is
        # separately required in the shared numerical audit.
        action = hidden.chance_outcomes(left)[0][0] if actor is None else hidden.legal_actions(left)[0]
        pairs.append((hidden.next_state(left, action), leaked.next_state(right, action)))


@pytest.mark.parametrize("leak", [False, True])
def test_public_ordered_history_is_not_merged_by_equal_remaining_hands(leak):
    game = FullGoofspielCommitmentGame(leak_player_0_commitment=leak)
    first = ((1, 1, 2), (2, 2, 1))
    reordered = tuple(reversed(first))
    different_score = ((1, 2, 1), (2, 1, 2))
    states = [_play_prefix(game, history) for history in (first, reordered, different_score)]
    assert len({state.history for state in states}) == 3
    assert len({state.player_0_cards for state in states}) == 1
    assert len({state.player_1_cards for state in states}) == 1
    assert len({state.remaining_prizes for state in states}) == 1

    opening = [game.next_state(state, 3) for state in states]
    assert len({game.information_set(state) for state in opening}) == 3
    pending = [game.next_state(state, 3) for state in opening]
    assert len({game.information_set(state) for state in pending}) == 3


def test_chance_is_exact_without_replacement_and_tied_prize_is_discarded():
    game = FullGoofspielCommitmentGame()
    state = game.initial_state()
    outcomes = game.chance_outcomes(state)
    assert {action for action, _ in outcomes} == set(state.remaining_prizes)
    assert all(isinstance(probability, Fraction) for _, probability in outcomes)
    assert sum(probability for _, probability in outcomes) == 1
    assert len({probability for _, probability in outcomes}) == 1

    state = _resolve_round(game, state, 4, 1, 1)
    assert state.history == ((4, 1, 1),)
    assert state.current_prize is None and state.pending_player_0_card is None
    assert 4 not in state.remaining_prizes
    assert 1 not in state.player_0_cards and 1 not in state.player_1_cards
    assert {action for action, _ in game.chance_outcomes(state)} == set(state.remaining_prizes)
    assert sum(probability for _, probability in game.chance_outcomes(state)) == 1
    with pytest.raises(ValueError):
        game.next_state(state, 4)


@pytest.mark.parametrize("rounds", [
    ((4, 1, 1), (2, 2, 2), (1, 3, 3), (3, 4, 4)),
    ((4, 1, 1), (1, 2, 3), (2, 3, 2), (3, 4, 4)),
])
def test_terminal_utility_is_score_difference_without_tie_carryover(rounds):
    game = FullGoofspielCommitmentGame()
    state = _play_prefix(game, rounds)
    expected = sum(prize * ((bid_zero > bid_one) - (bid_zero < bid_one))
                   for prize, bid_zero, bid_one in rounds)
    assert game.is_terminal(state)
    assert state.history == rounds
    assert state.remaining_prizes == state.player_0_cards == state.player_1_cards == ()
    assert game.utility_player_zero(state) == expected
    assert game.current_player(state) is None
    assert game.legal_actions(state) == game.chance_outcomes(state) == ()


def test_old_hidden_commitment_slice_artifact_is_preserved():
    assert sha256(OLD_SLICE_RESULT.read_bytes()).hexdigest() == OLD_SLICE_SHA256


def test_declared_projection_generates_pairs_without_candidate_information_keys():
    game = FullGoofspielCommitmentGame()
    revealed = game.next_state(game.initial_state(), 2)
    left = game.next_state(revealed, 1)
    right = game.next_state(revealed, 4)
    contract = full_commitment_observation_contract((left, right), maximum_pairs=1)
    assert len(contract.cases) == 1
    assert {contract.cases[0].left_state, contract.cases[0].right_state} == {left, right}
    assert audit_observation_invariance(game, contract.cases).passed
    leaked = FullGoofspielCommitmentGame(leak_player_0_commitment=True)
    report = audit_observation_invariance(leaked, contract.cases)
    assert not report.passed
    assert dict(report.violations_by_component) == {"information_set": 1}
    assert report.counterexamples[0].changed_observables == ("information_set",)


def test_changed_preregistration_is_rejected_before_enumeration(tmp_path, monkeypatch):
    changed = tmp_path / "changed_preregistration.json"
    changed.write_bytes(PREREGISTRATION.read_bytes() + b"\n")

    def forbidden(*args, **kwargs):
        raise AssertionError("changed preregistration must not enumerate or solve")

    monkeypatch.setattr(audit_runner, "paired_decision_states", forbidden)
    monkeypatch.setattr(audit_runner, "equilibrium_profile", forbidden)
    with pytest.raises(ValueError, match="preregistration hash"):
        audit_runner.run_audit(changed)


def test_history_limit_blocks_incomplete_tree_comparison():
    with pytest.raises(OverflowError, match="tree exceeds"):
        paired_decision_states(
            FullGoofspielCommitmentGame(),
            FullGoofspielCommitmentGame(leak_player_0_commitment=True),
            maximum_histories=1,
        )


@pytest.fixture(scope="module")
def complete_audit():
    """One numerical run shared by all integration assertions in this module."""
    return audit_runner.run_audit(PREREGISTRATION)


def test_independent_full_tree_oracle_checks_both_exported_profiles(complete_audit):
    artifact = complete_audit
    tolerance = artifact["absolute_evaluation_tolerance"]
    assert artifact["passed"] and all(artifact["gates"].values())
    hidden_value = Fraction(artifact["arms"]["hidden"]["value_player_0_exact"])
    leaked_value = Fraction(artifact["arms"]["leaked"]["value_player_0_exact"])
    # These signs and zero baseline are the frozen analytical gates; no leaked
    # numerical outcome or effect size is embedded in this regression.
    assert hidden_value == 0
    assert leaked_value <= hidden_value
    assert Fraction(artifact["leaked_minus_hidden_player_0_exact"]) == leaked_value - hidden_value
    for arm in artifact["arms"].values():
        value = Fraction(arm["value_player_0_exact"])
        opening = {int(prize): Fraction(x) for prize, x in arm["opening_prize_values_player_0_exact"].items()}
        assert set(opening) == set(FullGoofspielCommitmentGame.cards)
        assert sum(opening.values()) / len(opening) == value
        assert arm["structure"]["passed"] and arm["structure"]["perfect_recall"]
        report = arm["independent_evaluation"]
        assert report["passed"] and not report["failures"]
        assert report["expected_value_to_player_0"] == pytest.approx(float(value), abs=tolerance, rel=0)
        assert report["best_response_player_0"] == pytest.approx(float(value), abs=tolerance, rel=0)
        assert report["best_response_player_1"] == pytest.approx(float(-value), abs=tolerance, rel=0)
        assert report["player_0_deviation_gain"] <= tolerance
        assert report["player_1_deviation_gain"] <= tolerance
        assert report["nash_conv"] == pytest.approx(2 * report["exploitability"], abs=tolerance, rel=0)
        assert report["exploitability"] <= tolerance
        assert report["action_value_information_sets"] == arm["structure"]["information_sets"]


def test_independent_audit_keeps_semantic_and_equilibrium_evidence_separate(complete_audit):
    artifact = complete_audit
    cases = artifact["observation_contract"]["cases"]
    hidden, leaked = (artifact["arms"][name] for name in ("hidden", "leaked"))
    assert cases > 0
    assert hidden["observation"]["cases"] == leaked["observation"]["cases"] == cases
    assert hidden["observation"]["passed"] and hidden["observation"]["violations"] == 0
    assert not leaked["observation"]["passed"]
    assert leaked["observation"]["violations"] == cases
    assert leaked["observation"]["violations_by_component"] == {"information_set": cases}
    for field in ("histories", "terminal_histories", "chance_histories", "decision_histories", "maximum_depth"):
        assert hidden["structure"][field] == leaked["structure"][field]
    control = artifact["negative_control"]
    tolerance = artifact["absolute_evaluation_tolerance"]
    # The +2 best response is the pre-existing match-prize analytical control.
    assert control["expected_value_to_player_0"] == pytest.approx(0, abs=tolerance, rel=0)
    assert control["best_response_player_0"] == pytest.approx(2, abs=tolerance, rel=0)
    assert control["player_0_deviation_gain"] > tolerance


def test_independent_audit_artifact_contract_and_existing_evidence(complete_audit):
    artifact = complete_audit
    assert artifact["schema_version"] == "aip-goofspiel-full-commitment-v1"
    assert artifact["preregistration_commit"] == audit_runner.PREREGISTRATION_COMMIT
    assert artifact["preregistration_sha256"] == sha256(PREREGISTRATION.read_bytes()).hexdigest()
    assert artifact["paid_model_calls"] == 0 and not artifact["runtime_policy_changed"]
    for relative, checksum in artifact["implementation_sha256"].items():
        assert sha256((ROOT / relative).read_bytes()).hexdigest() == checksum
    # The saved source hashes describe the historical run. Replaying with
    # current sources must reproduce the measurements and audit decisions.
    saved = json.loads((ROOT / audit_runner.OUTPUT).read_text())
    replayed = json.loads(json.dumps(artifact))
    for field in (
        "preregistration_sha256", "gates", "passed", "observation_contract",
        "leaked_minus_hidden_player_0_exact", "paid_model_calls",
    ):
        assert saved[field] == replayed[field]
    for name in ("hidden", "leaked"):
        original, current = saved["arms"][name], replayed["arms"][name]
        for field in (
            "value_player_0_exact", "opening_prize_values_player_0_exact", "structure",
            "observation",
        ):
            assert original[field] == current[field]
        for field in (
            "expected_value_to_player_0", "best_response_player_0", "best_response_player_1",
            "exploitability",
        ):
            assert original["independent_evaluation"][field] == pytest.approx(
                current["independent_evaluation"][field],
                abs=artifact["absolute_evaluation_tolerance"], rel=0,
            )
    assert sha256(OLD_SLICE_RESULT.read_bytes()).hexdigest() == OLD_SLICE_SHA256
