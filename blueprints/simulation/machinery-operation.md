# Blueprint: Machinery Operation Simulator

- **Dimension / Category:** `simulation`
- **Primary Engine Candidate:** `babylonjs` | **Alternative:** `playcanvas`
- **Core Premise:** Forklift/loader precision tasks, clamped joints, clear target ghosts, and mobile dual-stick.

## Design & Engineering Spec
1. **Genre Definition & Audience:** Browser players seeking immediate machinery operation simulator sessions on desktop and mobile.
2. **Originality Guidance:** Build original titles, maps, UI, vehicles/characters, and audio — borrow only abstract genre verbs.
3. **Core Loop:** Start -> Clear objective cue -> Active skill input -> Feedback/score -> Escalation or instant retry.
4. **Recommended Engines:** Evaluate `babylonjs` vs `playcanvas` using a brief vertical slice before locking.
5. **Required Systems:** Fixed-timestep simulation, input actions, HUD/pause/restart, audio buses, local versioned saves.
6. **Camera Design:** Frame-rate-independent damping with clear look-ahead and obstruction safety.
7. **Input Design:** Keyboard + mouse for desktop; >=44px touch targets with `pointercancel` safety on mobile.
8. **Physics & AI:** Simplest stable colliders; throttle background AI away from player view.
9. **Level & World Design:** Seeded or curated compact arenas; validate reachability and spawn clearance.
10. **Visual & Asset Direction:** Strong figure-ground contrast, shared materials, LOD/instancing/atlases as profiled.
11. **Audio Direction:** Original/licensed SFX with gesture unlock, mute toggle, and voice caps.
12. **Mobile & Adaptive Quality:** DPR clamping, safe areas, High/Medium/Low manual + auto quality tiers.
13. **Performance Risks:** Watch draw calls, overdraw, shadow frustums, GC bursts, and restart memory retention.
14. **Testing Scenarios:** Startup, movement, objective win/fail, pause/resume, resize, restart x10, storage denial.
15. **Release Criteria:** Satisfy `config/release-gates.json` with measured evidence; mark unexecuted checks `NOT VERIFIED`.
