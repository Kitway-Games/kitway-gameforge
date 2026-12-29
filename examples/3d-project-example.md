# Example: 3D Driving Simulator Workflow

1. Route via `gameforge-orchestrator`.
2. Draft GDD & pick `mobile-first-3d` or `lightweight-3d` profile.
3. Shortlist Babylon.js vs PlayCanvas using a micro-vertical-slice.
4. Implement `modules/vehicles/ArcadeVehicleController.ts` + `modules/cameras/FollowCamera.ts`.
5. Add chunk hysteresis via `modules/loading/ChunkLoader.ts` & quality tiers via `modules/rendering/QualityManager.ts`.
6. Profile p95/p99 frame time, audit GLB assets, and test across desktop + real mobile devices.
