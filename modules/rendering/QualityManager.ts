/** Hysteresis-based quality tier selector preserving manual player override. */
export type QualityTier = 'high' | 'medium' | 'low';

export interface QualityPolicy {
  downshiftP95Ms?: number;
  upshiftP95Ms?: number;
  cooldownMs?: number;
}

const ORDER: readonly QualityTier[] = ['high', 'medium', 'low'];

export class QualityManager {
  private current: QualityTier;
  private manualOverride: QualityTier | null = null;
  private lastChangeMs = -Infinity;
  private readonly downshiftP95Ms: number;
  private readonly upshiftP95Ms: number;
  private readonly cooldownMs: number;

  constructor(initial: QualityTier = 'high', policy: QualityPolicy = {}) {
    this.current = initial;
    this.downshiftP95Ms = policy.downshiftP95Ms ?? 34;
    this.upshiftP95Ms = policy.upshiftP95Ms ?? 17.5;
    this.cooldownMs = policy.cooldownMs ?? 5000;
  }

  setManual(tier: QualityTier | null): void {
    this.manualOverride = tier;
    if (tier !== null) this.current = tier;
  }

  get activeTier(): QualityTier {
    return this.manualOverride ?? this.current;
  }

  evaluate(p95Ms: number, nowMs: number): QualityTier {
    if (this.manualOverride !== null) return this.manualOverride;
    if (!Number.isFinite(p95Ms) || p95Ms <= 0) return this.current;
    if (nowMs - this.lastChangeMs < this.cooldownMs) return this.current;

    const idx = ORDER.indexOf(this.current);
    if (p95Ms > this.downshiftP95Ms && idx < ORDER.length - 1) {
      this.current = ORDER[idx + 1];
      this.lastChangeMs = nowMs;
    } else if (p95Ms < this.upshiftP95Ms && idx > 0) {
      this.current = ORDER[idx - 1];
      this.lastChangeMs = nowMs;
    }
    return this.current;
  }
}
