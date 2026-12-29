#!/usr/bin/env python3
"""Compare two measured performance report JSON files (baseline vs candidate)."""
from pathlib import Path
import argparse
import json
import sys
from analyze_frame_times import analyze


def compare(baseline_data: dict, candidate_data: dict) -> dict:
    b = analyze(baseline_data.get("frame_ms", []))
    c = analyze(candidate_data.get("frame_ms", []))
    p95_delta = round(c["p95_ms"] - b["p95_ms"], 3)
    p95_pct = round((p95_delta / b["p95_ms"]) * 100.0, 2) if b["p95_ms"] else 0.0
    avg_delta = round(c["avg_ms"] - b["avg_ms"], 3)
    return {
        "baseline": b,
        "candidate": c,
        "avg_delta_ms": avg_delta,
        "p95_delta_ms": p95_delta,
        "p95_delta_pct": p95_pct,
        "regressed_p95": p95_delta > 0,
    }


def main() -> int:
    p = argparse.ArgumentParser(description="Compare baseline vs candidate performance JSON")
    p.add_argument("baseline")
    p.add_argument("candidate")
    p.add_argument("--max-p95-regression-pct", type=float, default=None)
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        b = json.loads(Path(args.baseline).read_text(encoding="utf-8"))
        c = json.loads(Path(args.candidate).read_text(encoding="utf-8"))
        res = compare(b, c)
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    failed = args.max_p95_regression_pct is not None and res["p95_delta_pct"] > args.max_p95_regression_pct
    if args.json:
        print(json.dumps({**res, "ok": not failed}, indent=2))
    else:
        print(f"p95: {res['baseline']['p95_ms']}ms -> {res['candidate']['p95_ms']}ms ({res['p95_delta_ms']:+.3f}ms, {res['p95_delta_pct']:+.2f}%)")
        if failed:
            print(f"FAIL: p95 regression {res['p95_delta_pct']:.2f}% exceeds {args.max_p95_regression_pct:.2f}%", file=sys.stderr)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
