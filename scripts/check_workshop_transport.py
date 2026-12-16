"""Check the official API path with no prompts, completions, or experimental inputs.

The only permitted calls are a model-list GET and an intentionally empty POST.
Keep log fields allowlisted. A CONNECT status belongs to the proxy, not the API.
"""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import re
import ssl
import time


BASE = "https://api.openai.com/v1"
EXPECTED_MODELS = {"gpt-6-luna", "gpt-6.1-sol"}


class ColdConnection(RuntimeError):
    """A previously warmed client would need a new connection."""


class Trace:
    def __init__(self, *, require_warm=False):
        self.require_warm = require_warm
        self.connected = self.tls = self.sent = False
        self.proxy_status = None
        self.phase = "start"

    def __call__(self, event, info):
        # httpcore sends the proxy CONNECT headers before starting TLS.
        if event == "connection.connect_tcp.started":
            self.connected = True
            self.phase = "connect"
            if self.require_warm:
                raise ColdConnection()
        elif event.endswith(".start_tls.started"):
            self.phase = "tls"
        elif event.endswith(".start_tls.complete"):
            self.tls = True
            self.phase = "ready"
        elif event == "http11.send_request_headers.started":
            if self.connected and not self.tls:
                self.phase = "tunnel"
            else:
                self.sent = True
                self.phase = "send_or_receive"
        elif event == "http11.receive_response_headers.complete" and self.phase == "tunnel":
            self.proxy_status = info["return_value"][1]

    def fields(self):
        return {"phase": self.phase, "new_tcp": self.connected, "tls_complete": self.tls,
                "origin_send_started": self.sent, "proxy_status": self.proxy_status}


def exception_chain(exc):
    chain = []
    while exc is not None and len(chain) < 6:
        code = getattr(exc, "errno", None)
        chain.append({"type": type(exc).__name__, "errno": code if type(code) is int else None})
        exc = exc.__cause__ or exc.__context__
    return chain


def check(client, key, operation, *, require_warm):
    if operation not in ("list", "empty"):
        raise ValueError("no other operation permitted")
    trace = Trace(require_warm=require_warm)
    start = time.monotonic()
    row = {"utc": datetime.now(timezone.utc).isoformat(), "operation": operation,
           "expected": False, "http": None}
    headers = {"Authorization": "Bearer " + key, "Content-Type": "application/json"}
    try:
        post = operation == "empty"
        response = client.request("POST" if post else "GET",
                                  BASE + ("/chat/completions" if post else "/models"),
                                  content=b"{}" if post else None, headers=headers,
                                  extensions={"trace": trace})
        row["http"] = response.status_code
        rid = response.headers.get("x-request-id", "")
        if re.fullmatch("req_[A-Za-z0-9_-]{1,100}", rid):
            row["request_id"] = rid
        body = response.json()
        if post:
            ok = row["http"] == 400 and body.get("error", {}).get("type") == "invalid_request_error"
        else:
            ok = row["http"] == 200 and EXPECTED_MODELS <= {x.get("id") for x in body["data"]}
        row["expected"] = ok and trace.sent and (not require_warm or not trace.connected)
    except Exception as exc:
        row["exceptions"] = exception_chain(exc)
    return {**row, **trace.fields(), "seconds": round(time.monotonic() - start, 3)}


def window(client, key, log, pause=time.sleep):
    # Only retry metadata when the origin request demonstrably never started.
    for attempt in range(3):
        first = check(client, key, "list", require_warm=False)
        log(first)
        if first["expected"]:
            break
        if (first["origin_send_started"] or first["http"] is not None
                or first["phase"] not in ("connect", "tunnel") or attempt == 2):
            return False
        pause(2 ** (attempt + 1))
    for operation in ("empty", "list", "empty"):
        pause(1)
        row = check(client, key, operation, require_warm=True)
        log(row)
        if not row["expected"]:
            return False
    return True


def main():
    import certifi
    import httpx
    from aip.benchmark.completion import load_dotenv_value

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    key = os.environ.get("OPENAI_API_KEY") or load_dotenv_value(
        Path(__file__).resolve().parents[1] / ".env", "OPENAI_API_KEY")
    if not key:
        raise SystemExit("missing credential")
    with args.output.open("x", encoding="utf-8") as out:
        results = []
        for session in range(3):
            rows = []

            def log(row):
                rows.append(row)
                print(json.dumps({"session": session, **row}), file=out, flush=True)

            with httpx.Client(verify=ssl.create_default_context(cafile=certifi.where()),
                              timeout=15, follow_redirects=False, http2=False,
                              limits=httpx.Limits(max_connections=1, max_keepalive_connections=1,
                                                  keepalive_expiry=30)) as client:
                results.append(window(client, key, log))
            print(f"session {session}: {len(rows)} checks, ready={results[-1]}", flush=True)
            if any(r["http"] is not None and not r["expected"] for r in rows):
                break
        if results != [True] * 3:
            raise SystemExit("Readiness check failed. Do not start a panel.")


if __name__ == "__main__":
    main()
