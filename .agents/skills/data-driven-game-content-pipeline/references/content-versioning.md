# Content Versioning & Forward Migrations

Content schemas evolve alongside gameplay features. Separate **pack schema version** (structural changes) from **balance revision** (tuning adjustments) so migrations stay predictable and minimal.

## Versioning Policy

| Change Type | Example | Action Required |
| --- | --- | --- |
| **Balance tweak** | Increasing `max_speed_mps` from `28` to `30` | Keep `schema_version` unchanged; bump `content_revision` or git tag. |
| **Additive optional field** | Adding optional `drift_factor?: number` with documented default | Keep `schema_version` unchanged; default missing field in loader. |
| **New required field / rename / unit change** | Renaming `speed_kmh` → `max_speed_mps` | Increment `schema_version` (`1` → `2`) and add a pure migration function `migrateV1ToV2`. |
| **Entity removal / merge** | Removing retired item ID still stored in old player saves | Mark ID `deprecated: true` or add a save-system alias table before deleting from catalog. |

## Safe Migration Pattern

- Write migrations as pure, idempotent functions chained sequentially: `v1 -> v2 -> v3`.
- Never skip versions with ad-hoc conditionals scattered across gameplay code.
- Convert units explicitly during migration (e.g., `speed_kmh / 3.6` → `max_speed_mps`) and validate the migrated output with the latest schema validator.
- Keep one frozen fixture per legacy `schema_version` in tests so CI proves old packs still migrate cleanly.

## Save-System Coordination

When player saves reference content IDs (`unlocked_vehicle_ids: ["veh_compact_01"]`):

- Avoid renaming published IDs; update `name_key` or display text instead.
- If a published ID must be retired, register a redirect map (`legacy_id -> replacement_id`) consumed by `game-save-systems` during load.
