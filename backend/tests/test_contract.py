"""계약 테스트: 커밋된 openapi.json이 실제 앱과 일치하고, 응답이 계약을 따른다."""
import json
from pathlib import Path

from fastapi.testclient import TestClient

from backend.app.main import app

SPEC = json.loads((Path(__file__).parents[1] / "openapi.json").read_text(encoding="utf-8"))


def test_committed_spec_matches_app():
    assert app.openapi() == SPEC, "openapi.json이 오래됐다. python -m backend.export_openapi 실행"


def test_order_response_has_declared_fields():
    r = TestClient(app).get("/orders/1")
    assert r.status_code == 200
    schema = SPEC["components"]["schemas"]["Order"]
    for field in schema.get("required", []):
        assert field in r.json()
