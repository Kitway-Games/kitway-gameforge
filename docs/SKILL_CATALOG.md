# Kitway GameForge Skill Catalog

70 canonical Agent Skills under `.agents/skills/`.

## Group A — Research & Planning

01. [`gameforge-orchestrator`](../.agents/skills/gameforge-orchestrator/SKILL.md) — Coordinate end-to-end browser game development by classifying scope and routing only required specialists.
02. [`game-market-research`](../.agents/skills/game-market-research/SKILL.md) — Analyze browser game genres, player expectations, session lengths, and public competitor mechanics without inventing metrics.
03. [`game-concept-originality`](../.agents/skills/game-concept-originality/SKILL.md) — Design original game identities, rules, environments, and verified asset-rights records free of copied IP.
04. [`game-design-document`](../.agents/skills/game-design-document/SKILL.md) — Produce a concise, testable, scope-controlled GDD aligning gameplay mechanics, budgets, and acceptance criteria.
## Group B — Core Game Engineering

05. [`browser-game-engine-selector`](../.agents/skills/browser-game-engine-selector/SKILL.md) — Select the simplest capable browser engine using requirements, licensing, bundle trade-offs, and vertical-slice evidence.
06. [`browser-game-architecture`](../.agents/skills/browser-game-architecture/SKILL.md) — Design clean, modular HTML5 project architecture with strict lifecycle, state, input, and resource disposal boundaries.
07. [`2d-html5-game-development`](../.agents/skills/2d-html5-game-development/SKILL.md) — Build responsive original 2D browser games covering sprites, tilemaps, cameras, collisions, particles, and scaling.
08. [`3d-browser-game-development`](../.agents/skills/3d-browser-game-development/SKILL.md) — Architect and build smooth real-time 3D browser games with cameras, lighting, GLB assets, physics, and WebGL/WebGPU fallback.
09. [`gameplay-mechanics-controls`](../.agents/skills/gameplay-mechanics-controls/SKILL.md) — Implement responsive, refresh-rate-independent gameplay verbs and device-agnostic keyboard, mouse, touch, and gamepad inputs.
10. [`game-physics-simulation`](../.agents/skills/game-physics-simulation/SKILL.md) — Build stable, bounded fixed-timestep collision, gravity, trigger, raycast, and rigid-body simulations.
11. [`game-ai-pathfinding`](../.agents/skills/game-ai-pathfinding/SKILL.md) — Create scalable NPC behavior, traffic systems, A* / navmesh pathfinding, and distance-throttled decision loops.
12. [`game-world-level-design`](../.agents/skills/game-world-level-design/SKILL.md) — Design compact, readable, seed-reproducible levels, roads, terrain, spawn systems, and bounded world chunks.
## Group C — Visuals & Performance

13. [`game-art-direction`](../.agents/skills/game-art-direction/SKILL.md) — Establish cohesive, original visual identity, palette hierarchy, figure-ground readability, and consistent UI styling.
14. [`3d-asset-pipeline`](../.agents/skills/3d-asset-pipeline/SKILL.md) — Inspect, clean, compress, and validate GLB/glTF models, textures, materials, LODs, and animations while preserving masters.
15. [`browser-rendering-performance`](../.agents/skills/browser-rendering-performance/SKILL.md) — Diagnose and eliminate CPU submission, GPU fill/shader, draw-call, shadow, overdraw, and rendering frame-time bottlenecks.
16. [`game-performance-profiling`](../.agents/skills/game-performance-profiling/SKILL.md) — Capture honest, repeatable FPS, frame-time percentile (median/p90/p95/p99), startup, transfer, and memory measurements.
17. [`progressive-game-loading`](../.agents/skills/progressive-game-loading/SKILL.md) — Minimize time-to-first-playable by splitting critical boot bundles, streaming secondary content, and handling network retries.
## Group D — Player Experience & Devices

