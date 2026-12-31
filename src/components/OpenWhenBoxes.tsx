import { useEffect, useState } from 'react';
import { Heart, Smile, Sparkles, Wind } from 'lucide-react';
import { BESTIE_JOKES } from '../data/defaultKeepsake';

type BoxId = 'hug' | 'laugh' | 'breathe' | 'fireworks';

interface OpenWhenBoxesProps {
  bestieName: string;
  onTriggerHug: () => void;
  onTriggerFireworks: () => void;
  onSoftChime: () => void;
}

const BOX_CARDS: {
  id: BoxId;
  kicker: string;
  title: string;
  subtitle: string;
  accent: string;
  bg: string;
}[] = [
  {
    id: 'hug',
    kicker: 'Box 01',
    title: 'Open when you miss me',
    subtitle: 'Instant virtual hug shower',
    accent: '#C83E62',
    bg: '#FDF3F6',
  },
  {
    id: 'laugh',
    kicker: 'Box 02',
    title: 'Open when you need a laugh',
    subtitle: 'Silly bestie truth roulette',
    accent: '#B88A44',
    bg: '#FAF5EC',
  },
  {
    id: 'breathe',
    kicker: 'Box 03',
    title: 'Open when life feels loud',
    subtitle: 'Guided 4-4-4 calm breathing',
    accent: '#7A5470',
    bg: '#F7F1F6',
  },
  {
    id: 'fireworks',
    kicker: 'Box 04',
    title: 'Open at midnight',
    subtitle: 'Private 2027 fireworks show',
    accent: '#B53154',
    bg: '#FBF1F3',
  },
];

function BoxIcon({ id }: { id: BoxId }) {
  if (id === 'hug') return <Heart className="h-5 w-5" aria-hidden="true" />;
  if (id === 'laugh') return <Smile className="h-5 w-5" aria-hidden="true" />;
  if (id === 'breathe') return <Wind className="h-5 w-5" aria-hidden="true" />;
  return <Sparkles className="h-5 w-5" aria-hidden="true" />;
}

