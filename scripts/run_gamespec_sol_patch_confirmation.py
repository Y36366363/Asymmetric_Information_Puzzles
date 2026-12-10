#!/usr/bin/env python3
"""Freeze, dispatch once, and replay the matched Sol confirmation."""
from __future__ import annotations

import argparse
from copy import deepcopy
from hashlib import sha256
import json
import os
from pathlib import Path
import subprocess

from aip.benchmark.completion import load_dotenv_value
from aip.benchmark.gamespec_attribution import derive_proposal
from aip.benchmark.gamespec_cell_audit import difference_patch
from aip.benchmark.gamespec_patch_diagnostic import (
    PatchClient, PatchRunner, evaluate, input_table, messages_for, parameters, replay,
)
from aip.benchmark.gamespec_smoke import digest, write_json
from aip.benchmark.gamespec_sol_patch_reporting import compare_analyses
from replay_gamespec_patch_portable import verify as verify_luna
from run_gamespec_feedback_repair import (
    package as feedback_package, preserve_json, validate as validate_feedback,
)
from run_gamespec_patch_diagnostic import (
    LOCK as LUNA_LOCK, OUT as LUNA_OUT, ROOT, SOURCES as LUNA_SOURCES,
    package as luna_package, runtime_dependencies,
)


SPEC = "configs/gamespec_sol_patch_confirmation_2026-12-10.json"
LOCK = "configs/gamespec_sol_patch_confirmation_lock_2026-12-10.json"
OUT = ROOT / "research/results/gamespec_sol_patch_confirmation_2026-12-10"
MODEL_ID = "gpt-6.1-sol"
RUN_COUNT = 72
LAUNCHER = "scripts/run_gamespec_sol_patch_confirmation.py"
REPORTER = "src/aip/benchmark/gamespec_sol_patch_reporting.py"


def _read(path: Path) -> dict:
    return json.loads(path.read_bytes())


def _sha(path: str) -> str:
    return sha256((ROOT / path).read_bytes()).hexdigest()


def _spec() -> dict:
    spec = _read(ROOT / SPEC)
    if any(_sha(path) != checksum for path, checksum in spec["sources_sha256"].items()):
        raise ValueError("historical evidence differs from the Sol preregistration")
    previous = _read(ROOT / spec["trigger"]["artifact"])
    trigger = previous["analysis"]["sol_reentry"]
    if not (
        previous["status"] == "completed"
        and previous["actual_generation_calls"] == RUN_COUNT
        and previous["all_offline_rescores_agree"]
        and trigger["eligible"] and trigger["triggered"]
        and trigger["patch_wrong_table_correct"] == spec["trigger"]["luna_patch_repairs"]
        and trigger["patch_wrong_assigned"] == spec["trigger"]["luna_patch_wrong_assigned"]
        and trigger["correct_proposal_wrong_table_failures"]
        == spec["trigger"]["luna_patch_failures_with_reference_correct_proposals"]
    ):
        raise ValueError("frozen Luna result does not qualify for the Sol confirmation")
    return spec


def package() -> tuple[dict, dict]:
    spec = _spec()
    manifest, bundle = luna_package()
    old_sol, _ = feedback_package("sol61")
    manifest["model"] = deepcopy(old_sol["model"])
    manifest["gates"] = deepcopy(old_sol["gates"])
    manifest["sol_confirmation"] = spec
    manifest["manifest_id"] = spec["experiment_id"] + ":" + MODEL_ID
    bundle["manifest_sha256"] = digest(manifest)
    model = manifest["model"]
    requested_model = spec["model"]
    if (
        any(model[key] != requested_model[key] for key in requested_model
            if key not in ("base_url", "omit_temperature"))
        or model["model_id"] != MODEL_ID
        or model["temperature"] is not None
        or not requested_model["omit_temperature"]
    ):
        raise ValueError("historical Sol settings disagree with the preregistration")
    cost_protection = spec["run_policy"]["cost_protection"]
    if (
        model["input_usd_per_million"] != cost_protection["estimated_input_usd_per_million"]
        or model["output_usd_per_million"] != cost_protection["estimated_output_usd_per_million"]
        or any(manifest["gates"][key] != cost_protection[key]
               for key in ("maximum_call_usd", "maximum_total_usd"))
    ):
        raise ValueError("Sol accounting bounds disagree with the preregistration")
    return manifest, bundle


