// Precision Bay — Zero-dependency playable parking simulator prototype for babylon-parking-simulator.
// Demonstrates low-speed front-wheel steering preview, reverse gear, target bay alignment check, forgiving bumper scrapes, and R-key reset.
// Target engine adapter: Babylon.js (install @babylonjs/core in an isolated copy to swap renderer).
const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const stats = document.querySelector('#stats');
const controls = document.querySelector('#controls');

controls.innerHTML = [
  '<button id="start" type="button">Start</button>',
  '<button id="pause" type="button">Pause</button>',
  '<button id="restart" type="button">Reset</button>',
  '<button id="btn-left" type="button" aria-label="Steer left">◀</button>',
  '<button id="btn-gas" type="button" aria-label="Forward">Fwd</button>',
  '<button id="btn-rev" type="button" aria-label="Reverse">Rev</button>',
  '<button id="btn-right" type="button" aria-label="Steer right">▶</button>',
].join('');

const keys = new Set();
const touch = { left: false, right: false, gas: false, rev: false };
const samples = [];
const bays = [
  { x: 180, y: -90, w: 92, h: 52, angle: 0 },
  { x: 170, y: 120, w: 92, h: 52, angle: Math.PI / 2 },
  { x: -190, y: 90, w: 92, h: 52, angle: 0 },
];
const walls = [
  { x: 180, y: -158, w: 96, h: 20 },
  { x: 180, y: -22, w: 96, h: 20 },
  { x: 108, y: 120, w: 20, h: 96 },
  { x: 232, y: 120, w: 20, h: 96 },
  { x: -190, y: 158, w: 96, h: 20 },
];

const car = { x: -190, y: -120, angle: 0, speed: 0, steer: 0 };
let stage = 0;
let mode = 'title';
let scrapes = 0;
let holdTimer = 0;
let w = 800;
let h = 500;
let last = 0;
let acc = 0;
let lastHud = 0;

function reset(keepStage = true) {
  if (!keepStage) stage = 0;
  car.x = -190;
  car.y = -110;
  car.angle = 0;
  car.speed = 0;
  car.steer = 0;
  scrapes = 0;
  holdTimer = 0;
  mode = 'playing';
  last = 0;
  acc = 0;
  document.querySelector('#pause').textContent = 'Pause';
}

