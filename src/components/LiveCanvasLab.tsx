import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import {
  computeFrameStats,
  createInitialState,
  resizeWorld,
  startGame,
  stepGame,
  type GameMode,
  type InputState,
  type TideSparksState,
} from '../game/tideSparks';

interface HudSnapshot {
  mode: GameMode;
  score: number;
  bestScore: number;
  lives: number;
  streak: number;
  fps: number;
  p95Ms: number;
  samples: number;
}

export function LiveCanvasLab() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef<TideSparksState>(createInitialState(960, 480, 0));
  const inputRef = useRef<InputState>({
    left: false,
    right: false,
    up: false,
    down: false,
    pointerX: null,
    pointerY: null,
  });
  const frameDeltasRef = useRef<number[]>([]);
  const lastModeRef = useRef<GameMode>('title');

  const [hud, setHud] = useState<HudSnapshot>({
    mode: 'title',
    score: 0,
    bestScore: 0,
    lives: 3,
    streak: 0,
    fps: 0,
    p95Ms: 0,
    samples: 0,
  });

  const handleStartOrRestart = () => {
    stateRef.current = startGame(stateRef.current);
    frameDeltasRef.current = [];
    lastModeRef.current = 'playing';
    document.body.dataset.state = 'playing';
    setHud((prev) => ({
      ...prev,
      mode: 'playing',
      score: 0,
      bestScore: stateRef.current.bestScore,
      lives: 3,
      streak: 0,
    }));
  };

  const handleTogglePause = () => {
    const s = stateRef.current;
    if (s.mode === 'playing') {
      s.mode = 'paused';
      lastModeRef.current = 'paused';
      document.body.dataset.state = 'paused';
      setHud((prev) => ({ ...prev, mode: 'paused' }));
    } else if (s.mode === 'paused') {
      s.mode = 'playing';
      lastModeRef.current = 'playing';
      document.body.dataset.state = 'playing';
      setHud((prev) => ({ ...prev, mode: 'playing' }));
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      stateRef.current = startGame(stateRef.current);
    }
    lastModeRef.current = stateRef.current.mode;
    document.body.dataset.state = stateRef.current.mode;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(320, Math.round(rect.width));
      const h = Math.max(320, Math.min(480, Math.round(w * 0.52)));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      resizeWorld(stateRef.current, w, h);
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(container);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        inputRef.current.left = true;
        e.preventDefault();
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        inputRef.current.right = true;
        e.preventDefault();
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        inputRef.current.up = true;
        e.preventDefault();
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        inputRef.current.down = true;
        e.preventDefault();
      } else if ((e.key === 'Enter' || e.key === ' ') && (stateRef.current.mode === 'title' || stateRef.current.mode === 'gameover')) {
        handleStartOrRestart();
        e.preventDefault();
      } else if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
        handleTogglePause();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') inputRef.current.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') inputRef.current.right = false;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') inputRef.current.up = false;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') inputRef.current.down = false;
    };

    const clearInputs = () => {
      inputRef.current = { left: false, right: false, up: false, down: false, pointerX: null, pointerY: null };
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearInputs);

    let rafId = 0;
    let lastTime = performance.now();
    let hudTimer = 0;

    const render = (now: number) => {
      const rawMs = now - lastTime;
      lastTime = now;
      const dt = Math.min(rawMs / 1000, 0.05);

      const s = stateRef.current;
      stepGame(s, dt, inputRef.current);

      if (s.mode === 'playing' && rawMs > 0 && rawMs < 250) {
        frameDeltasRef.current.push(rawMs);
        if (frameDeltasRef.current.length > 120) frameDeltasRef.current.shift();
      }

      // Draw background ocean gradient + subtle horizontal depth bands
      const w = s.width;
      const h = s.height;
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#071422');
      grad.addColorStop(1, '#0c2336');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      if (s.shake > 0) {
        const mag = s.shake * s.shake * 7;
        ctx.translate((Math.sin(now * 0.09) * mag), (Math.cos(now * 0.11) * mag));
      }

      // Subtle drifting wave lines
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      for (let row = 1; row <= 4; row++) {
        const yBase = (h / 5) * row;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 32) {
          const y = yBase + Math.sin(x * 0.012 + now * 0.0012 + row) * 8;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Entities (gold sparks & coral hazards)
      for (const e of s.entities) {
        if (e.kind === 'spark') {
          ctx.save();
          ctx.translate(e.x, e.y);
          ctx.rotate(e.phase * 0.5);
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.moveTo(0, -e.r * 1.25);
          ctx.lineTo(e.r * 0.85, 0);
          ctx.lineTo(0, e.r * 1.25);
          ctx.lineTo(-e.r * 0.85, 0);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#fef3c7';
          ctx.beginPath();
          ctx.arc(0, 0, e.r * 0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.save();
          ctx.translate(e.x, e.y);
          ctx.rotate(e.phase * 0.2);
          ctx.fillStyle = '#e11d48';
          ctx.beginPath();
          const spikes = 7;
          for (let k = 0; k < spikes * 2; k++) {
            const rad = k % 2 === 0 ? e.r : e.r * 0.62;
            const ang = (Math.PI * k) / spikes;
            const px = Math.cos(ang) * rad;
            const py = Math.sin(ang) * rad;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#fda4af';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
        }
      }

      // Particles
      for (const p of s.particles) {
        const alpha = Math.max(0, p.life / p.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Player craft
      const blinking = s.invulnTimer > 0 && Math.floor(s.invulnTimer * 14) % 2 === 0;
      if (!blinking) {
        ctx.save();
        ctx.translate(s.playerX, s.playerY);
        const tilt = (s.playerVx / 360) * 0.22;
        ctx.rotate(tilt);
        ctx.fillStyle = s.hitFlash > 0.2 ? '#ffffff' : '#14b8a6';
        ctx.beginPath();
        ctx.moveTo(0, -s.playerR - 4);
        ctx.lineTo(s.playerR * 0.95, s.playerR * 0.78);
        ctx.lineTo(0, s.playerR * 0.35);
        ctx.lineTo(-s.playerR * 0.95, s.playerR * 0.78);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ccfbf1';
        ctx.beginPath();
        ctx.arc(0, -2, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();

      hudTimer += dt;
      if (hudTimer >= 0.12 || s.mode !== lastModeRef.current) {
        hudTimer = 0;
        lastModeRef.current = s.mode;
        const stats = computeFrameStats(frameDeltasRef.current);
        document.body.dataset.state = s.mode;
        setHud({
          mode: s.mode,
          score: s.score,
          bestScore: s.bestScore,
          lives: s.lives,
          streak: s.streak,
          fps: Math.round(stats.fps),
          p95Ms: Number(stats.p95Ms.toFixed(1)),
          samples: frameDeltasRef.current.length,
        });
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearInputs);
      delete document.body.dataset.state;
    };
  }, []);

  const updatePointer = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    inputRef.current.pointerX = clientX - rect.left;
    inputRef.current.pointerY = clientY - rect.top;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50">Tide Sparks — Canvas 2D Lab</h1>
          <p className="mt-1 text-sm text-slate-400">
            Zero-dependency interactive sample matching <span className="font-mono text-slate-300">templates/games/canvas-arcade</span>. Collect gold sparks, dodge coral hazards.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {hud.mode === 'playing' || hud.mode === 'paused' ? (
            <button
              type="button"
              onClick={(e) => {
                e.currentTarget.blur();
                handleTogglePause();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-100 hover:border-slate-500 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
            >
              {hud.mode === 'paused' ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              {hud.mode === 'paused' ? 'Resume' : 'Pause'}
            </button>
          ) : null}
          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur();
              handleStartOrRestart();
            }}
            data-start="true"
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-500 px-3.5 py-2 text-xs font-medium text-slate-950 hover:bg-teal-400 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
          >
            {hud.mode === 'title' ? <Play className="h-3.5 w-3.5" /> : <RotateCcw className="h-3.5 w-3.5" />}
            {hud.mode === 'title' ? 'Start run' : 'Restart'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-800 bg-slate-800 sm:grid-cols-5">
        <div className="bg-slate-900/90 px-4 py-3">
          <div className="text-[11px] text-slate-400">Score</div>
          <div className="font-mono text-xl font-medium text-slate-50 tabular-nums" data-testid="lab-score">
            {hud.score}
          </div>
        </div>
        <div className="bg-slate-900/90 px-4 py-3">
          <div className="text-[11px] text-slate-400">Best</div>
          <div className="font-mono text-xl font-medium text-slate-200 tabular-nums">{hud.bestScore}</div>
        </div>
        <div className="bg-slate-900/90 px-4 py-3">
          <div className="text-[11px] text-slate-400">Lives</div>
          <div className="font-mono text-xl font-medium text-slate-50 tabular-nums" data-testid="lab-lives">
            {hud.lives} / 3
          </div>
        </div>
        <div className="bg-slate-900/90 px-4 py-3">
          <div className="text-[11px] text-slate-400">Measured FPS</div>
          <div className="font-mono text-xl font-medium text-teal-300 tabular-nums">
            {hud.samples > 0 ? hud.fps : '—'}
          </div>
        </div>
        <div className="bg-slate-900/90 px-4 py-3 col-span-2 sm:col-span-1">
          <div className="text-[11px] text-slate-400">Frame p95 delta</div>
          <div className="font-mono text-xl font-medium text-slate-200 tabular-nums">
            {hud.samples > 0 ? `${hud.p95Ms.toFixed(1)} ms` : '—'}
          </div>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-lg border border-slate-800 bg-[#071422]"
      >
        <canvas
          ref={canvasRef}
          data-testid="tide-sparks-canvas"
          aria-label="Tide Sparks playable Canvas 2D arena"
          className="block w-full touch-none"
          onPointerDown={(e) => {
            if (stateRef.current.mode === 'title' || stateRef.current.mode === 'gameover') return;
            e.currentTarget.setPointerCapture(e.pointerId);
            updatePointer(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (e.buttons === 1 || e.pointerType === 'touch') {
              updatePointer(e.clientX, e.clientY);
            }
          }}
          onPointerUp={() => {
            inputRef.current.pointerX = null;
            inputRef.current.pointerY = null;
          }}
          onPointerCancel={() => {
            inputRef.current.pointerX = null;
            inputRef.current.pointerY = null;
          }}
        />

        {hud.mode !== 'playing' && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/65 p-4">
            <div className="w-full max-w-sm rounded-lg border border-slate-700 bg-slate-900 px-6 py-5 text-center shadow-xl">
              <h2 className="text-lg font-semibold text-slate-50">
                {hud.mode === 'title'
                  ? 'Tide Sparks'
                  : hud.mode === 'paused'
                    ? 'Paused'
                    : 'Run Complete'}
              </h2>
              <p className="mt-1.5 text-sm text-slate-300">
                {hud.mode === 'title'
                  ? 'Move with Arrow keys, WASD, or pointer drag. Collect gold sparks and dodge coral hazards.'
                  : hud.mode === 'paused'
                    ? 'Simulation paused. Press Resume or P to continue.'
                    : `Final score ${hud.score} · Best ${hud.bestScore}`}
              </p>
              <div className="mt-4 flex justify-center gap-2">
                {hud.mode === 'paused' ? (
                  <button
                    type="button"
                    onClick={handleTogglePause}
                    className="rounded-lg bg-teal-500 px-4 py-2 text-xs font-medium text-slate-950 hover:bg-teal-400 cursor-pointer"
                  >
                    Resume
                  </button>
                ) : (
                  <button
                    type="button"
                    data-start="true"
                    onClick={handleStartOrRestart}
                    className="rounded-lg bg-teal-500 px-4 py-2 text-xs font-medium text-slate-950 hover:bg-teal-400 cursor-pointer"
                  >
                    {hud.mode === 'title' ? 'Start game' : 'Play again'}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="text-xs text-slate-400">
        Controls: Arrow keys / WASD / drag inside canvas · P or Esc to pause · Frame stats reflect live <span className="font-mono text-slate-300">requestAnimationFrame</span> deltas in this browser session only (not physical mobile device benchmarks).
      </p>
    </div>
  );
}
