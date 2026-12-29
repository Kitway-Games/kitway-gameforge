# Game Economy Design — Technical Reference

## Sources, Sinks & Anti-Exploit Checklist
- **Every currency needs a sink:** unconstrained coin accumulation kills progression meaning within 10 minutes.
- **Clamp server/local math:** reject negative purchase quantities, `NaN`, or integer overflow (`Number.isSafeInteger`).
- **Respect fair pacing:** measure time-to-first-upgrade (ideal: `< 2 minutes`) and avoid predatory dark patterns or accidental paywall deadlocks.
