import { useEffect, useRef } from 'react';

interface HeroAmbientCanvasProps {
  stageRef: React.RefObject<HTMLDivElement | null>;
}

interface TrailStamp {
  x: number;
  y: number;
  r: number;
  bornAt: number;
  ttl: number;
  energy: number;
}

const STAMP_TTL_MS = 320;
const MIN_SPAWN_DIST = 12;

function runSilkAmbientLoop(
  canvas: HTMLCanvasElement,
  getSize: () => { width: number; height: number },
  attachListeners: (
    onMove: (x: number, y: number) => void,
    onResize: () => void
  ) => () => void
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  let width = 1;
  let height = 1;
  let dpr = 1;

  const resize = () => {
    const next = getSize();
    width = Math.max(1, next.width);
    height = Math.max(1, next.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  let hasLast = false;
  let lastX = 0;
  let lastY = 0;
  let smoothX = width * 0.5;
  let smoothY = height * 0.5;
  const stamps: TrailStamp[] = [];

  const handleMove = (nx: number, ny: number) => {
    const now = performance.now();

    if (!hasLast) {
      hasLast = true;
      lastX = nx;
      lastY = ny;
      smoothX = nx;
      smoothY = ny;
      stamps.push({
        x: nx,
        y: ny,
        r: 52,
        bornAt: now,
        ttl: STAMP_TTL_MS,
        energy: 0.65,
      });
      return;
    }

    const dist = Math.hypot(nx - lastX, ny - lastY);
    // Ignore tiny sub-12px mouse micro-jitter so effect ALWAYS fades cleanly when idle
    if (dist < MIN_SPAWN_DIST) return;

    if (stamps.length === 0) {
      smoothX = nx;
      smoothY = ny;
    }

    lastX = nx;
    lastY = ny;

    stamps.push({
      x: nx,
      y: ny,
      r: Math.min(88, 36 + dist * 0.75),
      bornAt: now,
      ttl: STAMP_TTL_MS,
      energy: Math.min(1.4, 0.45 + dist * 0.015),
    });

    if (stamps.length > 14) {
      stamps.shift();
    }
  };

  const detach = attachListeners(handleMove, resize);

  let time = 0;
  let lastFrameAt = performance.now();
  let rafId = 0;
  const THREAD_COUNT = 9;

  const render = () => {
    rafId = requestAnimationFrame(render);

    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameAt) / 1000));
    lastFrameAt = now;
    time += dt * 1.1;

    // Hard-wipe 100% of backing pixels every frame so zero ghosting can ever remain
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Hard-expire every stamp older than 320ms (guarantees fast fade both while moving & idle!)
    for (let i = stamps.length - 1; i >= 0; i--) {
      if (now - stamps[i].bornAt >= stamps[i].ttl) {
        stamps.splice(i, 1);
      }
    }

    if (stamps.length === 0) {
      return;
    }

    const head = stamps[stamps.length - 1];
    const headRawLife = Math.max(0, 1 - (now - head.bornAt) / head.ttl);
    // Smooth fast ease-out curve from 1 -> 0 over 320ms
    const headFade = headRawLife * headRawLife;

    const follow = 1 - Math.exp(-dt * 20);
    smoothX += (head.x - smoothX) * follow;
    smoothY += (head.y - smoothY) * follow;

    ctx.save();

    // 1. Soft studio spotlight halo centered on active movement (vanishes cleanly in 320ms)
    if (headFade > 0.01) {
      const auraR = Math.min(width, height) * 0.34;
      const aura = ctx.createRadialGradient(
        smoothX,
        smoothY,
        8,
        smoothX,
        smoothY,
        auraR
      );
      aura.addColorStop(0, `rgba(122, 148, 194, ${(0.34 * headFade).toFixed(3)})`);
      aura.addColorStop(0.5, `rgba(180, 198, 226, ${(0.18 * headFade).toFixed(3)})`);
      aura.addColorStop(1, 'rgba(245, 243, 239, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(smoothX, smoothY, auraR, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Fast-evaporating royal navy silk wake stamps (each vanishes in 320ms even while moving!)
    for (let i = 0; i < stamps.length; i++) {
      const s = stamps[i];
      const rawLife = Math.max(0, 1 - (now - s.bornAt) / s.ttl);
      const fade = rawLife * rawLife;
      const alpha = 0.22 * fade;
      if (alpha < 0.005) continue;

      const currentR = s.r + (1 - rawLife) * 28;
      const puff = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, currentR);
      puff.addColorStop(0, `rgba(27, 54, 108, ${alpha.toFixed(3)})`);
      puff.addColorStop(0.55, `rgba(92, 122, 176, ${(alpha * 0.45).toFixed(3)})`);
      puff.addColorStop(1, 'rgba(245, 243, 239, 0)');
      ctx.fillStyle = puff;
      ctx.beginPath();
      ctx.arc(s.x, s.y, currentR, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Localized couture silk-warp contour threads bowing behind cursor (vanishes cleanly in 320ms)
    if (headFade > 0.01) {
      const influenceRadius = Math.min(width, height) * 0.32;

      const accentGrad = ctx.createRadialGradient(
        smoothX,
        smoothY,
        10,
        smoothX,
        smoothY,
        influenceRadius * 1.2
      );
      accentGrad.addColorStop(0, `rgba(11, 27, 59, ${(0.34 * headFade).toFixed(3)})`);
      accentGrad.addColorStop(0.65, `rgba(30, 56, 108, ${(0.14 * headFade).toFixed(3)})`);
      accentGrad.addColorStop(1, 'rgba(11, 27, 59, 0)');

      const subtleGrad = ctx.createRadialGradient(
        smoothX,
        smoothY,
        10,
        smoothX,
        smoothY,
        influenceRadius * 1.2
      );
      subtleGrad.addColorStop(0, `rgba(38, 68, 128, ${(0.18 * headFade).toFixed(3)})`);
      subtleGrad.addColorStop(0.65, `rgba(38, 68, 128, ${(0.07 * headFade).toFixed(3)})`);
      subtleGrad.addColorStop(1, 'rgba(38, 68, 128, 0)');

      for (let line = 0; line < THREAD_COUNT; line++) {
        const ratio = (line + 1) / (THREAD_COUNT + 1);
        const baseY = height * (0.12 + ratio * 0.76);
        if (Math.abs(baseY - smoothY) > influenceRadius * 1.3) continue;

        const isAccent = line % 3 === 1;
        ctx.beginPath();
        const steps = 40;
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * width;

          const ambientWave =
            Math.sin(u * 4.2 + time * 1.15 + line * 0.65) * 12 +
            Math.cos(u * 2.1 - time * 0.75 + line * 0.9) * 6;

          const distX = x - smoothX;
          const distY = baseY + ambientWave - smoothY;
          const dist = Math.hypot(distX, distY);

          let pullY = 0;
          if (dist < influenceRadius) {
            const falloff = Math.pow(1 - dist / influenceRadius, 2);
            const sign = distY >= 0 ? 1 : -1;
            const bow = (32 + head.energy * 22) * falloff * sign * headFade;
            const velocityRipple =
              Math.sin(dist * 0.045 - time * 4) *
              (9 * head.energy * falloff * headFade);
            pullY = bow + velocityRipple;
          }

          const y = baseY + ambientWave + pullY;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = isAccent ? accentGrad : subtleGrad;
        ctx.lineWidth = isAccent ? 1.2 : 0.85;
        ctx.stroke();
      }
    }

    ctx.restore();
  };

  rafId = requestAnimationFrame(render);

  return () => {
    cancelAnimationFrame(rafId);
    detach();
  };
}

/**
 * Interactive studio silk-ribbon & couture thread-field effect rendered strictly BEHIND
 * the 5 runway models on the #F4F2EE Hero stage. Hard-expires in 320ms both while moving & idle.
 */
export function HeroAmbientCanvas({ stageRef }: HeroAmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (isCoarse || prefersReduced) return;

    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const cleanup = runSilkAmbientLoop(
      canvas,
      () => ({ width: stage.clientWidth, height: stage.clientHeight }),
      (onMove, onResize) => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = stage.getBoundingClientRect();
          onMove(e.clientX - rect.left, e.clientY - rect.top);
        };
        const ro = new ResizeObserver(onResize);
        ro.observe(stage);
        stage.addEventListener('mousemove', handleMouseMove, { passive: true });

        return () => {
          ro.disconnect();
          stage.removeEventListener('mousemove', handleMouseMove);
        };
      }
    );

    return cleanup;
  }, [stageRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] w-full h-full hidden sm:block"
    />
  );
}

/**
 * Global behind-everything silk-warp & studio spotlight ambient canvas across all pages.
 * Fixed at z-0 strictly behind all sections, hard-expiring every movement in 320ms.
 */
export function GlobalAmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (isCoarse || prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const cleanup = runSilkAmbientLoop(
      canvas,
      () => ({ width: window.innerWidth, height: window.innerHeight }),
      (onMove, onResize) => {
        const handleMouseMove = (e: MouseEvent) => {
          onMove(e.clientX, e.clientY);
        };
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        window.addEventListener('resize', onResize);

        return () => {
          window.removeEventListener('mousemove', handleMouseMove);
          window.removeEventListener('resize', onResize);
        };
      }
    );

    return cleanup;
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 w-full h-full hidden sm:block"
    />
  );
}
