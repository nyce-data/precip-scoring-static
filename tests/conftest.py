"""Serve this repo with a plain file server, as GitHub Pages does (no server code, the site under a sub-path), and
point Playwright's base_url at docs/."""
import os
import socket
import subprocess
import sys
import time
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
DOCS = REPO / "docs"
# The main project: the score files' schemas (app/schema/) and the split command (backend/).
MAIN = REPO.parent / "precipitation_rstar_scoring"

# ~/.zshrc exports DYLD_LIBRARY_PATH, which breaks Playwright's Firefox ("Symbol not found: _PR_GMTParameters").
os.environ.pop("DYLD_LIBRARY_PATH", None)


@pytest.fixture(scope="session")
def browser_type_launch_args(browser_type_launch_args):
    return {**browser_type_launch_args, "timeout": 30_000}


def _free_port():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


@pytest.fixture(scope="session")
def base_url():
    if not (DOCS / "index.html").is_file():
        pytest.exit("docs/ is empty: run python3 tools/build_static.py first", returncode=4)
    port = _free_port()
    server = subprocess.Popen(
        [sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1", "--directory", str(REPO)],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    deadline = time.monotonic() + 10
    while True:
        try:
            with socket.create_connection(("127.0.0.1", port), timeout=0.2):
                break
        except OSError:
            if server.poll() is not None or time.monotonic() > deadline:
                server.kill()
                raise RuntimeError(f"File server on port {port} did not start")
            time.sleep(0.05)
    yield f"http://127.0.0.1:{port}/docs/"
    server.terminate()
    server.wait(timeout=5)
