import json, struct, sys, tempfile, unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))

from audit_game_assets import audit

class TestAssetAudit(unittest.TestCase):
    def test_detects_missing_absolute_and_external_refs(self):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d)
            (p / "index.html").write_text('<img src="missing.png"><img src="/abs.png"><script src="https://example.invalid/x.js"></script>', encoding="utf-8")
            res = audit(p)
            self.assertEqual(len(res["missing"]), 2)
            self.assertEqual(len(res["external"]), 1)

    def test_rejects_invalid_glb(self):
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / "bad.glb").write_bytes(b"not-a-glb")
            self.assertTrue(audit(d)["errors"])

    def test_reads_valid_glb_json_inventory(self):
        with tempfile.TemporaryDirectory() as d:
            payload = b'{"asset":{"version":"2.0"},"meshes":[{"primitives":[]}]}'
            payload += b" " * ((-len(payload)) % 4)
            data = struct.pack("<4sII", b"glTF", 2, 20 + len(payload))
            data += struct.pack("<II", len(payload), 0x4E4F534A) + payload
            (Path(d) / "ok.glb").write_bytes(data)
            res = audit(d)
            self.assertEqual(res["errors"], [])
            self.assertEqual(res["models"]["ok.glb"]["meshes"], 1)
