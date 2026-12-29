# Blockers & External Dependencies

There are **zero local code or validation blockers**.

## Remaining External / Manual Gates (Cannot Be Executed Inside Container)
1. **GitHub Push & Remote CI**: Creating the private `kitway-gameforge` GitHub repository and pushing requires owner credentials and explicit approval.
2. **Physical Mobile/Desktop Device QA**: Real FPS, frame-time percentiles, GPU time, thermal throttling, battery drain, and touch ergonomics must be measured on real iOS/Android/desktop devices.
3. **Engine-Installed WebGL/WebGPU Benchmarks**: The 6 engine-specific benchmark folders currently store honest configs (`baseline_recorded: false`) because full runtime packages are not bundled in zero-dependency templates.
4. **Live Multi-Model LLM Behavioral Evals**: Running the 224 eval scenarios against live LLMs requires external API keys and billing.
