import copy
import importlib.util
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def _load_module(name: str, rel_path: str):
    spec = importlib.util.spec_from_file_location(name, ROOT / rel_path)
    mod = importlib.util.module_from_spec(spec)
    assert spec and spec.loader
    spec.loader.exec_module(mod)
    return mod


device_mod = _load_module(
    "validate_device_report",
    ".agents/skills/real-device-game-performance-testing/scripts/validate_device_report.py",
)
content_mod = _load_module(
    "validate_content_pack",
    ".agents/skills/data-driven-game-content-pipeline/scripts/validate_content_pack.py",
)


class TestAdvancedSkillValidators(unittest.TestCase):
    def test_device_report_template_valid(self):
        sample = json.loads(
            (ROOT / ".agents/skills/real-device-game-performance-testing/examples/benchmark-report-template.json").read_text(
                encoding="utf-8"
            )
        )
        self.assertEqual(device_mod.validate_report(sample), [])

    def test_device_report_rejects_emulation_claiming_physical_pass(self):
        sample = json.loads(
            (ROOT / ".agents/skills/real-device-game-performance-testing/examples/benchmark-report-template.json").read_text(
                encoding="utf-8"
            )
        )
        bad = copy.deepcopy(sample)
        bad["provenance"]["capture_mode"] = "emulation"
        bad["claims_physical_device_pass"] = True
        self.assertTrue(any("physical" in e.lower() for e in device_mod.validate_report(bad)))

    def test_device_report_rejects_contradictory_pass_over_p95_limit(self):
        sample = json.loads(
            (ROOT / ".agents/skills/real-device-game-performance-testing/examples/benchmark-report-template.json").read_text(
                encoding="utf-8"
            )
        )
        bad = copy.deepcopy(sample)
        bad["provenance"]["capture_mode"] = "physical"
        bad["provenance"]["acceptance_tier"] = "60fps"
        bad["device"]["device_name"] = "Test Phone"
        bad["device"]["os"] = "Android 15"
        bad["device"]["browser"] = "Chrome 131"
        bad["metrics"]["p50_frame_ms"] = 16.0
        bad["metrics"]["p95_frame_ms"] = 35.0
        bad["metrics"]["p99_frame_ms"] = 40.0
        bad["metrics"]["max_frame_ms"] = 55.0
        bad["verdict"] = "PASS"
        self.assertTrue(any("contradicts tier" in e for e in device_mod.validate_report(bad)))

    def test_content_pack_sample_valid(self):
        sample = json.loads(
            (ROOT / ".agents/skills/data-driven-game-content-pipeline/examples/game-content.sample.json").read_text(
                encoding="utf-8"
            )
        )
        self.assertEqual(content_mod.validate_content_pack(sample), [])

    def test_content_pack_rejects_duplicate_id_and_broken_ref_and_traversal(self):
        sample = json.loads(
            (ROOT / ".agents/skills/data-driven-game-content-pipeline/examples/game-content.sample.json").read_text(
                encoding="utf-8"
            )
        )
        bad = copy.deepcopy(sample)
        bad["vehicles"].append(copy.deepcopy(bad["vehicles"][0]))
        bad["vehicles"][0]["asset_path"] = "../secrets/car.glb"
        bad["missions"][0]["reward_id"] = "rew_nonexistent"
        errs = content_mod.validate_content_pack(bad)
        self.assertTrue(any("duplicate id" in e for e in errs))
        self.assertTrue(any("path traversal" in e for e in errs))
        self.assertTrue(any("unknown id 'rew_nonexistent'" in e for e in errs))

    def test_content_pack_rejects_unsupported_version_and_bad_bounds(self):
        sample = json.loads(
            (ROOT / ".agents/skills/data-driven-game-content-pipeline/examples/game-content.sample.json").read_text(
                encoding="utf-8"
            )
        )
        bad = copy.deepcopy(sample)
        bad["schema_version"] = 99
        bad["vehicles"][0]["max_speed_mps"] = -5
        errs = content_mod.validate_content_pack(bad)
        self.assertTrue(any("Unsupported schema_version" in e for e in errs))
        self.assertTrue(any("max_speed_mps" in e for e in errs))


if __name__ == "__main__":
    unittest.main()
