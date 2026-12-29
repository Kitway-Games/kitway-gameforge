# Game Feel & Polish — Technical Reference

## High-Impact Juice (Zero Heavy Assets Required)
- **Hitstop (`30–65 ms`):** freeze simulation briefly on heavy impact while letting subtle camera shake play.
- **Squash & stretch:** brief `scaleY = 0.85, scaleX = 1.15` on jump takeoff / landing, damped back to `1.0`.
- **Input echo:** animate button press, steering wheel angle, or reticle flash on the *exact* frame input arrives.
- **Restraint:** always expose reduced-motion toggle to disable screen shake & flashes for accessibility.
