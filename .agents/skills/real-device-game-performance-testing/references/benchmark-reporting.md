# Benchmark Reporting Standard

Every performance report committed to a project or release checklist must be reproducible, provenance-tagged, and free of unverified hardware claims.

## Mandatory Report Fields

1. **Provenance:** `build_id` / commit SHA, `scenario` name, `capture_date` (ISO-8601), `capture_mode` (`"physical"`, `"emulation"`, or `"synthetic"`), and `acceptance_tier`.
2. **Device Profile:** `device_name`, `tier` (`low-end`, `mid-range`, `flagship`, `tablet`, `desktop`), `os` + `os_version`, `browser` + `browser_version`, `viewport_css`, `dpr`, `canvas_resolution`, `power_state`.
3. **Run Configuration:** `duration_seconds`, `warmup_seconds`, `cache_state` (`cold` or `warm`), `repeat_count`, `visibility_interruptions`.
4. **Measured Metrics** (use `"NOT VERIFIED"` or `null` when unavailable — never insert guesses):
   - `avg_fps`
   - `p50_frame_ms`, `p95_frame_ms`, `p99_frame_ms`, `max_frame_ms`
   - `dropped_frame_pct`
   - `long_task_count` (`>= 50 ms`) and `worst_long_task_ms`
   - `input_latency_p95_ms`
   - `load_time_ms` (initial interactive frame)
   - `memory_notes` (label Chromium `performance.memory` explicitly as non-standard diagnostics)
5. **Observations & Limitations:** Known stutters, shader compile hitches, thermal drift between start/end minutes, and missing tools/platforms.
6. **Verdict:** `PASS`, `WARNING`, `FAIL`, or `NOT VERIFIED` tied directly to [performance-acceptance.md](performance-acceptance.md).

## Narrative Summary Template

```markdown
## Device Run Summary — <Scenario>

- **Build:** <version / commit>
- **Device:** <model family>, <OS version>, <browser version> (<physical | emulation>)
- **Resolution & Power:** <WxH px @ DPR>, <battery | charging | ac>
- **Duration:** <warmup s> warmup + <duration s> measured (<cold | warm> cache)
- **Frame Times:** p50 `<ms>` | p95 `<ms>` | p99 `<ms>` | max `<ms>` | dropped `<pct>%`
- **Long Tasks (>= 50 ms):** <count> (worst `<ms>`)
- **Input / Load:** INP/input p95 `<ms>` | interactive load `<ms>`
- **Verdict:** <PASS | WARNING | FAIL | NOT VERIFIED>
- **Limitations:** <exact caveats or missing telemetry>
```

## Disallowed Practices

- Reporting only `avg_fps` without `p95_frame_ms` / `max_frame_ms`.
- Submitting a desktop emulation capture as `physical` or marking mobile readiness `PASS` without physical runs.
- Committing fabricated comparison tables, rounded guesses, or screenshots from mismatched graphics quality settings.
- Including user IDs, cookies, auth tokens, or hardware serial numbers inside report JSON.
