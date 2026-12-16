import importlib
import json
from pathlib import Path
from types import SimpleNamespace

import pytest


@pytest.fixture
def transport(monkeypatch):
    monkeypatch.syspath_prepend(str(Path(__file__).resolve().parents[1] / "scripts"))
    return importlib.import_module("check_workshop_transport")


class FakeClient:
    def __init__(self, *steps):
        self.steps = iter(steps)
        self.calls = []

    def request(self, method, url, *, content, headers, extensions):
        trace = extensions["trace"]
        self.calls.append((method, url, content))
        step = next(self.steps)
        if step in ("proxy", "connect", "reconnect"):
            trace("connection.connect_tcp.started", {})
            trace("http11.send_request_headers.started", {})
            status = 400 if step == "proxy" else 200
            trace("http11.receive_response_headers.complete", {"return_value": (None, status)})
            if status == 400:
                raise OSError("secret token")
            trace("proxy.start_tls.started", {})
            trace("proxy.start_tls.complete", {})
        trace("http11.send_request_headers.started", {})
        if step == "disconnect":
            raise ConnectionResetError("secret token")
        if step == "unauthorized":
            return SimpleNamespace(status_code=401, headers={}, json=lambda: {})
        if method == "POST":
            return SimpleNamespace(status_code=400, headers={}, json=lambda: {
                "error": {"type": "invalid_request_error"}})
        return SimpleNamespace(status_code=200, headers={}, json=lambda: {
            "data": [{"id": "gpt-6-luna"}, {"id": "gpt-6.1-sol"}]})


def test_metadata_recovery_only_and_no_payload(transport):
    client = FakeClient("proxy", "connect", "warm", "warm", "warm")
    rows = []
    assert transport.window(client, "secret token", rows.append, lambda _: None)
    assert rows[0]["proxy_status"] == 400 and rows[0]["http"] is None
    assert not rows[0]["origin_send_started"]
    assert rows[2]["http"] == 400 and rows[2]["expected"]
    assert [c[2] for c in client.calls] == [None, None, b"{}", None, b"{}"]
    assert "secret token" not in json.dumps(rows)


@pytest.mark.parametrize("sequence", [("proxy",)*3, ("connect","reconnect"),
                                       ("disconnect",), ("unauthorized",)])
def test_fail_closed(transport, sequence):
    client = FakeClient(*sequence)
    rows = []
    assert not transport.window(client, "secret token", rows.append, lambda _: None)
    assert len(client.calls) == len(sequence)
    assert not rows[-1]["expected"]
    assert "secret token" not in json.dumps(rows)


def test_unsupported_request_never_sent(transport):
    client = FakeClient()
    with pytest.raises(ValueError):
        transport.check(client, "secret token", "generate", require_warm=False)
    assert not client.calls
