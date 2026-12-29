const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const stats = document.querySelector('#stats');
const controls = document.querySelector('#controls');
controls.innerHTML = '<button id="pause">Pause</button><button id="restart">Restart</button>';

const samples = [];
const player = { x: 160, y: 200, r: 12 };
const keys = new Set();
const sparks = Array.from({ length: 18 }, () => ({ x: 0, y: 0 }));
const hazards = Array.from({ length: 5 }, (_, i) => ({ x: 0, y: 0, vx: (i % 2 ? 1 : -1) * 90, vy: (i % 3 - 1) * 70, r: 10 }));
const particles = Array.from({ length: 96 }, () => ({ x: 0, y: 0, vx: 0, vy: 0, life: 0 }));
let w = 1, h = 1, score = 0, lives = 3, paused = false, gameOver = false, seed = 17, last = 0, acc = 0, lastHud = 0, pointer = null;

function rand() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }
function placeSpark(s) { s.x = 24 + rand() * Math.max(40, w - 48); s.y = 24 + rand() * Math.max(40, h - 48); }
function resize() {
  const ow = w, oh = h;
  w = Math.max(1, canvas.clientWidth); h = Math.max(1, canvas.clientHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  sparks.forEach((s) => { s.x *= w / ow; s.y *= h / oh; });
  player.x = Math.max(16, Math.min(w - 16, player.x));
  player.y = Math.max(16, Math.min(h - 16, player.y));
}
function restart() {
  seed = 17; score = 0; lives = 3; paused = false; gameOver = false; acc = 0; last = 0;
  player.x = w / 2; player.y = h / 2;
  sparks.forEach(placeSpark);
  hazards.forEach((hz, i) => { hz.x = 40 + (i * 120) % Math.max(80, w - 80); hz.y = 60 + rand() * Math.max(60, h - 120); });
  particles.forEach((p) => { p.life = 0; });
  samples.length = 0;
  document.querySelector('#pause').textContent = 'Pause';
}
function burst(x, y) {
  let n = 0;
  for (const p of particles) {
    if (p.life > 0) continue;
    p.x = x; p.y = y; p.life = 0.35;
    p.vx = (rand() - 0.5) * 180; p.vy = (rand() - 0.5) * 180;
    if (++n === 8) break;
  }
}
function update(dt) {
  let mx = Number(keys.has('ArrowRight') || keys.has('KeyD')) - Number(keys.has('ArrowLeft') || keys.has('KeyA'));
  let my = Number(keys.has('ArrowDown') || keys.has('KeyS')) - Number(keys.has('ArrowUp') || keys.has('KeyW'));
  if (pointer) { mx = pointer.x - player.x; my = pointer.y - player.y; if (Math.hypot(mx, my) < 5) mx = my = 0; }
  const len = Math.max(1, Math.hypot(mx, my));
  player.x = Math.max(16, Math.min(w - 16, player.x + (mx / len) * 260 * dt));
  player.y = Math.max(16, Math.min(h - 16, player.y + (my / len) * 260 * dt));
  for (const s of sparks) {
    if ((s.x - player.x) ** 2 + (s.y - player.y) ** 2 < 22 ** 2) { score++; burst(s.x, s.y); placeSpark(s); }
  }
  for (const hz of hazards) {
    hz.x += hz.vx * dt; hz.y += hz.vy * dt;
    if (hz.x < hz.r || hz.x > w - hz.r) hz.vx *= -1;
    if (hz.y < hz.r || hz.y > h - hz.r) hz.vy *= -1;
    if ((hz.x - player.x) ** 2 + (hz.y - player.y) ** 2 < (hz.r + player.r) ** 2) {
      lives--; burst(player.x, player.y);
      player.x = w / 2; player.y = h / 2;
      if (lives <= 0) gameOver = true;
    }
  }
  for (const p of particles) { if (p.life > 0) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; } }
}
function render(now) {
  ctx.fillStyle = '#071421'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#122f46'; ctx.beginPath();
  for (let x = 0; x < w; x += 48) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
  for (let y = 0; y < h; y += 48) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
  ctx.stroke();
  for (const s of sparks) { ctx.beginPath(); ctx.arc(s.x, s.y, 6, 0, Math.PI * 2); ctx.fillStyle = '#fbbf24'; ctx.fill(); }
  for (const hz of hazards) { ctx.beginPath(); ctx.arc(hz.x, hz.y, hz.r, 0, Math.PI * 2); ctx.fillStyle = '#fb7185'; ctx.fill(); }
  for (const p of particles) { if (p.life > 0) { ctx.fillStyle = '#fde68a'; ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3); } }
  ctx.beginPath(); ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2); ctx.fillStyle = '#2dd4bf'; ctx.fill();
  if (now - lastHud > 400 && samples.length) {
    lastHud = now;
    const sorted = [...samples].sort((a, b) => a - b);
    const fps = (1000 * samples.length) / samples.reduce((a, b) => a + b, 0);
    const p95 = sorted[Math.ceil(sorted.length * 0.95) - 1];
    stats.textContent = `${gameOver ? 'GAME OVER · ' : ''}Score ${score} · Lives ${lives}\n${fps.toFixed(1)} FPS · p95 ${p95.toFixed(1)} ms`;
  }
}
function frame(now) {
  if (!paused && !gameOver && !document.hidden) {
    if (last > 0) {
      const dtMs = now - last;
      if (dtMs > 0) { samples.push(dtMs); if (samples.length > 300) samples.shift(); }
      acc += Math.min(0.05, dtMs / 1000);
    }
    let steps = 0;
    while (acc >= 1 / 60 && steps < 6) { update(1 / 60); acc -= 1 / 60; steps++; }
    if (!window.gameReady) window.gameReady = true;
  }
  render(now);
  last = now;
  requestAnimationFrame(frame);
}
window.addEventListener('resize', resize);
window.addEventListener('keydown', (e) => { if (e.code.startsWith('Arrow')) e.preventDefault(); keys.add(e.code); });
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => { keys.clear(); pointer = null; });
document.addEventListener('visibilitychange', () => { last = 0; keys.clear(); pointer = null; });
canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); const r = canvas.getBoundingClientRect(); pointer = { x: (e.clientX - r.left) * w / r.width, y: (e.clientY - r.top) * h / r.height }; });
canvas.addEventListener('pointermove', (e) => { if (canvas.hasPointerCapture(e.pointerId)) { const r = canvas.getBoundingClientRect(); pointer = { x: (e.clientX - r.left) * w / r.width, y: (e.clientY - r.top) * h / r.height }; } });
['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => canvas.addEventListener(ev, () => { pointer = null; }));
document.querySelector('#pause').onclick = (e) => { paused = !paused; last = 0; e.currentTarget.textContent = paused ? 'Resume' : 'Pause'; };
document.querySelector('#restart').onclick = restart;
window.gameState = () => ({ score, lives, paused, gameOver, x: player.x, y: player.y });
window.measurements = () => ({ frame_ms: [...samples], limitations: 'Canvas 2D smoke/lab metrics only; no GPU timer.' });
resize(); restart(); requestAnimationFrame(frame);
