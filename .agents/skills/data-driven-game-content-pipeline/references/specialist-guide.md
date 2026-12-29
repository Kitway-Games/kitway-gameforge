# Data-Driven Game Content Pipeline — Specialist Guide

This skill governs **immutable authored game content** — turning hardcoded tuning numbers, mission specs, level layouts, and reward tables into validated, versioned data packs.

## Boundary vs Adjacent Skills

| Concern | Owning Skill |
| --- | --- |
| Authored entity definitions, schema design, cross-reference validation, content versioning, runtime catalogs | `data-driven-game-content-pipeline` (this skill) |
| Mutable player progress, inventory state, unlocks, save slots, localStorage/IndexedDB/cloud sync | `game-save-systems` |
| Mathematical pacing curves, XP progression, sink/source inflation balancing | `game-economy-design` |
| Seeded runtime procedural level/world generation rules | `procedural-game-generation` |
| Asset compression, GLB/KTX2/WebP encoding, runtime streaming | `progressive-game-loading` |

## Cross-Skill Handoff

1. Export validated pack schemas and ID enums so `game-save-systems` stores compact IDs (e.g., `"veh_compact_01"`) instead of copying full vehicle stat blocks into player saves.
2. Coordinate spawn rules and parametric bounds with `procedural-game-generation` so generators pull valid enemy/item IDs from the same validated catalog.
3. Hand final bundle sizes and CDN cache lifetimes to `progressive-game-loading` / `cloudflare-game-deployment`.

## Pipeline Checklist

- [ ] Every record has a stable, unique, kebab/snake ID (never array index!).
- [ ] Units are explicit in field names (`max_speed_mps`, `duration_sec`, `cooldown_ms`, `mass_kg`).
- [ ] Cross-entity ID references are validated automatically in CI.
- [ ] Asset paths are relative, traversal-free, and matched against the asset manifest.
- [ ] `schema_version` is present on every pack root.
- [ ] Runtime definitions are frozen/read-only and indexed via `Map`.
