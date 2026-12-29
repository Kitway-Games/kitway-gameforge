/**
 * Pure authoritative room protocol validator & lifecycle simulator (zero Cloudflare runtime deps).
 * Plugs straight into a Cloudflare Durable Object webSocketMessage() handler.
 */
export interface PlayerInput {
  steer: number;
  throttle: number;
}

export interface RoomMember {
  playerId: string;
  lastSeq: number;
  tokens: number;
  lastRefillMs: number;
  connected: boolean;
  disconnectedAtMs: number | null;
  input: PlayerInput;
}

export interface RoomConfig {
  maxPlayers: number;
  maxMessageBytes: number;
  maxMessagesPerSec: number;
  reconnectGraceMs: number;
}

export type ValidationResult =
  | { ok: true; seq: number; input: PlayerInput }
  | { ok: false; code: 'TOO_LARGE' | 'BAD_JSON' | 'BAD_VERSION' | 'FORBIDDEN_FIELD' | 'BAD_SCHEMA' | 'RATE_LIMITED' | 'REPLAY' | 'UNKNOWN_PLAYER'; reason: string };

const FORBIDDEN_KEYS = new Set(['score', 'coins', 'winner', 'reward', 'position', 'xp', 'admin']);

export class AuthoritativeRoom {
  readonly members = new Map<string, RoomMember>();
  constructor(private readonly cfg: RoomConfig) {}

  join(playerId: string, nowMs: number): { ok: boolean; reason?: string; reconnected?: boolean } {
    if (!playerId || playerId.length > 64) return { ok: false, reason: 'Invalid playerId' };
    const existing = this.members.get(playerId);
    if (existing) {
      existing.connected = true;
      existing.disconnectedAtMs = null;
      return { ok: true, reconnected: true };
    }
    if (this.members.size >= this.cfg.maxPlayers) return { ok: false, reason: 'Room full' };
    this.members.set(playerId, {
      playerId,
      lastSeq: 0,
      tokens: this.cfg.maxMessagesPerSec,
      lastRefillMs: nowMs,
      connected: true,
      disconnectedAtMs: null,
      input: { steer: 0, throttle: 0 },
    });
    return { ok: true, reconnected: false };
  }

  disconnect(playerId: string, nowMs: number): void {
    const m = this.members.get(playerId);
    if (m) {
      m.connected = false;
      m.disconnectedAtMs = nowMs;
      m.input = { steer: 0, throttle: 0 };
    }
  }

  evictExpired(nowMs: number): string[] {
    const removed: string[] = [];
    for (const [id, m] of this.members) {
      if (!m.connected && m.disconnectedAtMs !== null && nowMs - m.disconnectedAtMs >= this.cfg.reconnectGraceMs) {
        this.members.delete(id);
        removed.push(id);
      }
    }
    return removed;
  }

  handleMessage(playerId: string, raw: string, nowMs: number): ValidationResult {
    const m = this.members.get(playerId);
    if (!m || !m.connected) return { ok: false, code: 'UNKNOWN_PLAYER', reason: 'Player not active in room' };
    if (raw.length > this.cfg.maxMessageBytes) return { ok: false, code: 'TOO_LARGE', reason: 'Message exceeds byte cap' };

    // Token bucket refill
    const elapsedSec = Math.max(0, (nowMs - m.lastRefillMs) / 1000);
    m.tokens = Math.min(this.cfg.maxMessagesPerSec, m.tokens + elapsedSec * this.cfg.maxMessagesPerSec);
    m.lastRefillMs = nowMs;
    if (m.tokens < 1) return { ok: false, code: 'RATE_LIMITED', reason: 'Too many messages per second' };
    m.tokens -= 1;

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return { ok: false, code: 'BAD_JSON', reason: 'Malformed JSON' };
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, code: 'BAD_SCHEMA', reason: 'Envelope must be a JSON object' };
    }
    const env = parsed as Record<string, unknown>;
    if (env.v !== 1) return { ok: false, code: 'BAD_VERSION', reason: 'Unsupported protocol version' };
    for (const key of Object.keys(env)) {
      if (FORBIDDEN_KEYS.has(key)) return { ok: false, code: 'FORBIDDEN_FIELD', reason: `Client cannot set '${key}'` };
    }
    if (env.type !== 'input') return { ok: false, code: 'BAD_SCHEMA', reason: 'Unsupported message type' };
    const seq = env.seq;
    if (typeof seq !== 'number' || !Number.isInteger(seq) || seq <= m.lastSeq) {
      return { ok: false, code: 'REPLAY', reason: 'Sequence number must strictly increase' };
    }
    const p = env.payload;
    if (!p || typeof p !== 'object' || Array.isArray(p)) {
      return { ok: false, code: 'BAD_SCHEMA', reason: 'Missing input payload object' };
    }
    const pay = p as Record<string, unknown>;
    for (const key of Object.keys(pay)) {
      if (FORBIDDEN_KEYS.has(key)) return { ok: false, code: 'FORBIDDEN_FIELD', reason: `Client cannot set '${key}'` };
    }
    const steer = pay.steer;
    const throttle = pay.throttle;
    if (typeof steer !== 'number' || !Number.isFinite(steer) || typeof throttle !== 'number' || !Number.isFinite(throttle)) {
      return { ok: false, code: 'BAD_SCHEMA', reason: 'Input axes must be finite numbers' };
    }

    const clamped: PlayerInput = {
      steer: Math.max(-1, Math.min(1, steer)),
      throttle: Math.max(-1, Math.min(1, throttle)),
    };
    m.lastSeq = seq;
    m.input = clamped;
    return { ok: true, seq, input: clamped };
  }
}
