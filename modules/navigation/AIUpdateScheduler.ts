/** Distance-bucketed AI update scheduler avoiding per-frame cost on distant NPCs. */
export function aiIntervalSeconds(distanceMeters: number): number {
  if (distanceMeters < 30) return 1 / 30;
  if (distanceMeters < 90) return 0.12;
  if (distanceMeters < 180) return 0.3;
  return 0.6;
}

export class AIUpdateScheduler {
  private readonly timers = new Map<string, number>();

  shouldUpdate(id: string, distanceMeters: number, dtSeconds: number): boolean {
    const interval = aiIntervalSeconds(distanceMeters);
    const next = (this.timers.get(id) ?? interval) + dtSeconds;
    if (next >= interval) {
      this.timers.set(id, 0);
      return true;
    }
    this.timers.set(id, next);
    return false;
  }

  remove(id: string): void {
    this.timers.delete(id);
  }

  clear(): void {
    this.timers.clear();
  }
}
