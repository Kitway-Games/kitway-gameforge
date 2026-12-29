# Racing Game Systems — Technical Reference

## Race State & Fairness Rules
- **Anti-shortcut validation:** require passing ordered checkpoints around the track before incrementing `lap`; track signed distance along spline for accurate live position standings.
- **Gentle catch-up (optional):** if using rubber-banding, keep it subtle and cap opponent speed realistically so player skill always matters.
- **Instant recovery:** if a car spins or gets pinned off-track, offer a `1-tap` respawn pointing straight down the current track tangent.
