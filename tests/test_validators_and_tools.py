"""Unit and negative tests for Phase 11/12 validators, schema fixtures, and project/perf/release tools."""
from pathlib import Path
import json
import subprocess
import sys
import tempfile
import unittest
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SCRIPTS = ROOT / "scripts"
FIXTURES = ROOT / "tests" / "fixtures" / "schemas"


def run_py(script: str, *args: str) -> subprocess.CompletedProcess:
    return subprocess.run(
        [sys.executable, str(SCRIPTS / script), *args],
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=False,
    )


class TestValidatorsAndTools(unittest.TestCase):
    def test_schema_fixtures_positive_and_negative(self) -> None:
        pairs = [
            "skill-registry",
            "performance-report",
            "asset-manifest",
            "game-project",
            "deployment-manifest",
            "research-source",
        ]
        for name in pairs:
            schema = str(ROOT / "schemas" / f"{name}.schema.json")
            ok = run_py("validate_schemas.py", "--schema", schema, "--data", str(FIXTURES / f"{name}.valid.json"))
            self.assertEqual(ok.returncode, 0, msg=f"{name}.valid failed: {ok.stdout} {ok.stderr}")
            bad = run_py("validate_schemas.py", "--schema", schema, "--data", str(FIXTURES / f"{name}.invalid.json"))
            self.assertNotEqual(bad.returncode, 0, msg=f"{name}.invalid unexpectedly passed")

    def test_select_and_create_game_project(self) -> None:
        sel = run_py("select_project_template.py", "--genre", "parking", "--dimension", "3d", "--json")
        self.assertEqual(sel.returncode, 0, sel.stderr)
        data = json.loads(sel.stdout)
        self.assertEqual(data["template"], "babylon-parking-simulator")

        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "my-park-game"
            cr = run_py("create_game_project.py", "babylon-parking-simulator", str(out), "--slug", "my-park-game", "--title", "My Park Game", "--json")
            self.assertEqual(cr.returncode, 0, cr.stderr)
            insp = run_py("inspect_game_project.py", str(out), "--json")
            self.assertEqual(insp.returncode, 0, insp.stderr)
            self.assertTrue(json.loads(insp.stdout)["ok"])

            man = run_py("generate_game_manifest.py", str(out), "--json")
            self.assertEqual(man.returncode, 0, man.stderr)
            self.assertGreaterEqual(json.loads(man.stdout)["file_count"], 4)

            gates = run_py("check_release_gates.py", str(out), "--json")
            self.assertEqual(gates.returncode, 0, gates.stderr)
            gdata = json.loads(gates.stdout)
            self.assertEqual(gdata["overall_status"], "pending_manual_qa")

    def test_create_project_rejects_bad_slug(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            res = run_py("create_game_project.py", "canvas-arcade", str(Path(tmp) / "bad"), "--slug", "BAD SLUG", "--title", "Bad")
            self.assertNotEqual(res.returncode, 0)

    def test_frame_time_analysis_and_budget(self) -> None:
        good = str(FIXTURES / "performance-report.valid.json")
        ana = run_py("analyze_frame_times.py", good, "--json")
        self.assertEqual(ana.returncode, 0, ana.stderr)
        stats = json.loads(ana.stdout)
        self.assertEqual(stats["samples"], 5)
        self.assertGreater(stats["p95_ms"], 16.0)

        bad = str(FIXTURES / "performance-report.invalid.json")
        val_bad = run_py("validate_measurements.py", bad)
        self.assertNotEqual(val_bad.returncode, 0)

        with tempfile.TemporaryDirectory() as tmp:
            tight_budget = Path(tmp) / "budget.json"
            tight_budget.write_text(json.dumps({"max_p95_ms": 10.0}), encoding="utf-8")
            fail = run_py("check_performance_budget.py", good, str(tight_budget))
            self.assertNotEqual(fail.returncode, 0)

            loose_budget = Path(tmp) / "loose.json"
            loose_budget.write_text(json.dumps({"max_p95_ms": 20.0, "max_load_ms": 1000}), encoding="utf-8")
            ok = run_py("check_performance_budget.py", good, str(loose_budget))
            self.assertEqual(ok.returncode, 0, ok.stdout + ok.stderr)

    def test_asset_comparison_and_package_zip_validation(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            a = Path(tmp) / "a"
            b = Path(tmp) / "b"
            a.mkdir()
            b.mkdir()
            (a / "index.html").write_text("<html><script src='game.js'></script></html>", encoding="utf-8")
            (a / "game.js").write_text("console.log('ok');", encoding="utf-8")
            (b / "index.html").write_text("<html><script src='/abs.js'></script></html>", encoding="utf-8")
            (b / "game.js").write_text("console.log('ok' + 'x'*100);", encoding="utf-8")

            cmp_res = run_py("compare_asset_sizes.py", str(a), str(b), "--json")
            self.assertEqual(cmp_res.returncode, 0, cmp_res.stderr)
            self.assertGreater(json.loads(cmp_res.stdout)["delta_bytes"], 0)

            rel_bad = run_py("check_relative_paths.py", str(b))
            self.assertNotEqual(rel_bad.returncode, 0)

            good_zip = Path(tmp) / "good.zip"
            with zipfile.ZipFile(good_zip, "w") as zf:
                zf.writestr("index.html", "<html></html>")
            self.assertEqual(run_py("validate_game_package.py", str(good_zip)).returncode, 0)

            bad_zip = Path(tmp) / "bad.zip"
            with zipfile.ZipFile(bad_zip, "w") as zf:
                zf.writestr("../escape.txt", "nope")
            self.assertNotEqual(run_py("validate_game_package.py", str(bad_zip)).returncode, 0)


if __name__ == "__main__":
    unittest.main()
