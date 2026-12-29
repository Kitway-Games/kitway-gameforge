---
name: vehicle-driving-simulation
description: "Engineer arcade-to-semi-sim car, truck, and motorcycle driving controllers: steering geometry, surface traction, braking, suspension feel, fixed-timestep integration, and handling QA. Use for playable driving, parking, or off-road vehicles—not static vehicle viewers."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "H"
---

# Vehicle & Driving Simulation

## Purpose
Deliver predictable, readable, frame-rate-independent ground vehicle handling tuned to the genre (arcade, precision parking, semi-sim, or heavy truck/machinery) with explicit surface traction, braking, suspension response, and recovery behavior.

## Activation Conditions
- Playable car, truck, van, bus, or motorcycle movement and steering physics
- Precision parking games (reverse gear, bay angle/center checks, low-speed feel)
- Surface grip changes (asphalt, gravel, grass, mud, ice), handbrake drift, or suspension bounce
- Fixing flip bugs, jittering wheels, speed-dependent wobble, or FPS-dependent handling

## When Not to Activate
- Static 3D car configurators or orbit viewers (`threejs-game-engineering` / `babylonjs-game-engineering`)
- Aircraft/drone aerodynamics (`flight-game-simulation`)
- Non-vehicle character movement (`character-controller-engineering`)

## Required Inputs
- Genre target: `parking` | `arcade` | `semi-sim` | `heavy-truck`
- Expected speeds (m/s or km/h), wheelbase/dimensions, and target turning radius
- Surface list (asphalt, dirt, grass, ice) and whether reverse/handbrake are required
- Physics engine choice (custom kinematic, raycast vehicle, or rigidbody constraint)

## Decision Rules
- **If genre is precision parking** -> use a kinematic bicycle model with Ackermann turn-radius bounds, low-speed crisp steering, wheel-turn preview, and forgiving scrape vs instant-fail collisions. Tradeoff: no realistic tire slip, far fewer physics bugs.
- **If genre is arcade street/off-road** -> use a 2D/3D velocity + heading controller with lateral grip damping, speed-sensitive steering falloff, and gentle visual body roll/pitch. Tradeoff: easy to tune for fun; less physically exact weight transfer.
- **If genre is semi-sim/rally** -> use a 4-wheel raycast suspension with per-wheel spring/damper forces, longitudinal/lateral traction curves, and capped fixed-timestep substeps. Tradeoff: realistic cresting/curb response; requires careful center-of-mass and damping tuning.
- **If vehicle flips or tunnels over curbs** -> lower center-of-mass offset below axle plane, clamp vertical impulse & angular velocity, and add a `<1 s` unstuck reset (`R`).

## Step-by-Step Workflow
1. Decouple input sampling (`throttle`, `brakeReverse`, `steer`, `handbrake`, `reset`) from simulation ticks using `modules/input/InputActions.ts`.
2. Advance vehicle dynamics strictly inside a fixed-timestep accumulator (`dt = 1/60`, clamp frame delta `<= 0.05 s`) using `modules/core/FixedTimestep.ts`.
3. Compute longitudinal forces: engine torque curve or accel cap, braking force (distinct from reverse drag), rolling resistance, and quadratic aero drag.
4. Compute steering angle with speed-sensitive attenuation and exponential centering so keyboard taps remain controllable at top speed.
5. Apply per-surface grip multipliers and handbrake lateral slip clamp; sync visual wheel spin, steer yaw, and spring compression strictly *after* physics.
6. Verify turning circle, 100→0 braking distance, reverse parking angle tolerance, and 30 Hz vs 60 Hz trajectory parity before adding VFX/audio.

## Implementation Example (Fixed-Timestep Bicycle Model Core)
```ts
// Speed-sensitive steering + surface-scaled lateral grip (dt fixed at 1/60 s)
export function stepVehicle(state: VehicleState, input: VehicleInput, surf: SurfaceGrip, dt: number) {
  const speed = Math.hypot(state.vx, state.vz);
  const maxSteer = 0.62 / (1 + speed * 0.045); // tight low-speed, stable high-speed
  const targetSteer = input.steer * maxSteer;
  state.steerAngle += (targetSteer - state.steerAngle) * Math.min(1, dt * 10);

  const forwardX = Math.sin(state.yaw), forwardZ = Math.cos(state.yaw);
  const rightX = forwardZ, rightZ = -forwardX;

  let fwd = state.vx * forwardX + state.vz * forwardZ;
  let lat = state.vx * rightX + state.vz * rightZ;

  // Longitudinal accel / braking / reverse separation
  if (input.throttle > 0) fwd += state.accel * surf.driveGrip * input.throttle * dt;
  if (input.brake > 0) {
    fwd = fwd > 0.4 ? Math.max(0, fwd - state.brakeDecel * surf.brakeGrip * input.brake * dt)
                    : fwd - state.reverseAccel * input.brake * dt;
  }
  fwd *= Math.exp(-(state.rollingDrag + surf.drag) * dt);

  // Lateral grip damping (handbrake lowers rear stability intentionally)
  const grip = input.handbrake ? surf.lateralGrip * 0.32 : surf.lateralGrip;
  lat *= Math.exp(-grip * dt);

  const yawRate = (fwd / state.wheelbase) * Math.tan(state.steerAngle);
  state.yaw += yawRate * dt;
  state.vx = Math.sin(state.yaw) * fwd + Math.cos(state.yaw) * lat;
  state.vz = Math.cos(state.yaw) * fwd - Math.sin(state.yaw) * lat;
  state.x += state.vx * dt;
  state.z += state.vz * dt;
}
```

## Required Outputs
- Decoupled vehicle controller module matching `modules/vehicles/ArcadeVehicleController.ts` conventions
- Tunable handling config JSON (wheelbase, accel, brake, steer curve, surface grip table, reset cooldown)
- Handling verification table (turning radius, braking distance, 30 Hz vs 60 Hz drift delta)

## Verification
- **Frame-rate independence:** Drive identical timed inputs at 30 Hz and 60 Hz display ticks with `FixedTimestep(1/60)`; final position delta must be `< 0.5%`.
- **Turning circle:** Measure full-lock diameter at 5 m/s vs 20 m/s; verify high-speed radius widens smoothly without spinout.
- **Braking & reverse:** Verify braking stops monotonically from max speed without oscillation, and reverse engages only after speed `< 0.4 m/s`.
- **Surface delta:** Confirm grass/ice measurably increases stopping distance and lateral slide vs asphalt.
- **Recovery:** Flip or wedge vehicle against a barrier and confirm reset restores upright clearance within 1 second.

## Failure Handling
- Clamp `dt <= 0.05 s` to avoid huge post-tab-switch leaps.
- Clamp yaw rate and vertical suspension force impulses so curbs cannot launch the chassis.
- Keep scrape tolerance distinct from hard fail in parking games to prevent unfair resets.

## Security and Safety
Validate external handling JSON configs numerically (reject `NaN`, negative wheelbase, or unbounded accel) before instantiating controllers. Keep simulation modules free of DOM or network calls.

## Supporting References
- [Vehicle dynamics, suspension, and tuning guide](references/specialist-guide.md)
- [Vehicle simulation standard](../../../standards/vehicle-simulation-standard.md)
- [Driving template prototype](../../../templates/games/babylon-driving-simulator/game.js)
- [Parking template prototype](../../../templates/games/babylon-parking-simulator/game.js)
