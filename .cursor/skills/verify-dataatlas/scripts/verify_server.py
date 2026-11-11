"""Start, check, and stop a local static server for the KnowTheShape prototype.

Evidence files are never deleted by stop.
"""
from __future__ import annotations

import argparse
import json
import os
import socket
import subprocess
import sys
import urllib.request
from pathlib import Path

SKILL_DIR = Path(__file__).resolve().parents[1]
REPO = SKILL_DIR.parents[2]
PROTOTYPE = REPO / "prototype"
RUN_DIR = SKILL_DIR / "run"
STATE = RUN_DIR / "state.json"
READY_TEXT = "Find the data your product needs."


def free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(("127.0.0.1", 0))
        return int(sock.getsockname()[1])


def load_state() -> dict:
    if not STATE.exists():
        raise SystemExit("no verification server state; run launch first")
    return json.loads(STATE.read_text(encoding="utf-8"))


def launch() -> None:
    if STATE.exists():
        raise SystemExit(f"state already exists at {STATE}; run stop before launch")
    if not (PROTOTYPE / "index.html").is_file():
        raise SystemExit(f"missing prototype: {PROTOTYPE / 'index.html'}")
    port = free_port()
    RUN_DIR.mkdir(parents=True, exist_ok=True)
    log_path = RUN_DIR / "server.log"
    log = open(log_path, "ab")
    flags = 0
    if os.name == "nt":
        flags = subprocess.CREATE_NEW_PROCESS_GROUP  # type: ignore[attr-defined]
    proc = subprocess.Popen(
        [sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1"],
        cwd=str(PROTOTYPE),
        stdout=log,
        stderr=log,
        creationflags=flags,
    )
    state = {"pid": proc.pid, "port": port, "url": f"http://127.0.0.1:{port}/"}
    STATE.write_text(json.dumps(state), encoding="utf-8")
    print(json.dumps(state))


def doctor() -> None:
    state = load_state()
    url = state["url"]
    try:
        with urllib.request.urlopen(url, timeout=5) as response:
            body = response.read(200_000).decode("utf-8", "replace")
            code = response.status
    except Exception as exc:
        raise SystemExit(f"doctor failed: {exc}") from exc
    if code != 200 or READY_TEXT not in body or 'id="query"' not in body or 'id="search"' not in body:
        raise SystemExit("doctor failed: page is up but is not the KnowTheShape prototype")
    print(json.dumps({"ok": True, "url": url, "pid": state["pid"], "ready": READY_TEXT}))


def stop() -> None:
    if not STATE.exists():
        print(json.dumps({"stopped": False, "reason": "no state"}))
        return
    state = json.loads(STATE.read_text(encoding="utf-8"))
    pid = int(state["pid"])
    if os.name == "nt":
        subprocess.run(["taskkill", "/PID", str(pid), "/T", "/F"], check=False, capture_output=True)
    else:
        try:
            os.kill(pid, 15)
        except OSError:
            pass
    STATE.unlink(missing_ok=True)
    print(json.dumps({"stopped": True, "pid": pid, "evidence_kept": str(SKILL_DIR / "evidence")}))


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("command", choices=["launch", "doctor", "stop"])
    args = parser.parse_args()
    {"launch": launch, "doctor": doctor, "stop": stop}[args.command]()


if __name__ == "__main__":
    main()
