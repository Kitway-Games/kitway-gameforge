import json, struct, sys, tempfile, unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))

from zipfile import ZipFile
from package_game import package

class TestPackaging(unittest.TestCase):
    def test_packages_clean_build_and_rejects_forbidden(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            build = root / "dist"
            build.mkdir()
            (build / "index.html").write_text('<script src="./game.js"></script>', encoding="utf-8")
            (build / "game.js").write_text('console.log("ok")', encoding="utf-8")
            out_zip = root / "game.zip"
            res = package(build, out_zip)
            self.assertEqual(res["files"], 2)
            with ZipFile(out_zip) as zf:
                self.assertEqual(sorted(zf.namelist()), ["game.js", "index.html"])
            (build / "secret.key").write_text("nope", encoding="utf-8")
            with self.assertRaises(ValueError):
                package(build, root / "bad.zip")
