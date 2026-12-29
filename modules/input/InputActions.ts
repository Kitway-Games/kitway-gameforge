/** Semantic device-independent input snapshot cleared safely on blur/cancel. */
export interface InputActionState {
  moveX: number;
  moveY: number;
  primary: boolean;
  secondary: boolean;
  brake: boolean;
  pausePressed: boolean;
}

export function createEmptyInput(): InputActionState {
  return { moveX: 0, moveY: 0, primary: false, secondary: false, brake: false, pausePressed: false };
}

export function clampAxis(value: number, deadzone = 0.08): number {
  if (!Number.isFinite(value)) return 0;
  if (Math.abs(value) < deadzone) return 0;
  return Math.max(-1, Math.min(1, value));
}
