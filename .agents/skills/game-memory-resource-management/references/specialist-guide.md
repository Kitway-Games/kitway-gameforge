# Memory & GPU Resource Leak-Hunting Reference

## 1. Silent Browser Game Leaks (JS Garbage Collector Cannot Free These!)
| Resource | Why JS GC Misses It | Required Explicit Call |
|---|---|---|
| Three.js / WebGL Geometry | Holds GPU VBO/IBO until released | `geometry.dispose()` |
| Textures / RenderTargets | Holds multi-MB GPU VRAM | `texture.dispose()` / `rt.dispose()` |
| Babylon Scene / Mesh | Retained by scene arrays & observables | `mesh.dispose()` / `scene.dispose()` |
| Window/Document Listeners | Global root retains closure + entire scene | `removeEventListener(...)` via `AbortController` or scope |
| `requestAnimationFrame` / Timers | Loops forever & multiplies speed on restart | `cancelAnimationFrame(id)` / `clearTimeout(id)` |
| `AudioBufferSourceNode` / `ObjectURL` | Blob URLs pin full bytes in browser | `URL.revokeObjectURL(url)` / `node.disconnect()` |

## 2. The 3-Snapshot Heap Diff Protocol
1. Boot game -> enter level -> exit -> trigger GC (Snapshot **A**).
2. Play through 1 full level -> restart -> exit -> trigger GC (Snapshot **B**, absorbs one-time JIT/shader caches).
3. Repeat 5 more times -> exit -> trigger GC (Snapshot **C**).
4. Compare **Objects allocated between B and C still alive at C**. Anything retained strictly from level actors/UI/textures is a guaranteed leak.

## 3. Mobile Safari Tab-Kill Guardrails
iOS Safari terminates tabs silently when total process memory (JS + decoded images + WebGL VRAM + audio) spikes. Keep decoded textures minimal, avoid keeping raw `ArrayBuffer` copies after upload to WebGL, and release previous level assets *before* allocating the next level whenever possible.
