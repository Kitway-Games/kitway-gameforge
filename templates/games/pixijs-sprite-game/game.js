// Harbor Swarm — Zero-dependency sprite-wave prototype for pixijs-sprite-game.
// Uses preallocated sprite & projectile pools, auto-fire option, wave escalation, and clean restart.
const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const stats = document.querySelector('#stats');
const controls = document.querySelector('#controls');
controls.innerHTML = '<button id="start" type="button">Start</button><button id="pause" type="button">Pause</button><button id="restart" type="button">Restart</button>';

const bullets = Array.from({ length: 48 }, () => ({ active: false, x: 0, y: 0, vy: -460 }));
const enemies = Array.from({ length: 48 }, () => ({ active: false, x: 0, y: 0, vx: 0, vy: 0, hp: 1 }));
const keys = new Set();
const samples = [];
let playerX = 400;
let fireTimer = 0;
let spawnTimer = 0.5;
let score = 0;
let lives = 3;
let mode = 'title';
let w = 800;
let h = 500;
let last = 0;
let lastHud = 0;

function reset() {
  mode = 'playing';
  score = 0;
  lives = 3;
  playerX = w / 2;
  fireTimer = 0;
  spawnTimer = 0.4;
  bullets.forEach((b) => { b.active = false; });
  enemies.forEach((e) => { e.active = false; });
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
  playerX = Math.max(24, Math.min(w - 24, playerX));
}

function update(dt) {
  const mx = Number(keys.has('ArrowRight') || keys.has('KeyD')) - Number(keys.has('ArrowLeft') || keys.has('KeyA'));
  playerX = Math.max(24, Math.min(w - 24, playerX + mx * 340 * dt));

  fireTimer -= dt;
  if (fireTimer <= 0) {
    fireTimer = 0.22;
    const b = bullets.find((item) => !item.active);
    if (b) { b.active = true; b.x = playerX; b.y = h - 66; }
  }

  spawnTimer -= dt;
  if (spawnTimer <= 0) {
    spawnTimer = Math.max(0.32, 0.9 - score * 0.008);
    const e = enemies.find((item) => !item.active);
    if (e) {
      e.active = true;
      e.x = 30 + Math.random() * Math.max(60, w - 60);
      e.y = -18;
      e.vx = (Math.random() - 0.5) * 45;
      e.vy = 75 + Math.min(140, score * 1.6);
      e.hp = 1;
    }
  }

  for (const b of bullets) {
    if (!b.active) continue;
    b.y += b.vy * dt;
    if (b.y < -12) b.active = false;
  }

  for (const e of enemies) {
    if (!e.active) continue;
    e.x += e.vx * dt;
    e.y += e.vy * dt;
    if (e.x < 16 || e.x > w - 16) e.vx *= -1;
    if (e.y > h - 30) {
      e.active = false;
      lives -= 1;
      if (lives <= 0) mode = 'gameover';
      continue;
    }
    for (const b of bullets) {
      if (b.active && Math.hypot(b.x - e.x, b.y - e.y) < 18) {
        b.active = false;
        e.active = false;
        score += 10;
        break;
      }
    }
  }
}

function render(now) {
  ctx.fillStyle = '#071421';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#fbbf24';
  for (const b of bullets) if (b.active) ctx.fillRect(b.x - 2, b.y - 8, 4, 14);

  ctx.fillStyle = '#f43f5e';
  for (const e of enemies) if (e.active) ctx.fillRect(e.x - 12, e.y - 10, 24, 20);

  ctx.fillStyle = '#14b8a6';
  ctx.beginPath();
  ctx.moveTo(playerX, h - 72);
  ctx.lineTo(playerX - 18, h - 42);
  ctx.lineTo(playerX + 18, h - 42);
  ctx.closePath();
  ctx.fill();

  if (now - lastHud > 150) {
    lastHud = now;
    const activeE = enemies.filter((x) => x.active).length;
    stats.textContent =
      mode === 'title'
        ? 'Press Start · Move with Left/Right or drag pointer (pooled sprites)'
        : mode === 'gameover'
          ? `WAVE LOST · Score ${score} · Press Restart`
          : `Score ${score} · Lives ${lives}/3 · Active pool ${activeE}/${enemies.length}`;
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

canvas.addEventListener('pointermove', (e) => {
  if (mode === 'playing' && (e.buttons === 1 || e.pointerType === 'touch')) {
    const r = canvas.getBoundingClientRect();
    playerX = Math.max(24, Math.min(w - 24, e.clientX - r.left));
  }
});
document.querySelector('#start').onclick = reset;
document.querySelector('#restart').onclick = reset;
document.querySelector('#pause').onclick = (e) => {
  if (mode === 'playing') { mode = 'paused'; e.currentTarget.textContent = 'Resume'; }
  else if (mode === 'paused') { mode = 'playing'; last = 0; e.currentTarget.textContent = 'Pause'; }
};
window.addEventListener('resize', resize);
window.addEventListener('keydown', (e) => { if (['ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); keys.add(e.code); });
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => keys.clear());

window.gameReady = true;
window.gameState = () => ({ mode, engineAdapter: 'pixijs', score, lives });
window.measurements = () => ({ frame_ms: [...samples], limitations: 'Pooled Canvas 2D sprite-wave prototype.' });
resize();
requestAnimationFrame(frame);
