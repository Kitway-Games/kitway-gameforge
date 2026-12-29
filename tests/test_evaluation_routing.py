import json, struct, sys, tempfile, unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))

from evaluate_routing import evaluate

class TestEvaluationRouting(unittest.TestCase):
    def test_accepts_exact_and_rejects_forbidden_oversampling(self):
        expected = {"GF-1": {"required": ["a"], "forbidden": ["b"]}}
        self.assertEqual(evaluate({"GF-1": ["a"]}, expected)["GF-1"]["status"], "PASS")
        self.assertEqual(evaluate({"GF-1": ["a", "b"]}, expected)["GF-1"]["status"], "FAIL")
        self.assertEqual(evaluate({}, expected)["GF-1"]["status"], "NOT VERIFIED")

    def test_cli_rejects_unrecognized_or_empty_routing_file(self):
        import subprocess
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text(json.dumps({"wrong_schema": []}), encoding="utf-8")
            r = subprocess.run([sys.executable, str(ROOT / "scripts" / "evaluate_routing.py"), str(bad)], capture_output=True, text=True)
            self.assertNotEqual(r.returncode, 0)
            self.assertIn("No matching scenario IDs", r.stdout)
