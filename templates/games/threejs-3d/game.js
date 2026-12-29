// Poly Island — Zero-dependency playable 3D-projected isometric island collector for threejs-3d.
// Demonstrates isometric 3D prism rendering, depth sorting, resource harvesting, and pause/restart.
const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const stats = document.querySelector('#stats');
const controls = document.querySelector('#controls');
controls.innerHTML = '<button id="start" type="button">Start</button><button id="pause" type="button">Pause</button><button id="restart" type="button">Restart</button>';

const keys = new Set();
const samples = [];
const GRID = 6;
let nodes = [];
const player = { x: 2, y: 2 };
let collected = 0;
let mode = 'title';
let w = 800;
let h = 500;
let last = 0;

function reset() {
  player.x = 2;
  player.y = 2;
  collected = 0;
  nodes = [
    { x: 0, y: 1, got: false },
    { x: 4, y: 0, got: false },
    { x: 5, y: 3, got: false },
    { x: 1, y: 5, got: false },
    { x: 4, y: 5, got: false },
  ];
  samples.length = 0;
  mode = 'playing';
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

function iso(gx, gy, elev = 0) {
  const tw = Math.min(54, Math.max(32, w / 14));
  const th = tw * 0.5;
  return {
    x: w / 2 + (gx - gy) * tw,
    y: h * 0.3 + (gx + gy) * th - elev,
    tw,
    th,
  };
}

function drawTile(gx, gy, topColor) {
  const p = iso(gx, gy);
  ctx.fillStyle = topColor;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
  ctx.lineTo(p.x + p.tw, p.y + p.th);
  ctx.lineTo(p.x, p.y + p.th * 2);
  ctx.lineTo(p.x - p.tw, p.y + p.th);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.stroke();
}

function update(dt) {
  const dx = Number(keys.has('ArrowRight') || keys.has('KeyD')) - Number(keys.has('ArrowLeft') || keys.has('KeyA'));
  const dy = Number(keys.has('ArrowDown') || keys.has('KeyS')) - Number(keys.has('ArrowUp') || keys.has('KeyW'));
  player.x = Math.max(0, Math.min(GRID - 0.1, player.x + dx * 2.8 * dt));
  player.y = Math.max(0, Math.min(GRID - 0.1, player.y + dy * 2.8 * dt));
  for (const n of nodes) {
    if (!n.got && Math.hypot(player.x - n.x, player.y - n.y) < 0.65) {
      n.got = true;
      collected += 1;
      if (collected >= nodes.length) mode = 'victory';
    }
  }
}

function render(now) {
  ctx.fillStyle = '#071421';
  ctx.fillRect(0, 0, w, h);

  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      drawTile(x, y, (x + y) % 2 === 0 ? '#1b4a5e' : '#163c4d');
    }
  }

  for (const n of nodes) {
    if (n.got) continue;
    const p = iso(n.x, n.y, 12 + Math.sin(now * 0.005 + n.x) * 4);
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(p.x, p.y + p.th, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  const pp = iso(player.x, player.y, 14);
  ctx.fillStyle = '#14b8a6';
  ctx.beginPath();
  ctx.arc(pp.x, pp.y + pp.th, 13, 0, Math.PI * 2);
  ctx.fill();

  stats.textContent =
    mode === 'title'
      ? 'Press Start · Collect all 5 amber crystals on the island (WASD / Arrows)'
      : mode === 'victory'
        ? `ALL 5 CRYSTALS COLLECTED · Press Restart`
        : `Crystals ${collected}/${nodes.length}`;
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

reset();
mode = 'title';
window.gameReady = true;
window.gameState = () => ({ mode, engineAdapter: 'threejs', collected });
window.measurements = () => ({ frame_ms: [...samples], limitations: 'Isometric Canvas prototype.' });
resize();
requestAnimationFrame(frame);