function resize() {
  w = Math.max(320, canvas.clientWidth || window.innerWidth);
  h = Math.max(240, canvas.clientHeight || window.innerHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function angleDiff(a, b) {
  let d = (a - b) % Math.PI;
  if (d > Math.PI / 2) d -= Math.PI;
  if (d < -Math.PI / 2) d += Math.PI;
  return Math.abs(d);
}

function update(dt) {
  const fwd = keys.has('ArrowUp') || keys.has('KeyW') || touch.gas;
  const rev = keys.has('ArrowDown') || keys.has('KeyS') || touch.rev;
  const lft = keys.has('ArrowLeft') || keys.has('KeyA') || touch.left;
  const rgt = keys.has('ArrowRight') || keys.has('KeyD') || touch.right;

  const targetSteer = (Number(rgt) - Number(lft)) * 0.9;
  car.steer += (targetSteer - car.steer) * Math.min(1, dt * 10);
  car.speed += ((fwd ? 170 : 0) - (rev ? 130 : 0)) * dt;
  car.speed *= Math.pow(0.22, dt);
  car.speed = Math.max(-95, Math.min(140, car.speed));

  const dir = car.speed >= 0 ? 1 : -1;
  car.angle += car.steer * 1.9 * Math.min(1, Math.abs(car.speed) / 35) * dir * dt;

  const nx = Math.max(-320, Math.min(320, car.x + Math.cos(car.angle) * car.speed * dt));
  const ny = Math.max(-220, Math.min(220, car.y + Math.sin(car.angle) * car.speed * dt));

  let hitWall = false;
  for (const wall of walls) {
    if (Math.abs(nx - wall.x) < wall.w / 2 + 16 && Math.abs(ny - wall.y) < wall.h / 2 + 16) {
      hitWall = true;
      break;
    }
  }
  if (hitWall) {
    car.speed *= -0.35;
    scrapes += 1;
    if (scrapes >= 5) mode = 'gameover';
  } else {
    car.x = nx;
    car.y = ny;
  }

  const bay = bays[stage];
  const dist = Math.hypot(car.x - bay.x, car.y - bay.y);
  const aligned = angleDiff(car.angle, bay.angle) < 0.22;
  if (dist < 22 && aligned && Math.abs(car.speed) < 18) {
    holdTimer += dt;
    if (holdTimer >= 0.8) {
      holdTimer = 0;
      if (stage + 1 < bays.length) {
        stage += 1;
      } else {
        mode = 'victory';
      }
    }
  } else {
    holdTimer = Math.max(0, holdTimer - dt * 2);
  }
}

function render(now) {
  ctx.fillStyle = '#18222e';
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.translate(w / 2, h / 2);

  // Parking lot boundary
  ctx.fillStyle = '#222f3e';
  ctx.fillRect(-340, -240, 680, 480);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 3;
  ctx.strokeRect(-340, -240, 680, 480);

  // Target bay
  const bay = bays[stage];
  ctx.save();
  ctx.translate(bay.x, bay.y);
  ctx.rotate(bay.angle);
  ctx.fillStyle = holdTimer > 0 ? 'rgba(16, 185, 129, 0.28)' : 'rgba(251, 191, 36, 0.14)';
  ctx.fillRect(-bay.w / 2, -bay.h / 2, bay.w, bay.h);
  ctx.strokeStyle = holdTimer > 0 ? '#34d399' : '#fbbf24';
  ctx.lineWidth = 3;
  ctx.strokeRect(-bay.w / 2, -bay.h / 2, bay.w, bay.h);
  ctx.restore();

  // Concrete bumpers
  ctx.fillStyle = '#475569';
  for (const wall of walls) {
    ctx.fillRect(wall.x - wall.w / 2, wall.y - wall.h / 2, wall.w, wall.h);
  }

  // Player car + front wheel angle preview
  ctx.save();
  ctx.translate(car.x, car.y);
  ctx.rotate(car.angle);
  ctx.fillStyle = '#14b8a6';
  ctx.fillRect(-26, -13, 52, 26);
  ctx.fillStyle = '#ccfbf1';
  ctx.fillRect(4, -10, 12, 20);
  for (const wy of [-14, 14]) {
    ctx.save();
    ctx.translate(15, wy);
    ctx.rotate(car.steer * 0.55);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-6, -3, 12, 6);
    ctx.restore();
  }
  ctx.restore();

  ctx.restore();

  if (now - lastHud > 150) {
    lastHud = now;
    stats.textContent =
      mode === 'title'
        ? 'Press Start · Park straight inside the amber bay · Hold steady 0.8s'
        : mode === 'victory'
          ? 'ALL 3 BAYS PARKED CLEANLY · Press Reset to replay'
          : mode === 'gameover'
            ? `TOO MANY SCRAPES (${scrapes}/5) · Press Reset`
            : `Bay ${stage + 1}/${bays.length} · Scrapes ${scrapes}/5 · Speed ${Math.round(car.speed)} · Hold ${(holdTimer * 100).toFixed(0)}%`;
  }
}

function frame(now) {
  if (mode === 'playing' && !document.hidden) {
    if (last > 0) {
      const dtMs = now - last;
      if (dtMs > 0 && dtMs < 250) { samples.push(dtMs); if (samples.length > 200) samples.shift(); }
      acc += Math.min(0.05, dtMs / 1000);
    }
    while (acc >= 1 / 60) { update(1 / 60); acc -= 1 / 60; }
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
bindHold('#btn-rev', 'rev');

document.querySelector('#start').onclick = () => reset(false);
document.querySelector('#restart').onclick = () => reset(false);
document.querySelector('#pause').onclick = (e) => {
  if (mode === 'playing') { mode = 'paused'; e.currentTarget.textContent = 'Resume'; }
  else if (mode === 'paused') { mode = 'playing'; last = 0; e.currentTarget.textContent = 'Pause'; }
};

window.addEventListener('resize', resize);
window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (e.code === 'KeyR') reset(true);
  if (e.code === 'Enter' && mode === 'title') reset(false);
  keys.add(e.code);
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => { keys.clear(); touch.left = touch.right = touch.gas = touch.rev = false; });

window.gameReady = true;
window.gameState = () => ({ mode, engineAdapter: 'babylonjs', stage, scrapes, holdTimer, x: car.x, y: car.y });
window.measurements = () => ({ frame_ms: [...samples], limitations: 'Canvas 2D parking prototype only.' });
resize();
requestAnimationFrame(frame);
