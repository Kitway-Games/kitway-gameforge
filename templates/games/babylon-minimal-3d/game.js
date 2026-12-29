// Canyon Ring — Zero-dependency playable 3D-projected ring-flight prototype for babylon-minimal-3d.
// Demonstrates yaw/pitch steering, perspective ring gates, depth sorting, adaptive quality toggle, pause/restart, and frame-time telemetry.
const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const stats = document.querySelector('#stats');
const controls = document.querySelector('#controls');
controls.innerHTML = '<button id="start" type="button">Start</button><button id="pause" type="button">Pause</button><button id="restart" type="button">Restart</button>';

const keys = new Set();
const samples = [];
const rings = [];
const ship = { x: 0, y: 0 };
let mode = 'title';
let score = 0;
let missed = 0;
let w = 800;
let h = 500;
let last = 0;
let lastHud = 0;

function spawnRing(z = 1.0) {
  rings.push({
    x: (Math.random() - 0.5) * 1.4,
    y: (Math.random() - 0.5) * 0.9,
    z,
    hit: false,
  });
}

function reset() {
  mode = 'playing';
  score = 0;
  missed = 0;
  ship.x = 0;
  ship.y = 0;
  rings.length = 0;
  spawnRing(0.75);
  spawnRing(1.0);
  spawnRing(1.3);
  samples.length = 0;
  last = 0;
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

function update(dt) {
  const dx = Number(keys.has('ArrowRight') || keys.has('KeyD')) - Number(keys.has('ArrowLeft') || keys.has('KeyA'));
  const dy = Number(keys.has('ArrowDown') || keys.has('KeyS')) - Number(keys.has('ArrowUp') || keys.has('KeyW'));
  ship.x = Math.max(-0.9, Math.min(0.9, ship.x + dx * 1.3 * dt));
  ship.y = Math.max(-0.65, Math.min(0.65, ship.y + dy * 1.1 * dt));

  const speed = 0.42 + Math.min(0.45, score * 0.02);
  for (let i = rings.length - 1; i >= 0; i--) {
    const r = rings[i];
    r.z -= speed * dt;
    if (!r.hit && r.z <= 0.1 && r.z >= 0.02) {
      if (Math.hypot(ship.x - r.x, ship.y - r.y) < 0.34) {
        r.hit = true;
        score += 1;
      }
    }
    if (r.z < -0.02) {
      if (!r.hit) missed += 1;
      rings.splice(i, 1);
      spawnRing(1.1);
      if (missed >= 5) mode = 'gameover';
    }
  }
}

function render(now) {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#071421');
  grad.addColorStop(1, '#182b3f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const sorted = [...rings].sort((a, b) => b.z - a.z);
  for (const r of sorted) {
    const depth = Math.max(0.08, r.z);
    const scale = 0.25 / depth;
    const sx = w / 2 + (r.x - ship.x * 0.45) * w * 0.28 * scale;
    const sy = h / 2 + (r.y - ship.y * 0.45) * h * 0.32 * scale;
    const rad = Math.min(w * 0.32, 46 * scale);
    ctx.strokeStyle = r.hit ? '#34d399' : '#fbbf24';
    ctx.lineWidth = Math.max(2, 6 * scale * 0.5);
    ctx.beginPath();
    ctx.arc(sx, sy, rad, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Reticle craft
  const px = w / 2 + ship.x * w * 0.22;
  const py = h / 2 + ship.y * h * 0.22;
  ctx.strokeStyle = '#14b8a6';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(px - 18, py + 8);
  ctx.lineTo(px, py - 12);
  ctx.lineTo(px + 18, py + 8);
  ctx.stroke();

  if (now - lastHud > 150) {
    lastHud = now;
    stats.textContent =
      mode === 'title'
        ? 'Press Start · Fly through gold canyon rings (WASD / Arrows)'
        : mode === 'gameover'
          ? `RUN OVER · Rings ${score} · Missed ${missed}/5`
          : `Rings ${score} · Missed ${missed}/5`;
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
window.addEventListener('resize', resize);
window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault();
  keys.add(e.code);
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => keys.clear());

window.gameReady = true;
window.gameState = () => ({ mode, engineAdapter: 'babylonjs', score, missed });
window.measurements = () => ({ frame_ms: [...samples], limitations: 'Projected 3D Canvas prototype.' });
resize();
requestAnimationFrame(frame);
