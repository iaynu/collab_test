"""프론트엔드-백엔드 통합 테스트.

1) 실제 백엔드 응답(TestClient)을 프론트 표시 로직 테스트에 넘긴다(ORDER_FIXTURE).
2) 실제 백엔드를 HTTP 서버로 띄우고(API_BASE), 프론트 API 클라이언트(web/src/api)가 직접 호출하게 한다.
   경로·쿼리 파라미터가 맞지 않으면 여기서 실패한다.
"""
import json
import os
import socket
import subprocess
import sys
import tempfile
import threading
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

import uvicorn  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402

from backend.app.main import app  # noqa: E402

client = TestClient(app)
fixture = {"detail": client.get("/orders/1").json(), "list": client.get("/orders").json()}
with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f:
    json.dump(fixture, f)

s = socket.socket()
s.bind(("127.0.0.1", 0))
port = s.getsockname()[1]
s.close()
server = uvicorn.Server(uvicorn.Config(app, host="127.0.0.1", port=port, log_level="error"))
threading.Thread(target=server.run, daemon=True).start()
deadline = time.time() + 10
while not server.started and time.time() < deadline:
    time.sleep(0.05)

env = dict(os.environ, ORDER_FIXTURE=f.name, API_BASE=f"http://127.0.0.1:{port}")
tests = sorted(str(p.relative_to(ROOT)) for p in (ROOT / "web/test").glob("*.test.mjs"))
proc = subprocess.run(["node", "--test", *tests], cwd=ROOT, env=env)
server.should_exit = True
sys.exit(proc.returncode)
