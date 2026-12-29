# Remaining Work (Post-Independent Audit)

All local static checks, Python/TS unit tests, skill quality upgrades (`v0.2.0`), defect fixes, and headless Chromium smoke/interaction tests pass. Only the items below remain outside what can be verified inside this local container:

1. **GitHub Publishing & Remote CI (Owner Action)**
   - Create a private GitHub repository named `kitway-gameforge`.
   - Push the local repository and verify all 11 workflows under `.github/workflows/` complete green remotely.
2. **Engine-Installed Benchmarks (6 Remaining Config-Only Labs)**
   - Add runnable engine harnesses for `babylon-3d-lab`, `loading-network-lab`, `phaser-2d-lab`, `pixijs-rendering-lab`, `playcanvas-3d-lab`, and `threejs-3d-lab` in projects where those engines are installed.
3. **Physical Device & Cross-Browser QA**
   - Test playable games on real iOS Safari, Android Chrome, Firefox, and mid-range desktop GPUs; record verified provenance-tagged JSON using `scripts/validate_measurements.py` and `scripts/analyze_frame_times.py`.
4. **Live Multi-Model LLM Behavioral Evaluations**
   - Run the 210 individual + 14 multi-skill scenarios against live agent models to measure real-world precision/recall and instruction adherence.
5. **Optional Standalone Package Cleanup**
   - Before publishing as a standalone npm package, separate the AI Studio preview wrapper dependencies (`@google/genai`, `express`, `dotenv`) in root `package.json` from the zero-dependency repository core.
6. **Optional Deduplication**
   - Point `benchmarks/2d-canvas-lab/` at a dedicated synthetic benchmark workload rather than duplicating `templates/games/canvas-arcade/game.js`.
