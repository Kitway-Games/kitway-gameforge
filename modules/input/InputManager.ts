import { clampAxis, createEmptyInput, type InputActionState } from './InputActions';

export class InputManager {
  private readonly heldKeys = new Set<string>();
  private virtualX = 0;
  private virtualY = 0;
  private virtualPrimary = false;
  private virtualBrake = false;
  private pauseQueued = false;

  onKeyDown(code: string): void {
    if (code === 'Escape' || code === 'KeyP') this.pauseQueued = true;
    this.heldKeys.add(code);
  }

  onKeyUp(code: string): void {
    this.heldKeys.delete(code);
  }

  setVirtualStick(x: number, y: number): void {
    this.virtualX = clampAxis(x);
    this.virtualY = clampAxis(y);
  }

  setVirtualButtons(primary: boolean, brake = false): void {
    this.virtualPrimary = primary;
    this.virtualBrake = brake;
  }

  /** Must be called on blur, visibilitychange, pointercancel, and state transitions. */
  clearAll(): void {
    this.heldKeys.clear();
    this.virtualX = 0;
    this.virtualY = 0;
    this.virtualPrimary = false;
    this.virtualBrake = false;
    this.pauseQueued = false;
  }

  sample(): InputActionState {
    const state = createEmptyInput();
    const kx = Number(this.heldKeys.has('ArrowRight') || this.heldKeys.has('KeyD'))
      - Number(this.heldKeys.has('ArrowLeft') || this.heldKeys.has('KeyA'));
    const ky = Number(this.heldKeys.has('ArrowDown') || this.heldKeys.has('KeyS'))
      - Number(this.heldKeys.has('ArrowUp') || this.heldKeys.has('KeyW'));
    state.moveX = Math.max(-1, Math.min(1, kx || this.virtualX));
    state.moveY = Math.max(-1, Math.min(1, ky || this.virtualY));
    state.primary = this.heldKeys.has('Space') || this.virtualPrimary;
    state.brake = this.heldKeys.has('ShiftLeft') || this.heldKeys.has('ShiftRight') || this.virtualBrake;
    state.pausePressed = this.pauseQueued;
    this.pauseQueued = false;
    return state;
  }
}
