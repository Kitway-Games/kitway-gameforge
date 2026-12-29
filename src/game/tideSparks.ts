export type GameMode = 'title' | 'playing' | 'paused' | 'gameover';

export interface Entity {
  id: number;
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  kind: 'spark' | 'coral';
  phase: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export interface InputState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  pointerX: number | null;
  pointerY: number | null;
}

export interface TideSparksState {
  mode: GameMode;
  width: number;
  height: number;
  playerX: number;
  playerY: number;
  playerR: number;
  playerVx: number;
  playerVy: number;
  invulnTimer: number;
  hitFlash: number;
  hitstop: number;
  shake: number;
  score: number;
  bestScore: number;
  lives: number;
  maxLives: number;
  streak: number;
  elapsed: number;
  spawnTimer: number;
  hazardTimer: number;
  nextId: number;
  entities: Entity[];
  particles: Particle[];
}

const MAX_PARTICLES = 96;
const PLAYER_SPEED = 360;

export function createInitialState(width = 960, height = 500, bestScore = 0): TideSparksState {
  return {
    mode: 'title',
    width,
    height,
    playerX: width * 0.5,
    playerY: height * 0.72,
    playerR: 17,
    playerVx: 0,
    playerVy: 0,
    invulnTimer: 0,
    hitFlash: 0,
    hitstop: 0,
    shake: 0,
    score: 0,
    bestScore,
    lives: 3,
    maxLives: 3,
    streak: 0,
    elapsed: 0,
    spawnTimer: 0.35,
    hazardTimer: 1.4,
    nextId: 1,
    entities: [],
    particles: [],
  };
}

export function startGame(state: TideSparksState): TideSparksState {
  const best = Math.max(state.bestScore, state.score);
  const fresh = createInitialState(state.width, state.height, best);
  fresh.mode = 'playing';
  // Seed two gentle starting sparks so the first seconds feel welcoming and readable
  fresh.entities.push(
    { id: fresh.nextId++, x: fresh.width * 0.36, y: fresh.height * 0.32, r: 10, vx: 0, vy: 70, kind: 'spark', phase: 0 },
    { id: fresh.nextId++, x: fresh.width * 0.64, y: fresh.height * 0.24, r: 10, vx: 0, vy: 78, kind: 'spark', phase: 1.4 },
  );
  return fresh;
}

export function resizeWorld(state: TideSparksState, width: number, height: number): void {
  const safeW = Math.max(320, width);
  const safeH = Math.max(240, height);
  const scaleX = state.width > 0 ? safeW / state.width : 1;
  const scaleY = state.height > 0 ? safeH / state.height : 1;
  state.width = safeW;
  state.height = safeH;
  state.playerX = clamp(state.playerX * scaleX, state.playerR + 8, safeW - state.playerR - 8);
  state.playerY = clamp(state.playerY * scaleY, state.playerR + 8, safeH - state.playerR - 8);
}

export function clamp(val: number, min: number, max: number): number {
  return val < min ? min : val > max ? max : val;
}

export function seededRand(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function pushParticles(state: TideSparksState, x: number, y: number, color: string, count: number, speed: number): void {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + seededRand(state.nextId + i * 3.1) * 0.5;
    const spd = speed * (0.45 + seededRand(state.nextId + i * 7.7) * 0.7);
    const p: Particle = {
      x,
      y,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd,
      life: 0.35 + seededRand(state.nextId + i * 1.9) * 0.25,
      maxLife: 0.6,
      color,
      size: 2 + seededRand(state.nextId + i * 5.3) * 3,
    };
    if (state.particles.length >= MAX_PARTICLES) {
      state.particles.shift();
    }
    state.particles.push(p);
  }
}

