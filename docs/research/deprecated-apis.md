# Deprecated & Discouraged Patterns to Avoid

- **ScriptProcessorNode** (Web Audio) -> use Web Audio `AudioBufferSourceNode` / `AudioWorklet`.
- **Legacy AppCache** -> use standard HTTP Cache-Control + versioned paths.
- **Unbounded `dt` physics updates** -> use fixed timestep with clamped accumulator.
- **Direct `innerHTML` with untrusted data** -> use safe DOM APIs / framework text bindings.
- **Unrestricted `postMessage('*', ...)`** -> validate explicit target/source origin and schema.
- **User-agent sniffing for quality tiers** -> prefer capability detection + measured frame-time adaptation.