18. [`mobile-cross-device-optimization`](../.agents/skills/mobile-cross-device-optimization/SKILL.md) — Adapt layouts, touch controls, DPR scaling, safe areas, thermal behavior, and quality tiers across phones, tablets, and desktops.
19. [`game-ui-ux-accessibility`](../.agents/skills/game-ui-ux-accessibility/SKILL.md) — Design readable, unobtrusive menus, HUDs, pause/settings dialogs, keyboard focus flows, and accessible controls.
20. [`game-audio-engineering`](../.agents/skills/game-audio-engineering/SKILL.md) — Implement browser-safe Web Audio music/SFX playback, gesture unlocking, voice pooling, volume groups, and clean disposal.
## Group E — Data, Security & Platform

21. [`game-save-systems`](../.agents/skills/game-save-systems/SKILL.md) — Build resilient, versioned local/IndexedDB persistence with schema validation, migrations, and storage-denial fallback.
22. [`game-multiplayer-networking`](../.agents/skills/game-multiplayer-networking/SKILL.md) — Design secure, authoritative WebSocket/WebRTC multiplayer architectures with interpolation, reconciliation, and reconnect handling.
23. [`browser-game-security`](../.agents/skills/browser-game-security/SKILL.md) — Enforce least-privilege iframe sandboxing, CSP, strict postMessage validation, XSS prevention, and secret isolation.
24. [`kitway-platform-integration`](../.agents/skills/kitway-platform-integration/SKILL.md) — Prepare standalone portable HTML5 builds, relative paths, fullscreen/Escape handling, and isolated iframe integration for Kitway Games.
25. [`cloudflare-game-deployment`](../.agents/skills/cloudflare-game-deployment/SKILL.md) — Plan secure versioned Cloudflare R2 asset delivery, caching headers, CORS rules, MIME types, promotion, and rollback.
## Group F — Testing & Release

26. [`game-qa-testing`](../.agents/skills/game-qa-testing/SKILL.md) — Verify real game behavior through unit tests, HTTP-served Playwright smoke tests, error collection, and regression suites.
27. [`browser-compatibility-testing`](../.agents/skills/browser-compatibility-testing/SKILL.md) — Test and honestly report compatibility across Chromium, Edge, Firefox, Safari, Android, and iOS browsers.
28. [`game-analytics-privacy`](../.agents/skills/game-analytics-privacy/SKILL.md) — Design minimal, consent-aware performance and gameplay telemetry that never slows gameplay or leaks personal data.
29. [`game-page-seo-metadata`](../.agents/skills/game-page-seo-metadata/SKILL.md) — Write accurate, original host-page descriptions, controls, instructions, thumbnail briefs, and valid structured-data inputs.
30. [`game-release-auditor`](../.agents/skills/game-release-auditor/SKILL.md) — Execute the final evidence-based release gate audit across originality, gameplay, visuals, performance, security, and packaging.
## Group G — Engine Specialists

31. [`babylonjs-game-engineering`](../.agents/skills/babylonjs-game-engineering/SKILL.md) — Implement modular, high-performance Babylon.js 3D browser games using ES tree-shaking, instancing, LOD, AssetContainers, and clean disposal.
32. [`playcanvas-game-engineering`](../.agents/skills/playcanvas-game-engineering/SKILL.md) — Build compact, fast-loading PlayCanvas engine-only or editor-exported 3D games with entities, components, batching, and asset registries.
33. [`threejs-game-engineering`](../.agents/skills/threejs-game-engineering/SKILL.md) — Build custom Three.js 3D games and visual experiences with disciplined renderer config, InstancedMesh, GLTFLoader, and manual GPU disposal.
34. [`phaser-game-engineering`](../.agents/skills/phaser-game-engineering/SKILL.md) — Build polished 2D games in Phaser with structured scenes, tilemaps, Arcade/Matter physics, atlases, object groups, and clean restarts.
35. [`pixijs-game-engineering`](../.agents/skills/pixijs-game-engineering/SKILL.md) — Build high-throughput sprite-heavy 2D games and custom renderers using PixiJS scene graphs, texture atlases, batching, and explicit disposal.
36. [`canvas-game-engineering`](../.agents/skills/canvas-game-engineering/SKILL.md) — Build ultra-fast, zero-dependency HTML5 Canvas 2D games with crisp DPR scaling, offscreen caching, pooling, and responsive input.
37. [`webgl-webgpu-engineering`](../.agents/skills/webgl-webgpu-engineering/SKILL.md) — Manage graphics backend selection, capability detection, shader compilation stutters, context/device loss recovery, and GPU limits.
38. [`editor-engine-web-export`](../.agents/skills/editor-engine-web-export/SKILL.md) — Evaluate, configure, and optimize browser exports from Godot, Unity, Defold, and Cocos Creator including WASM and hosting headers.
## Group H — Simulation & Gameplay Systems

