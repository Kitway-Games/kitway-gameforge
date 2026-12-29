# 6. Ready-to-Use GameForge Prompts

## Build an Original 2D Game
```text
Use Kitway GameForge and activate gameforge-orchestrator.
Build an original touch-friendly 2D puzzle/arcade browser game. Select the lightest suitable engine, write a concise GDD, implement playable gameplay with pause/restart, run unit and browser tests, and report honest measured performance. Do not deploy.
```

## Build a 3D City Driving / Parking Simulator
```text
Use Kitway GameForge and activate gameforge-orchestrator.
Build an original low-poly 3D browser driving/parking simulator. Compare Babylon.js and PlayCanvas, implement vehicle steering/braking/reverse, follow camera, keyboard + mobile touch controls, High/Medium/Low quality tiers, progressive chunk loading, and instant restart. Profile before optimizing. Package standalone ZIP for Kitway Games without modifying live infrastructure.
```

## Optimize a Slow Browser Game
```text
Activate game-performance-profiling first. Establish a matched baseline (p95/p99 frame time, load size, draw calls, console errors). Diagnose the real bottleneck, apply ONE controlled fix at a time via browser-rendering-performance, re-measure, and report before/after deltas honestly.
```

## Prepare for Kitway Release
```text
Activate kitway-platform-integration, browser-game-security, game-package-validation, and game-release-auditor.
Verify root index.html, relative asset paths, external dependencies, sandboxed iframe behavior, rollback plan, and full PASS/FAIL/NOT VERIFIED gate matrix. Keep ads outside iframe. Do not publish.
```
