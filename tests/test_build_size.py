import json, struct, sys, tempfile, unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))

from analyze_build_size import analyze, to_markdown

class TestBuildSize(unittest.TestCase):
    def test_calculates_total_delta_and_oversized(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            build = root / "build"
            build.mkdir()
            (build / "game.js").write_bytes(b"123456")
            base = root / "base.json"
            base.write_text('{"total_bytes": 2, "files": [{"path": "game.js", "bytes": 2}]}', encoding="utf-8")
            res = analyze(build, str(base), 4)
            self.assertEqual(res["total_bytes"], 6)
            self.assertEqual(res["delta_bytes"], 4)
            self.assertEqual(len(res["oversized"]), 1)
            self.assertIn("game.js", to_markdown(res))

    def test_raises_for_missing_dir(self):
        with self.assertRaises(ValueError):
            analyze(ROOT / "definitely-nonexistent-build-dir")
