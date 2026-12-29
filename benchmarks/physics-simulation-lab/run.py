#!/usr/bin/env python3
"""Runnable zero-dependency physics collision benchmark: naive O(n^2) vs spatial hash grid."""
from pathlib import Path
import argparse
import json
import random
import sys
import time


def make_bodies(count: int, seed: int = 42, world: float = 100.0, radius: float = 0.8) -> list[tuple[float, float, float]]:
    rng = random.Random(seed)
    return [(rng.uniform(0, world), rng.uniform(0, world), radius) for _ in range(count)]


def naive_pairs(bodies: list[tuple[float, float, float]]) -> int:
    hits = 0
    n = len(bodies)
    for i in range(n):
        x1, y1, r1 = bodies[i]
        for j in range(i + 1, n):
            x2, y2, r2 = bodies[j]
            dx, dy = x2 - x1, y2 - y1
            rs = r1 + r2
            if dx * dx + dy * dy <= rs * rs:
                hits += 1
    return hits


def spatial_hash_pairs(bodies: list[tuple[float, float, float]], cell_size: float = 2.0) -> int:
    grid: dict[tuple[int, int], list[int]] = {}
    hits = 0
    for idx, (x, y, _) in enumerate(bodies):
        key = (int(x // cell_size), int(y // cell_size))
        grid.setdefault(key, []).append(idx)
    for (cx, cy), idxs in grid.items():
        neighbors = []
        for ox in (0, 1):
            for oy in (-1, 0, 1):
                if ox == 0 and oy < 0:
                    continue
                other = grid.get((cx + ox, cy + oy))
                if other:
                    neighbors.append((ox == 0 and oy == 0, other))
        for same_cell, other in neighbors:
            for a_pos, i in enumerate(idxs):
                x1, y1, r1 = bodies[i]
                start = a_pos + 1 if same_cell else 0
                for j in other[start:]:
                    x2, y2, r2 = bodies[j]
                    dx, dy = x2 - x1, y2 - y1
                    rs = r1 + r2
                    if dx * dx + dy * dy <= rs * rs:
                        hits += 1
    return hits


def main() -> int:
    p = argparse.ArgumentParser(description="Run naive vs spatial-hash 2D broadphase collision benchmark")
    p.add_argument("--bodies", type=int, default=400)
    p.add_argument("--steps", type=int, default=5)
    p.add_argument("--out", default=None)
    args = p.parse_args()

    bodies = make_bodies(args.bodies)
    t0 = time.perf_counter()
    n_hits = sum(naive_pairs(bodies) for _ in range(args.steps))
    naive_ms = (time.perf_counter() - t0) * 1000.0

    t1 = time.perf_counter()
    s_hits = sum(spatial_hash_pairs(bodies) for _ in range(args.steps))
    grid_ms = (time.perf_counter() - t1) * 1000.0

    result = {
        "benchmark_id": "physics-simulation-lab",
        "bodies": args.bodies,
        "steps": args.steps,
        "naive_total_ms": round(naive_ms, 3),
        "spatial_hash_total_ms": round(grid_ms, 3),
        "speedup": round(naive_ms / grid_ms, 2) if grid_ms > 0 else None,
        "naive_pairs": n_hits,
        "spatial_hash_pairs": s_hits,
        "exact_match": n_hits == s_hits,
        "hardware_baseline": False,
    }
    if args.out:
        out = Path(args.out)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(result, indent=2))
    return 0 if result["exact_match"] else 1


if __name__ == "__main__":
    sys.exit(main())
