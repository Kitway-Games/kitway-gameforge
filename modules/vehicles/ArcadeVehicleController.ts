/** Predictable arcade/parking vehicle kinematics independent of render FPS. */
export interface VehicleConfig {
  maxForwardSpeed: number;
  maxReverseSpeed: number;
  acceleration: number;
  brakeDeceleration: number;
  coastDrag: number;
  turnRateRad: number;
  gripFactor?: number;
}

export interface VehicleInputState {
  throttle: number; // [-1, 1]
  steer: number;    // [-1, 1]
  brake: boolean;
}

export class ArcadeVehicleController {
  x = 0;
  z = 0;
  headingRad = 0;
  speed = 0;

  constructor(private readonly cfg: VehicleConfig) {}

  step(input: VehicleInputState, dt: number): void {
    if (!Number.isFinite(dt) || dt <= 0) return;
    const throttle = Math.max(-1, Math.min(1, input.throttle));
    const steer = Math.max(-1, Math.min(1, input.steer));

    if (input.brake) {
      const drop = this.cfg.brakeDeceleration * dt;
      this.speed = Math.abs(this.speed) <= drop ? 0 : this.speed - Math.sign(this.speed) * drop;
    } else if (Math.abs(throttle) > 0.01) {
      this.speed += throttle * this.cfg.acceleration * dt;
    } else {
      const drag = this.cfg.coastDrag * dt;
      this.speed = Math.abs(this.speed) <= drag ? 0 : this.speed - Math.sign(this.speed) * drag;
    }

    this.speed = Math.max(-this.cfg.maxReverseSpeed, Math.min(this.cfg.maxForwardSpeed, this.speed));

    const speedRatio = Math.min(1, Math.abs(this.speed) / Math.max(2, this.cfg.maxForwardSpeed * 0.25));
    const dirSign = this.speed >= 0 ? 1 : -1;
    const grip = this.cfg.gripFactor ?? 1;
    this.headingRad += steer * this.cfg.turnRateRad * speedRatio * dirSign * grip * dt;

    this.x += Math.sin(this.headingRad) * this.speed * dt;
    this.z += Math.cos(this.headingRad) * this.speed * dt;
  }

  reset(x = 0, z = 0, headingRad = 0): void {
    this.x = x;
    this.z = z;
    this.headingRad = headingRad;
    this.speed = 0;
  }
}
