# Browser Compatibility & Device Testing — Technical Reference

## Cross-Browser Matrix (Honest Reporting)
| Surface | Key Risk | Default Status Until Run |
|---|---|---|
| Chromium Desktop | Baseline automation | Testable via `playwright-cli` |
| Safari / iOS WebKit | Audio unlock, strict memory kill, `100vh` bar, WebGL quirks | `NOT VERIFIED` without real device |
| Firefox | Shader precision differences, audio timing | `NOT VERIFIED` without Firefox run |
| Android Chrome | Thermal throttling, DPR 2.75–3.5 fill-rate | `NOT VERIFIED` without physical device |

Use `100dvh` instead of `100vh` on mobile layouts and never equate headless Chromium with iOS Safari.
