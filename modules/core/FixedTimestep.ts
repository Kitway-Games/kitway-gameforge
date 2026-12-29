/** Bounded fixed-timestep accumulator preventing spiral-of-death after tab pauses. */
export interface FixedTimestepConfig {
  stepSeconds?: number;
  maxFrameDeltaSeconds?: number;
  maxStepsPerFrame?: number;
}

export class FixedTimestep {
  readonly stepSeconds: number;
  readonly maxFrameDeltaSeconds: number;
  readonly maxStepsPerFrame: number;
  private accumulator = 0;

  constructor(config: FixedTimestepConfig = {}) {
    this.stepSeconds = config.stepSeconds ?? 1 / 60;
    this.maxFrameDeltaSeconds = config.maxFrameDeltaSeconds ?? 0.05;
    this.maxStepsPerFrame = config.maxStepsPerFrame ?? 6;
    if (this.stepSeconds <= 0) throw new RangeError('stepSeconds must be positive');
    if (this.maxFrameDeltaSeconds <= 0) throw new RangeError('maxFrameDeltaSeconds must be positive');
    if (this.maxStepsPerFrame < 1) throw new RangeError('maxStepsPerFrame must be >= 1');
  }

  /** Advance simulation by clamped frame delta; returns interpolation alpha in [0, 1). */
  advance(rawDeltaSeconds: number, onStep: (dt: number) => void): { steps: number; alpha: number } {
    if (!Number.isFinite(rawDeltaSeconds) || rawDeltaSeconds <= 0) {
      return { steps: 0, alpha: this.accumulator / this.stepSeconds };
    }
    this.accumulator += Math.min(rawDeltaSeconds, this.maxFrameDeltaSeconds);
    let steps = 0;
    while (this.accumulator >= this.stepSeconds && steps < this.maxStepsPerFrame) {
      onStep(this.stepSeconds);
      this.accumulator -= this.stepSeconds;
      steps++;
    }
    if (steps === this.maxStepsPerFrame) {
      this.accumulator = 0;
    }
    return { steps, alpha: this.accumulator / this.stepSeconds };
  }

  reset(): void {
    this.accumulator = 0;
  }
}
