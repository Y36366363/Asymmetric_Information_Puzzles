"""Post-hoc decision example using every locally missed v9 development table."""

from collections import Counter
from hashlib import sha256
from itertools import product
import json

import audit_gamespec_local_checks as audit
from aip.benchmark.gamespec_attribution import replay
from aip.benchmark.gamespec_local_checks import check_local


def optimal(visible, relevant):
    """Enumerate the actions at bit 0 and bit 1. Mixtures cannot improve a linear score."""
    targets = (0, 1) if relevant else (0, 0)
    policies = [a for a in product((0, 1), repeat=2) if visible or a[0] == a[1]]
    scores = {a: sum(x == y for x, y in zip(a, targets)) / 2 for a in policies}
    value = max(scores.values())
    # A second calculation selects the most frequent correct action per observation.
    groups = [(0,), (1,)] if visible else [(0, 1)]
    hits = sum(max(Counter(targets[i] for i in group).values()) for group in groups)
    if hits / 2 != value:
        raise ValueError("policy and observation-class optima disagree")
    return value, {a for a in scores if scores[a] == value}


def compare(reference, candidate, relevant=True):
    intended, _ = optimal(reference, relevant)
    modeled, best = optimal(candidate, relevant)
    common, _ = optimal(reference and candidate, relevant)
    return {
        "reference_value": intended,
        "candidate_value": modeled,
        "best_value_playable_in_both": common,
        "candidate_optima_all_playable": all(reference or a[0] == a[1] for a in best),
        "reference_improvement_over_common": intended - common,
        "candidate_advantage_over_common": modeled - common,
    }


def project(reference, candidate):
    """Only player 0 acts. Other observations are held fixed across the two worlds."""
    if set(reference[0][0]) != set(candidate[0][0]):
        raise ValueError("first-stage discrepancy outside the probe")
    actual, proposed = set(reference[1][0]), set(candidate[1][0])
    changes = actual ^ proposed
    if len(changes) != 1:
        raise ValueError("expected one changed field for player 0 at the second decision")
    field = changes.pop()
    if field in reference[0][0]:
        raise ValueError("remembered field outside the probe")
    flags = field in actual, field in proposed
    return {
        "field": field, "reference_visible": flags[0], "candidate_visible": flags[1],
        "player_1_also_loses_field": field in reference[1][1] and field not in candidate[1][1],
        "guess_bit": compare(*flags), "constant_target_control": compare(*flags, relevant=False),
    }


def build():
    audit.validate()
    frozen = json.loads(audit.OUT.read_bytes())
    spec = json.loads((audit.ROOT / audit.SPEC).read_bytes())
    rows = []
    for tag, path in zip(("luna6", "sol61"), spec["inputs"]["raw_reports"], strict=True):
        content = (audit.ROOT / path).read_bytes()
        if sha256(content).hexdigest() != frozen["sha256"][path]:
            raise ValueError("archived model replies changed")
        manifest, bundle = audit.package(tag)
        archived = replay(manifest, bundle, json.loads(content))["rows"]
        for r in archived:
            if r["condition"] == "A":
                continue
            item = bundle["cases"][r["case_id"]]
            table = json.loads(r["raw_text"])["stage_table"]
            ev = r["evaluation"]
            local = check_local(tuple(item["case"]["fields"]), table=table, proposal=ev["proposal"])
            if ev["table_correct"] is False and local["status"] == "locally_consistent_unverified":
                rows.append({"model": tag, "trial_id": r["trial_id"], "case_id": r["case_id"],
                             **project(item["visibility_contexts"], table)})
    expected = Counter((r["model"], r["trial_id"]) for r in frozen["rows"]
                       if r["reference_table_correct"] is False
                       and r["local"]["status"] == "locally_consistent_unverified")
    if not expected or Counter((r["model"], r["trial_id"]) for r in rows) != expected:
        raise ValueError("selection differs from the archived local audit")
    return {
        "scope": "Post-hoc binary decision probe. Only visibility comes from the archived tables. "
                 "The fair prior and rewards are illustrative. Repeats share rules.",
        "audit_sha256": sha256(audit.OUT.read_bytes()).hexdigest(),
        "cases": dict(Counter(r["case_id"] for r in rows)),
        "rows": rows,
    }


if __name__ == "__main__":
    print(json.dumps(build(), indent=2, allow_nan=False))