39. [`vehicle-driving-simulation`](../.agents/skills/vehicle-driving-simulation/SKILL.md) — Design responsive, enjoyable arcade-to-semi-sim car, truck, and motorcycle driving controllers, traction, braking, and recovery.
40. [`racing-game-systems`](../.agents/skills/racing-game-systems/SKILL.md) — Implement race state flows, ordered checkpoints, lap timing, standings, opponent rubber-banding/racing lines, and countdowns.
41. [`flight-game-simulation`](../.agents/skills/flight-game-simulation/SKILL.md) — Build intuitive browser flight controllers covering simplified lift/drag/pitch/roll/yaw, stalls, landing gear, altitude, and camera feel.
42. [`machinery-construction-simulation`](../.agents/skills/machinery-construction-simulation/SKILL.md) — Implement articulated equipment (excavators, cranes, forklifts, tractors), multi-part rigs, load attachment, and task validation.
43. [`character-controller-engineering`](../.agents/skills/character-controller-engineering/SKILL.md) — Build responsive 2D/3D character locomotion with grounding checks, slopes, steps, jumps, coyote time, moving platforms, and animation sync.
44. [`game-camera-engineering`](../.agents/skills/game-camera-engineering/SKILL.md) — Implement smooth, readable, collision-aware follow, orbit, chase, isometric, and transition cameras without motion sickness.
45. [`game-animation-systems`](../.agents/skills/game-animation-systems/SKILL.md) — Build clean skeletal, sprite, and procedural animation state machines with blending, root-motion discipline, and offscreen throttling.
46. [`game-combat-action-systems`](../.agents/skills/game-combat-action-systems/SKILL.md) — Design crisp, fair, original action mechanics covering hitboxes/hurtboxes, invulnerability frames, telegraphs, knockback, and pacing.
## Group I — Professional Game Design

47. [`game-core-loop-design`](../.agents/skills/game-core-loop-design/SKILL.md) — Craft tight, immediately understandable, rewarding core gameplay loops that motivate replay inside browser play sessions.
48. [`game-progression-balancing`](../.agents/skills/game-progression-balancing/SKILL.md) — Design smooth difficulty curves, pacing beats, unlock cadence, star ratings, and tunable data tables free of unwinnable spikes.
49. [`game-economy-design`](../.agents/skills/game-economy-design/SKILL.md) — Model balanced in-game currencies, sources, sinks, upgrade costs, and anti-exploit validation without manipulative dark patterns.
50. [`game-tutorial-onboarding`](../.agents/skills/game-tutorial-onboarding/SKILL.md) — Design frictionless first-play onboarding using interactive signifiers, progressive hints, and minimal text.
51. [`game-feel-polish`](../.agents/skills/game-feel-polish/SKILL.md) — Elevate responsiveness and satisfaction with crisp anticipation, hitstop, micro-shake, audio layering, easing, and visual feedback.
52. [`game-playtesting-research`](../.agents/skills/game-playtesting-research/SKILL.md) — Plan structured human playtesting sessions, record unbiased observations, triage friction points, and drive iterative fixes.
53. [`game-localization`](../.agents/skills/game-localization/SKILL.md) — Prepare games for multilingual delivery including English, Arabic, RTL mirroring, dynamic font loading, and text expansion.
## Group J — Advanced Graphics & Assets

