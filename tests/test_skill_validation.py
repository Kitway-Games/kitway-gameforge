import json, struct, sys, tempfile, unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))

from validate_skills import check_skill, validate, EXPECTED

class TestSkillValidation(unittest.TestCase):
    def test_all_75_canonical_skills_valid(self):
        self.assertEqual(len(EXPECTED), 75)
        self.assertEqual(validate(), [])

    def test_rejects_bad_name(self):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "wrong" / "SKILL.md"
            p.parent.mkdir()
            p.write_text("---\nname: Bad--Name\ndescription: demo\n---\nBody", encoding="utf-8")
            self.assertTrue(check_skill(p, Path(d))[1])

    def test_rejects_duplicate_yaml_key(self):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "a" / "SKILL.md"
            p.parent.mkdir()
            p.write_text("---\nname: a\nname: b\ndescription: demo\n---\nBody", encoding="utf-8")
            self.assertTrue(check_skill(p, Path(d))[1])

    def test_rejects_missing_frontmatter(self):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "SKILL.md"
            p.write_text("Plain text without frontmatter", encoding="utf-8")
            self.assertTrue(check_skill(p, Path(d))[1])
