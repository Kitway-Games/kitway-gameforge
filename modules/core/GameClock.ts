/** Pause-aware monotonic simulation clock. */
export class GameClock {
  private elapsedSeconds = 0;
  private paused = false;

  tick(dtSeconds: number): number {
    if (this.paused || !Number.isFinite(dtSeconds) || dtSeconds <= 0) return 0;
    this.elapsedSeconds += dtSeconds;
    return dtSeconds;
  }

  setPaused(paused: boolean): void {
    this.paused = paused;
  }

  get elapsed(): number {
    return this.elapsedSeconds;
  }

  get isPaused(): boolean {
    return this.paused;
  }

  reset(): void {
    this.elapsedSeconds = 0;
    this.paused = false;
  }
}
