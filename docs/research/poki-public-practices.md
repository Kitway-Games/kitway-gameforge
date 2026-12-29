# Poki Public Browser-Game Engineering Practices

Research date: 2026-12-29

**Independence Notice:** Kitway GameForge is completely independent and is not affiliated with, endorsed by, or given private access to Poki's internal technology.

## 1. Verified Poki Public Recommendations
- Evaluate engine suitability for web startup, download size, and mobile input (`developers.poki.com/guide/web-engine`).
- Poki's engine guide cites ~5 MB initial download and ~8 MB total as web-game guidance targets.
- Prioritize fast time-to-play, minimal friction before gameplay, stable frame rates, desktop + mobile usability, and iterative playtesting.
- Combine automated technical inspection with real-player testing (`developers.poki.com/guide/how-testing-works`).

## 2. General Browser-Game Best Practices
- Measure cold and warm load times separately.
- Recover gracefully from denied `localStorage` / private browsing.
- Keep canvas CSS sizing, DPR scaling, and pointer coordinate mapping synchronized.
- Handle tab backgrounding (`visibilitychange`), blur, resize, and audio autoplay restrictions.

## 3. GameForge Engineering Recommendations
- Use configurable per-profile budgets in `config/performance-profiles.json` rather than universal 5 MB / 8 MB hard caps.
- Stream optional levels/world chunks after the first playable experience is interactive.
- Evaluate p95/p99 frame times and slow-frame ratios, never average FPS alone.

## 4. Not Adopted Automatically
- Poki SDK events, advertising hooks, platform submission portals, mandatory aspect ratios, and external-request bans specific to Poki's portal.

## 5. Not Publicly Documented / Unknown
- Poki's private CDN architecture, ranking algorithms, internal QA farm hardware, and unpublished thresholds.
