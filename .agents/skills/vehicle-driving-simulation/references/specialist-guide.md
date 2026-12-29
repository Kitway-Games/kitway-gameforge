# Vehicle Dynamics, Suspension & Handling Tuning Reference

## 1. Movement Model Comparison
| Model | Use Case | CPU Cost | Failure Mode | Mitigation |
|---|---|---|---|---|
| Kinematic Bicycle | Parking, top-down, casual city | Minimal | Instant wall clipping, flat slopes | Swept circle/OBB resolve + slope pitch visual |
| Arcade Force + Heading | Mobile street racers, stunt driving | Low | Uncanny ice-skating if `lat` un-damped | Exponential lateral damping (`Math.exp(-grip * dt)`) |
| 4-Wheel Raycast Suspension | Off-road, rally, semi-sim | Medium | Curb launch, spring resonance | Clamp spring force, tune damping ratio `zeta = 0.6–0.85` |
| Hinge/Constraint Rigidbodies | Heavy articulated trucks/trailers | High | Joint explosion at low tick rates | Substep at 120 Hz, lower mass ratio `< 4:1` |

## 2. Suspension & Weight Transfer Math
For raycast wheels, compute compression `c = restLength - hitDistance` and vertical velocity `v_c = (c - prevC) / dt`:
- Spring force: `F_s = k * c` (stiffness `k` scales with `chassisMass * g / (4 * targetSag)`)
- Damper force: `F_d = b * v_c` where critical damping `b_crit = 2 * sqrt(k * m_wheel)`; target `b = 0.65 * b_crit` (bump) to `0.85 * b_crit` (rebound)
- Clamp `F = Math.max(0, Math.min(maxForce, F_s + F_d))` so wheels never pull the car downward into the ground.

## 3. Baseline Surface Friction Table
| Surface | `driveGrip` | `brakeGrip` | `lateralGrip` | `drag` | Visual/Audio Cue |
|---|---|---|---|---|---|
| Asphalt | 1.00 | 1.00 | 8.5 | 0.12 | Dark skid mark on slip, sharp tire chirp |
| Concrete (garage) | 0.96 | 0.95 | 8.0 | 0.13 | Faint rubber squeak at full lock |
| Gravel / Dirt | 0.78 | 0.72 | 4.6 | 0.32 | Brown dust plume, loose rumble loop |
| Grass | 0.68 | 0.60 | 3.4 | 0.45 | Green blade puff, muffled rolling noise |
| Ice / Wet oil | 0.38 | 0.35 | 1.6 | 0.06 | Glossy trail, sliding hum |

## 4. Handling Regression Checks
1. **Braking stop test:** Zero-throttle straight run at max speed -> full brake -> record distance and verify monotonic speed decrease (no sign flip oscillation).
2. **Slalom stability:** Alternate left/right steer every 0.8 s at 70% top speed; confirm lateral slip settles within 0.5 s of releasing steer.
3. **Parking sightline test:** On reverse, pivot chase camera gently behind trunk direction; draw subtle front-wheel angle indicator lines so players read angles visually without trial-and-error.
4. **Heavy vehicle feel:** Increase steering latency (slew limit), lower `accel/brake`, widen turning radius, and apply diesel RPM pitch lag; keep camera farther back to maintain sightlines.
5. **Fixed-timestep parity harness:** Run `stepVehicle` with `dt = 1/60` driven by outer loops of 16.67 ms vs 33.33 ms vs jittery 8–45 ms; assert final `(x, z, yaw)` matches within `1e-3`.

## 5. Common Anti-Patterns
- Multiplying velocity by `0.98` per frame without `dt` (cars feel sluggish on 120 Hz phones and twitchy on 30 Hz laptops).
- Using identical deceleration for brake and reverse (players accidentally bounce backwards when stopping).
- High center-of-mass matching visual SUV height (triggers rollover on gentle cornering).
- Instant mission-fail on 2 cm bumper contact during parking (replace with scrape counter + soft impulse bounce).
