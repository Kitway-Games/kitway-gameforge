# Browser Game Engine Selector — Technical Reference

## Engine Selection Matrix
| Requirement | Recommended Choice | Why |
|---|---|---|
| Tiny zero-dep arcade / puzzle (`< 50 KB`) | Native HTML5 Canvas 2D | Zero engine payload, instant boot |
| 2D platformer / tilemap / quick jam | Phaser 3 | Built-in Arcade Physics, tilemaps, scene manager |
| High-count 2D sprites / custom UI FX | PixiJS | Fast WebGL/WebGPU sprite batching, slim core |
| 3D driving, parking, physics, editors | Babylon.js | Rich tooling, thin instances, mature loader/physics |
| Custom 3D visuals / R3F / lightest 3D core | Three.js | Maximum shader control, wide ecosystem |
| Lean mobile-first 3D or editor export | PlayCanvas | Compact runtime, fast scene loading |

Always verify license compatibility (`MIT`/`Apache-2.0`) and measure gzipped runtime cost before locking an engine.
