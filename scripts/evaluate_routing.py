#!/usr/bin/env python3
"""Evaluate recorded skill routing selections for both required recall AND forbidden exclusion."""
from pathlib import Path
import argparse
import json
import sys

def evaluate(actual: dict, expected: dict) -> dict:
    if not isinstance(actual, dict):
        raise ValueError("Actual routing file must be a JSON object")
    results = {}
    for sid, spec in expected.items():
        if sid not in actual:
            results[sid] = {"status": "NOT VERIFIED"}
            continue
        chosen = actual[sid]
        if not isinstance(chosen, list) or not all(isinstance(x, str) for x in chosen):
            raise ValueError(f"Selection for {sid} must be a list of strings")
        chosen_set = set(chosen)
        missing = sorted(set(spec.get("required", [])) - chosen_set)
        forbidden = sorted(set(spec.get("forbidden", [])) & chosen_set)
        if not missing and not forbidden:
            results[sid] = {"status": "PASS"}
        else:
            results[sid] = {"status": "FAIL", "missing_required": missing, "activated_forbidden": forbidden}
    return results

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("actual")
    a = p.parse_args()
    root = Path(__file__).resolve().parents[1]
    expected = json.loads((root / "evals" / "expected-behaviors" / "routing.json").read_text(encoding="utf-8"))
    actual = json.loads(Path(a.actual).read_text(encoding="utf-8"))
    res = evaluate(actual, expected)
    counts = {"PASS": 0, "FAIL": 0, "NOT VERIFIED": 0}
    for v in res.values():
        counts[v["status"]] += 1
    evaluated = counts["PASS"] + counts["FAIL"]
    error = "No matching scenario IDs evaluated (check input format)" if evaluated == 0 else None
    payload = {"summary": counts, "failed": {k: v for k, v in res.items() if v["status"] == "FAIL"}}
    if error:
        payload["error"] = error
    print(json.dumps(payload, indent=2))
    sys.exit(0 if (counts["FAIL"] == 0 and evaluated > 0) else 1)
