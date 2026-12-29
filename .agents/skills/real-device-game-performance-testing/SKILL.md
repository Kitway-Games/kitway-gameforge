---
name: real-device-game-performance-testing
description: Design, execute, and audit repeatable browser game performance tests across real phones, tablets, and desktops with honest emulation vs hardware boundaries. Use when profiling frame pacing, long tasks, input responsiveness, thermal throttling, or release acceptance across device tiers. Do not use for general software unit testing or server-side backend load testing.
metadata:
  id: GF-073
  version: 0.1.0
  group: F
  category: Performance & QA
  status: canonical
  owner: kitway-gameforge
---

# Real-Device Game Performance Testing

Plan, instrument, measure, and report real-device browser game performance without substituting desktop emulation or Lighthouse page scores for physical hardware gameplay evidence.

## Required Inputs

- Target game build URL or local static artifact plus exact commit/version identifier.
- Target device tiers (low-end, mid-range, flagship mobile; tablet/iPad; Windows/macOS desktop) and supported browsers.
- Gameplay scenario script covering idle, typical action, peak entity/effect load, and sustained play duration.
- Acceptance tier (30 FPS floor, 60 FPS target, 90/120 Hz capable, or simulation-heavy frame budget).
- Capture environment details: physical device vs emulation/throttling, AC power vs battery, ambient conditions, and background tab state.

## Step-by-Step Workflow

1. **Define the Device Test Matrix:** Map minimum, recommended, and flagship hardware across Android, iPhone, tablet/iPad, and desktop browsers using [device-test-matrix.md](references/device-test-matrix.md). Flag every unavailable physical device as `NOT VERIFIED`.
2. **Choose Valid Metrics & Collection APIs:** Select browser-supported timing APIs (`requestAnimationFrame` deltas, `PerformanceObserver` for `longtask` and `event`, Web Vitals for shell load) and document what cannot be measured reliably in standard browsers (GPU driver counters, battery drain rate, thermal throttling state, non-standard `performance.memory`) using [performance-metrics.md](references/performance-metrics.md).
3. **Select Appropriate Tooling:** Pair physical remote debugging (`chrome://inspect`, Safari Web Inspector), repeatable Playwright trace capture for regressions, and WebPageTest for network/load phases — never treat Lighthouse scores as gameplay FPS benchmarks — per [testing-tools.md](references/testing-tools.md).
4. **Execute Repeatable Gameplay Scenarios:** Warm up shaders/assets first, run timed steady-state and peak-load captures, repeat sustained runs long enough to expose GC pauses or thermal degradation, and record exact cold vs warm cache conditions.
5. **Normalize & Validate Reports:** Populate the structured template in [benchmark-report-template.json](examples/benchmark-report-template.json), run `scripts/validate_device_report.py` to enforce provenance and block emulation-as-hardware claims, and format findings with [benchmark-reporting.md](references/benchmark-reporting.md).
6. **Evaluate Acceptance Tiers:** Compare measured p50/p95/p99 frame times, worst stall, long tasks, input latency, and load times against Target, Warning, and Failure thresholds in [performance-acceptance.md](references/performance-acceptance.md). Hand optimization root-causing to `game-performance-profiling` or `browser-rendering-performance`.

## Decision Rules

- **Emulation vs Physical Hardware:** Emulated CPU/network throttling may catch gross regressions, but never satisfies physical mobile/iOS/GPU acceptance. If `capture_mode` is `"emulation"` or `"synthetic"`, physical-device status must remain `NOT VERIFIED`.
- **Lighthouse Boundary:** Lighthouse measures initial document load and lab Web Vitals; it does not profile WebGL/Canvas frame loops, shader compile hitches, or sustained gameplay memory growth.
- **FPS vs Frame-Time Distributions:** Never report average FPS alone. Report frame-time percentiles (`p50`, `p95`, `p99`), maximum single frame stall, and dropped-frame ratio so 200 ms hitches are not masked by 58 FPS averages.
- **Memory Telemetry Honesty:** Treat `performance.memory` as non-standard Chromium-only diagnostics; do not depend on it in production logic or treat missing values on Safari/Firefox as zero leaks.
- **Hardware Claims:** Do not fabricate FPS, thermal, battery, or GPU claims for devices you did not physically test. Leave unmeasured fields explicitly marked `NOT VERIFIED`.
- **Browser Lifecycle Caveats:** Backgrounding a tab suspends `requestAnimationFrame`; discard samples spanning visibility changes or document them explicitly as resume tests.