export function OpenWhenBoxes({
  bestieName,
  onTriggerHug,
  onTriggerFireworks,
  onSoftChime,
}: OpenWhenBoxesProps) {
  const [active, setActive] = useState<BoxId>('hug');
  const [hugCount, setHugCount] = useState<number>(1);
  const [jokeIdx, setJokeIdx] = useState<number>(0);
  const [breathingActive, setBreathingActive] = useState<boolean>(false);
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [secondsLeft, setSecondsLeft] = useState<number>(4);

  useEffect(() => {
    if (!breathingActive || active !== 'breathe') return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhase((curr) => {
          if (curr === 'Inhale') return 'Hold';
          if (curr === 'Hold') return 'Exhale';
          return 'Inhale';
        });
        return 4;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [breathingActive, active]);

  const handleSelectBox = (id: BoxId) => {
    setActive(id);
    if (id === 'hug') {
      onTriggerHug();
      setHugCount((c) => c + 1);
      return;
    }
    if (id === 'fireworks') {
      onTriggerFireworks();
      return;
    }
    onSoftChime();
  };

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BOX_CARDS.map((card) => {
          const isSelected = active === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleSelectBox(card.id)}
              className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E62] ${
                isSelected
                  ? 'border-[#C83E62] bg-white shadow-[0_14px_30px_-20px_rgba(200,62,98,0.5)] -translate-y-0.5'
                  : 'border-[#EADCE1] bg-white/85 hover:bg-white hover:border-[#D9BAC5] hover:-translate-y-0.5'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#765D67]">{card.kicker}</span>
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl transition-transform group-hover:scale-105"
                  style={{ backgroundColor: card.bg, color: card.accent }}
                >
                  <BoxIcon id={card.id} />
                </span>
              </div>

              <div className="mt-5">
                <h3 className="font-display text-lg font-semibold leading-snug text-[#3A262E]">
                  {card.title}
                </h3>
                <p className="mt-1 text-xs text-[#765D67]">{card.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Interactive Box Stage */}
      <div
        key={active}
        className="animate-seal-open mt-6 rounded-2xl border border-[#EADCE1] bg-white px-6 py-8 sm:px-10 sm:py-10 shadow-[0_16px_42px_-26px_rgba(58,38,46,0.22)]"
      >
        {active === 'hug' && (
          <div className="flex flex-col items-center text-center">
            <p className="text-xs font-medium text-[#C83E62]">Virtual Hug Dispatched</p>
            <h4 className="font-display mt-2 text-2xl sm:text-3xl font-semibold text-[#3A262E]">
              Wrapping {bestieName} in the tightest hug
            </h4>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#624B54]">
              Distance never really gets a vote when it comes to us. Close your eyes for three seconds, feel warm, and remember I am always one quick text away.
            </p>
            <button
              type="button"
              onClick={() => {
                setHugCount((c) => c + 1);
                onTriggerHug();
              }}
              className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#C83E62] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A83050] cursor-pointer"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Send another hug ({hugCount})
            </button>
          </div>
        )}

        {active === 'laugh' && (
          <div className="flex flex-col items-center text-center">
            <p className="text-xs font-medium text-[#B88A44]">Bestie Laugh Roulette</p>
            <p className="font-display mt-4 max-w-xl text-2xl sm:text-[1.7rem] italic leading-snug text-[#3A262E]">
              “{BESTIE_JOKES[jokeIdx % BESTIE_JOKES.length]}”
            </p>
            <button
              type="button"
              onClick={() => {
                setJokeIdx((i) => (i + 1) % BESTIE_JOKES.length);
                onSoftChime();
              }}
              className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#C83E62] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A83050] cursor-pointer"
            >
              <Smile className="h-4 w-4" aria-hidden="true" />
              Spin another funny note
            </button>
          </div>
        )}

        {active === 'breathe' && (
          <div className="flex flex-col items-center text-center">
            <p className="text-xs font-medium text-[#7A5470]">Pause &amp; Reset</p>
            <div className="my-6 flex h-36 w-36 items-center justify-center">
              <div
                className="flex h-28 w-28 flex-col items-center justify-center rounded-full border border-[#DFC7D0] bg-[#F8EFF4] transition-transform duration-[3200ms] ease-in-out"
                style={{
                  transform:
                    !breathingActive
                      ? 'scale(1)'
                      : phase === 'Inhale'
                        ? 'scale(1.24)'
                        : phase === 'Hold'
                          ? 'scale(1.24)'
                          : 'scale(0.88)',
                }}
              >
                <span className="font-display text-lg font-semibold text-[#3A262E]">
                  {breathingActive ? phase : 'Breathe'}
                </span>
                {breathingActive && (
                  <span className="font-mono text-xs tabular-nums text-[#765D67] mt-0.5">
                    {secondsLeft}s
                  </span>
                )}
              </div>
            </div>
            <p className="max-w-md text-sm text-[#624B54]">
              You do not have to solve the entire year tonight. Drop your shoulders, unclench your jaw, and take one slow breath with me.
            </p>
            <button
              type="button"
              onClick={() => {
                setBreathingActive((prev) => !prev);
                setPhase('Inhale');
                setSecondsLeft(4);
                onSoftChime();
              }}
              className="mt-5 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#7A5470] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#64425B] cursor-pointer"
            >
              <Wind className="h-4 w-4" aria-hidden="true" />
              {breathingActive ? 'Pause timer' : 'Start 4-4-4 calm breath'}
            </button>
          </div>
        )}

        {active === 'fireworks' && (
          <div className="flex flex-col items-center text-center">
            <p className="text-xs font-medium text-[#B53154]">Midnight Celebration</p>
            <h4 className="font-display mt-2 text-2xl sm:text-3xl font-semibold text-[#3A262E]">
              Cheers to our brightest year yet, {bestieName}
            </h4>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#624B54]">
              Here is to gentler mornings, loud belly-laughs, new favorite cafés, and never running out of stories to tell each other.
            </p>
            <button
              type="button"
              onClick={onTriggerFireworks}
              className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#C83E62] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A83050] cursor-pointer"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Launch fireworks again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
