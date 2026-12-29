# Browser Compatibility Notes

Research date: 2026-12-29

Verify independently on: Chromium (Windows/macOS/Android), Edge (Windows), Firefox (Windows/Linux/macOS), Safari (macOS/iOS/iPadOS).
Watch specifically for:
- WebGL2 vs WebGPU availability and context loss recovery (`webglcontextlost`).
- iOS Safari audio unlock requiring direct user gesture + `visibilitychange` resume.
- Private browsing / iframe `localStorage` SecurityError or QuotaExceededError.
- Fullscreen API differences on iPhone Safari (CSS viewport fallback needed).
- Safe-area insets (`env(safe-area-inset-*)`) and `100dvh` mobile toolbar behavior.
- Touch pointer cancellation (`pointercancel`, `lostpointercapture`).
