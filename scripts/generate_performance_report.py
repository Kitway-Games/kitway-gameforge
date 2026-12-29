#!/usr/bin/env python3
"""Generate an honest Markdown performance report from real measured frame_ms samples."""
from pathlib import Path
import argparse
import json
import math
import statistics

def calculate(data: dict) -> dict:
    if not isinstance(data, dict):
        raise ValueError("Input must be a JSON object")
    for req in ("device", "browser", "conditions"):
        if not data.get(req):
            raise ValueError(f"Missing required field: {req}")
    frames = data.get("frame_ms", [])
    if not isinstance(frames, list) or not all(type(x) in (int, float) and math.isfinite(x) and x > 0 for x in frames):
        raise ValueError("frame_ms must contain only positive finite numbers")
    out = {k: v for k, v in data.items() if k != "frame_ms"}
    out["sample_count"] = len(frames)
    if frames:
        ordered = sorted(frames)
        n = len(ordered)
        pct = lambda p: round(ordered[min(n - 1, math.ceil(p * n) - 1)], 3)
        out.update({
            "fps": round(1000 * n / sum(frames), 2),
            "median_ms": round(statistics.median(frames), 3),
            "p90_ms": pct(0.90),
            "p95_ms": pct(0.95),
            "p99_ms": pct(0.99),
            "over_33_33_ms": sum(1 for x in frames if x > 1000 / 30),
            "sample_seconds": round(sum(frames) / 1000, 3)
        })
    return out

def render_report(data: dict) -> str:
    r = calculate(data)
    keys = (
        "device", "browser", "conditions", "build", "sample_count", "sample_seconds",
        "fps", "median_ms", "p90_ms", "p95_ms", "p99_ms", "over_33_33_ms",
        "load_ms", "playable_ms", "transfer_bytes", "initial_js_bytes",
        "long_tasks", "draw_calls", "triangles", "textures", "geometries",
        "memory_observations", "gpu_time_ms", "errors", "asset_failures"
    )
    lines = ["# Game Performance Report", ""]
    for k in keys:
        val = r.get(k)
        lines.append(f"- **{k}:** {val if val is not None else 'NOT VERIFIED'}")
    lines.extend(["", "## Findings"])
    if r["sample_count"]:
        lines.append("Calculated from supplied positive frame intervals.")
        if r["p95_ms"] > 1000 / 30:
            lines.append("Action: p95 frame time exceeds 33.33 ms (~30 FPS); inspect main-thread and GPU traces.")
        if r["sample_count"] < 120:
            lines.append("Caveat: Short sample (<120 frames); repeat with a longer active gameplay run.")
    else:
        lines.append("No frame samples supplied — no FPS or smoothness claim made.")
    if r.get("errors") or r.get("asset_failures"):
        lines.append("Action: Resolve recorded errors or asset failures before release.")
    lines.extend([
        "", "## Limitations",
        str(r.get("limitations", "No additional notes provided.")),
        "rAF intervals are not direct GPU execution timing.",
        "Repeat on target physical hardware under matched network and cache conditions."
    ])
    return "\n".join(lines) + "\n"

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("input")
    p.add_argument("--out")
    a = p.parse_args()
    try:
        data = json.loads(Path(a.input).read_text(encoding="utf-8"))
        md = render_report(data)
        if a.out:
            with Path(a.out).open("x", encoding="utf-8") as f:
                f.write(md)
        else:
            print(md, end="")
    except Exception as exc:
        p.error(str(exc))
