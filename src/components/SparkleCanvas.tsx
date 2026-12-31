import { useEffect, useRef } from 'react';

export interface SparkleTrigger {
  id: number;
  kind: 'confetti' | 'hearts' | 'fireworks';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  rotation: number;
  vr: number;
  shape: 'petal' | 'heart' | 'dot' | 'star';
}

const PALETTE = ['#C83E62', '#E58FA5', '#D6A85E', '#F2CBD5', '#FBE9E7', '#B88A44'];

function drawHeart(ctx: CanvasRenderingContext2D, size: number): void {
  const s = size * 0.6;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.45);
  ctx.bezierCurveTo(s, -s * 0.25, s * 1.1, -s * 1.15, 0, -s * 0.45);
  ctx.bezierCurveTo(-s * 1.1, -s * 1.15, -s, -s * 0.25, 0, s * 0.45);
  ctx.closePath();
  ctx.fill();
}

function drawStar(ctx: CanvasRenderingContext2D, size: number): void {
  ctx.beginPath();
  for (let i = 0; i < 4; i += 1) {
    const angle = (i * Math.PI) / 2;
    const ox = Math.cos(angle) * size;
    const oy = Math.sin(angle) * size;
    const ix = Math.cos(angle + Math.PI / 4) * (size * 0.28);
    const iy = Math.sin(angle + Math.PI / 4) * (size * 0.28);
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fill();
}

export function SparkleCanvas({ trigger }: { trigger: SparkleTrigger | null }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const list = particlesRef.current;

      for (let i = list.length - 1; i >= 0; i -= 1) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.085;
        p.vx *= 0.992;
        p.rotation += p.vr;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;

        if (p.shape === 'heart') {
          drawHeart(ctx, p.size);
        } else if (p.shape === 'star') {
          drawStar(ctx, p.size);
        } else if (p.shape === 'petal') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.72, p.size * 0.36, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (list.length > 0) {
        rafRef.current = window.requestAnimationFrame(loop);
      } else {
        rafRef.current = null;
      }
    };

    if (trigger && typeof window !== 'undefined') {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        const w = canvas.width;
        const h = canvas.height;
        const bursts =
          trigger.kind === 'fireworks'
            ? [
                { cx: w * 0.25, cy: h * 0.32, count: 42 },
                { cx: w * 0.5, cy: h * 0.24, count: 55 },
                { cx: w * 0.75, cy: h * 0.34, count: 42 },
              ]
            : [{ cx: w * 0.5, cy: h * 0.36, count: trigger.kind === 'hearts' ? 40 : 65 }];

        bursts.forEach(({ cx, cy, count }) => {
          for (let i = 0; i < count; i += 1) {
            const angle = Math.random() * Math.PI * 2;
            const speed =
              trigger.kind === 'fireworks' ? 2.2 + Math.random() * 5.2 : 1.8 + Math.random() * 6.2;
            const shapes: Particle['shape'][] =
              trigger.kind === 'hearts'
                ? ['heart', 'heart', 'star']
                : trigger.kind === 'fireworks'
                  ? ['star', 'dot', 'heart']
                  : ['petal', 'heart', 'star', 'dot'];
            particlesRef.current.push({
              x: cx + (Math.random() - 0.5) * 40,
              y: cy + (Math.random() - 0.5) * 20,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - (trigger.kind === 'confetti' ? 2.8 : 1.6),
              size: 6 + Math.random() * 8,
              color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
              alpha: 1,
              decay: 0.0085 + Math.random() * 0.007,
              rotation: Math.random() * Math.PI * 2,
              vr: (Math.random() - 0.5) * 0.14,
              shape: shapes[Math.floor(Math.random() * shapes.length)],
            });
          }
        });

        if (rafRef.current === null) {
          rafRef.current = window.requestAnimationFrame(loop);
        }
      }
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [trigger]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
