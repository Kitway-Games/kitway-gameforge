# Configuration Validation Rules

Every content pack must pass deterministic build-time validation before bundling or deployment. Runtime fallbacks hide authoring bugs until players hit broken missions or missing textures.

## Seven Mandatory Validation Passes

1. **Syntax & Encoding:** Valid UTF-8 JSON with no trailing commas, NaN/Infinity tokens, or BOM quirks.
2. **Schema Version Check:** `schema_version` exists, is an integer, and matches a supported version (or triggers an explicit migration step).
3. **Unique IDs (Per Table & Global Namespace):** Reject duplicate IDs within any table (`vehicles`, `items`, `enemies`, etc.) and reject empty/whitespace or invalid character IDs (allow `^[a-z0-9][a-z0-9_-]*$`).
4. **Type & Required Fields:** Verify strings are non-empty, numbers are finite (`math.isfinite`), booleans are true booleans, and enums match allowed sets.
5. **Cross-Reference Integrity:** Every foreign key (`vehicle_id`, `difficulty_id`, `reward_id`, `enemy_id`, `item_id`) must resolve to an existing record in the same pack or declared base pack.
6. **Asset Path Safety & Existence:** Reject absolute paths (`/foo`), parent traversal (`../`), backslashes (`\`), URL schemes (`https://`, `javascript:`), and verify referenced paths exist in the build asset manifest (case-sensitive check for Linux/CDN hosting).
7. **Gameplay Bounds & Invariants:** Enforce sane domain ranges so typos fail loudly:
   - `mass_kg > 0`, `max_speed_mps > 0`, `accel_mps2 > 0`, `brake_mps2 > 0`
   - `time_limit_sec > 0`, `par_time_sec > 0`
   - `max_hp > 0`, `stack_max >= 1`, `qty >= 1`
   - `difficulty` multipliers `> 0` and finite (e.g., `0.1 <= mult <= 10.0`)
   - `spawn.count >= 1`, `spawn.delay_sec >= 0`, `spawn.interval_sec >= 0`

## Reporting Format

Always return actionable errors containing:

- Table name (`missions`)
- Record ID (`mis_delivery_01`)
- Field path (`reward_id`)
- Specific reason (`references unknown reward 'rew_missing'`)

Example: `missions[mis_delivery_01].reward_id: unknown reward id 'rew_missing'`.
