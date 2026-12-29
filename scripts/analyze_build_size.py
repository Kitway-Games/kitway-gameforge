#!/usr/bin/env python3
"""Generate JSON + Markdown build size report with optional baseline delta comparison."""
from pathlib import Path
import argparse
import json
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from audit_game_assets import audit

def analyze(folder: str | Path, baseline: str | None = None, limit: int = 5 * 1024 * 1024) -> dict:
    report = audit(folder, limit)
    if baseline is not None:
        old = json.loads(Path(baseline).read_text(encoding="utf-8"))
        if type(old.get("total_bytes")) is not int or old["total_bytes"] < 0:
            raise ValueError("Baseline JSON requires non-negative integer total_bytes")
        report["delta_bytes"] = report["total_bytes"] - old["total_bytes"]
        prev = {x["path"]: x["bytes"] for x in old.get("files", [])}
        curr = {x["path"]: x["bytes"] for x in report["files"]}
        report["file_deltas"] = {
            name: curr.get(name, 0) - prev.get(name, 0)
            for name in sorted(set(curr) | set(prev))
            if curr.get(name, 0) != prev.get(name, 0)
        }
    return report

def to_markdown(r: dict) -> str:
    lines = [
        "# Build Size Report", "",
        f"- **Total bytes (on disk):** {r['total_bytes']}",
        f"- **File count:** {r['file_count']}",
        f"- **Delta vs baseline:** {r.get('delta_bytes', 'No baseline')}",
        f"- **Oversized files:** {len(r['oversized'])}", "",
        "| File | Bytes |", "|---|---:|"
    ]
    for item in r["files"]:
        lines.append(f"| `{item['path']}` | {item['bytes']} |")
    lines.extend(["", "Note: Byte totals reflect uncompressed files on disk, not HTTP compressed transfer sizes."])
    return "\n".join(lines) + "\n"

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("folder")
    p.add_argument("--out", required=True)
    p.add_argument("--baseline")
    p.add_argument("--limit", type=int, default=5 * 1024 * 1024)
    a = p.parse_args()
    try:
        out = Path(a.out).resolve()
        if out.is_relative_to(Path(a.folder).resolve()):
            raise ValueError("Write reports outside the scanned build folder")
        res = analyze(a.folder, a.baseline, a.limit)
        out.mkdir(parents=True, exist_ok=False)
        (out / "size.json").write_text(json.dumps(res, indent=2), encoding="utf-8")
        (out / "size.md").write_text(to_markdown(res), encoding="utf-8")
        print(f"Wrote {out / 'size.json'} and {out / 'size.md'}")
    except Exception as exc:
        p.error(str(exc))
