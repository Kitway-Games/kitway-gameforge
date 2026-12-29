#!/usr/bin/env python3
"""Generate original procedural glTF + SVG fixtures and measure exact file byte deltas."""
from pathlib import Path
import argparse
import base64
import json
import struct

def run(output_dir: str) -> dict:
    root = Path(output_dir)
    root.mkdir(parents=True, exist_ok=False)
    positions = struct.pack("<9f", -1, 0, 0, 1, 0, 0, 0, 1, 0)
    encoded = base64.b64encode(positions).decode("ascii")
    model = {
        "asset": {"version": "2.0", "generator": "Kitway GameForge"},
        "scene": 0,
        "scenes": [{"nodes": [0]}],
        "nodes": [{"mesh": 0}],
        "meshes": [{"primitives": [{"attributes": {"POSITION": 0}}]}],
        "buffers": [{"byteLength": 36, "uri": f"data:application/octet-stream;base64,{encoded}"}],
        "bufferViews": [{"buffer": 0, "byteLength": 36, "target": 34962}],
        "accessors": [{"bufferView": 0, "componentType": 5126, "count": 3, "type": "VEC3", "min": [-1, 0, 0], "max": [1, 1, 0]}]
    }
    svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#2dd4bf"/></svg>'
    report = {}
    for name, raw, opt in [
        ("triangle.gltf", json.dumps(model, indent=4), json.dumps(model, separators=(",", ":"))),
        ("marker.svg", svg.replace("><", ">\n    <"), svg)
    ]:
        row = {}
        for variant, text in (("raw", raw), ("optimized", opt)):
            dest = root / variant / name
            dest.parent.mkdir(exist_ok=True)
            dest.write_text(text, encoding="utf-8", newline="\n")
            row[f"{variant}_bytes"] = dest.stat().st_size
        row["difference_bytes"] = row["raw_bytes"] - row["optimized_bytes"]
        row["method"] = "Whitespace minification only (geometry unchanged)"
        report[name] = row
    report["limitations"] = [
        "Original procedural fixtures only.",
        "No Draco, Meshopt, or KTX2 texture encoding performed.",
        "No runtime FPS improvement inferred from byte count."
    ]
    (root / "comparison.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    return report

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("output", help="New output directory")
    args = p.parse_args()
    print(json.dumps(run(args.output), indent=2))
