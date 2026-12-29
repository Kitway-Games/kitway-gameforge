/** Frame-rate-independent exponential smoothing factor in [0, 1]. */
export function dampFactor(lambda: number, dtSeconds: number): number {
  if (lambda <= 0 || dtSeconds <= 0) return 0;
  return 1 - Math.exp(-lambda * dtSeconds);
}

export function dampValue(current: number, target: number, lambda: number, dtSeconds: number): number {
  return current + (target - current) * dampFactor(lambda, dtSeconds);
}
