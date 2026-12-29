// Solar Relay — Zero-dependency playable orbital-beacon alignment prototype for playcanvas-3d.
// Demonstrates interactive yaw/pitch camera drag, 3D wireframe relay beacons projected onto Canvas 2D, and objective completion.
const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const stats = document.querySelector('#stats');
const controls = document.querySelector('#controls');
controls.innerHTML = '<button id="start" type="button">Start</button><button id="pause" type="button">Pause</button><button id="restart" type="button">Restart</button>';

const beacons = [];
let yaw = 0;
let pitch = 0.25;
let dragging = false;
let lastX = 0;
let lastY = 0;
let synced = 0;
let mode = 'title';
let w = 800;
let h = 500;
const samples = [];
let last = 0;

function reset() {
  beacons.length = 0;
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI * 2 * i) / 6;
    beacons.push({ x: Math.cos(a) * 180, y: Math.sin(a * 2) * 55, z: Math.sin(a) * 180, done: false });
  }
  yaw = 0;
  pitch = 0.22;
  synced = 0;
  mode = 'playing';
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

function proj(x, y, z) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const x1 = x * cy - z * sy;
  const z1 = x * sy + z * cy;
  const y2 = y * cp - z1 * sp;
  const z2 = y * sp + z1 * cp + 420;
  const s = 320 / Math.max(80, z2);
  return { sx: w / 2 + x1 * s, sy: h / 2 + y2 * s, s, z: z2 };
}

function render(now) {
  ctx.fillStyle = '#071421';
  ctx.fillRect(0, 0, w, h);

  if (mode === 'playing' && !dragging) yaw += 0.004;

  // Orbital rings
  ctx.strokeStyle = 'rgba(45, 212, 191, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let i = 0; i <= 48; i++) {
    const a = (Math.PI * 2 * i) / 48;
    const p = proj(Math.cos(a) * 180, 0, Math.sin(a) * 180);
    if (i === 0) ctx.moveTo(p.sx, p.sy);
    else ctx.lineTo(p.sx, p.sy);
  }
  ctx.stroke();

  const projected = beacons.map((b, idx) => ({ b, idx, ...proj(b.x, b.y, b.z) })).sort((a, b) => b.z - a.z);
  for (const p of projected) {
    const r = Math.max(10, 22 * p.s);
    ctx.fillStyle = p.b.done ? '#10b981' : '#fbbf24';
    ctx.beginPath();
    ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  stats.textContent =
    mode === 'title'
      ? 'Press Start · Drag to orbit & click amber relays to sync'
      : mode === 'victory'
        ? `ALL 6 RELAYS SYNCED · Press Restart`
        : `Relays synced ${synced}/${beacons.length}`;
}

function frame(now) {
  if (mode === 'playing' && last > 0) {
    const dtMs = now - last;
    if (dtMs > 0 && dtMs < 250) { samples.push(dtMs); if (samples.length > 200) samples.shift(); }
  }
  render(now);
  last = now;
  requestAnimationFrame(frame);
}

canvas.addEventListener('pointerdown', (e) => {
  const r = canvas.getBoundingClientRect();
  const px = e.clientX - r.left;
  const py = e.clientY - r.top;
  if (mode === 'playing') {
    for (const b of beacons) {
      if (b.done) continue;
      const p = proj(b.x, b.y, b.z);
      if (Math.hypot(px - p.sx, py - p.sy) < Math.max(18, 28 * p.s)) {
        b.done = true;
        synced += 1;
        if (synced >= beacons.length) mode = 'victory';
        return;
      }
    }
  }
  dragging = true;
  lastX = e.clientX;
  lastY = e.clientY;
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  yaw += (e.clientX - lastX) * 0.008;
  pitch = Math.max(-0.8, Math.min(0.8, pitch + (e.clientY - lastY) * 0.006));
  lastX = e.clientX;
  lastY = e.clientY;
});
window.addEventListener('pointerup', () => { dragging = false; });

document.querySelector('#start').onclick = reset;
document.querySelector('#restart').onclick = reset;
document.querySelector('#pause').onclick = (e) => {
  if (mode === 'playing') { mode = 'paused'; e.currentTarget.textContent = 'Resume'; }
  else if (mode === 'paused') { mode = 'playing'; last = 0; e.currentTarget.textContent = 'Pause'; }
};
window.addEventListener('resize', resize);

reset();
mode = 'title';
window.gameReady = true;
window.gameState = () => ({ mode, engineAdapter: 'playcanvas', synced });
window.measurements = () => ({ frame_ms: [...samples], limitations: 'Projected 3D orbital Canvas prototype.' });
resize();
requestAnimationFrame(frame);
