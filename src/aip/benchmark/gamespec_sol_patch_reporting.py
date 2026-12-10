"""Descriptive same-task model comparison over unchanged v12 scoring rows.

No row is rescored here. Invalid atomic patches have no result table and are
kept distinct from a valid result that corrupts an initially correct table.
"""

from copy import deepcopy


_FEEDBACK = ("none", "local")
_FORMATS = ("rewrite", "patch")
_KINDS = ("wrong", "correct_control")
_ASSIGNMENT_KEYS = (
    "trial_id", "seed_id", "case_id", "repeat", "feedback", "representation",
    "seed_kind", "condition", "task", "arm",
)


def _rows_by_id(analysis):
    rows = analysis["rows"]
    if not isinstance(rows, list) or not rows:
        raise ValueError("comparison requires nonempty assigned scoring rows")
    result = {}
    for row in rows:
        trial_id = row["trial_id"]
        if not isinstance(trial_id, str) or trial_id in result:
            raise ValueError("comparison requires unique trial IDs")
        if (row["feedback"] not in _FEEDBACK or row["representation"] not in _FORMATS
                or row["seed_kind"] not in _KINDS):
            raise ValueError("unknown frozen v12 assignment group")
        result[trial_id] = row
    return result


def _observed(row):
    completed = row["status"] == "completed"
    metrics = row.get("metrics") or {}
    if completed and not isinstance(row.get("metrics"), dict):
        raise ValueError("completed scoring row has no metrics")
    valid = completed and metrics.get("cell_outcomes") is not None
    table_correct = completed and bool(metrics.get("table_correct"))
    joint_correct = completed and bool(metrics.get("joint_correct"))
    if table_correct and not valid:
        raise ValueError("correct table must have a scored result table")
    if joint_correct and not table_correct:
        raise ValueError("joint correctness requires a correct result table")
    return {
        "status": row["status"],
        "completed": completed,
        "table_correct": table_correct,
        "joint_correct": joint_correct,
        "reference_proposal_correct": completed and bool(metrics.get("reference_proposal_correct")),
        "valid_result_table": valid,
        "valid_but_wrong": valid and not table_correct,
        "invalid_or_missing_result_table": completed and not valid,
        "unexecuted_or_incomplete": not completed,
        "unchanged_table": valid and bool(metrics.get("unchanged_table")),
        "invalid_patch": completed and bool(metrics.get("invalid_patch")),
        "validation_status": row.get("validation_status", "unexecuted"),
    }


def _summary(rows, kind):
    observed = [_observed(row) for row in rows]
    count = lambda key: sum(item[key] for item in observed)
    result = {
        "assigned": len(rows),
        "completed": count("completed"),
        "table_correct": count("table_correct"),
        "joint_correct": count("joint_correct"),
        "reference_proposal_correct": count("reference_proposal_correct"),
        "valid_result_table": count("valid_result_table"),
        "valid_but_wrong": count("valid_but_wrong"),
        "invalid_or_missing_result_table": count("invalid_or_missing_result_table"),
        "unexecuted_or_incomplete": count("unexecuted_or_incomplete"),
        "unchanged_table": count("unchanged_table"),
        "invalid_patch": count("invalid_patch"),
    }
    if kind == "correct_control":
        result.update(
            preserved=result["table_correct"],
            joint_preserved=result["joint_correct"],
            completed_preservation_failures=(result["valid_but_wrong"]
                                             + result["invalid_or_missing_result_table"]),
            assigned_without_correct_result=result["assigned"] - result["table_correct"],
        )
    return result


def _model_summary(analysis):
    rows = analysis["rows"]
    return {
        "assigned": len(rows),
        "conditions": {
            feedback: {
                representation: {
                    kind: _summary([
                        row for row in rows
                        if (row["feedback"], row["representation"], row["seed_kind"])
                        == (feedback, representation, kind)
                    ], kind)
                    for kind in _KINDS
                }
                for representation in _FORMATS
            }
            for feedback in _FEEDBACK
        },
        "resources": deepcopy(analysis["resources"]),
        "primary_patch_minus_rewrite": deepcopy(analysis.get("primary_patch_minus_rewrite", {})),
    }


