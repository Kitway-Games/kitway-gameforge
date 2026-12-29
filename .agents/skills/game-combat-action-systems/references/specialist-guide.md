# Game Combat & Action Systems — Technical Reference

## Fairness & Feel Rules
- **Clear telegraphing:** every dangerous enemy attack needs an unmistakable visual + audio anticipation pose before active frames begin.
- **Favor the player on edge hits:** slightly smaller player *hurtbox* than visual sprite, slightly generous player *hitbox*.
- **Invulnerability frames (i-frames):** prevent multi-hit instant deletion inside overlapping hazards; flash character briefly so i-frame duration reads visually.
- **Input buffering:** queue dodge/attack presses inside the last `100–140 ms` of recovery.
