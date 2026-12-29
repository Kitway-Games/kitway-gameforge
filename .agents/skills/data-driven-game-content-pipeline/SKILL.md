---
name: data-driven-game-content-pipeline
description: Architect, validate, version, and load data-driven game content packs for levels, missions, vehicles, items, enemies, spawns, difficulty tables, and rewards. Use when decoupling game tuning and authored content from hardcoded code, building JSON/schema validation pipelines, or migrating content versions safely. Do not use for player save-state persistence or generic cloud database administration.
metadata:
  id: GF-074
  version: 0.1.0
  group: K
  category: Content & Architecture
  status: canonical
  owner: kitway-gameforge
---

# Data-Driven Game Content Pipeline

Decouple game balance, levels, missions, vehicles, enemies, items, and reward tables from executable source code through versioned schemas, deterministic validation, and efficient runtime loading.

## Required Inputs

- Game genre and core entities that require designer/content iteration without rewriting code.
- Authoring format constraints (JSON/TypeScript data modules, localization keys, asset manifest paths).
- Cross-entity references (e.g., mission → vehicle ID, reward → item ID, level → enemy spawn IDs).
- Target bundle/memory budgets and whether content loads eagerly at boot or lazily per chapter/track.
- Existing content version (if migrating shipped packs) and backward-compatibility requirements.

## Step-by-Step Workflow

1. **Define Clear Entity Boundaries:** Model immutable authored definitions (levels, missions, vehicles, enemies, items, rewards, difficulty curves) separately from mutable player progress (`game-save-systems`). Follow [content-schema-design.md](references/content-schema-design.md).
2. **Author Schemas & TypeScript Contracts:** Pair a machine-checkable JSON Schema (`schema_version`, IDs, numeric bounds, enums, asset references) with strict TypeScript read-only interfaces and localization string keys.
3. **Build Build-Time Validation:** Catch syntax errors, duplicate IDs, dangling cross-references, missing asset paths, unsupported schema versions, and out-of-range tuning values using [configuration-validation.md](references/configuration-validation.md) and `scripts/validate_content_pack.py`.
4. **Plan Versioning & Migrations:** Assign monotonic `schema_version` integers, define explicit defaults for newly added optional fields, and write deterministic pure migration functions before shipping breaking changes per [content-versioning.md](references/content-versioning.md).
5. **Design Runtime Loading & Caching:** Split core boot catalogs from lazy per-level packs, freeze parsed definitions in development to prevent accidental mutation, measure JSON parse cost, and index lookups via `Map<id, def>` per [runtime-content-loading.md](references/runtime-content-loading.md).
6. **Streamline Authoring Without Over-Engineering:** Use reusable template records, batch CLI validation, and fast reload previews; avoid building bespoke visual node editors until repeated designer friction justifies the maintenance cost per [content-authoring-workflow.md](references/content-authoring-workflow.md).

## Decision Rules

- **Boundary vs `game-save-systems`:** Authored static definitions (vehicle specs, mission goals, loot tables) belong in this content pipeline. Per-player mutable state (unlocked cars, high scores, inventory counts, save slots) belongs in `game-save-systems`.
- **Fail Fast at Build Time:** Reject duplicate IDs, broken cross-references, missing asset paths, or invalid numeric bounds in CI rather than silently falling back at runtime.
- **No Code-in-Data Injection:** Content files carry declarative values, enums, and parameter structs — never raw `eval` strings or executable JavaScript snippets.
- **Localization Separation:** Store stable localization keys (`ui.vehicle.compact_01.name`) instead of embedding duplicated prose across gameplay logic files.
- **Default to Validated Text + CLI Before Custom Editors:** Start with strict JSON/TS definitions + automated validator + hot-reload preview. Only commission a custom web editor when non-technical authors cannot safely iterate in structured files.
- **Immutable Runtime Definitions:** Treat loaded content definitions as read-only (`Readonly<T>` / `Object.freeze` in dev) so gameplay loops never mutate shared catalog entries across restarts.

## Required Outputs

- Structured content pack matching [examples/game-content.sample.json](examples/game-content.sample.json) with explicit `schema_version`.
- TypeScript read-only entity types and indexed runtime loader (`Map` lookups + lazy chunk boundaries).
- Automated validator report from `scripts/validate_content_pack.py` confirming zero duplicate IDs, zero broken cross-references, and valid bounds.
- Versioning and forward-migration policy documenting defaults and breaking-change handling.
- Concise authoring guide listing supported entity fields, units (e.g., `m/s`, `kg`, `ms`), and valid ranges.

## Verification

- Run `python3 .agents/skills/data-driven-game-content-pipeline/scripts/validate_content_pack.py .agents/skills/data-driven-game-content-pipeline/examples/game-content.sample.json` and confirm exit code `0`.
- Verify negative test cases fail cleanly: duplicate IDs, missing cross-reference ID, negative/zero speed or duration, unsupported `schema_version`, and invalid relative asset path traversal (`..`).
- Confirm runtime content lookup handles missing optional fields cleanly while surfacing explicit errors on unknown required IDs.
- Verify parse time and payload size remain within the target boot budget (`progressive-game-loading` / `game-performance-profiling`).

## Failure Handling

- **Malformed JSON or Type Mismatch:** Fail validation with exact file path, entity type, entity ID, and field name rather than returning generic schema errors.
- **Breaking Content Schema Update:** Increment `schema_version`, keep a migration step from `N-1` to `N`, and retain a fixture representing old packs so CI exercises migrations continuously.
- **Dangling Asset Path:** Fail build validation if an asset path escapes the asset root, contains uppercase/space mismatches on case-sensitive CDNs, or does not exist in the manifest.
- **Oversized Boot Pack:** Split large level/mission payloads into lazy per-chapter JSON bundles and load only catalog index metadata at startup.

## Security and Safety

- Never execute code from content JSON (`eval`, `new Function`, dynamic script URLs).
- Reject path traversal segments (`../`, leading `/`, URL schemes like `javascript:` or arbitrary external hosts) in asset references.
- Enforce maximum payload size, nesting depth, and array length limits when ingesting external or community-submitted content packs.
- Strip authoring notes, internal reviewer emails, and unreleased secrets before exporting public content bundles.

## Supporting References

- [Specialist Guide](references/specialist-guide.md) — Ownership boundaries, cross-skill handoffs, and checklist.
- [Content Schema Design](references/content-schema-design.md) — Canonical shapes for levels, missions, vehicles, enemies, items, rewards, spawns, and difficulty.
- [Configuration Validation](references/configuration-validation.md) — Build-time checks for IDs, cross-refs, asset paths, types, versions, and gameplay bounds.
- [Content Versioning](references/content-versioning.md) — Schema evolution, defaults, deprecation, and deterministic migrations.
- [Runtime Content Loading](references/runtime-content-loading.md) — Lazy bundles, `Map` indexing, parse budgets, immutability, and caching.
- [Content Authoring Workflow](references/content-authoring-workflow.md) — Templates, batch validation, preview loops, and when to skip custom editors.
- [Sample Game Content Pack](examples/game-content.sample.json) — Working sample combining racing vehicle, simulator mission, puzzle level, enemy, item, reward, and difficulty data.
- [Content Pack Validator Script](scripts/validate_content_pack.py) — Stdlib validator catching duplicates, broken refs, bad bounds, and unsafe paths.
- Standard: [Game Architecture Standard](../../../standards/game-architecture-standard.md).