def validate_request_parity(luna_requests: list, sol_requests: list) -> None:
    if len(luna_requests) != RUN_COUNT or len(sol_requests) != RUN_COUNT:
        raise ValueError("exactly 72 matched requests are required")
    for luna, sol in zip(luna_requests, sol_requests, strict=True):
        expected = deepcopy(luna)
        transport = expected["parameters"]
        if (
            transport["model"] != "gpt-6-luna"
            or transport["reasoning_effort"] != "none"
            or transport["temperature"] != 0
        ):
            raise ValueError("invalid baseline transport settings")
        transport.update(model=MODEL_ID, reasoning_effort="low")
        del transport["temperature"]
        if digest(expected) != digest(sol):
            raise ValueError(f"request differs from Luna outside allowed model settings: {luna['trial']['trial_id']}")


def requests() -> list[dict]:
    manifest, bundle = package()
    return [
        {"trial": trial, "messages": messages_for(manifest, bundle, trial),
         "parameters": parameters(manifest, bundle, trial)}
        for trial in bundle["plan"]
    ]


def preflight() -> dict:
    historical = verify_luna()
    validate_feedback()
    manifest, bundle = package()
    resolved = requests()
    validate_request_parity(_read(ROOT / LUNA_LOCK)["requests"], resolved)
    model = manifest["model"]
    for request in resolved:
        trial = request["trial"]
        item = bundle["cases"][trial["case_id"]]
        table = item["visibility_contexts"]
        fields = tuple(item["case"]["fields"])
        payload = {"proposal": derive_proposal(table, fields)}
        if trial["representation"] == "patch":
            payload["edits"] = difference_patch(input_table(bundle, trial), table, fields)
        else:
            payload["stage_table"] = table
        result = evaluate(json.dumps(payload), manifest, bundle, trial)
        if not result["metrics"]["joint_correct"]:
            raise ValueError("reference roundtrip failed")
        estimate = sum(len(msg["content"].encode()) + 10 for msg in request["messages"]) + 32
        if estimate > model["maximum_input_tokens"]:
            raise ValueError("input bound exceeded")
    reserve = (
        model["maximum_input_tokens"] * model["input_usd_per_million"]
        + model["maximum_output_tokens"] * model["output_usd_per_million"]
    ) / 1e6
    if reserve > manifest["gates"]["maximum_call_usd"] or reserve * RUN_COUNT > manifest["gates"]["maximum_total_usd"]:
        raise ValueError("anomaly protection blocks the schedule")
    return {
        "reference_roundtrips": RUN_COUNT,
        "matched_requests": RUN_COUNT,
        "historical_luna_replay_agrees": historical["raw_rescoring_agrees"],
        "maximum_reserved_usd_per_attempt": reserve,
        "maximum_reserved_usd_schedule": reserve * RUN_COUNT,
        "model_calls_executed": 0,
    }


def _hashes() -> dict:
    files = {*LUNA_SOURCES, *(_spec()["sources_sha256"]), SPEC, LAUNCHER, REPORTER,
             "scripts/replay_gamespec_patch_portable.py", "tests/test_gamespec_sol_patch_confirmation.py"}
    return {path: _sha(path) for path in sorted(files)}


def _git(*args: str) -> bytes:
    return subprocess.check_output(["git", *args], cwd=ROOT)


def _require_committed(path: str, revision: str = "HEAD") -> None:
    try:
        tracked = _git("show", f"{revision}:{path}")
    except subprocess.CalledProcessError as error:
        raise ValueError(f"commit the frozen file before continuing: {path}") from error
    if tracked != (ROOT / path).read_bytes():
        raise ValueError(f"uncommitted changes to a frozen file: {path}")


def prepare() -> None:
    if (ROOT / LOCK).exists() or OUT.exists():
        raise FileExistsError("Sol confirmation is already frozen or dispatched")
    preregistration = _git("log", "-1", "--format=%H", "--", SPEC).decode().strip()
    if not preregistration:
        raise ValueError("commit the Sol preregistration first")
    _require_committed(SPEC, preregistration)
    manifest, bundle = package()
    resolved = requests()
    write_json(ROOT / LOCK, {
        "schema_version": "aip-gamespec-sol-patch-request-lock-v1",
        "preregistration_commit": preregistration,
        "sha256": _hashes(),
        "requests": resolved,
        "requests_sha256": digest(resolved),
        "manifest_sha256": digest(manifest),
        "bundle_sha256": digest(bundle),
        "runtime_dependencies": runtime_dependencies(),
        "preflight": preflight(),
        "generation_calls_executed": 0,
    })