export function stepGame(state: TideSparksState, rawDt: number, input: InputState, rng: () => number = Math.random): void {
  const dt = Math.min(Math.max(rawDt, 0), 0.05);

  // Decay visual feedback in real dt even during hitstop
  if (state.hitFlash > 0) state.hitFlash = Math.max(0, state.hitFlash - dt * 5);
  if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 2.8);

  // Update particles even during title/gameover for smooth visual tail
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.96;
    p.vy *= 0.96;
    p.life -= dt;
    if (p.life <= 0) state.particles.splice(i, 1);
  }

  if (state.mode !== 'playing') return;

  if (state.hitstop > 0) {
    state.hitstop = Math.max(0, state.hitstop - dt);
    return;
  }

  state.elapsed += dt;
  if (state.invulnTimer > 0) state.invulnTimer = Math.max(0, state.invulnTimer - dt);

  // Player velocity from keyboard or pointer drag
  let ax = 0;
  let ay = 0;
  if (input.left) ax -= 1;
  if (input.right) ax += 1;
  if (input.up) ay -= 1;
  if (input.down) ay += 1;

  if (ax !== 0 || ay !== 0) {
    const mag = Math.hypot(ax, ay);
    state.playerVx = (ax / mag) * PLAYER_SPEED;
    state.playerVy = (ay / mag) * PLAYER_SPEED;
  } else if (input.pointerX !== null && input.pointerY !== null) {
    const dx = input.pointerX - state.playerX;
    const dy = input.pointerY - state.playerY;
    const dist = Math.hypot(dx, dy);
    if (dist > 4) {
      const spd = Math.min(PLAYER_SPEED * 1.15, dist * 10);
      state.playerVx = (dx / dist) * spd;
      state.playerVy = (dy / dist) * spd;
    } else {
      state.playerVx = 0;
      state.playerVy = 0;
    }
  } else {
    state.playerVx *= Math.pow(0.001, dt);
    state.playerVy *= Math.pow(0.001, dt);
  }

  const margin = state.playerR + 8;
  state.playerX = clamp(state.playerX + state.playerVx * dt, margin, state.width - margin);
  state.playerY = clamp(state.playerY + state.playerVy * dt, margin, state.height - margin);

  // Multi-knob difficulty ramp over elapsed time
  const difficulty = Math.min(1.8, state.elapsed / 35);
  const sparkInterval = Math.max(0.5, 1.05 - difficulty * 0.25);
  const hazardInterval = Math.max(0.65, 1.55 - difficulty * 0.45);

  state.spawnTimer -= dt;
  if (state.spawnTimer <= 0) {
    state.spawnTimer = sparkInterval;
    const x = 36 + rng() * Math.max(40, state.width - 72);
    state.entities.push({
      id: state.nextId++,
      x,
      y: -18,
      r: 10,
      vx: (rng() - 0.5) * 28,
      vy: 90 + difficulty * 55 + rng() * 35,
      kind: 'spark',
      phase: rng() * Math.PI * 2,
    });
  }

  state.hazardTimer -= dt;
  if (state.hazardTimer <= 0) {
    state.hazardTimer = hazardInterval;
    const x = 40 + rng() * Math.max(40, state.width - 80);
    state.entities.push({
      id: state.nextId++,
      x,
      y: -24,
      r: 15 + rng() * 7,
      vx: (rng() - 0.5) * (40 + difficulty * 35),
      vy: 115 + difficulty * 75 + rng() * 45,
      kind: 'coral',
      phase: rng() * Math.PI * 2,
    });
  }

  // Advance entities and check collisions
  for (let i = state.entities.length - 1; i >= 0; i--) {
    const e = state.entities[i];
    e.phase += dt * 3;
    e.x += e.vx * dt;
    e.y += e.vy * dt;

    if (e.x < e.r + 4 || e.x > state.width - e.r - 4) {
      e.vx *= -1;
      e.x = clamp(e.x, e.r + 4, state.width - e.r - 4);
    }

    const hitDist = state.playerR + e.r - 2;
    const d = Math.hypot(e.x - state.playerX, e.y - state.playerY);
    if (d <= hitDist) {
      if (e.kind === 'spark') {
        state.streak += 1;
        state.score += 10 + Math.min(20, (state.streak - 1) * 2);
        if (state.score > state.bestScore) state.bestScore = state.score;
        pushParticles(state, e.x, e.y, '#fbbf24', 10, 145);
        state.entities.splice(i, 1);
        continue;
      }
      if (state.invulnTimer <= 0) {
        state.lives -= 1;
        state.streak = 0;
        state.invulnTimer = 1.05;
        state.hitFlash = 1;
        state.hitstop = 0.055;
        state.shake = 0.65;
        pushParticles(state, state.playerX, state.playerY, '#f87171', 16, 190);
        state.entities.splice(i, 1);
        if (state.lives <= 0) {
          state.lives = 0;
          state.mode = 'gameover';
        }
        continue;
      }
    }

    if (e.y > state.height + 40) {
      if (e.kind === 'spark' && state.streak > 0) {
        state.streak = Math.max(0, state.streak - 1);
      }
      state.entities.splice(i, 1);
    }
  }
}

export function computeFrameStats(samples: number[]): { fps: number; p95Ms: number; avgMs: number } {
  if (samples.length === 0) return { fps: 0, p95Ms: 0, avgMs: 0 };
  const sorted = [...samples].sort((a, b) => a - b);
  const sum = sorted.reduce((acc, v) => acc + v, 0);
  const avgMs = sum / sorted.length;
  const idx = Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95));
  const p95Ms = sorted[idx];
  const fps = avgMs > 0 ? Math.min(240, 1000 / avgMs) : 0;
  return { fps, p95Ms, avgMs };
}
