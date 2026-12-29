# Performance Acceptance Thresholds

Choose **one** acceptance tier per game before testing so pass/fail reviews stay objective. These thresholds are engineering budgets for browser gameplay — they are **targets**, not guaranteed hardware measurements.

## Tier Threshold Table

| Acceptance Tier | Target Budget | Target (PASS) | Warning | Failure (FAIL) |
| --- | --- | --- | --- | --- |
| **30 FPS Floor** (turn-based, low-end mobile fallback, casual 3D) | `33.3 ms` / frame | `p95 <= 35 ms`, `max_frame_ms <= 80 ms`, dropped `<= 3%` | `p95 35–42 ms` or `max_frame_ms 80–150 ms` | `p95 > 42 ms`, `max_frame_ms > 150 ms`, or dropped `> 8%` |
| **60 FPS Standard** (action, racing, arcade, platformer, standard 3D) | `16.7 ms` / frame | `p95 <= 18 ms`, `max_frame_ms <= 50 ms`, dropped `<= 2%` | `p95 18–24 ms` or `max_frame_ms 50–100 ms` | `p95 > 24 ms`, `max_frame_ms > 100 ms`, or dropped `> 5%` |
| **90 / 120 Hz Capable** (high-refresh competitive / flagship showcase) | `11.1 ms` / `8.3 ms` | `p95 <= 12 ms` (90 Hz) or `<= 9.5 ms` (120 Hz), dropped `<= 2%` | `p95` within `+20%` of budget | `p95` exceeds `1.5×` target budget or sustained thermal drop below 60 FPS |
| **Simulation-Heavy** (traffic, city builders, physics sandboxes, large AI counts) | `33.3 ms` / `16.7 ms` decoupled sim | Sim tick stays below `50%` of frame budget; `p95 <= 24 ms` (60 FPS) or `<= 36 ms` (30 FPS) | Sim tick `50–80%` of budget or occasional GC spikes `50–100 ms` | Sim tick exceeds frame budget causing spiral of death or `max_frame_ms > 150 ms` |

## Cross-Tier Load, Responsiveness, and Stability Gates

| Check | Target | Warning | Failure |
| --- | --- | --- | --- |
| Initial playable load (warm broadband / typical mobile) | `<= 3.0 s` | `3.0–5.0 s` | `> 5.0 s` or uncaught error |
| Shell Web Vitals (`LCP` / `INP` / `CLS` per web.dev) | `<= 2.5 s` / `<= 200 ms` / `<= 0.1` | Up to `+25%` above threshold | Sustained poor tier on target devices |
| Sustained-play thermal drift (minute 1 vs minute 10 `p95`) | `<= 10%` slowdown | `10–25%` slowdown | `> 25%` slowdown or OS tab kill/crash |
| Console / WebGL errors during test run | `0` fatal errors, `0` context losses | Non-fatal warning with documented cause | Any uncaught exception or unrecovered WebGL context loss |

## Release Gate Policy

- **Any `FAIL` on a mandatory target tier** blocks release until fixed or target tier is formally lowered.
- **Any `WARNING`** requires an owner note explaining impact and mitigation plan.
- **Any `NOT VERIFIED` physical device tier** must remain visible in release notes — do not round `NOT VERIFIED` up to `PASS`.
