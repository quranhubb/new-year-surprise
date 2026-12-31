import { useState } from 'react';
import { Gift, Sparkles, X } from 'lucide-react';

interface GiftUnwrapStageProps {
  open: boolean;
  bestieName: string;
  senderName: string;
  onClose: () => void;
  onTapChime: (step: number) => void;
  onComplete: () => void;
}

const STEP_COPY = [
  {
    title: 'A wrapped surprise just for you',
    hint: 'Tap the gift box to untie the satin ribbon',
    button: 'Untie Ribbon',
    progress: 'Step 1 of 3',
  },
  {
    title: 'Almost open… feel the magic',
    hint: 'Tap again to lift the keepsake lid',
    button: 'Lift the Lid',
    progress: 'Step 2 of 3',
  },
  {
    title: 'Your 2027 surprise is ready',
    hint: 'One last tap to reveal your golden ticket',
    button: 'Reveal Surprise',
    progress: 'Step 3 of 3',
  },
];

export function GiftUnwrapStage({
  open,
  bestieName,
  senderName,
  onClose,
  onTapChime,
  onComplete,
}: GiftUnwrapStageProps) {
  const [step, setStep] = useState<number>(0);
  const [shaking, setShaking] = useState<boolean>(false);

  if (!open) return null;

  const current = STEP_COPY[Math.min(step, STEP_COPY.length - 1)];

  const handleBoxTap = () => {
    setShaking(true);
    window.setTimeout(() => setShaking(false), 420);
    onTapChime(step);

    if (step < 2) {
      setStep((prev) => prev + 1);
      return;
    }

    setStep(0);
    onComplete();
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#2C1E2D]/58 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unwrap-dialog-title"
    >
      <div className="animate-seal-open relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#EADCE1] bg-[#FCF8F9] p-8 sm:p-10 text-center shadow-[0_30px_80px_-24px_rgba(38,20,34,0.5)]">
        <button
          type="button"
          onClick={() => {
            setStep(0);
            onClose();
          }}
          aria-label="Close surprise reveal"
          className="absolute right-4 top-4 rounded-lg p-2 text-[#765D67] transition-colors hover:bg-[#F3E7EC] hover:text-[#3A262E] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <p className="text-xs font-medium text-[#B88A44]">
          For {bestieName}
          <span aria-hidden="true" className="mx-2">
            ·
          </span>
          From {senderName}
          <span aria-hidden="true" className="mx-2">
            ·
          </span>
          {current.progress}
        </p>

        <h2
          id="unwrap-dialog-title"
          className="font-display mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#3A262E] [text-wrap:balance]"
        >
          {current.title}
        </h2>

        {/* Tactile animated SVG keepsake gift box */}
        <div className="my-8 flex justify-center">
          <button
            type="button"
            onClick={handleBoxTap}
            aria-label={current.button}
            className={`group relative flex h-48 w-48 items-center justify-center rounded-3xl bg-[#F9EDF1] transition-transform duration-300 hover:scale-[1.04] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E62] focus-visible:ring-offset-4 cursor-pointer ${
              shaking ? 'animate-jar-wiggle' : ''
            }`}
          >
            {/* Soft inner glow as box opens */}
            <div
              className="absolute inset-6 rounded-full bg-[#F7D794]/50 blur-2xl transition-opacity duration-500"
              style={{ opacity: step === 0 ? 0.15 : step === 1 ? 0.55 : 0.95 }}
              aria-hidden="true"
            />

            <svg viewBox="0 0 160 160" className="relative h-40 w-40 overflow-visible" aria-hidden="true">
              {/* Rays peeking out on steps 1 and 2 */}
              {step >= 1 && (
                <g opacity={step === 2 ? 0.95 : 0.55}>
                  <path d="M80 62L62 18" stroke="#D6A85E" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M80 62L80 10" stroke="#C83E62" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M80 62L98 18" stroke="#D6A85E" strokeWidth="2.4" strokeLinecap="round" />
                  {step === 2 && (
                    <>
                      <path d="M70 62L42 28" stroke="#E58FA5" strokeWidth="2" strokeLinecap="round" />
                      <path d="M90 62L118 28" stroke="#E58FA5" strokeWidth="2" strokeLinecap="round" />
                    </>
                  )}
                </g>
              )}

              {/* Gift box base */}
              <rect
                x="34"
                y="74"
                width="92"
                height="64"
                rx="8"
                fill="#FFFFFF"
                stroke="#DFC7D0"
                strokeWidth="2"
              />
              {/* Vertical satin ribbon on base */}
              <rect x="72" y="74" width="16" height="64" fill="#C83E62" />
              {/* Gold shimmer band */}
              <rect x="34" y="102" width="92" height="6" fill="#E8CA8C" opacity="0.55" />

              {/* Animated Lid */}
              <g
                style={{
                  transform:
                    step === 0
                      ? 'translate(0px, 0px) rotate(0deg)'
                      : step === 1
                        ? 'translate(0px, -16px) rotate(-6deg)'
                        : 'translate(22px, -38px) rotate(18deg)',
                  transformOrigin: '80px 72px',
                  transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <rect
                  x="26"
                  y="56"
                  width="108"
                  height="22"
                  rx="6"
                  fill="#FDF4F7"
                  stroke="#D9B7C4"
                  strokeWidth="2"
                />
                <rect x="72" y="56" width="16" height="22" fill="#C83E62" />

                {/* Ribbon bow — gently fades/unties after step 0 */}
                <g
                  style={{
                    transform: step === 0 ? 'scale(1)' : 'scale(0.86) translateY(-6px)',
                    transformOrigin: '80px 54px',
                    opacity: step === 2 ? 0.5 : 1,
                    transition: 'all 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <path
                    d="M80 54C66 36 42 28 46 46C49 58 67 56 80 54Z"
                    fill="#DF6D8B"
                    stroke="#A83050"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M80 54C94 36 118 28 114 46C111 58 93 56 80 54Z"
                    fill="#DF6D8B"
                    stroke="#A83050"
                    strokeWidth="1.5"
                  />
                  <circle cx="80" cy="54" r="7" fill="#B53154" />
                </g>
              </g>
            </svg>
          </button>
        </div>

        <p className="text-sm text-[#765D67]">{current.hint}</p>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleBoxTap}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#C83E62] px-6 py-3 text-sm font-medium text-white shadow-[0_12px_28px_-12px_rgba(200,62,98,0.65)] transition-all hover:bg-[#A83050] cursor-pointer"
          >
            {step < 2 ? (
              <Gift className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            )}
            {current.button}
          </button>
        </div>

        {/* 3 tiny step dots */}
        <div className="mt-6 flex items-center justify-center gap-2" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i <= step ? 'w-7 bg-[#C83E62]' : 'w-2 bg-[#E5D2D9]'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
