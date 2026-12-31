import { FormEvent, MouseEvent, useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { LanternTone, SkyWish } from '../types/keepsake';

interface WishSkyCanvasProps {
  wishes: SkyWish[];
  bestieName: string;
  onReleaseWish: (text: string, tone: LanternTone) => void;
  onSkyTap?: () => void;
}

interface FloatingLantern {
  wish: SkyWish;
  xRatio: number;
  y: number;
  speed: number;
  swayPhase: number;
  swayAmp: number;
  scale: number;
}

interface SkySpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

const TONE_STYLES: Record<LanternTone, { body: string; glow: string; rim: string; label: string }> = {
  rose: {
    body: '#F4A9BC',
    glow: 'rgba(244, 169, 188, 0.42)',
    rim: '#C83E62',
    label: 'Rose',
  },
  pearl: {
    body: '#FFF2EA',
    glow: 'rgba(255, 242, 234, 0.45)',
    rim: '#D8B7B0',
    label: 'Pearl',
  },
  champagne: {
    body: '#F6D48E',
    glow: 'rgba(246, 212, 142, 0.45)',
    rim: '#B88A44',
    label: 'Gold',
  },
};

const SPARK_COLORS = ['#FBE6B0', '#F6AFC1', '#FFFFFF', '#E6B86E'];

export function WishSkyCanvas({
  wishes,
  bestieName,
  onReleaseWish,
  onSkyTap,
}: WishSkyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lanternsRef = useRef<FloatingLantern[]>([]);
  const sparksRef = useRef<SkySpark[]>([]);
  const starsRef = useRef<{ x: number; y: number; r: number; phase: number }[]>([]);
  const [draft, setDraft] = useState('');
  const [tone, setTone] = useState<LanternTone>('champagne');
  const [selectedWish, setSelectedWish] = useState<SkyWish | null>(wishes[0] || null);

  useEffect(() => {
    if (starsRef.current.length === 0) {
      starsRef.current = Array.from({ length: 74 }, () => ({
        x: Math.random(),
        y: Math.random() * 0.82,
        r: 0.7 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
      }));
    }
  }, []);

  useEffect(() => {
    const existingIds = new Set(lanternsRef.current.map((l) => l.wish.id));
    wishes.forEach((wish, idx) => {
      if (!existingIds.has(wish.id)) {
        const isFresh = Date.now() - wish.createdAt < 4000;
        lanternsRef.current.push({
          wish,
          xRatio: isFresh ? 0.5 + (Math.random() - 0.5) * 0.2 : 0.12 + ((idx * 0.23) % 0.76),
          y: isFresh ? 0.94 : 0.18 + ((idx * 0.19) % 0.62),
          speed: 0.016 + Math.random() * 0.014,
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: 0.01 + Math.random() * 0.014,
          scale: isFresh ? 1.12 : 0.82 + Math.random() * 0.28,
        });
      }
    });
  }, [wishes]);

  const spawnBurst = (x: number, y: number) => {
    for (let i = 0; i < 28; i += 1) {
      const angle = (Math.PI * 2 * i) / 28 + Math.random() * 0.2;
      const speed = 35 + Math.random() * 105;
      sparksRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
        size: 1.5 + Math.random() * 2.2,
      });
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let last = performance.now();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;

      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#2C1E2D');
      sky.addColorStop(0.56, '#4B2E40');
      sky.addColorStop(1, '#7D4A5E');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Crescent moon
      ctx.save();
      ctx.translate(w * 0.84, h * 0.2);
      ctx.fillStyle = '#FBEED7';
      ctx.shadowColor = 'rgba(251, 238, 215, 0.5)';
      ctx.shadowBlur = 22;
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#382435';
      ctx.beginPath();
      ctx.arc(-8, -4, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Twinkling stars
      starsRef.current.forEach((star) => {
        const twinkle = reduced ? 0.7 : 0.4 + 0.6 * Math.sin(now * 0.0018 + star.phase);
        ctx.fillStyle = `rgba(255, 244, 226, ${twinkle * 0.85})`;
        ctx.beginPath();
        ctx.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Horizon hills
      ctx.fillStyle = 'rgba(38, 23, 33, 0.55)';
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.quadraticCurveTo(w * 0.26, h * 0.86, w * 0.52, h * 0.93);
      ctx.quadraticCurveTo(w * 0.78, h * 0.99, w, h * 0.88);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Floating glowing paper lanterns
      lanternsRef.current.forEach((l) => {
        if (!reduced) {
          l.y -= l.speed * dt;
          if (l.y < -0.14) {
            l.y = 1.08;
            l.xRatio = 0.1 + Math.random() * 0.8;
          }
        }
        const sway = reduced ? 0 : Math.sin(now * 0.0011 + l.swayPhase) * l.swayAmp;
        const cx = (l.xRatio + sway) * w;
        const cy = l.y * h;
        const style = TONE_STYLES[l.wish.tone];
        const lw = 24 * l.scale;
        const lh = 31 * l.scale;

        ctx.save();
        ctx.translate(cx, cy);

        const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, lw * 2.1);
        halo.addColorStop(0, style.glow);
        halo.addColorStop(1, 'rgba(255, 220, 190, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, lw * 2.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = style.body;
        ctx.strokeStyle = style.rim;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-lw * 0.42, -lh * 0.48);
        ctx.quadraticCurveTo(-lw * 0.62, 0, -lw * 0.34, lh * 0.46);
        ctx.lineTo(lw * 0.34, lh * 0.46);
        ctx.quadraticCurveTo(lw * 0.62, 0, lw * 0.42, -lh * 0.48);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        const core = ctx.createRadialGradient(0, lh * 0.14, 1, 0, lh * 0.1, lw * 0.55);
        core.addColorStop(0, 'rgba(255, 252, 232, 0.95)');
        core.addColorStop(1, 'rgba(255, 210, 130, 0)');
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(0, lh * 0.12, lw * 0.55, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 235, 215, 0.5)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, lh * 0.46);
        ctx.lineTo(0, lh * 0.62);
        ctx.stroke();

        ctx.restore();
      });

      // Interactive tap fireworks sparks
      for (let i = sparksRef.current.length - 1; i >= 0; i -= 1) {
        const s = sparksRef.current[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vy += 42 * dt;
        s.vx *= 0.985;
        s.life -= dt * 0.95;

        if (s.life <= 0) {
          sparksRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (!reduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleCanvasClick = (event: MouseEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    spawnBurst(event.clientX - rect.left, event.clientY - rect.top);
    if (onSkyTap) onSkyTap();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    onReleaseWish(cleaned, tone);
    setDraft('');
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      spawnBurst(rect.width * 0.5, rect.height * 0.42);
    }
    setSelectedWish({
      id: `preview-${Date.now()}`,
      text: cleaned,
      author: bestieName,
      tone,
      createdAt: Date.now(),
    });
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#EADCE1] bg-white shadow-[0_12px_36px_-22px_rgba(58,38,46,0.22)]">
      <div className="relative h-[340px] sm:h-[390px] w-full">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          aria-label="Interactive starry twilight sky. Tap anywhere to spark mini fireworks or release a floating wish lantern."
          className="block h-full w-full cursor-pointer"
        />

        <span className="pointer-events-none absolute right-4 top-4 text-xs text-[#F4D8DF]/85">
          Tap sky for fireworks
        </span>

        {selectedWish && (
          <div className="pointer-events-none absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-md rounded-xl border border-white/20 bg-[#2C1E2D]/78 px-4 py-3 text-white backdrop-blur-md">
            <p className="text-xs text-[#F4D8DF]">
              {selectedWish.author}
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              {TONE_STYLES[selectedWish.tone].label} lantern
            </p>
            <p className="font-display mt-1 text-base italic leading-snug text-[#FFF8F4]">
              “{selectedWish.text}”
            </p>
          </div>
        )}
      </div>

      <div className="border-t border-[#EADCE1] bg-white p-5 sm:p-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="flex-1">
            <label htmlFor="wish-input" className="sr-only">
              Write a 2027 wish
            </label>
            <input
              id="wish-input"
              type="text"
              value={draft}
              maxLength={120}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write one tiny wish for 2027 and send it to the sky…"
              className="w-full rounded-lg border border-[#EADCE1] bg-[#FCF8F9] px-4 py-2.5 text-sm text-[#3A262E] placeholder:text-[#9A808B] focus:border-[#C83E62] focus:outline-none focus:ring-2 focus:ring-[#C83E62]/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-lg bg-[#F6EDF0] p-1">
              {(['rose', 'pearl', 'champagne'] as LanternTone[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setTone(option)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    tone === option
                      ? 'bg-white text-[#3A262E] shadow-xs'
                      : 'text-[#765D67] hover:text-[#3A262E]'
                  }`}
                >
                  {TONE_STYLES[option].label}
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#C83E62] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A83050] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E62] cursor-pointer"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Release Lantern
            </button>
          </div>
        </form>

        <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-[#F1E6EA]">
          {wishes.slice(0, 6).map((wish) => (
            <button
              key={wish.id}
              type="button"
              onClick={() => setSelectedWish(wish)}
              className={`rounded-md px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                selectedWish?.id === wish.id
                  ? 'bg-[#F8E4EA] text-[#3A262E] font-medium'
                  : 'text-[#765D67] hover:bg-[#F6EDF0] hover:text-[#3A262E]'
              }`}
            >
              {wish.text.length > 36 ? `${wish.text.slice(0, 36)}…` : wish.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
