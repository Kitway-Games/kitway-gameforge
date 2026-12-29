export class PauseController {
  private paused = false;

  toggle(): boolean {
    this.paused = !this.paused;
    return this.paused;
  }

  setPaused(value: boolean): void {
    this.paused = value;
  }

  get isPaused(): boolean {
    return this.paused;
  }
}