54. [`game-lighting-shadows`](../.agents/skills/game-lighting-shadows/SKILL.md) — Craft crisp, readable, mobile-friendly lighting combining hemisphere fills, baked lightmaps, blob shadows, and bounded real-time shadows.
55. [`game-material-shader-engineering`](../.agents/skills/game-material-shader-engineering/SKILL.md) — Optimize PBR materials, custom GLSL/WGSL shaders, texture channels, alpha modes, and shader compilation costs across browsers.
56. [`game-vfx-particles`](../.agents/skills/game-vfx-particles/SKILL.md) — Create crisp, readable, memory-pooled particle systems, skid marks, trails, weather, and impact flashes without frame drops.
57. [`game-2d-asset-pipeline`](../.agents/skills/game-2d-asset-pipeline/SKILL.md) — Prepare crisp, compact sprite sheets, texture atlases, WebP/AVIF/PNG assets, SVG icons, and bitmap fonts for fast 2D loading.
58. [`blender-game-asset-workflow`](../.agents/skills/blender-game-asset-workflow/SKILL.md) — Prepare original, game-ready Blender models with clean scale, topology, pivots, UVs, baked PBR textures, and glTF 2.0 export profiles.
59. [`game-world-streaming`](../.agents/skills/game-world-streaming/SKILL.md) — Partition large 3D/2D worlds into bounded chunks with hysteresis loading, background fetch queues, and strict eviction/disposal.
60. [`game-adaptive-quality`](../.agents/skills/game-adaptive-quality/SKILL.md) — Implement hysteresis-based High/Medium/Low graphics tiers and dynamic resolution scaling that preserve gameplay fairness.
## Group K — Production Engineering

61. [`game-memory-resource-management`](../.agents/skills/game-memory-resource-management/SKILL.md) — Enforce explicit resource ownership, DisposableScope cleanup, listener/timer/worker teardown, and restart-cycle leak verification.
62. [`game-build-bundle-optimization`](../.agents/skills/game-build-bundle-optimization/SKILL.md) — Minimize JavaScript/WASM/CSS initial transfer via tree-shaking, code splitting, dependency audits, and reproducible production builds.
63. [`game-debugging-diagnostics`](../.agents/skills/game-debugging-diagnostics/SKILL.md) — Isolate intermittent bugs, physics glitches, blank canvases, and regressions via minimal reproduction, root-cause analysis, and tests.
64. [`game-replay-determinism`](../.agents/skills/game-replay-determinism/SKILL.md) — Make game logic reproducible using seeded PRNG, fixed timesteps, input logs, and state checksums for debugging and ghosts.
65. [`game-worker-parallelism`](../.agents/skills/game-worker-parallelism/SKILL.md) — Offload heavy pathfinding, procedural generation, or decoding to Web Workers (and optional OffscreenCanvas) only when profiling justifies it.
## Group L — Repository & Maintenance

66. [`game-package-validation`](../.agents/skills/game-package-validation/SKILL.md) — Validate standalone HTML5 game builds and ZIP archives for root index.html, relative paths, forbidden files, and offline portability.
67. [`game-dependency-license-management`](../.agents/skills/game-dependency-license-management/SKILL.md) — Track software dependencies, lockfiles, permissive vs copyleft licenses, asset provenance, and accurate third-party notices.
68. [`game-post-release-maintenance`](../.agents/skills/game-post-release-maintenance/SKILL.md) — Manage post-launch defect triage, patch versioning, regression prevention, safe hotfixes, and rollback execution plans.
69. [`gameforge-skill-authoring`](../.agents/skills/gameforge-skill-authoring/SKILL.md) — Author, review, validate, evaluate, and deprecate canonical Kitway GameForge Agent Skills compliant with the open spec.
70. [`gameforge-research-maintenance`](../.agents/skills/gameforge-research-maintenance/SKILL.md) — Keep GameForge's research registry, engine compatibility notes, API guidance, and review dates accurate and up to date.
