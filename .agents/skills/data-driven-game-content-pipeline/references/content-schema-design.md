# Content Schema Design

Good data-driven schemas make invalid game states unrepresentable, attach explicit physical/time units to every number, and keep IDs stable across rebalances.

## Core Principles

- **Explicit Units:** Suffix numeric fields (`_ms`, `_sec`, `_mps`, `_kg`, `_m`, `_pct`, `_deg`) so designers and engineers never mix milliseconds with seconds or km/h with m/s.
- **Stable String IDs:** Use prefixed immutable IDs (`veh_compact_01`, `mis_delivery_01`, `lvl_grid_01`, `itm_wrench_01`, `enm_drone_01`, `rew_bronze_01`). Never reference entries by array position.
- **Flat Normalized Tables:** Store vehicles, items, enemies, rewards, difficulty tiers, levels, and missions in top-level arrays/maps and link them by ID rather than deeply nesting duplicated objects.
- **Localization Keys:** Reference translation keys (`name_key: "veh.compact_01.name"`) instead of hardcoding UI prose inside balance data.

## Recommended Entity Contracts

| Entity | Essential Fields | Common Cross-References |
| --- | --- | --- |
| **Vehicle** | `id`, `name_key`, `asset_path`, `mass_kg`, `max_speed_mps`, `accel_mps2`, `brake_mps2`, `turn_rate_deg_s`, `unlock_cost` | `asset_path` → asset manifest |
| **Mission** | `id`, `title_key`, `difficulty_id`, `time_limit_sec`, `vehicle_id`, `objectives[]`, `reward_id` | `difficulty_id`, `vehicle_id`, `reward_id` |
| **Level** | `id`, `name_key`, `mode`, `difficulty_id`, `grid` / `scene_asset`, `spawns[]`, `par_time_sec`, `reward_id` | `difficulty_id`, `spawns[].enemy_id`, `reward_id` |
| **Enemy** | `id`, `archetype`, `asset_path`, `max_hp`, `speed_mps`, `detect_radius_m`, `score_value` | `asset_path`, optional `drop_reward_id` |
| **Item** | `id`, `name_key`, `category`, `stack_max`, `effect_type`, `effect_value` | Referenced by rewards & missions |
| **Reward** | `id`, `coins`, `xp`, `item_grants[]` (`{ item_id, qty }`) | `item_grants[].item_id` → items |
| **Difficulty Tier** | `id`, `enemy_hp_mult`, `enemy_speed_mult`, `reward_mult`, `time_limit_mult` | Referenced by missions & levels |
| **Spawn Entry** | `enemy_id`, `delay_sec`, `count`, `interval_sec`, `zone_id` | `enemy_id` → enemies |

## TypeScript Read-Only Pattern

```ts
export interface ContentPack {
  readonly schema_version: 1;
  readonly pack_id: string;
  readonly vehicles: ReadonlyArray<VehicleDef>;
  readonly items: ReadonlyArray<ItemDef>;
  readonly rewards: ReadonlyArray<RewardDef>;
  readonly difficulty_tiers: ReadonlyArray<DifficultyDef>;
  readonly enemies: ReadonlyArray<EnemyDef>;
  readonly missions: ReadonlyArray<MissionDef>;
  readonly levels: ReadonlyArray<LevelDef>;
}
```
