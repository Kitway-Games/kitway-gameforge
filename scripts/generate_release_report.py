#!/usr/bin/env python3
"""Generate a structured release-report JSON from automated gate evaluation."""
from pathlib import Path
import argparse
import json
import sys
from check_release_gates import evaluate_gates


def main() -> int:
    p = argparse.ArgumentParser(description="Generate a release report JSON for a game project")
    p.add_argument("folder")
    p.add_argument("--version", default="0.1.0")
    p.add_argument("--out", default=None)
    args = p.parse_args()

    try:
        gate_res = evaluate_gates(Path(args.folder))
        report = {
            "schema_version": 1,
            "project": Path(args.folder).name,
            "version": args.version,
            "overall_status": gate_res["overall_status"],
            "gates": gate_res["gates"],
            "approved_for_production": False,
        }
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    text = json.dumps(report, indent=2) + "\n"
    if args.out:
        out = Path(args.out)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(text, encoding="utf-8")
        print(f"Wrote {out} (overall_status={report['overall_status']})")
    else:
        print(text, end="")
    return 1 if report["overall_status"] == "blocked" else 0


if __name__ == "__main__":
    sys.exit(main())
