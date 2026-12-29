# Kitway GameForge Master Research Report

**Research date:** 2026-12-29  
**Repository version:** `0.1.0` (Development Candidate)

## Summary
This report consolidates primary documentation findings across open Agent Skills, browser game engines, Poki's public engineering practices, browser rendering optimization, 3D asset delivery, Playwright QA, Cloudflare R2 hosting, iframe security, and cross-agent integration.

## Key Architectural Conclusions
1. **Canonical `.agents/skills/` layout** using progressive disclosure and YAML frontmatter matching folder names.
2. **Evidence-based engine selection** — never force one engine across all 2D/3D genres; prototype a vertical slice when uncertain.
3. **Configurable performance budgets** — treat Poki's public 5 MB / 8 MB guidance as reference points for lightweight web games, not universal hard caps for heavy 3D simulators.
4. **Measurement before optimization** — track median/p90/p95/p99 frame time, slow-frame ratio, long tasks, startup time, and memory lifecycle.
5. **Strict verification honesty** — separate structural validation, unit tests, browser smoke tests, real-device tests, and model behavioral evaluations.
6. **Least-privilege platform isolation** — separate website origin from sandboxed game runtime origin, separate private uploads from public R2 delivery, and require explicit approval for publishing.

## Research Index
- [Source Registry](research/sources.json)
- [Research Methodology](research/research-methodology.md)
- [Agent Skills Standard](research/agent-skills-standard.md)
- [AI Agent Compatibility](research/ai-agent-compatibility.md)
- [Poki Public Practices](research/poki-public-practices.md)
- [Game Engine Comparison](research/game-engine-comparison.md)
- [Browser Performance Engineering](research/browser-performance-engineering.md)
- [3D Asset Pipeline](research/3d-asset-pipeline.md)
- [Testing & Benchmarking](research/testing-and-benchmarking.md)
- [Cloudflare Game Delivery](research/cloudflare-game-delivery.md)
- [Browser Compatibility](research/browser-compatibility.md)
- [Dependency Licensing](research/dependency-licensing.md)
- [Research Changelog](research/research-changelog.md)
- [Deprecated APIs](research/deprecated-apis.md)
- [Unresolved Questions](research/unresolved-questions.md)
