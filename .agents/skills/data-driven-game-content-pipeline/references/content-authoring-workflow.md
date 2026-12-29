# Content Authoring Workflow

Keep content iteration fast and error-proof without prematurely building expensive bespoke editors.

## Recommended Low-Friction Loop

1. **Start from Templates:** Keep minimal copyable starter entries for each entity type (vehicle, mission, puzzle level, enemy, reward) with realistic default bounds and comments in an adjacent doc.
2. **Edit Structured Data:** Modify JSON or typed `.ts` data modules under version control so diffs, code reviews, and rollbacks stay transparent.
3. **Run Batch Validation:** Execute `scripts/validate_content_pack.py` (or project CI check) after edits to catch typos, duplicates, bad asset paths, and broken foreign keys in milliseconds.
4. **Live Preview in Game:** Support a URL query param (e.g., `?level=lvl_grid_01` or `?mission=mis_delivery_01`) in dev builds so authors jump straight to the edited record without playing through menus.
5. **Diff Balance Safely:** Review numeric balance PRs using clear unit-suffixed fields (`max_speed_mps`, `time_limit_sec`) so reviewers immediately spot accidental 10× typos.

## When to Build a Custom Visual Editor (and When Not To)

| Situation | Recommendation |
| --- | --- |
| Small indie/browser team (< 50 levels, tabular stats) | **Skip custom editor.** Use JSON/TS + validator + `?level=` preview. |
| Repeating spatial authoring (tilemaps, spline tracks, trigger zones) | Adopt an existing proven tool (e.g., Tiled, LDtk, Blender empty markers) and export validated JSON. |
| High-volume live content team (> 100 non-technical edits/week) | Consider a thin web form backed by the exact same validator and git/PR workflow. |

Never maintain two competing sources of truth (e.g., a visual editor database that diverges from exported runtime JSON).
