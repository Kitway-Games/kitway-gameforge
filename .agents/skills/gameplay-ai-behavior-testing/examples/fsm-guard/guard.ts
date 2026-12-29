export type GuardState = 'patrol' | 'chase' | 'search' | 'return_home';

export interface Vec2 {
  x: number;
  y: number;
}

export interface GuardSensors {
  distanceToTarget: number;
  hasLineOfSight: boolean;
  pathValid: boolean;
  position: Vec2;
  atHome: boolean;
}

export interface GuardConfig {
  detectRadius: number;
  loseRadius: number; // must be > detectRadius for hysteresis
  maxSearchSec: number;
  stuckTimeoutSec: number;
  stuckMinMove: number;
  maxTransitionsPerWindow: number;
  oscillationWindowSec: number;
  maxUnreachableSec: number;
}

export interface TransitionRecord {
  tick: number;
  timeSec: number;
  from: GuardState;
  to: GuardState;
  reason: string;
}

export interface GuardAnomaly {
  kind: 'stuck' | 'oscillation' | 'invalid_transition' | 'unreachable_timeout';
  tick: number;
  timeSec: number;
  state: GuardState;
  detail: string;
}

const ALLOWED_TRANSITIONS: Record<GuardState, ReadonlyArray<GuardState>> = {
  patrol: ['chase'],
  chase: ['search', 'return_home'],
  search: ['chase', 'return_home'],
  return_home: ['patrol', 'chase'],
};

export const DEFAULT_GUARD_CONFIG: GuardConfig = {
  detectRadius: 10,
  loseRadius: 14,
  maxSearchSec: 3.0,
  stuckTimeoutSec: 3.0,
  stuckMinMove: 0.5,
  maxTransitionsPerWindow: 6,
  oscillationWindowSec: 2.0,
  maxUnreachableSec: 2.0,
};

export class GuardAgent {
  public state: GuardState = 'patrol';
  public tick = 0;
  public timeSec = 0;
  public readonly history: TransitionRecord[] = [];
  public readonly anomalies: GuardAnomaly[] = [];

  private stateElapsedSec = 0;
  private unreachableSec = 0;
  private lastAnchorPos: Vec2;
  private stallElapsedSec = 0;
  private stuckCooldownSec = 0;
  private readonly historyCap: number;
  private readonly recentTransitionTimes: number[] = [];

  constructor(
    public readonly id: string,
    initialPos: Vec2,
    public readonly config: GuardConfig = DEFAULT_GUARD_CONFIG,
    historyCap = 32
  ) {
    if (config.loseRadius <= config.detectRadius) {
      throw new Error('GuardConfig invalid: loseRadius must exceed detectRadius for hysteresis.');
    }
    this.lastAnchorPos = { x: initialPos.x, y: initialPos.y };
    this.historyCap = historyCap;
  }

  step(dtSec: number, sensors: GuardSensors): GuardState {
    if (dtSec <= 0 || !Number.isFinite(dtSec)) {
      throw new Error('dtSec must be a positive finite number.');
    }
    this.tick += 1;
    this.timeSec += dtSec;
    this.stateElapsedSec += dtSec;

    if (this.stuckCooldownSec > 0) {
      this.stuckCooldownSec = Math.max(0, this.stuckCooldownSec - dtSec);
    }

    // Stuck detector: track net movement while expecting locomotion
    const moved = Math.hypot(
      sensors.position.x - this.lastAnchorPos.x,
      sensors.position.y - this.lastAnchorPos.y
    );
    if (moved >= this.config.stuckMinMove) {
      this.lastAnchorPos = { x: sensors.position.x, y: sensors.position.y };
      this.stallElapsedSec = 0;
    } else if (this.state === 'chase' || this.state === 'return_home') {
      this.stallElapsedSec += dtSec;
      if (this.stallElapsedSec >= this.config.stuckTimeoutSec) {
        this.anomalies.push({
          kind: 'stuck',
          tick: this.tick,
          timeSec: this.timeSec,
          state: this.state,
          detail: `Moved only ${moved.toFixed(2)}m over ${this.stallElapsedSec.toFixed(2)}s`,
        });
        this.stallElapsedSec = 0;
        if (this.state === 'chase') {
          this.stuckCooldownSec = this.config.stuckTimeoutSec;
          this.transition('return_home', 'stuck_recovery');
          return this.state;
        }
      }
    } else {
      this.stallElapsedSec = 0;
    }

    // Unreachable target tracker
    if (!sensors.pathValid && (this.state === 'chase' || this.state === 'search')) {
      this.unreachableSec += dtSec;
      if (this.unreachableSec >= this.config.maxUnreachableSec) {
        this.anomalies.push({
          kind: 'unreachable_timeout',
          tick: this.tick,
          timeSec: this.timeSec,
          state: this.state,
          detail: `pathValid=false for ${this.unreachableSec.toFixed(2)}s`,
        });
        this.unreachableSec = 0;
        this.transition('return_home', 'unreachable_fallback');
        return this.state;
      }
    } else {
      this.unreachableSec = 0;
    }

    // State transition rules with hysteresis and finite search timeout
    switch (this.state) {
      case 'patrol':
        if (sensors.hasLineOfSight && sensors.distanceToTarget <= this.config.detectRadius && sensors.pathValid) {
          this.transition('chase', 'target_detected');
        }
        break;
      case 'chase':
        if (!sensors.hasLineOfSight || sensors.distanceToTarget >= this.config.loseRadius) {
          this.transition('search', 'target_lost');
        }
        break;
      case 'search':
        if (sensors.hasLineOfSight && sensors.distanceToTarget <= this.config.detectRadius && sensors.pathValid) {
          this.transition('chase', 'target_reacquired');
        } else if (this.stateElapsedSec >= this.config.maxSearchSec) {
          this.transition('return_home', 'search_expired');
        }
        break;
      case 'return_home':
        if (
          this.stuckCooldownSec <= 0 &&
          sensors.hasLineOfSight &&
          sensors.distanceToTarget <= this.config.detectRadius &&
          sensors.pathValid
        ) {
          this.transition('chase', 'target_detected_while_returning');
        } else if (sensors.atHome) {
          this.transition('patrol', 'reached_home');
        }
        break;
    }

    return this.state;
  }

  public transition(next: GuardState, reason: string): void {
    const allowed = ALLOWED_TRANSITIONS[this.state];
    if (!allowed.includes(next)) {
      this.anomalies.push({
        kind: 'invalid_transition',
        tick: this.tick,
        timeSec: this.timeSec,
        state: this.state,
        detail: `Illegal edge ${this.state} -> ${next} (${reason})`,
      });
      return;
    }

    const record: TransitionRecord = {
      tick: this.tick,
      timeSec: this.timeSec,
      from: this.state,
      to: next,
      reason,
    };
    this.state = next;
    this.stateElapsedSec = 0;
    this.stallElapsedSec = 0;

    if (this.history.length >= this.historyCap) {
      this.history.shift();
    }
    this.history.push(record);

    this.recentTransitionTimes.push(this.timeSec);
    const cutoff = this.timeSec - this.config.oscillationWindowSec;
    while (this.recentTransitionTimes.length > 0 && this.recentTransitionTimes[0] < cutoff) {
      this.recentTransitionTimes.shift();
    }
    if (this.recentTransitionTimes.length >= this.config.maxTransitionsPerWindow) {
      this.anomalies.push({
        kind: 'oscillation',
        tick: this.tick,
        timeSec: this.timeSec,
        state: this.state,
        detail: `${this.recentTransitionTimes.length} transitions within ${this.config.oscillationWindowSec}s`,
      });
    }
  }
}
