# Performance Metrics & Browser API Boundaries

Standard web browsers expose strong timing instrumentation for the main thread and page lifecycle, but deliberately hide low-level hardware telemetry. Build your reporting around what APIs can measure accurately.

## Official Reference Sources (Checked 2026-12-29)

- MDN `PerformanceObserver`: https://developer.mozilla.org/en-US/docs/Web/API/PerformanceObserver
- MDN `PerformanceLongTaskTiming`: https://developer.mozilla.org/en-US/docs/Web/API/PerformanceLongTaskTiming
- MDN `PerformanceEventTiming`: https://developer.mozilla.org/en-US/docs/Web/API/PerformanceEventTiming
- MDN `performance.memory` (non-standard, deprecated): https://developer.mozilla.org/en-US/docs/Web/API/Performance/memory
- web.dev Core Web Vitals: https://web.dev/articles/vitals

## Reliably Measurable in Standard Browsers

| Metric | Browser API / Source | Notes & Caveats |
| --- | --- | --- |
| Frame delta distribution (`p50`, `p95`, `p99`, `max_frame_ms`) | `requestAnimationFrame(ts)` deltas (ignore deltas when `document.hidden`) | Reflects display pacing + JS/compositor stalls, not raw GPU-only execution time. |
| Long tasks (`>= 50 ms`) | `PerformanceObserver({ type: 'longtask', buffered: true })` | Main-thread stalls only; Chromium-family support. Check `PerformanceObserver.supportedEntryTypes` first. |
| Event / input latency | `PerformanceObserver({ type: 'event', buffered: true })` (`PerformanceEventTiming`) | Measures input delay + processing + presentation latency for discrete interactions (INP). |
| Shell load timing & CWV | Navigation Timing, Paint Timing, `largest-contentful-paint`, `layout-shift` | web.dev thresholds: `LCP <= 2.5 s`, `INP <= 200 ms`, `CLS <= 0.1`. Applies to page shell/loading experience, not steady-state FPS. |
| Dropped/missed frame ratio | Count frames exceeding `1.5 × target_frame_ms` during active play | Captures jank bursts far better than average FPS. |
| Asset decode & download timing | Resource Timing API (`performance.getEntriesByType('resource')`) | Requires `Timing-Allow-Origin` for cross-origin asset breakdown. |

## Limited, Non-Standard, or Unmeasurable in Standard Browsers

| Signal | Actual Limitation | Safe Engineering Practice |
| --- | --- | --- |
| `performance.memory` (JS heap) | Non-standard, deprecated, Chromium-only, bucketed for security | Optional local Chromium diagnostics only; never rely on it in gameplay logic or cross-browser pass gates. |
| Exact GPU execution time & VRAM | WebGL `EXT_disjoint_timer_query` is often disabled or restricted on mobile drivers for security/timing-channel reasons | Use frame-time deltas, resolution-scaling A/B tests, and vendor profilers (Xcode Metal, Android GPU Inspector) when needed. |
| CPU / GPU temperature & thermal throttling | Not exposed to web pages | Run sustained 10–15 minute play sessions and track frame-time drift between minute 1 and minute 10. |
| Battery drain percentage / wattage | Battery Status API is unsupported on Safari/Firefox and restricted elsewhere | Measure externally via OS battery settings or lab power monitors on physical devices. |
| Frame pacing while tab is hidden | Browsers throttle/pause `rAF` in background tabs | Discard samples bracketing `visibilitychange` events from steady-state percentiles. |

## Core Web Vitals Context

Core Web Vitals (`LCP`, `INP`, `CLS`) evaluate how fast and stable the initial web experience feels (`LCP <= 2.5 s`, `INP <= 200 ms`, `CLS <= 0.1`). Record them for the landing shell, asset loader, and HUD, then separately capture `rAF` frame-time percentiles and `longtask` events for active gameplay.

## Safe Instrumentation Snippet

```ts
export interface LongTaskSample {
  startTime: number;
  duration: number;
}

export function observeLongTasks(onSample: (s: LongTaskSample) => void): () => void {
  if (
    typeof PerformanceObserver === 'undefined' ||
    !PerformanceObserver.supportedEntryTypes?.includes('longtask')
  ) {
    return () => {};
  }
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      onSample({ startTime: entry.startTime, duration: entry.duration });
    }
  });
  observer.observe({ type: 'longtask', buffered: true });
  return () => observer.disconnect();
}
```
