import { useEffect, useRef } from 'react';

interface NeonCursorTrailProps {
  reducedMotion: boolean;
}

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

const MAX_POINTS = 22;
const MAX_AGE_MS = 260;

/**
 * Renders a smooth, tapered neon-crimson pointer trail (#e01b22) on
 * fine-pointer desktop devices while leaving the native mouse cursor untouched.
 * Idles at 0% CPU when the pointer stops moving.
 */
export function NeonCursorTrail({ reducedMotion }: NeonCursorTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const points: TrailPoint[] = [];
    let rafId = 0;
    let lastTs = performance.now();
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const dt = Math.min(48, now - lastTs);
      lastTs = now;

      // Age points and prune expired tail
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].age += dt;
        if (points[i].age >= MAX_AGE_MS) {
          points.splice(i, 1);
        }
      }

      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

      if (points.length < 2) {
        rafId = 0;
        return;
      }

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Draw tapered quadratic-bezier segments from tail -> head
      for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const next = points[i + 1] ?? curr;

        const life = 1 - curr.age / MAX_AGE_MS;
        const t = i / (points.length - 1);
        const strength = Math.max(0, Math.min(1, life * t));
        if (strength <= 0.01) continue;

        const mx1 = (prev.x + curr.x) * 0.5;
        const my1 = (prev.y + curr.y) * 0.5;
        const mx2 = (curr.x + next.x) * 0.5;
        const my2 = (curr.y + next.y) * 0.5;

        // Outer neon crimson glow (#e01b22) without expensive per-segment shadowBlur
        ctx.beginPath();
        ctx.moveTo(mx1, my1);
        ctx.quadraticCurveTo(curr.x, curr.y, mx2, my2);
        ctx.strokeStyle = `rgba(224, 27, 34, ${(strength * 0.24).toFixed(3)})`;
        ctx.lineWidth = 4.5 + strength * 6.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(mx1, my1);
        ctx.quadraticCurveTo(curr.x, curr.y, mx2, my2);
        ctx.strokeStyle = `rgba(224, 27, 34, ${(strength * 0.65).toFixed(3)})`;
        ctx.lineWidth = 1.4 + strength * 3.8;
        ctx.stroke();

        // Inner bright filament (#ff5c62)
        ctx.strokeStyle = `rgba(255, 92, 98, ${(strength * 0.92).toFixed(3)})`;
        ctx.lineWidth = 0.7 + strength * 1.6;
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const scheduleDraw = () => {
      if (!rafId) {
        lastTs = performance.now();
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;

      const x = e.clientX;
      const y = e.clientY;
      const last = points[points.length - 1];

      if (last) {
        const dx = x - last.x;
        const dy = y - last.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 1.5) return;

        // Subdivide fast pointer jumps so the neon ribbon stays silky smooth
        if (dist > 18) {
          const steps = Math.min(4, Math.floor(dist / 14));
          for (let s = 1; s < steps; s++) {
            const k = s / steps;
            points.push({
              x: last.x + dx * k,
              y: last.y + dy * k,
              age: 16 * (steps - s),
            });
          }
        }
      }

      points.push({ x, y, age: 0 });
      if (points.length > MAX_POINTS) {
        points.splice(0, points.length - MAX_POINTS);
      }

      scheduleDraw();
    };

    const handlePointerLeave = () => {
      scheduleDraw();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave, {
      passive: true,
    });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95]"
    />
  );
}
