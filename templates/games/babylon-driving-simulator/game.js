// Harbor Drive — Zero-dependency playable driving prototype for the babylon-driving-simulator template.
// Demonstrates speed-sensitive steering, throttle/brake/reverse, surface traction, checkpoints, chase camera, and Low/Med/High quality tiers.
// Note: Target engine adapter is Babylon.js (install @babylonjs/core in an isolated game copy to replace the Canvas 2D prototype renderer).
const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const stats = document.querySelector('#stats');
const controls = document.querySelector('#controls');

controls.innerHTML = [
  '<button id="start" type="button">Start</button>',
  '<button id="pause" type="button">Pause</button>',
  '<button id="restart" type="button">Restart</button>',
  '<select id="tier" aria-label="Graphics quality tier"><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select>',
  '<button id="btn-left" type="button" aria-label="Steer left">◀</button>',
  '<button id="btn-gas" type="button" aria-label="Accelerate">Gas</button>',
  '<button id="btn-brake" type="button" aria-label="Brake or reverse">Brk</button>',
  '<button id="btn-right" type="button" aria-label="Steer right">▶</button>',
].join('');

const keys = new Set();
const touch = { left: false, right: false, gas: false, brake: false };
const samples = [];
const checkpoints = [
  { x: 0, y: -360, r: 95 },
  { x: 420, y: -220, r: 95 },
  { x: 420, y: 260, r: 95 },
  { x: -120, y: 320, r: 95 },
  { x: -420, y: 0, r: 95 },
];
const buildings = [
  { x: -210, y: -150, w: 150, h: 120, c: '#1f3b52' },
  { x: 140, y: -40, w: 140, h: 150, c: '#23445c' },
  { x: -200, y: 120, w: 110, h: 90, c: '#1c354a' },
];

const car = { x: 0, y: 0, angle: -Math.PI / 2, speed: 0, steer: 0 };
let mode = 'title';
let lap = 1;
let nextCp = 0;
let elapsed = 0;
let tier = 'high';
let w = 800;
let h = 500;
let last = 0;
let acc = 0;
let lastHud = 0;

function isOnRoad(x, y) {
  const rx = Math.abs(x);
  const ry = Math.abs(y);
  const outer = rx <= 500 && ry <= 420;
  const inner = rx <= 300 && ry <= 220;
  return outer && !inner;
}

function reset() {
  car.x = -380;
  car.y = 140;
  car.angle = -Math.PI / 2;
  car.speed = 0;
  car.steer = 0;
  lap = 1;
  nextCp = 0;
  elapsed = 0;
  samples.length = 0;
  mode = 'playing';
  last = 0;
  acc = 0;
  document.querySelector('#pause').textContent = 'Pause';
}

