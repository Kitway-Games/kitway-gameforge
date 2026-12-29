#!/usr/bin/env python3
"""Runnable zero-dependency memory lifecycle benchmark verifying create/dispose balance."""
from pathlib import Path
import argparse
import json
import sys
import tracemalloc


class ResourcePool:
    def __init__(self) -> None:
        self.active: dict[int, bytearray] = {}
        self.next_id = 1
        self.created = 0
        self.disposed = 0

    def allocate(self, size: int) -> int:
        rid = self.next_id
        self.next_id += 1
        self.active[rid] = bytearray(size)
        self.created += 1
        return rid

    def dispose(self, rid: int) -> None:
        if rid in self.active:
            del self.active[rid]
            self.disposed += 1


def main() -> int:
    p = argparse.ArgumentParser(description="Verify repeated create/dispose cycles leave zero leaked handles")
    p.add_argument("--cycles", type=int, default=200)
    p.add_argument("--bytes-per-item", type=int, default=4096)
    p.add_argument("--out", default=None)
    args = p.parse_args()

    tracemalloc.start()
    start_cur, _ = tracemalloc.get_traced_memory()
    pool = ResourcePool()
    for _ in range(args.cycles):
        ids = [pool.allocate(args.bytes_per_item) for _ in range(16)]
        for rid in ids:
            pool.dispose(rid)
    end_cur, peak = tracemalloc.get_traced_memory()
    tracemalloc.stop()

    res = {
        "benchmark_id": "memory-lifecycle-lab",
        "cycles": args.cycles,
        "created": pool.created,
        "disposed": pool.disposed,
        "leaked_handles": len(pool.active),
        "delta_traced_bytes": end_cur - start_cur,
        "peak_traced_bytes": peak,
        "ok": len(pool.active) == 0,
        "hardware_baseline": False,
    }
    if args.out:
        out = Path(args.out)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(res, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(res, indent=2))
    return 0 if res["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
