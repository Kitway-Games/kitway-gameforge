#!/usr/bin/env python3
"""Compare file sizes between baseline and candidate asset directories."""
from pathlib import Path
import argparse
import json
import sys


def folder_sizes(root: Path) -> dict[str, int]:
    if not root.is_dir():
        raise FileNotFoundError(f"Directory not found: {root}")
    return {
        p.relative_to(root).as_posix(): p.stat().st_size
        for p in sorted(root.rglob("*"))
        if p.is_file()
    }


def compare_sizes(baseline: Path, candidate: Path) -> dict:
    b = folder_sizes(baseline)
    c = folder_sizes(candidate)
    all_keys = sorted(set(b) | set(c))
    diffs = []
    for k in all_keys:
        bs, cs = b.get(k, 0), c.get(k, 0)
        diffs.append({
            "path": k,
            "baseline_bytes": bs,
            "candidate_bytes": cs,
            "delta_bytes": cs - bs,
            "status": "added" if k not in b else ("removed" if k not in c else ("changed" if bs != cs else "unchanged")),
        })
    b_total, c_total = sum(b.values()), sum(c.values())
    pct = ((c_total - b_total) / b_total * 100.0) if b_total else 0.0
    return {
        "baseline": str(baseline),
        "candidate": str(candidate),
        "baseline_total_bytes": b_total,
        "candidate_total_bytes": c_total,
        "delta_bytes": c_total - b_total,
        "delta_pct": round(pct, 2),
        "files": diffs,
    }


def main() -> int:
    p = argparse.ArgumentParser(description="Compare asset folder sizes")
    p.add_argument("baseline")
    p.add_argument("candidate")
    p.add_argument("--max-growth-pct", type=float, default=None, help="Fail if candidate grew more than this percent")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        res = compare_sizes(Path(args.baseline), Path(args.candidate))
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    failed = args.max_growth_pct is not None and res["delta_pct"] > args.max_growth_pct
    if args.json:
        print(json.dumps({**res, "ok": not failed}, indent=2))
    else:
        print(f"Baseline: {res['baseline_total_bytes']} B | Candidate: {res['candidate_total_bytes']} B | Delta: {res['delta_bytes']:+d} B ({res['delta_pct']:+.2f}%)")
        if failed:
            print(f"FAIL: Growth {res['delta_pct']:.2f}% exceeds limit {args.max_growth_pct:.2f}%", file=sys.stderr)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
