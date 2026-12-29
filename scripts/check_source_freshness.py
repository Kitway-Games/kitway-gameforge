#!/usr/bin/env python3
"""Check docs/research/sources.json schema compliance and review due dates."""
from datetime import date
from pathlib import Path
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
REQUIRED = {"id", "title", "url", "publisher", "category", "reviewed_on", "next_review", "review_status"}

def check(ref_date: str | None = None) -> list[str]:
    today = date.fromisoformat(ref_date) if ref_date else date.today()
    data = json.loads((ROOT / "docs" / "research" / "sources.json").read_text(encoding="utf-8"))
    sources = data.get("sources", [])
    issues = []
    seen = set()
    for s in sources:
        missing = REQUIRED - set(s.keys())
        if missing:
            issues.append(f"Source {s.get('id')} missing {sorted(missing)}")
            continue
        if s["id"] in seen:
            issues.append(f"Duplicate source ID: {s['id']}")
        seen.add(s["id"])
        if not s["url"].startswith(("https://", "http://")):
            issues.append(f"Invalid URL on {s['id']}: {s['url']}")
        due = date.fromisoformat(s["next_review"])
        if due < today:
            issues.append(f"OVERDUE review ({s['next_review']}): {s['id']}")
    return issues

if __name__ == "__main__":
    errs = check()
    if errs:
        print("\n".join(errs))
        sys.exit(1)
    print("PASS: Research source registry valid and within review intervals")
