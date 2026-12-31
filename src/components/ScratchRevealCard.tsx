import { PointerEvent, useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

interface ScratchRevealCardProps {
  bestieName: string;
  senderName: string;
  surpriseTitle: string;
  surpriseDetail: string;
  revealed: boolean;
  onRevealComplete: () => void;
  onResetScratch: () => void;
}

export function ScratchRevealCard({
  bestieName,
  senderName,
  surpriseTitle,
  surpriseDetail,
  revealed,
  onRevealComplete,
  onResetScratch,
}: ScratchRevealCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scratchingRef = useRef<boolean>(false);
  const completedRef = useRef<boolean>(revealed);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [percent, setPercent] = useState<number>(revealed ? 100 : 0);

  const paintFoil = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.globalCompositeOperation = 'source-over';

    // Shimmering rose-champagne foil coat
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#DFB878');
    grad.addColorStop(0.28, '#F4DFB0');
    grad.addColorStop(0.55, '#CFA05A');
    grad.addColorStop(0.82, '#F1D4A7');
    grad.addColorStop(1, '#C58F53');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle delicate diagonal sheen lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 2;
    for (let x = -h; x < w + h; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h * 0.45, h);
      ctx.stroke();
    }

    // Fine foil speckles
    for (let i = 0; i < 160; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.38)' : 'rgba(130,84,36,0.16)';
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp scratch cue painted right onto the foil
    ctx.fillStyle = '#5B3914';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 600 28px Fraunces, Georgia, serif';
    ctx.fillText('Scratch here to reveal', w / 2, h / 2 - 12);
    ctx.font = '500 13px Plus Jakarta Sans, sans-serif';
    ctx.fillStyle = 'rgba(91, 57, 20, 0.78)';
    ctx.fillText('Swipe or drag across the gold foil', w / 2, h / 2 + 22);
  };

  useEffect(() => {
    completedRef.current = revealed;
    if (revealed) {
      setPercent(100);
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(320, Math.floor(rect.width * 2));
    canvas.height = Math.max(220, Math.floor(rect.height * 2));
    paintFoil();
    setPercent(0);
  }, [revealed]);

  const measureScratched = () => {
    const canvas = canvasRef.current;
    if (!canvas || completedRef.current) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let total = 0;
    const step = 32; // fast sparse sampling
    for (let i = 3; i < data.length; i += 4 * step) {
      total += 1;
      if (data[i] < 100) cleared += 1;
    }
    const pct = Math.min(100, Math.round((cleared / Math.max(1, total)) * 100));
    setPercent(pct);
    if (pct >= 42 && !completedRef.current) {
      completedRef.current = true;
      setPercent(100);
      onRevealComplete();
    }
  };

  const getCoords = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const eraseStroke = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas || completedRef.current) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 76;

    const prev = lastPointRef.current;
    ctx.beginPath();
    if (prev) {
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.arc(x, y, 38, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPointRef.current = { x, y };
  };

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchingRef.current = true;
    lastPointRef.current = null;
    const pt = getCoords(e);
    eraseStroke(pt.x, pt.y);
  };

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!scratchingRef.current || revealed) return;
    const pt = getCoords(e);
    eraseStroke(pt.x, pt.y);
  };

  const handlePointerUp = () => {
    if (!scratchingRef.current) return;
    scratchingRef.current = false;
    lastPointRef.current = null;
    measureScratched();
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="relative h-[260px] sm:h-[280px] overflow-hidden rounded-2xl border border-[#DFC7D0] bg-white shadow-[0_20px_50px_-28px_rgba(58,38,46,0.28)] select-none">
        {/* Hidden Golden Surprise Underneath */}
        <div className="flex h-full flex-col items-center justify-center px-7 py-8 text-center bg-gradient-to-b from-[#FFFCFD] via-[#FFF6F8] to-[#FCF0F4]">
          <p className="text-xs font-medium text-[#B88A44]">
            Golden Ticket · Valid All of 2027
          </p>

          <h3 className="font-display mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-[#3A262E] [text-wrap:balance]">
            {surpriseTitle}
          </h3>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#624B54]">
            {surpriseDetail}
          </p>

          <p className="mt-5 text-xs text-[#765D67]">
            For <span className="font-medium text-[#3A262E]">{bestieName}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            With love from <span className="font-medium text-[#3A262E]">{senderName}</span>
          </p>
        </div>

        {/* Interactive Gold Foil Scratch Canvas */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label="Gold foil scratch-off ticket. Drag or swipe to reveal your surprise."
            className="absolute inset-0 h-full w-full touch-none cursor-crosshair transition-opacity duration-500"
          />
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#765D67]">
        <span className="font-mono tabular-nums">
          {revealed ? '100% revealed' : `${percent}% scratched`}
        </span>

        {!revealed ? (
          <button
            type="button"
            onClick={() => {
              completedRef.current = true;
              setPercent(100);
              onRevealComplete();
            }}
            className="inline-flex items-center gap-1.5 font-medium text-[#C83E62] hover:underline underline-offset-4 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Reveal right away
          </button>
        ) : (
          <button
            type="button"
            onClick={onResetScratch}
            className="inline-flex items-center gap-1.5 font-medium text-[#765D67] hover:text-[#3A262E] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Re-coat gold foil
          </button>
        )}
      </div>
    </div>
  );
}
