# 3D Browser Game Development — Technical Reference

## 3D First-Playable Budgets
| Target | Initial Download | Draw Calls | Active Triangles | Target DPR |
|---|---|---|---|---|
| Mobile WebGL2 | `< 4 MB` | `< 120` | `< 150k` | `<= 1.5` |
| Desktop WebGL2 | `< 12 MB` | `< 350` | `< 600k` | `<= 2.0` |

## Core Architectural Rules
- Separate scene graph transforms from physics state so physics runs without requiring GPU renders in unit tests.
- Always wire `webglcontextlost` and `webglcontextrestored` before declaring a 3D web game shippable.
- Prefer 1 directional sun + hemisphere fill over multiple shadow-casting dynamic lights.
