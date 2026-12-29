# NPC Behavior Design Patterns

Practical state and safety rules for the six most common browser game agent archetypes.

## Archetype Design Matrix

| Archetype | Core States / Behaviors | Essential Safeguards |
| --- | --- | --- |
| **Traffic AI** | `cruising`, `following`, `yielding`, `lane_change`, `stopped_signal`, `stuck_recovery` | Safe following headway; deadlocked 4-way intersection timeout; never spawn directly inside camera frustum or on top of player. |
| **Racing Opponents** | `race_line`, `overtake`, `defend`, `corner_brake`, `offtrack_recover` | Speed/lookahead proportional to upcoming corner curvature; anti-pileup spacing; bounded rubber-banding (documented & optional). |
| **Pedestrians** | `walk_sidewalk`, `wait_crosswalk`, `cross_road`, `step_back_hazard`, `idle_chat` | Separate sidewalk graph from vehicle lanes; hazard evade cooldown so pedestrians don't jitter in place. |
| **Enemies (Patrol/Detect/Chase/Escape)** | `patrol`, `suspicious`, `chase`, `attack`, `search`, `return_home` | Enter/exit hysteresis radii (`detectRadius < loseRadius`); finite `search` duration; unreachable target fallback to `return_home`. |
| **Companions** | `follow_offset`, `assist`, `hold_position`, `regroup_teleport` | Soft leash + smooth arrival radius so companions don't crowd the camera or push the player off ledges. |
| **Simulator Machinery** | `idle`, `approach_load`, `align`, `operate`, `transport`, `unload`, `blocked_wait` | Explicit physical clearance check before advancing phase; bounded wait timeout with clear UI/audio status cue. |

## Hysteresis & Dwell Time Example (Patrol ↔ Chase)

- Enter `chase` when `distance <= 10 m` and line-of-sight is clear.
- Exit `chase` to `search` only when `distance >= 14 m` **or** LOS has been lost for `>= 2.0 s`.
- Minimum dwell time in `suspicious` or `search`: `0.5 s` before switching back to `patrol`.

This eliminates rapid frame-by-frame flipping at the `10.0 m` boundary.
