"""openapi.json을 앱 정의에서 다시 생성한다: python -m backend.export_openapi"""
import json
from pathlib import Path

from backend.app.main import app

if __name__ == "__main__":
    out = Path(__file__).parent / "openapi.json"
    out.write_text(json.dumps(app.openapi(), indent=2, sort_keys=True) + "\n", encoding="utf-8", newline="\n")
    print(f"wrote {out}")
