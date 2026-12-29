# Browser Game Engine Comparison & Decision Matrix

Research date: 2026-12-29

| Engine | Best Fit | Rendering | Key Trade-off |
|---|---|---|---|
| HTML5 Canvas | Small arcade, puzzle, casual 2D | Canvas 2D | Zero engine overhead; build systems manually |
| Phaser | Platformers, tilemaps, arcade 2D | WebGL / Canvas | Integrated scenes & physics; framework conventions |
| PixiJS | Sprite-heavy 2D, custom renderers | WebGL / WebGPU | Fast rendering; gameplay architecture is yours |
| Babylon.js | Driving, parking, farming, 3D action | WebGL2 / WebGPU | Rich built-in 3D tooling; control tree-shaking/size |
| PlayCanvas | Web-native component 3D, mobile 3D | WebGL2 / WebGPU | Great asset/component runtime; editor terms differ |
| Three.js | Custom 3D visual experiences | WebGL2 / WebGPU | Flexible renderer; assemble game systems manually |
| Defold | Compact cross-platform 2D/light 3D | WebAssembly / WebGL | Separate editor & Lua workflow |
| Cocos Creator | Editor-driven 2D/3D teams | Web export | Inspect exported bundle & runtime overhead |
| Godot Web | Existing Godot projects | WASM / WebGL2 | Startup cost; C#/threading hosting constraints |
| Unity Web | High-investment existing Unity games | WASM / WebGL2 | Download/memory footprint on lower-end mobile |

**Note:** No unmeasured engine byte sizes are fabricated here. Run a representative vertical-slice comparison before committing a major project.
