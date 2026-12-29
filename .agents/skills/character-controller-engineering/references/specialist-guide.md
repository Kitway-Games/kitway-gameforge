# Character Controller Engineering — Technical Reference

## Grounding, Slopes & Step-Up Rules
- **Capsule over box:** capsule colliders slide cleanly across bevels and tile seams where boxes snag on internal edges.
- **Slope limit:** compute `dot(groundNormal, UP) >= Math.cos(maxSlopeRad)`; project horizontal velocity onto the slope tangent when grounded so characters don't bounce down ramps.
- **Variable jump cut:** multiply upward `vy` by `0.5` when jump is released early for crisp height control.
- **Ledge forgiveness:** `80–120 ms` coyote time and `80–120 ms` jump buffer dramatically reduce perceived missed inputs.
