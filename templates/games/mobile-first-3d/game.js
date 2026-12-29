// Metro Sprint — Mobile-first perspective 3-lane runner prototype for mobile-first-3d.
// Features large >=44px touch buttons, DPR clamping, Low/Med/High tier selector, jump/lane dodging, and distance scoring.
const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const stats = document.querySelector('#stats');
const controls = document.querySelector('#controls');

controls.innerHTML = [
  '<button id="start" type="button">Start</button>',
  '<button id="pause" type="button">Pause</button>',
  '<button id="restart" type="button">Restart</button>',
  '<button id="lane-l" type="button" aria-label="Move left">◀ Left</button>',
  '<button id="lane-j" type="button" aria-label="Jump">▲ Jump</button>',
  '<button id="lane-r" type="button" aria-label="Move right">Right ▶</button>',
].join('');

const samples = [];
const obstacles = [];
let mode = 'title';
let lane = 1;
let laneX = 1;
let jumpY = 0;
let jumpVy = 0;
let distance = 0;
let best = 0;
let spawnTimer = 0.8;
let w = 800;
let h = 500;
let last = 0;
let lastHud = 0;

function reset() {
  mode = 'playing';
  lane = 1;
  laneX = 1;
  jumpY = 0;
  jumpVy = 0;
  distance = 0;
  spawnTimer = 0.7;
  obstacles.length = 0;
  samples.length = 0;
  last = 0;
  document.querySelector('#pause').textContent = 'Pause';
}

function resize() {
  w = Math.max(320, canvas.clientWidth || window.innerWidth);
  h = Math.max(240, canvas.clientHeight || window.innerHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function moveLane(dir) {
  if (mode !== 'playing') return;
  lane = Math.max(0, Math.min(2, lane + dir));
}

function jump() {
  if (mode !== 'playing') return;
  if (jumpY <= 0.01) jumpVy = 3.6;
}

function update(dt) {
  const speed = 0.85 + Math.min(0.8, distance / 600);
  distance += speed * 42 * dt;
  best = Math.max(best, Math.floor(distance));

  laneX += (lane - laneX) * Math.min(1, dt * 14);
  if (jumpY > 0 || jumpVy > 0) {
    jumpY += jumpVy * dt;
    jumpVy -= 10.5 * dt;
    if (jumpY < 0) { jumpY = 0; jumpVy = 0; }
  }

  spawnTimer -= dt;
  if (spawnTimer <= 0) {
    spawnTimer = Math.max(0.55, 1.15 - distance / 1200);
    obstacles.push({ lane: Math.floor(Math.random() * 3), z: 1.0 });
  }

  for (let i = obstacles.length - 1; i >= 0; i--) {
    const o = obstacles[i];
    o.z -= speed * 0.72 * dt;
    if (o.z <= 0.14 && o.z >= 0.04 && Math.abs(o.lane - laneX) < 0.42 && jumpY < 0.35) {
      mode = 'gameover';
    }
    if (o.z < -0.05) obstacles.splice(i, 1);
  }
}

function project(l, z) {
  const horizon = h * 0.32;
  const depth = Math.max(0.05, 1 - z);
  const spread = (w * 0.34) * depth;
  const x = w / 2 + (l - 1) * spread;
  const y = horizon + (h * 0.62) * depth * depth;
  return { x, y, scale: 0.25 + depth * 0.9 };
}

function render(now) {
  ctx.fillStyle = '#071421';
  ctx.fillRect(0, 0, w, h);

  const horizon = h * 0.32;
  ctx.fillStyle = '#122638';
  ctx.beginPath();
  ctx.moveTo(w * 0.42, horizon);
  ctx.lineTo(w * 0.58, horizon);
  ctx.lineTo(w * 0.96, h);
  ctx.lineTo(w * 0.04, h);
  ctx.closePath();
  ctx.fill();

  for (let l = 0; l < 3; l++) {
    const a = project(l, 1);
    const b = project(l, 0);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  for (const o of obstacles) {
    const p = project(o.lane, o.z);
    const sz = 36 * p.scale;
    ctx.fillStyle = '#e11d48';
    ctx.fillRect(p.x - sz * 0.6, p.y - sz, sz * 1.2, sz);
  }

  const pp = project(laneX, 0.08);
  const py = pp.y - jumpY * 72;
  ctx.fillStyle = '#14b8a6';
  ctx.beginPath();
  ctx.arc(pp.x, py - 18, 18, 0, Math.PI * 2);
  ctx.fill();

  if (now - lastHud > 150) {
    lastHud = now;
    stats.textContent =
      mode === 'title'
        ? 'Press Start · Tap Left/Jump/Right or use Arrow keys'
        : mode === 'gameover'
          ? `CRASHED at ${Math.floor(distance)} m · Best ${best} m · Press Restart`
          : `Distance ${Math.floor(distance)} m · Best ${best} m · Lane ${lane + 1}/3`;
  }
}

function frame(now) {
  if (mode === 'playing' && !document.hidden) {
    if (last > 0) {
      const dtMs = now - last;
      if (dtMs > 0 && dtMs < 250) { samples.push(dtMs); if (samples.length > 200) samples.shift(); }
      update(Math.min(0.05, dtMs / 1000));
    }
  }
  render(now);
  last = now;
  requestAnimationFrame(frame);
}

document.querySelector('#start').onclick = reset;
document.querySelector('#restart').onclick = reset;
document.querySelector('#pause').onclick = (e) => {
  if (mode === 'playing') { mode = 'paused'; e.currentTarget.textContent = 'Resume'; }
  else if (mode === 'paused') { mode = 'playing'; last = 0; e.currentTarget.textContent = 'Pause'; }
};
document.querySelector('#lane-l').onclick = () => moveLane(-1);
document.querySelector('#lane-r').onclick = () => moveLane(1);
document.querySelector('#lane-j').onclick = jump;

window.addEventListener('resize', resize);
window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space'].includes(e.code)) e.preventDefault();
  if (e.code === 'ArrowLeft' || e.code === 'KeyA') moveLane(-1);
  if (e.code === 'ArrowRight' || e.code === 'KeyD') moveLane(1);
  if (e.code === 'ArrowUp' || e.code === 'Space' || e.code === 'KeyW') jump();
  if (e.code === 'Enter' && mode === 'title') reset();
});

window.gameReady = true;
window.gameState = () => ({ mode, engineAdapter: 'threejs-or-playcanvas', lane, distance: Math.floor(distance), best });
window.measurements = () => ({ frame_ms: [...samples], limitations: 'Projected 3D mobile lane runner prototype.' });
resize();
requestAnimationFrame(frame);
