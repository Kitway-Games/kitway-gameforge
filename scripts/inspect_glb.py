#!/usr/bin/env python3
"""Inspect binary glTF (.glb) header, chunks, and embedded JSON summary without external libs."""
from pathlib import Path
import argparse
import json
import struct
import sys

GLB_MAGIC = 0x46546C67
JSON_CHUNK = 0x4E4F534A
BIN_CHUNK = 0x004E4942


def inspect_glb(path: Path) -> dict:
    if not path.is_file():
        raise FileNotFoundError(f"GLB file not found: {path}")
    data = path.read_bytes()
    if len(data) < 20:
        raise ValueError("File too small to be a valid GLB header")
    magic, version, length = struct.unpack_from("<III", data, 0)
    if magic != GLB_MAGIC:
        raise ValueError(f"Invalid GLB magic: 0x{magic:08x}")
    if length != len(data):
        raise ValueError(f"GLB length mismatch: header={length}, actual={len(data)}")

    offset = 12
    chunks = []
    gltf_json = None
    while offset + 8 <= len(data):
        chunk_len, chunk_type = struct.unpack_from("<II", data, offset)
        offset += 8
        payload = data[offset:offset + chunk_len]
        if len(payload) != chunk_len:
            raise ValueError("Truncated GLB chunk payload")
        chunks.append({"type": "JSON" if chunk_type == JSON_CHUNK else ("BIN" if chunk_type == BIN_CHUNK else f"0x{chunk_type:08x}"), "bytes": chunk_len})
        if chunk_type == JSON_CHUNK:
            gltf_json = json.loads(payload.decode("utf-8"))
        offset += chunk_len

    summary = {
        "file": str(path),
        "version": version,
        "bytes": length,
        "chunks": chunks,
        "meshes": len(gltf_json.get("meshes", [])) if gltf_json else 0,
        "materials": len(gltf_json.get("materials", [])) if gltf_json else 0,
        "textures": len(gltf_json.get("textures", [])) if gltf_json else 0,
        "animations": len(gltf_json.get("animations", [])) if gltf_json else 0,
        "extensionsUsed": gltf_json.get("extensionsUsed", []) if gltf_json else [],
    }
    return summary


def main() -> int:
    p = argparse.ArgumentParser(description="Inspect a binary GLB file")
    p.add_argument("file")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        res = inspect_glb(Path(args.file))
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(f"GLB v{res['version']} | {res['bytes']} bytes | meshes={res['meshes']} materials={res['materials']} textures={res['textures']} animations={res['animations']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
