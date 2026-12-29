#!/usr/bin/env python3
"""Analyze frame time series JSON and report real descriptive statistics without fabricated defaults."""
from pathlib import Path
import argparse
import json
import math
import sys


def percentile(sorted_vals: list[float], p: float) -> float:
    if not sorted_vals:
        raise ValueError("Cannot compute percentile of empty list")
    k = (len(sorted_vals) - 1) * (p / 100.0)
    f = math.floor(k)
    c = math.ceil(k)
    if f == c:
        return sorted_vals[int(k)]
    return sorted_vals[f] + (sorted_vals[c] - sorted_vals[f]) * (k - f)


def analyze(frame_ms: list[float]) -> dict:
    if not frame_ms or not all(isinstance(v, (int, float)) and not isinstance(v, bool) and v > 0 for v in frame_ms):
        raise ValueError("frame_ms must be a non-empty list of positive numbers")
    s = sorted(float(v) for v in frame_ms)
    avg = sum(s) / len(s)
    return {
        "samples": len(s),
        "min_ms": round(s[0], 3),
        "median_ms": round(percentile(s, 50), 3),
        "avg_ms": round(avg, 3),
        "p95_ms": round(percentile(s, 95), 3),
        "p99_ms": round(percentile(s, 99), 3),
        "max_ms": round(s[-1], 3),
        "effective_avg_fps": round(1000.0 / avg, 2),
        "effective_p95_fps": round(1000.0 / percentile(s, 95), 2),
        "over_16_7ms_count": sum(1 for v in s if v > 16.67),
        "over_33_3ms_count": sum(1 for v in s if v > 33.33),
    }


def main() -> int:
    p = argparse.ArgumentParser(description="Analyze measured frame_ms samples from JSON")
    p.add_argument("input", help="JSON file with a positive numeric frame_ms array")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        stats = analyze(data.get("frame_ms", []))
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if args.json:
        print(json.dumps(stats, indent=2))
    else:
        print(f"Samples: {stats['samples']} | avg={stats['avg_ms']}ms ({stats['effective_avg_fps']} fps) | p95={stats['p95_ms']}ms | p99={stats['p99_ms']}ms | max={stats['max_ms']}ms")
    return 0


if __name__ == "__main__":
    sys.exit(main())
