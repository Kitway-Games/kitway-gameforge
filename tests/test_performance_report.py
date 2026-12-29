import json, struct, sys, tempfile, unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))

from generate_performance_report import calculate, render_report

class TestPerformanceReport(unittest.TestCase):
    def base(self):
        return {"device": "unit-fixture", "browser": "test", "conditions": "math only"}

    def test_calculates_percentiles(self):
        d = self.base()
        d["frame_ms"] = [10, 20, 30, 40]
        res = calculate(d)
        self.assertEqual(res["median_ms"], 25)
        self.assertEqual(res["p95_ms"], 40)
        self.assertEqual(res["fps"], 40)
        self.assertEqual(res["over_33_33_ms"], 1)

    def test_discloses_unverified_when_empty(self):
        md = render_report(self.base())
        self.assertIn("NOT VERIFIED", md)
        self.assertNotIn("fps", calculate(self.base()))

    def test_rejects_zero_frame_interval(self):
        d = self.base()
        d["frame_ms"] = [0]
        with self.assertRaises(ValueError):
            calculate(d)
