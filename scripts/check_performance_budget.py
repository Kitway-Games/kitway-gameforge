#!/usr/bin/env python3
"""Check a measured performance JSON report against a budget JSON file."""
from pathlib import Path
import argparse
import json
import sys
from analyze_frame_times import analyze


def check_budget(report: dict, budget: dict) -> dict:
    stats = analyze(report.get("frame_ms", []))
    failures = []
    if "max_avg_ms" in budget and stats["avg_ms"] > budget["max_avg_ms"]:
        failures.append(f"avg_ms {stats['avg_ms']} > budget {budget['max_avg_ms']}")
    if "max_p95_ms" in budget and stats["p95_ms"] > budget["max_p95_ms"]:
        failures.append(f"p95_ms {stats['p95_ms']} > budget {budget['max_p95_ms']}")
    if "max_p99_ms" in budget and stats["p99_ms"] > budget["max_p99_ms"]:
        failures.append(f"p99_ms {stats['p99_ms']} > budget {budget['max_p99_ms']}")
    if "max_load_ms" in budget and isinstance(report.get("load_ms"), (int, float)) and report["load_ms"] > budget["max_load_ms"]:
        failures.append(f"load_ms {report['load_ms']} > budget {budget['max_load_ms']}")
    return {"ok": not failures, "stats": stats, "failures": failures}


def main() -> int:
    p = argparse.ArgumentParser(description="Validate performance measurements against budget thresholds")
    p.add_argument("report")
    p.add_argument("budget")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        r = json.loads(Path(args.report).read_text(encoding="utf-8"))
        b = json.loads(Path(args.budget).read_text(encoding="utf-8"))
        res = check_budget(r, b)
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print("PASS" if res["ok"] else "FAIL")
        for f in res["failures"]:
            print(f"  - {f}")
    return 0 if res["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
