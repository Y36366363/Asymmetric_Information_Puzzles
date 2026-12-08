#!/usr/bin/env python3
"""Compare full four-round hidden and leaking Goofspiel models offline."""

from __future__ import annotations

import argparse
from dataclasses import fields
from hashlib import sha256
import json
from math import isclose
from pathlib import Path

from aip.core import (
    FullTreeBestResponseEvaluator,
    audit_observation_invariance,
    run_independent_evaluation,
)
from aip.puzzles.goofspiel.commitment_solver import equilibrium_profile
from aip.puzzles.goofspiel.full_commitment import (
    FullGoofspielCommitmentGame,
    full_commitment_observation_contract,
    paired_decision_states,
)
from aip.puzzles.goofspiel.solver import GoofspielSolver


ROOT = Path(__file__).resolve().parents[1]
PREREGISTRATION = Path("configs/goofspiel_four_round_commitment_preregistration_2026-12-08.json")
PREREGISTRATION_SHA256 = "89e5558a628afb319ffc832fb305b0ca720fcebba238881cf0c915739e12d605"
PREREGISTRATION_COMMIT = "4243547"
OUTPUT = Path("research/results/goofspiel_four_round_commitment_value_2026-12-08.json")
SOURCE_PATHS = (
    "scripts/audit_goofspiel_full_commitment.py",
    "src/aip/puzzles/goofspiel/full_commitment.py",
    "src/aip/puzzles/goofspiel/commitment_solver.py",
    "src/aip/puzzles/goofspiel/solver.py",
    "src/aip/core/evaluation.py",
    "src/aip/core/game_spec.py",
    "src/aip/core/semantic_audit.py",
    "src/aip/core/tree_evaluation.py",
)


def _metadata() -> dict[str, object]:
    return {
        "schema_version": "aip-goofspiel-full-commitment-v1",
        "preregistration": str(PREREGISTRATION),
        "preregistration_commit": PREREGISTRATION_COMMIT,
        "preregistration_sha256": PREREGISTRATION_SHA256,
        "implementation_sha256": {
            path: sha256((ROOT / path).read_bytes()).hexdigest() for path in SOURCE_PATHS
        },
        "paid_model_calls": 0,
        "runtime_policy_changed": False,
    }


def run_audit(preregistration: Path = ROOT / PREREGISTRATION) -> dict[str, object]:
    raw = preregistration.read_bytes()
    if sha256(raw).hexdigest() != PREREGISTRATION_SHA256:
        raise ValueError("Goofspiel preregistration hash does not match the frozen design")
    protocol = json.loads(raw)
    tolerance = protocol["independent_evaluator"]["maximum_absolute_error"]
    maximum_histories = protocol["run_policy"]["maximum_histories_per_arm"]
    maximum_pairs = protocol["run_policy"]["maximum_observation_pairs"]
    hidden = FullGoofspielCommitmentGame(leak_player_0_commitment=False)
    leaked = FullGoofspielCommitmentGame(leak_player_0_commitment=True)
    states = paired_decision_states(hidden, leaked, maximum_histories=maximum_histories)
    contract = full_commitment_observation_contract(states, maximum_pairs=maximum_pairs)

    values = {}
    arms = {}
    gates = {"identical_game_dynamics": True}
    for name, game in (("hidden", hidden), ("leaked", leaked)):
        observation = audit_observation_invariance(game, contract.cases, maximum_cases=maximum_pairs)
        oracle = FullTreeBestResponseEvaluator(
            game,
            evaluator_id=f"goofspiel_full_tree_{name}_v1",
            maximum_histories=maximum_histories,
        )
        value, opening_values, profile = equilibrium_profile(game, states)
        report = run_independent_evaluation(oracle, profile, maximum_exploitability=tolerance)
        values[name] = value
        arms[name] = {
            "value_player_0_exact": str(value),
            "opening_prize_values_player_0_exact": {
                prize: str(result) for prize, result in opening_values.items()
            },
            "information_sets_by_player": [
                sum(player == seat for player, _ in profile) for seat in (0, 1)
            ],
            "structure": oracle.audit.to_artifact(),
            "observation": observation.to_artifact(),
            "independent_evaluation": {
                **{
                    field.name: getattr(report, field.name) for field in fields(report)
                    if field.name != "action_values"
                },
                "action_value_information_sets": len(report.action_values),
            },
        }
        gates[f"{name}_perfect_recall"] = oracle.audit.passed
        gates[f"{name}_profile_matches_value_and_best_responses"] = report.passed and all(
            isclose(measured, expected, rel_tol=0.0, abs_tol=tolerance)
            for measured, expected in (
                (report.expected_value_to_player_0, value),
                (report.best_response_player_0, value),
                (report.best_response_player_1, -value),
                (report.player_0_deviation_gain, 0),
                (report.player_1_deviation_gain, 0),
                (report.exploitability, 0),
            )
        )
        if name == "hidden":
            gates["hidden_observation_invariant"] = observation.passed
            matching_profile = {}
            for state in states:
                player = game.current_player(state)
                prize = state.current_prize
                if player not in (0, 1) or prize is None:
                    raise ValueError("matching negative control needs a decision and prize")
                key = (player, game.information_set(state))
                if key in matching_profile:
                    continue
                actions = game.legal_actions(state)
                bid = GoofspielSolver.match_prize_bid(actions, prize)
                matching_profile[key] = {action: int(action == bid) for action in actions}
            matching_value = oracle.expected_value(matching_profile)
            matching_response = oracle.best_response(matching_profile, 0)
        else:
            gates["leak_violates_only_information_sets_for_all_pairs"] = (
                observation.violations == len(contract.cases)
                and dict(observation.violations_by_component) == {
                    "information_set": len(contract.cases)
                }
            )

    difference = values["leaked"] - values["hidden"]
    gates["hidden_initial_value_zero"] = values["hidden"] == 0
    gates["player_0_value_does_not_increase_under_leak"] = difference <= 0
    gates["matching_negative_control"] = (
        isclose(matching_value, 0, rel_tol=0.0, abs_tol=tolerance)
        and isclose(matching_response, 2, rel_tol=0.0, abs_tol=tolerance)
    )
    return {
        **_metadata(),
        "experiment_id": protocol["experiment_id"],
        "absolute_evaluation_tolerance": tolerance,
        "observation_contract": contract.to_artifact(),
        "arms": arms,
        "leaked_minus_hidden_player_0_exact": str(difference),
        "negative_control": {
            "policy": "match_prize_both_players",
            "expected_value_to_player_0": matching_value,
            "best_response_player_0": matching_response,
            "player_0_deviation_gain": matching_response - matching_value,
        },
        "gates": gates,
        "passed": all(gates.values()),
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=ROOT / OUTPUT)
    args = parser.parse_args()
    if args.output.exists():
        parser.error(f"output exists; choose a new path to preserve evidence: {args.output}")
    try:
        result = run_audit()
    except (ValueError, RuntimeError, OverflowError) as error:
        result = {
            **_metadata(),
            "passed": False,
            "failure": {"type": type(error).__name__, "detail": str(error)},
        }
    with args.output.open("x", encoding="utf-8") as output:
        json.dump(result, output, indent=2, sort_keys=True, allow_nan=False)
        output.write("\n")
    print(json.dumps({
        "output": str(args.output),
        "passed": result["passed"],
        "leaked_minus_hidden_player_0_exact": result.get("leaked_minus_hidden_player_0_exact"),
        "failure": result.get("failure"),
    }))
    return 0 if result["passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
