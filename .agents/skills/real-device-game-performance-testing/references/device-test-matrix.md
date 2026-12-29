# Device Test Matrix

Target hardware coverage is organized by **performance tier** rather than chasing individual marketing SKUs. When a physical device is unavailable, mark that row `NOT VERIFIED` — never infer pass status from another OS or desktop emulation.

## Tier Matrix

| Tier | Platform | Typical Hardware Profile | Browser Engine | Primary Risks to Test |
| --- | --- | --- | --- | --- |
| **Low-End Mobile** | Android | 3–4 GB RAM, budget octa-core SoC, older Adreno/Mali GPU | Chrome (Blink) | OOM tab kills, thermal throttling within 3–5 min, heavy fragment shader fill-rate limits, slow WebAssembly/JSON parse |
| **Mid-Range Mobile** | Android | 6–8 GB RAM, modern mid-tier SoC, 90/120 Hz capable screen | Chrome (Blink) | Frame pacing variance at 60 vs 90/120 Hz, GC spikes during scene transitions, audio decode stalls |
| **Baseline Mobile** | iOS (iPhone) | Older supported iPhone (e.g., A13–A15 class), 4–6 GB RAM | Safari (WebKit) | WebKit WebGL/WebGPU quirks, memory-limit tab reloads, audio autoplay unlock, `dvh` / safe-area resize hitches |
| **Flagship Mobile** | iOS / Android | Latest-gen SoC, high-DPI OLED (DPR 3.0), 120 Hz ProMotion/LTPO | Safari / Chrome | DPR over-rendering (3× pixel count = 9× fill area), adaptive refresh jitter, sustained brightness throttling |
| **Tablet / iPad** | iPadOS / Android | Large viewport (1024–1366 CSS px wide), DPR 2.0, keyboard optional | Safari / Chrome | Larger framebuffer fill cost vs phones, split-screen resize, hybrid touch + pointer input switching |
| **Baseline Desktop** | Windows / macOS | Integrated GPU (e.g., Intel Iris / Apple M1 base), 8–16 GB RAM | Chrome / Edge / Safari / Firefox | Software-rendering fallback, ANGLE/D3D vs Metal shader compile stalls, dual-monitor DPR shifts |
| **Dedicated Desktop** | Windows / macOS | Discrete GPU, 144/240 Hz monitor | Chrome / Firefox | Uncapped `rAF` physics bugs, frame-time micro-stutter from background tabs or VRR |

## Mandatory Physical vs Emulated Distinction

| Capability | Desktop Emulation / CPU Throttling | Real Physical Device |
| --- | --- | --- |
| Layout, safe-area math, input state logic | Useful sanity check | Confirms actual touch/gesture ergonomics |
| JS logic regression detection | Useful relative comparison | Confirms real single-core/big.LITTLE speed |
| GPU fill-rate, bandwidth, shader compile | **Unreliable** (desktop GPU runs shader work) | **Authoritative** |
| Memory pressure & OS tab eviction | **Unreliable** (different OS LMK/jetsam limits) | **Authoritative** |
| Thermal throttling & battery impact | **Impossible to measure** | **Authoritative** |
| Safari / WebKit runtime behavior | **Unreliable on Linux/Windows** | **Authoritative on macOS/iOS** |

## Recording Rule

For every executed row, record:

- Exact model family (without serial numbers or IMEIs), OS version, browser name + major/minor version.
- Viewport CSS dimensions and `window.devicePixelRatio` actually used by the canvas buffer.
- `capture_mode`: `"physical"`, `"emulation"`, or `"synthetic"`.
- Power state (`"battery"`, `"charging"`, `"ac"`) and whether screen brightness / thermal cooldown was normalized.
- Explicit run verdict: `VERIFIED`, `FAILED`, or `NOT VERIFIED`.
