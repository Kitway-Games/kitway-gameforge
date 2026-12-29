import { FixedTimestep } from './FixedTimestep';

/** Safe rAF loop supporting pause/resume, delta clamping, and clean teardown. */
export class GameLoop {
  private rafId: number | null = null;
  private lastTimestamp = 0;
  private running = false;
  private readonly stepper: FixedTimestep;

  constructor(
    private readonly onFixedUpdate: (dt: number) => void,
    private readonly onRender: (alpha: number, frameMs: number) => void,
    stepSeconds = 1 / 60,
  ) {
    this.stepper = new FixedTimestep({ stepSeconds });
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTimestamp = 0;
    this.rafId = requestAnimationFrame(this.tick);
  }

  stop(): void {
    if (!this.running) return;
    this.running = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.lastTimestamp = 0;
    this.stepper.reset();
  }

  get isRunning(): boolean {
    return this.running;
  }

  private readonly tick = (now: number): void => {
    if (!this.running) return;
    const frameMs = this.lastTimestamp > 0 ? Math.max(0, now - this.lastTimestamp) : 0;
    this.lastTimestamp = now;
    const { alpha } = this.stepper.advance(frameMs / 1000, this.onFixedUpdate);
    this.onRender(alpha, frameMs);
    this.rafId = requestAnimationFrame(this.tick);
  };
}
