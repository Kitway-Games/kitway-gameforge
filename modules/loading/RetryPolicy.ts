/** Bounded exponential backoff delay helper for transient asset load failures. */
export function retryDelayMs(attemptIndex: number, baseMs = 300, maxMs = 4000): number {
  if (attemptIndex < 0) return baseMs;
  return Math.min(maxMs, Math.round(baseMs * Math.pow(2, attemptIndex)));
}
