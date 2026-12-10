from copy import deepcopy
import importlib.util
import json
from pathlib import Path
import socket
import sys

import pytest


ROOT = Path(__file__).resolve().parents[1]


@pytest.fixture(scope="module")
def launcher():
    directory = ROOT / "scripts"
    spec = importlib.util.spec_from_file_location(
        "sol_patch_confirmation", directory / "run_gamespec_sol_patch_confirmation.py"
    )
    module = importlib.util.module_from_spec(spec)
    sys.path.insert(0, str(directory))
    try:
        spec.loader.exec_module(module)
    finally:
        sys.path.pop(0)
    return module


@pytest.fixture(autouse=True)
def offline(monkeypatch):
    def reject_network(*args, **kwargs):
        pytest.fail("Sol confirmation tests must not dispatch provider requests")

    monkeypatch.setattr(socket, "create_connection", reject_network)
    monkeypatch.setattr(socket.socket, "connect", reject_network)


@pytest.fixture
def paired_requests(launcher):
    luna_lock = ROOT / "configs" / "gamespec_patch_execution_lock_2026-11-06.json"
    return json.loads(luna_lock.read_text())["requests"], launcher.requests()


def test_all_scheduled_requests_preserve_luna_inputs_and_change_only_model_settings(
    launcher, paired_requests
):
    luna_requests, sol_requests = paired_requests
    assert len(luna_requests) == len(sol_requests) == 72
    launcher.validate_request_parity(luna_requests, sol_requests)

    manifest, bundle = launcher.package()
    assert manifest["model"]["model_id"] == "gpt-6.1-sol"
    assert manifest["model"]["maximum_input_tokens"] == 10_000
    assert manifest["model"]["maximum_output_tokens"] == 2_500
    assert [row["trial"] for row in sol_requests] == bundle["plan"]
    for luna, sol in zip(luna_requests, sol_requests):
        assert luna["trial"] == sol["trial"]
        assert [(msg["role"], msg["content"].encode("utf-8")) for msg in luna["messages"]] == [
            (msg["role"], msg["content"].encode("utf-8")) for msg in sol["messages"]
        ]
        assert luna["parameters"]["model"] == "gpt-6-luna"
        assert luna["parameters"]["temperature"] == 0
        assert luna["parameters"]["reasoning_effort"] == "none"
        assert sol["parameters"]["model"] == "gpt-6.1-sol"
        assert sol["parameters"]["reasoning_effort"] == "low"
        assert "temperature" not in sol["parameters"]
        assert sol["parameters"]["response_format"] == luna["parameters"]["response_format"]
        assert sol["parameters"]["max_completion_tokens"] == 2_500
        assert sol["parameters"]["store"] is False
        assert sol["parameters"]["service_tier"] == luna["parameters"]["service_tier"]


@pytest.mark.parametrize(
    "tamper",
    ["schedule_order", "missing_assignment", "changed_trial", "prior_table", "feedback",
     "schema", "temperature_null", "temperature_zero", "model", "effort", "token_cap", "store"],
)
def test_request_parity_rejects_protocol_changes(launcher, paired_requests, tamper):
    luna_requests, sol_requests = paired_requests
    changed = deepcopy(sol_requests)
    row = next(req for req in changed if req["trial"]["feedback"] == "local")
    params = row["parameters"]
    if tamper == "schedule_order":
        changed[0], changed[1] = changed[1], changed[0]
    elif tamper == "missing_assignment":
        changed.pop()
    elif tamper == "changed_trial":
        row["trial"]["trial_id"] += "-different"
    elif tamper == "prior_table":
        next(msg for msg in row["messages"] if msg["role"] == "assistant")["content"] += " "
    elif tamper == "feedback":
        user = next(msg for msg in row["messages"] if msg["role"] == "user")
        assert "FEEDBACK: " in user["content"]
        user["content"] = user["content"].replace("FEEDBACK: ", "FEEDBACK (modified): ", 1)
    elif tamper == "schema":
        params["response_format"]["json_schema"]["schema"]["additionalProperties"] = True
    elif tamper in {"temperature_null", "temperature_zero"}:
        params["temperature"] = None if tamper == "temperature_null" else 0
    elif tamper == "model":
        params["model"] = "gpt-6-luna"
    elif tamper == "effort":
        params["reasoning_effort"] = "none"
    elif tamper == "token_cap":
        params["max_completion_tokens"] += 1
    elif tamper == "store":
        params["store"] = True
    with pytest.raises(ValueError):
        launcher.validate_request_parity(luna_requests, changed)


def test_do_all_reference_roundtrips_offline(launcher, monkeypatch):
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    assert launcher.preflight()["reference_roundtrips"] == 72


def test_stopped_comparison_separates_invalid_corrupted_and_unexecuted_controls():
    from aip.benchmark.gamespec_sol_patch_reporting import compare_analyses

    group = {"feedback": "local", "representation": "patch", "seed_kind": "correct_control"}
    preserved = {"cell_outcomes": {"unchanged": 1}, "table_correct": True, "joint_correct": True}
    luna = [{**group, "trial_id": f"control-{index}", "status": "completed", "metrics": preserved}
            for index in range(4)]
    sol = deepcopy(luna)
    sol[1]["metrics"] = {"cell_outcomes": None, "invalid_patch": True}
    sol[2]["metrics"] = {"cell_outcomes": {"changed": 1}, "table_correct": False}
    sol[3].update(status="unexecuted", metrics=None)

    result = compare_analyses({"rows": luna, "resources": {}}, {"rows": sol, "resources": {}},
                              sol_status="stopped")
    control = result["models"]["sol61"]["conditions"]["local"]["patch"]["correct_control"]
    assert control["assigned"] == 4
    assert control["completed"] == 3
    assert control["preserved"] == 1
    assert control["invalid_or_missing_result_table"] == control["invalid_patch"] == 1
    assert control["valid_but_wrong"] == control["unexecuted_or_incomplete"] == 1
    assert control["completed_preservation_failures"] == 2

    pairs = result["paired_outcomes"]["correct_control"]["patch"]["local"]
    assert [row["trial_id"] for row in pairs["incomplete_pairs"]] == ["control-3"]
    discordant = pairs["table_correct"]["luna_correct_sol_incorrect"]
    assert [row["trial_id"] for row in discordant] == ["control-1", "control-2"]
