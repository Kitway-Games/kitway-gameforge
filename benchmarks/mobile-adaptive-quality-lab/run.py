#!/usr/bin/env python3
"""Runnable zero-dependency mobile adaptive quality tier hysteresis lab."""
from pathlib import Path
import argparse
import json
import sys

TIERS = ["low", "medium", "high"]


def run_hysteresis(frame_series_ms: list[float], cooldown_frames: int = 4) -> dict:
    tier_idx = 2  # start high
    cooldown = 0
    switches = []
    for i, ms in enumerate(frame_series_ms):
        if cooldown > 0:
            cooldown -= 1
            continue
        if ms > 22.0 and tier_idx > 0:
            tier_idx -= 1
            cooldown = cooldown_frames
            switches.append({"frame": i, "ms": ms, "new_tier": TIERS[tier_idx], "reason": "frame_spike"})
        elif ms < 14.0 and tier_idx < len(TIERS) - 1:
            tier_idx += 1
            cooldown = cooldown_frames
            switches.append({"frame": i, "ms": ms, "new_tier": TIERS[tier_idx], "reason": "headroom"})
    return {
        "benchmark_id": "mobile-adaptive-quality-lab",
        "synthetic_frames": len(frame_series_ms),
        "cooldown_frames": cooldown_frames,
        "final_tier": TIERS[tier_idx],
        "switch_count": len(switches),
        "switches": switches,
        "ok": len(switches) < len(frame_series_ms) // 3,
        "hardware_baseline": False,
    }


def main() -> int:
    p = argparse.ArgumentParser(description="Verify adaptive quality tier switching with hysteresis cooldown")
    p.add_argument("--out", default=None)
    args = p.parse_args()

    # Deterministic synthetic stress trace (NOT a real device recording)
    trace = [16.2] * 6 + [26.0, 25.0, 27.0, 24.5, 25.0, 26.0] + [12.0] * 12 + [16.5] * 6
    res = run_hysteresis(trace)
    if args.out:
        out = Path(args.out)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(res, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(res, indent=2))
    return 0 if res["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
