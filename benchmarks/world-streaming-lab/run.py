#!/usr/bin/env python3
"""Runnable zero-dependency 3x3 world-streaming chunk lifecycle benchmark."""
from pathlib import Path
import argparse
import json
import sys


def simulate_walk(grid_size: int = 12, radius: int = 1) -> dict:
    loaded: set[tuple[int, int]] = set()
    loads = 0
    unloads = 0
    max_active = 0
    # Serpentine walk across the grid
    for y in range(grid_size):
        xs = range(grid_size) if y % 2 == 0 else range(grid_size - 1, -1, -1)
        for x in xs:
            desired = {
                (cx, cy)
                for cx in range(max(0, x - radius), min(grid_size, x + radius + 1))
                for cy in range(max(0, y - radius), min(grid_size, y + radius + 1))
            }
            for c in desired - loaded:
                loaded.add(c)
                loads += 1
            for c in list(loaded - desired):
                loaded.remove(c)
                unloads += 1
            max_active = max(max_active, len(loaded))
    # Final cleanup
    unloads += len(loaded)
    loaded.clear()
    return {
        "benchmark_id": "world-streaming-lab",
        "grid_size": grid_size,
        "radius": radius,
        "window_cap": (radius * 2 + 1) ** 2,
        "max_active_chunks": max_active,
        "total_loads": loads,
        "total_unloads": unloads,
        "leaked_chunks": len(loaded),
        "ok": max_active <= (radius * 2 + 1) ** 2 and loads == unloads,
        "hardware_baseline": False,
    }


def main() -> int:
    p = argparse.ArgumentParser(description="Simulate bounded 3x3 world chunk streaming")
    p.add_argument("--grid-size", type=int, default=12)
    p.add_argument("--radius", type=int, default=1)
    p.add_argument("--out", default=None)
    args = p.parse_args()

    res = simulate_walk(args.grid_size, args.radius)
    if args.out:
        out = Path(args.out)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(res, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(res, indent=2))
    return 0 if res["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