function resize() {
  w = Math.max(320, canvas.clientWidth || window.innerWidth);
  h = Math.max(240, canvas.clientHeight || window.innerHeight);
  const dprScale = tier === 'high' ? 2 : tier === 'medium' ? 1.5 : 1;
  const dpr = Math.min(window.devicePixelRatio || 1, dprScale);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function update(dt) {
  elapsed += dt;
  const gas = keys.has('ArrowUp') || keys.has('KeyW') || touch.gas;
  const brk = keys.has('ArrowDown') || keys.has('KeyS') || touch.brake;
  const lft = keys.has('ArrowLeft') || keys.has('KeyA') || touch.left;
  const rgt = keys.has('ArrowRight') || keys.has('KeyD') || touch.right;
  const handbrake = keys.has('Space');

  const onRoad = isOnRoad(car.x, car.y);
  const maxSpeed = onRoad ? 340 : 185;
  const drag = onRoad ? 0.92 : 2.25;
  const accel = gas ? 290 : brk ? -240 : 0;

  car.speed += accel * dt;
  if (handbrake) car.speed *= Math.pow(0.08, dt);
  car.speed -= car.speed * drag * dt;
  car.speed = Math.max(-130, Math.min(maxSpeed, car.speed));

  const targetSteer = (Number(rgt) - Number(lft)) * 0.85;
  car.steer += (targetSteer - car.steer) * Math.min(1, dt * 11);
  const speedFactor = Math.min(1, Math.abs(car.speed) / 85);
  const dir = car.speed >= 0 ? 1 : -1;
  car.angle += car.steer * 2.35 * speedFactor * dir * dt;

  car.x = Math.max(-560, Math.min(560, car.x + Math.cos(car.angle) * car.speed * dt));
  car.y = Math.max(-480, Math.min(480, car.y + Math.sin(car.angle) * car.speed * dt));

  const cp = checkpoints[nextCp];
  if (Math.hypot(car.x - cp.x, car.y - cp.y) <= cp.r) {
    nextCp += 1;
    if (nextCp >= checkpoints.length) {
      nextCp = 0;
      lap += 1;
      if (lap > 3) mode = 'victory';
    }
  }
}

function render(now) {
  ctx.fillStyle = tier === 'low' ? '#0e2820' : '#0b221a';
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.translate(w / 2 - car.x * 0.92, h / 2 - car.y * 0.92);

  // Outer harbor asphalt loop
  ctx.fillStyle = '#242f3d';
  ctx.fillRect(-500, -420, 1000, 840);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 5;
  ctx.strokeRect(-500, -420, 1000, 840);

  // Center island
  ctx.fillStyle = '#123226';
  ctx.fillRect(-300, -220, 600, 440);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 3;
  ctx.strokeRect(-300, -220, 600, 440);

  if (tier !== 'low') {
    ctx.setLineDash([18, 16]);
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(-400, -320, 800, 640);
    ctx.setLineDash([]);
  }

  for (const b of buildings) {
    ctx.fillStyle = b.c;
    ctx.fillRect(b.x, b.y, b.w, b.h);
    if (tier === 'high') {
      ctx.strokeStyle = '#385d79';
      ctx.lineWidth = 2;
      ctx.strokeRect(b.x + 6, b.y + 6, b.w - 12, b.h - 12);
    }
  }

  // Active checkpoint beacon
  const cp = checkpoints[nextCp];
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cp.x, cp.y, cp.r * (0.45 + 0.05 * Math.sin(now * 0.005)), 0, Math.PI * 2);
  ctx.stroke();

  // Player vehicle
  ctx.save();
  ctx.translate(car.x, car.y);
  ctx.rotate(car.angle);
  ctx.fillStyle = '#14b8a6';
  ctx.fillRect(-20, -11, 40, 22);
  ctx.fillStyle = '#ccfbf1';
  ctx.fillRect(2, -8, 10, 16);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(17, -9, 3, 5);
  ctx.fillRect(17, 4, 3, 5);
  ctx.restore();

  ctx.restore();

  if (now - lastHud > 150) {
    lastHud = now;
    const onRoad = isOnRoad(car.x, car.y) ? 'Asphalt' : 'Grass';
    const kmh = Math.round(Math.abs(car.speed) * 0.36);
    const fps = samples.length ? (1000 * samples.length) / samples.reduce((a, b) => a + b, 0) : 0;
    stats.textContent =
      mode === 'title'
        ? 'Press Start (or Enter) · Arrows/WASD · Space handbrake · R restart'
        : mode === 'victory'
          ? `FINISHED 3 LAPS in ${elapsed.toFixed(1)}s · Press Restart`
          : `Lap ${lap}/3 · CP ${nextCp + 1}/${checkpoints.length} · ${kmh} km/h · ${onRoad} · Tier ${tier} · ${fps ? fps.toFixed(1) + ' FPS' : 'measuring'}`;
  }
}

function frame(now) {
  if (mode === 'playing' && !document.hidden) {
    if (last > 0) {
      const dtMs = now - last;
      if (dtMs > 0 && dtMs < 250) {
        samples.push(dtMs);
        if (samples.length > 240) samples.shift();
      }
      acc += Math.min(0.05, dtMs / 1000);
    }
    while (acc >= 1 / 60) {
      update(1 / 60);
      acc -= 1 / 60;
    }
    window.gameReady = true;
  }
  render(now);
  last = now;
  requestAnimationFrame(frame);
}

function bindHold(id, key) {
  const el = document.querySelector(id);
  el.addEventListener('pointerdown', () => { touch[key] = true; });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => el.addEventListener(ev, () => { touch[key] = false; }));
}

bindHold('#btn-left', 'left');
bindHold('#btn-right', 'right');
bindHold('#btn-gas', 'gas');
bindHold('#btn-brake', 'brake');

document.querySelector('#start').onclick = reset;
document.querySelector('#restart').onclick = reset;
document.querySelector('#pause').onclick = (e) => {
  if (mode === 'playing') { mode = 'paused'; e.currentTarget.textContent = 'Resume'; }
  else if (mode === 'paused') { mode = 'playing'; last = 0; e.currentTarget.textContent = 'Pause'; }
};
document.querySelector('#tier').onchange = (e) => { tier = e.currentTarget.value; resize(); };

window.addEventListener('resize', resize);
window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  if (e.code === 'KeyR') reset();
  if (e.code === 'Enter' && mode === 'title') reset();
  if (e.code === 'KeyP') document.querySelector('#pause').click();
  keys.add(e.code);
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => { keys.clear(); touch.left = touch.right = touch.gas = touch.brake = false; });

window.gameReady = true;
window.gameState = () => ({ mode, engineAdapter: 'babylonjs', renderer: 'canvas2d-prototype', lap, nextCp, speed: car.speed, x: car.x, y: car.y, tier });
window.measurements = () => ({ frame_ms: [...samples], limitations: 'Canvas 2D prototype telemetry only; Babylon.js GPU timing NOT VERIFIED.' });

resize();
requestAnimationFrame(frame);