def _paired_summary(records):
    completed = [row for row in records if row["luna6"]["completed"] and row["sol61"]["completed"]]
    result = {
        "assigned": len(records),
        "both_completed": len(completed),
        "incomplete_pairs": [row for row in records if row not in completed],
        "matched_trials": records,
    }
    for metric in ("table_correct", "joint_correct", "reference_proposal_correct"):
        result[metric] = {
            "luna_correct_sol_incorrect": [row for row in completed if row["luna6"][metric] and not row["sol61"][metric]],
            "sol_correct_luna_incorrect": [row for row in completed if row["sol61"][metric] and not row["luna6"][metric]],
            "both_correct": [row for row in completed if row["luna6"][metric] and row["sol61"][metric]],
            "both_incorrect": [row for row in completed if not row["luna6"][metric] and not row["sol61"][metric]],
        }
    result["both_unchanged_tables"] = [
        row for row in completed if row["luna6"]["unchanged_table"] and row["sol61"]["unchanged_table"]
    ]
    result["both_unchanged_wrong_tables"] = [
        row for row in result["both_unchanged_tables"]
        if row["seed_kind"] == "wrong"
        and not row["luna6"]["table_correct"] and not row["sol61"]["table_correct"]
    ]
    return result


def compare_analyses(luna_analysis, sol_analysis, sol_status):
    """Describe paired fixed assignments; leave score and historical files intact.

    ``models[tag].conditions[feedback][representation][seed_kind]`` contains
    counts over all assignments. ``paired_outcomes[kind][format][feedback]``
    retains trial-level outcomes in both discordance directions. Incomplete
    pairs remain assigned but are not mislabeled as observed semantic errors.
    The inherited Luna-only ``sol_reentry`` section is deliberately excluded.
    """
    if sol_status not in ("completed", "stopped"):
        raise ValueError("comparison requires a final Sol execution status")
    luna = _rows_by_id(luna_analysis)
    sol = _rows_by_id(sol_analysis)
    if list(luna) != list(sol):
        raise ValueError("models must have the same ordered assigned trials")
    records = []
    for trial_id, left in luna.items():
        right = sol[trial_id]
        if any(left.get(key) != right.get(key) for key in _ASSIGNMENT_KEYS):
            raise ValueError("paired assignment metadata differs")
        records.append({
            **{key: deepcopy(left[key]) for key in _ASSIGNMENT_KEYS if key in left},
            "luna6": _observed(left),
            "sol61": _observed(right),
        })
    if sol_status == "completed" and any(not row["sol61"]["completed"] for row in records):
        raise ValueError("completed Sol run contains incomplete assignments")
    return {
        "models": {
            "luna6": _model_summary(luna_analysis),
            "sol61": _model_summary(sol_analysis),
        },
        "sol_execution_status": sol_status,
        "paired_outcomes": {
            kind: {
                representation: {
                    feedback: _paired_summary([
                        row for row in records
                        if (row["seed_kind"], row["representation"], row["feedback"])
                        == (kind, representation, feedback)
                    ])
                    for feedback in _FEEDBACK
                }
                for representation in _FORMATS
            }
            for kind in _KINDS
        },
        "measurement": {
            "scores_recomputed_here": False,
            "correct_control_validity": "A completed output has a result table iff cell_outcomes is not None.",
            "invalid_atomic_patch_is_applied_corruption": False,
            "incomplete_pairs_in_observed_discordance": False,
            "paired_directions": "Discordances use completed replies only; assigned denominators and incomplete pairs remain explicit.",
            "units": "Two known rules, three selected patterns, three technical repeats; not 72 independent rules.",
            "historical_sol_reentry_reused": False,
            "statistical_significance_claimed": False,
            "overall_scientific_pass": None,
            "deployment_permission": False,
        },
    }