def validate(*, dispatch: bool = False) -> dict:
    lock = _read(ROOT / LOCK)
    manifest, bundle = package()
    resolved = requests()
    validate_request_parity(_read(ROOT / LUNA_LOCK)["requests"], resolved)
    if (
        _hashes() != lock["sha256"] or digest(resolved) != lock["requests_sha256"]
        or digest(lock["requests"]) != lock["requests_sha256"]
        or digest(manifest) != lock["manifest_sha256"] or digest(bundle) != lock["bundle_sha256"]
    ):
        raise ValueError("Sol source, bundle, or request lock changed")
    if dispatch:
        _require_committed(SPEC, lock["preregistration_commit"])
        for path in (*lock["sha256"], LOCK):
            _require_committed(path)
        if runtime_dependencies() != lock["runtime_dependencies"]:
            raise ValueError("Sol dispatch runtime dependency lock changed")
    return lock


def compare() -> dict:
    validate()
    verify_luna()
    manifest, bundle = package()
    raw_path = OUT / "sol61.json"
    raw = _read(raw_path)
    if raw["status"] not in ("completed", "stopped"):
        raise ValueError("run is still active or interrupted; preserve the journal")
    rescored = replay(manifest, bundle, raw)
    preserve_json(OUT / "sol61_rescored.json", rescored)
    luna = _read(LUNA_OUT / "comparison.json")
    model_comparison = compare_analyses(luna["analysis"], rescored["analysis"], raw["status"])
    result = {
        "schema_version": "aip-gamespec-sol-patch-confirmation-result-v1",
        "status": raw["status"],
        "stop_reason": raw["stop_reason"],
        "assigned": RUN_COUNT,
        "actual_sol_attempts": len(raw["attempts"]),
        "completed_sol_assignments": sum(trial["status"] == "completed" for trial in raw["trials"]),
        "all_offline_rescores_agree": True,
        "matched_requests_verified": RUN_COUNT,
        "luna_trigger": luna["analysis"]["sol_reentry"],
        "historical_analyzer_trigger_scope": "Luna only. The inherited field in the raw Sol analysis has no re-entry authority.",
        "model_comparison": model_comparison,
        "old_scores_changed": False,
        "formal_trial_started": False,
        "runtime_epsilon_gto_allowed": False,
        "adaptive_opponent_line_released": False,
        "sha256": {path: _sha(path) for path in (SPEC, LOCK, str(raw_path.relative_to(ROOT)),
                    str((OUT / "sol61_rescored.json").relative_to(ROOT)))},
    }
    preserve_json(OUT / "comparison.json", result)
    return result


def run_once() -> dict:
    validate(dispatch=True)
    if OUT.exists():
        raise FileExistsError("preserve the existing Sol execution; no resume or replacement")
    key = os.environ.get("OPENAI_API_KEY") or load_dotenv_value(ROOT / ".env", "OPENAI_API_KEY")
    if not key:
        raise RuntimeError("API credential unavailable")
    from openai import OpenAI

    manifest, bundle = package()
    model = manifest["sol_confirmation"]["model"]
    with OpenAI(api_key=key, base_url=model["base_url"], timeout=model["timeout_seconds"],
                max_retries=model["automatic_retries"]) as sdk:
        OUT.mkdir(exist_ok=False)
        client = PatchClient(sdk)
        runner = PatchRunner(manifest, bundle, client, OUT / "sol61.json",
                             lambda text: len(text.encode()), halt_path=OUT / "oracle_stop.json")
        runner.report["experiment_id"] = manifest["sol_confirmation"]["experiment_id"]
        runner.report["legacy_sol_reentry_scope"] = "Luna only; no re-entry authority for Sol replies"
        client.runner = runner
        return runner.run()


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=("prepare", "check", "run", "compare"))
    mode = parser.parse_args().mode
    if mode == "prepare":
        prepare()
        print("Frozen 72 matched Sol requests. Commit the implementation and lock before dispatch.")
    elif mode == "check":
        validate(dispatch=True)
        print("Committed Sol request, dependency, and source locks agree. No provider calls.")
    elif mode == "run":
        report = run_once()
        print(json.dumps({
            "status": report["status"], "stop_reason": report["stop_reason"],
            "resources": report["analysis"]["resources"],
        }))
        return 0 if report["status"] == "completed" else 1
    else:
        result = compare()
        print(json.dumps({key: result[key] for key in (
            "status", "actual_sol_attempts", "completed_sol_assignments", "all_offline_rescores_agree",
        )}))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