## Required Outputs

- Device matrix marking each target device/OS/browser as `VERIFIED`, `FAILED`, or `NOT VERIFIED`.
- Structured JSON report conforming to [examples/benchmark-report-template.json](examples/benchmark-report-template.json) passing `scripts/validate_device_report.py`.
- Frame-time distribution summary (`p50`, `p95`, `p99`, `max_frame_ms`), long-task count, input latency observations, and load metrics.
- Explicit list of measurement limitations, thermal/power caveats, and reproducible steps for every Warning or Failure item.
- Actionable handoff list referencing the owning optimization skill (`browser-rendering-performance`, `game-performance-profiling`, or `mobile-cross-device-optimization`).

## Verification

- Run `python3 .agents/skills/real-device-game-performance-testing/scripts/validate_device_report.py .agents/skills/real-device-game-performance-testing/examples/benchmark-report-template.json` to verify template validity.
- Confirm every claimed `PASS` or `FAIL` verdict cites an explicit device, OS version, browser version, capture mode, test duration, and raw metric value.
- Verify no report claims physical-device sign-off when `capture_mode` is `"emulation"` or when `p95_frame_ms` exceeds the tier failure budget.
- Re-run identical scenarios after any optimization before changing a `FAILED` or `WARNING` tier status.

## Failure Handling

- **Unstable / Noisy Samples:** Close background tabs/apps, disable battery-saver mode, let the device cool between runs, warm up shaders before recording, and run at least 3 trials reporting median plus spread.
- **Remote Debugging Unavailable:** Collect in-page `PerformanceObserver` and `rAF` delta summaries exported as JSON, clearly noting missing GPU/CPU trace attribution.
- **Safari / iOS Restrictions:** Use Safari Web Inspector on macOS for canvas/timeline inspection; if macOS hardware is unavailable, mark iOS WebKit gameplay performance `NOT VERIFIED`.
- **Missing Baseline Hardware:** Mark affected low-end/mid-range rows `NOT VERIFIED` and escalate release risk rather than extrapolating from desktop numbers.

## Security and Safety

- Do not include production user tokens, cookies, personal identifiers, or device serial numbers inside committed benchmark reports.
- Do not install untrusted profiling extensions or bypass browser security flags on shared developer devices.
- Restrict remote-debugging ports to local USB or loopback interfaces; never expose debug endpoints on public networks.

## Supporting References

- [Specialist Guide](references/specialist-guide.md) — Skill scope, cross-skill handoff rules, and quick checklist.
- [Device Test Matrix](references/device-test-matrix.md) — Android, iOS, tablet/iPad, and desktop tier matrix and emulation caveats.
- [Performance Metrics](references/performance-metrics.md) — Supported Web Timing APIs, browser limitations, and official MDN/web.dev references.
- [Testing Tools](references/testing-tools.md) — DevTools, Playwright, WebPageTest, Lighthouse boundaries, and remote debugging.
- [Benchmark Reporting](references/benchmark-reporting.md) — Standardized report fields, provenance rules, and sample narrative structure.
- [Performance Acceptance](references/performance-acceptance.md) — Target/Warning/Failure thresholds for 30 FPS, 60 FPS, 90/120 Hz, and sim-heavy builds.
- [Benchmark Report Template](examples/benchmark-report-template.json) — Machine-validated template initialized to `NOT VERIFIED`.
- [Report Validator Script](scripts/validate_device_report.py) — Stdlib validator rejecting fake physical claims and invalid frame budgets.
- Standards: [Mobile Device Matrix](../../../standards/mobile-device-matrix.md) and [Performance Engineering](../../../standards/performance-engineering.md).
