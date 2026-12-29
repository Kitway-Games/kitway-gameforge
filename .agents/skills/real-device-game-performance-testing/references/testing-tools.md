# Testing Tools & Boundaries

Use each tool for the exact layer it measures accurately. Avoid collapsing load testing, automated regression smoke checks, and physical GPU profiling into a single score.

## Tool Selection Matrix

| Tool | Best Used For | Key Limitation |
| --- | --- | --- |
| **Chrome DevTools Performance Panel** | Main-thread flame charts, GC events, scripting vs layout vs paint breakdown, long-task attribution | High observer overhead when screenshots/memory sampling are enabled; repeat without heavy recorders for clean FPS numbers. |
| **Safari Web Inspector (macOS → iOS)** | Real iPhone/iPad WebKit canvas timelines, memory, console exceptions, shader errors | Requires macOS host + USB/paired physical iOS device; cannot run on Linux CI. |
| **Android Remote Debugging (`chrome://inspect`)** | Live Chrome DevTools trace attached to physical Android devices over USB | USB charging can alter thermal behavior compared to unplugged battery play; record power state. |
| **Playwright CLI / Automated Harness** | Repeatable boot checks, zero-error smoke tests, deterministic scripted input, regression frame deltas on CI | Runs in headless/desktop environment — useful for relative regressions, **not** physical mobile GPU sign-off. |
| **In-Page `PerformanceObserver` + `rAF` Sampler** | Lightweight telemetry during real-device playtests across Chrome/Safari/Firefox | Minimal hardware counter visibility; must guard optional APIs (`longtask`, `event`). |
| **WebPageTest** | Cold/warm network waterfalls, CDN caching headers, TTFB, first-load asset blocking | Focused on page loading and filmstrip, not extended real-time game loops. |
| **Lighthouse** | Initial HTML/shell accessibility, bundle bloat hints, SEO, and lab Web Vitals | **NOT a real-time gameplay profiler.** Do not cite Lighthouse performance scores as evidence of 60 FPS gameplay. |
| **Vendor Native GPU Tools** (Android GPU Inspector, Xcode Instruments / Metal System Trace) | Deep driver/shader bottlenecks on specific physical hardware | Platform-specific setup; use only after simpler resolution-scaling A/B tests confirm GPU bottlenecking. |

## Resolution-Scaling A/B Triage (Fast CPU vs GPU Split)

Before investing in complex GPU traces, run the same 60-second gameplay loop twice on the physical device:

1. **Run A:** Native target canvas resolution (`devicePixelRatio` capped normally).
2. **Run B:** Half internal canvas resolution (`0.5×` width and height, same simulation tick & entity count).

- If `p95_frame_ms` drops substantially in Run B, the build is **GPU / fill-rate / fragment-shader bound**.
- If `p95_frame_ms` stays nearly identical, the build is **CPU / JS / GC / draw-call submission bound**.

## Clean Capture Protocol

- Disable DevTools CPU/network throttling when measuring physical device baseline.
- Keep extensions disabled (Incognito / dedicated test profile).
- Warm up once for 15–30 seconds so shaders compile and JIT settles; report cold shader-compile stalls separately from warm steady-state FPS.
- Capture at least 3 identical runs when comparing before/after optimizations, and report the median run plus min–max range.
