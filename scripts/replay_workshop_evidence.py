#!/usr/bin/env python3
"""Recompute the Workshop game's results and rescore its archived replies."""

import json
from math import isclose

import audit_game_spec_observation_slice as observation_slice
import audit_gamespec_cells as cells
import audit_gamespec_local_checks as local_checks
import audit_goofspiel_full_commitment as goofspiel
import audit_one_die_private_information_semantics as dice
import replay_gamespec_patch_portable as luna_patch
import run_gamespec_feedback_repair as repair
import run_gamespec_sol_patch_confirmation as sol_patch
from aip.benchmark.gamespec_feedback_repair import replay as replay_repair
from aip.benchmark.gamespec_patch_diagnostic import replay as replay_patch
from aip.benchmark.gamespec_sol_patch_reporting import compare_analyses


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def match(actual, expected, label):
    if actual != expected:
        raise ValueError(f"{label} differs from the frozen evidence")


def dice_result():
    current = dice.run_audit(dice.DEFAULT_CONTRACT)
    frozen = read(dice.DEFAULT_OUTPUT)
    for key in ("primary_gates", "hypothesis_checks", "secondary_checks"):
        match(current[key], frozen[key], f"Liar's Dice checks: {key}")
        match(all(current[key].values()), True, f"Liar's Dice gates: {key}")

    result = {}
    for name in ("correct_adapter", "mutant_adapter"):
        arm, historical = current[name], frozen[name]
        for key in ("structural_audit", "observation_invariance"):
            match(arm[key], historical[key], f"Liar's Dice {name} {key}")
        solution = arm["internal_solution"]
        evaluation = solution["independent_evaluation"]
        old_solution = historical["internal_solution"]
        for metric in ("expected_value_to_player_0", "best_response_player_0",
                       "best_response_player_1", "exploitability"):
            match(isclose(evaluation[metric], old_solution["independent_evaluation"][metric],
                          abs_tol=1e-10, rel_tol=0), True, f"Liar's Dice {name} {metric}")
        match(isclose(solution["value_to_player_0"], old_solution["value_to_player_0"],
                      abs_tol=1e-10, rel_tol=0), True, f"Liar's Dice {name} LP value")
        obs = arm["observation_invariance"]
        result[name] = {"value": solution["value_to_player_0"],
                        "exploitability": evaluation["exploitability"],
                        "histories": arm["structural_audit"]["histories"],
                        "pairs": obs["cases"], "violations": obs["violations"]}

    generated = observation_slice.run_audit(observation_slice.DEFAULT_CONTRACT)
    match(generated["primary_passed"], True, "Observation slice gates")
    match(generated["one_die_reference_reproduction"]["exact_ordered_state_pair_match"],
          True, "Generated versus manual dice pairs")
    return result


def goofspiel_result():
    current = goofspiel.run_audit()
    frozen = read(goofspiel.ROOT / goofspiel.OUTPUT)
    for key in ("observation_contract", "negative_control", "gates"):
        match(current[key], frozen[key], f"Goofspiel {key}")
    match(current["passed"], True, "Goofspiel gates")
    result = {}
    for name, arm in current["arms"].items():
        for key in ("value_player_0_exact", "structure", "observation", "information_sets_by_player"):
            match(arm[key], frozen["arms"][name][key], f"Goofspiel {name} {key}")
        opening = {str(prize): value for prize, value in arm["opening_prize_values_player_0_exact"].items()}
        match(opening, frozen["arms"][name]["opening_prize_values_player_0_exact"],
              f"Goofspiel {name} values by opening prize")
        evaluation = arm["independent_evaluation"]
        obs = arm["observation"]
        result[name] = {"value": arm["value_player_0_exact"],
                        "exploitability": evaluation["exploitability"],
                        "histories": arm["structure"]["histories"],
                        "pairs": obs["cases"], "violations": obs["violations"]}
    return result


def local_result():
    local_checks.validate()
    protocol = read(local_checks.ROOT / local_checks.SPEC)
    packages = {tag: local_checks.package(tag) for tag in ("luna6", "sol61")}
    raw = {tag: read(local_checks.ROOT / filename)
           for tag, filename in zip(packages, protocol["inputs"]["raw_reports"], strict=True)}
    report = local_checks.audit_reports(packages, raw)
    frozen = read(local_checks.OUT)
    for key in ("rows", "summary", "derived_controls"):
        match(report[key], frozen[key], f"Archived local-check {key}")
    controls = {key: value for key, value in report["derived_controls"].items() if key != "rows"}
    return {"generated": report["summary"], "single_cell_controls": controls}


def repair_result():
    repair.validate()
    result = {}
    frozen = read(repair.OUT / "comparison.json")
    for model in ("luna6", "sol61"):
        manifest, bundle = repair.package(model)
        scored = replay_repair(manifest, bundle, read(repair.OUT / f"{model}.json"))
        match(scored, read(repair.OUT / f"{model}_rescored.json"), f"{model} rewrite replay")
        match(scored["analysis"], frozen["models"][model], f"{model} rewrite counts")
        result[model] = {arm: {kind: group["joint_correct"] for kind, group in groups.items()}
                         for arm, groups in scored["analysis"]["conditions"].items()}
    cell_audit = cells.build()
    match(cell_audit, read(cells.OUT), "Table/proposal cell audit")
    return {"full_table_joint_correct": result,
            "wrong_table_correct_proposal": cell_audit["selected_count"],
            "disagreement_types": cell_audit["selected_classes"]}


def patch_result():
    luna_replay = luna_patch.verify()
    sol_patch.validate()
    manifest, bundle = sol_patch.package()
    raw = read(sol_patch.OUT / "sol61.json")
    scored = replay_patch(manifest, bundle, raw)
    match(scored, read(sol_patch.OUT / "sol61_rescored.json"), "Sol stopped journal")
    luna = read(sol_patch.LUNA_OUT / "comparison.json")["analysis"]
    frozen = read(sol_patch.OUT / "comparison.json")
    comparison = compare_analyses(luna, scored["analysis"], raw["status"])
    match(comparison, frozen["model_comparison"], "Luna/Sol patch comparison")
    stopped = {"status": raw["status"], "stop_reason": raw["stop_reason"],
               "assigned": len(bundle["plan"]), "actual_sol_attempts": len(raw["attempts"]),
               "completed_sol_assignments": sum(r["status"] == "completed" for r in raw["trials"])}
    for key, value in stopped.items():
        match(value, frozen[key], f"Sol stop record {key}")
    return {"luna_replay": luna_replay, "luna_counts": comparison["models"]["luna6"],
            "sol_stopped": stopped}


def main():
    report = {"one_die_liars_dice": dice_result(), "four_card_goofspiel": goofspiel_result(),
              "local_checker": local_result(), "full_table_repair": repair_result(),
              "patch_diagnostic": patch_result(), "passed": True}
    print(json.dumps(report, indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
