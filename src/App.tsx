import { useEffect, useMemo, useState } from 'react';
import { Gift, Shuffle, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { GiftUnwrapStage } from './components/GiftUnwrapStage';
import { KeepsakeCertificate } from './components/KeepsakeCertificate';
import { OpenWhenBoxes } from './components/OpenWhenBoxes';
import { ScratchRevealCard } from './components/ScratchRevealCard';
import { SparkleCanvas, SparkleTrigger } from './components/SparkleCanvas';
import { TopBar } from './components/TopBar';
import { WishSkyCanvas } from './components/WishSkyCanvas';
import {
  DEFAULT_CONFIG,
  DEFAULT_LETTER,
  INITIAL_WISHES,
  JAR_NOTES,
  KEEPSAKE_IMAGES,
  TEASING_NO_LABELS,
} from './data/defaultKeepsake';
import { JarNote, KeepsakeConfig, LanternTone, SkyWish } from './types/keepsake';
import { decodeGiftFromHash } from './utils/shareCodec';
import { playChime } from './utils/soundBox';

const STORAGE_CONFIG_KEY = 'keepsake_2027_config_v3';
const STORAGE_PROGRESS_KEY = 'keepsake_2027_progress_v3';

interface CountdownState {
  reached: boolean;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function getCountdown(): CountdownState {
  const target = new Date('2027-01-01T00:00:00').getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return {
      reached: true,
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
    };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {
    reached: false,
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

function loadInitialConfig(): KeepsakeConfig {
  const fromHash = decodeGiftFromHash();
  if (fromHash) {
    return { ...DEFAULT_CONFIG, ...fromHash, language: 'english' };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_CONFIG_KEY);
    if (!raw) return DEFAULT_CONFIG;
    return {
      ...DEFAULT_CONFIG,
      ...(JSON.parse(raw) as Partial<KeepsakeConfig>),
      language: 'english',
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

interface StoredProgress {
  scratchRevealed: boolean;
  letterUnsealed: boolean;
  promisedForever: boolean;
  wishes: SkyWish[];
}

function loadInitialProgress(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_PROGRESS_KEY);
    if (!raw) {
      return {
        scratchRevealed: false,
        letterUnsealed: false,
        promisedForever: false,
        wishes: INITIAL_WISHES,
      };
    }
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      scratchRevealed: Boolean(parsed.scratchRevealed),
      letterUnsealed: Boolean(parsed.letterUnsealed),
      promisedForever: Boolean(parsed.promisedForever),
      wishes:
        Array.isArray(parsed.wishes) && parsed.wishes.length > 0
          ? parsed.wishes
          : INITIAL_WISHES,
    };
  } catch {
    return {
      scratchRevealed: false,
      letterUnsealed: false,
      promisedForever: false,
      wishes: INITIAL_WISHES,
    };
  }
}

const NO_OFFSETS = [
  { x: 0, y: 0 },
  { x: 52, y: -10 },
  { x: -56, y: 10 },
  { x: 42, y: 20 },
  { x: -46, y: -16 },
  { x: 60, y: 6 },
];

export default function App() {
  const [config, setConfig] = useState<KeepsakeConfig>(() => loadInitialConfig());
  const [progress, setProgress] = useState<StoredProgress>(() => loadInitialProgress());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [unwrapOpen, setUnwrapOpen] = useState<boolean>(false);
  const [sparkle, setSparkle] = useState<SparkleTrigger | null>(null);
  const [countdown, setCountdown] = useState<CountdownState>(() => getCountdown());
  const [heroImgFailed, setHeroImgFailed] = useState<boolean>(false);
  const [jarImgFailed, setJarImgFailed] = useState<boolean>(false);
  const [jarWiggleKey, setJarWiggleKey] = useState<number>(0);
  const [currentJarIndex, setCurrentJarIndex] = useState<number>(0);
  const [slipKey, setSlipKey] = useState<number>(0);
  const [noAttempt, setNoAttempt] = useState<number>(0);

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const allJarNotes: JarNote[] = useMemo(() => {
    if (config.customJarNote.trim()) {
      return [
        {
          id: 'custom-sender-note',
          mood: {
            hinglish: `A secret note from ${config.senderName}`,
            english: `A secret note from ${config.senderName}`,
          },
          text: {
            hinglish: config.customJarNote.trim(),
            english: config.customJarNote.trim(),
          },
          custom: true,
        },
        ...JAR_NOTES,
      ];
    }
    return JAR_NOTES;
  }, [config.customJarNote, config.senderName]);

  const activeJarNote = allJarNotes[currentJarIndex % allJarNotes.length];

  const triggerSparkle = (kind: SparkleTrigger['kind']) => {
    setSparkle({ id: Date.now() + Math.random(), kind });
  };

  const handleOpenSurprise = () => {
    playChime(soundEnabled, 'soft');
    setUnwrapOpen(true);
  };

  const handleUnwrapStepChime = (step: number) => {
    if (step === 0) {
      playChime(soundEnabled, 'flip');
      triggerSparkle('hearts');
      return;
    }
    if (step === 1) {
      playChime(soundEnabled, 'unseal');
      triggerSparkle('confetti');
      return;
    }
    playChime(soundEnabled, 'celebrate');
    triggerSparkle('fireworks');
  };

  const handleUnwrapComplete = () => {
    setUnwrapOpen(false);
    const el = document.getElementById('surprise');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleScratchComplete = () => {
    setProgress((prev) => ({ ...prev, scratchRevealed: true }));
    playChime(soundEnabled, 'celebrate');
    triggerSparkle('fireworks');
  };

  const handleResetScratch = () => {
    setProgress((prev) => ({ ...prev, scratchRevealed: false }));
    playChime(soundEnabled, 'soft');
  };

  const handlePullJarNote = () => {
    setJarWiggleKey((k) => k + 1);
    setSlipKey((k) => k + 1);
    setCurrentJarIndex((idx) => (idx + 1) % allJarNotes.length);
    playChime(soundEnabled, 'flip');
  };

  const handleReleaseWish = (text: string, tone: LanternTone) => {
    const newWish: SkyWish = {
      id: `w-${Date.now()}`,
      text,
      author: config.bestieName,
      tone,
      createdAt: Date.now(),
    };
    setProgress((prev) => ({
      ...prev,
      wishes: [newWish, ...prev.wishes].slice(0, 18),
    }));
    playChime(soundEnabled, 'lantern');
    triggerSparkle('hearts');
  };

  const handleUnsealLetter = () => {
    setProgress((prev) => ({ ...prev, letterUnsealed: true }));
    playChime(soundEnabled, 'unseal');
    triggerSparkle('confetti');
  };

  const handlePromiseYes = () => {
    setProgress((prev) => ({ ...prev, promisedForever: true }));
    playChime(soundEnabled, 'celebrate');
    triggerSparkle('fireworks');
  };

  const handleDodgeNo = () => {
    playChime(soundEnabled, 'soft');
    setNoAttempt((n) => n + 1);
  };

  const handleResetProgress = () => {
    setProgress({
      scratchRevealed: false,
      letterUnsealed: false,
      promisedForever: false,
      wishes: INITIAL_WISHES,
    });
    setNoAttempt(0);
    setDrawerOpen(false);
    playChime(soundEnabled, 'soft');
  };

  const letterBody = config.customLetter.trim()
    ? config.customLetter.trim()
    : DEFAULT_LETTER.english;

  const letterParagraphs = letterBody
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const noOffset = NO_OFFSETS[noAttempt % NO_OFFSETS.length];
  const noLabels = TEASING_NO_LABELS.english;
  const currentNoLabel = noLabels[Math.min(noAttempt, noLabels.length - 1)];

  return (
    <div className="paper-surface min-h-screen text-[#3A262E]">
      <SparkleCanvas trigger={sparkle} />

      <TopBar onCustomizeClick={() => setDrawerOpen(true)} />

      <main>
        {/* HERO SECTION */}
        <section id="gift" className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-14">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Column */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-sm font-medium text-[#765D67]">
                  <span>For {config.nickname}</span>
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  <span>From {config.senderName}</span>
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  <span className="font-mono tabular-nums text-xs">Dec 2026</span>
                </p>

                <h1 className="font-display mt-4 text-[clamp(2.4rem,4.4vw,3.9rem)] font-semibold leading-[1.06] tracking-tight text-[#3A262E] [text-wrap:balance]">
                  Happy New Year, {config.bestieName}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#624B54]">
                  No boring greeting card this year. Tap the gift button to untie a wrapped 2027 box, scratch off your golden surprise ticket, unlock four interactive mood boxes, send wish lanterns into a fireworks sky, and break the wax seal on your secret letter.
                </p>

                {config.insideJoke.trim() && (
                  <p className="font-display mt-4 text-sm italic text-[#C83E62]">
                    Inside joke: “{config.insideJoke}”
                  </p>
                )}
              </div>

              <div className="mt-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleOpenSurprise}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#C83E62] px-6 py-3 text-sm font-medium text-white shadow-[0_10px_24px_-12px_rgba(200,62,98,0.65)] transition-all hover:bg-[#A83050] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E62] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCF8F9] cursor-pointer"
                  >
                    <Gift className="h-4 w-4" aria-hidden="true" />
                    Unwrap Your Surprise
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playChime(soundEnabled, 'celebrate');
                      triggerSparkle('fireworks');
                    }}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#EADCE1] bg-white px-4 py-3 text-sm font-medium text-[#3A262E] transition-colors hover:bg-[#F6EDF0] cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4 text-[#B88A44]" aria-hidden="true" />
                    Fireworks
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-4 border-t border-[#EADCE1] pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !soundEnabled;
                      setSoundEnabled(next);
                      if (next) playChime(true, 'soft');
                    }}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-medium text-[#765D67] hover:text-[#3A262E] transition-colors cursor-pointer"
                  >
                    {soundEnabled ? (
                      <>
                        <Volume2 className="h-4 w-4 text-[#C83E62]" aria-hidden="true" />
                        Chimes On
                      </>
                    ) : (
                      <>
                        <VolumeX className="h-4 w-4" aria-hidden="true" />
                        Chimes Off
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Framed Storybook Illustration */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[290px] w-full overflow-hidden rounded-2xl border border-[#EADCE1] bg-[#F7EBEE] shadow-[0_18px_46px_-26px_rgba(58,38,46,0.28)]">
                {!heroImgFailed ? (
                  <img
                    src={KEEPSAKE_IMAGES.hero}
                    alt="Hand-painted watercolor illustration of two tiny fluffy kittens in cream knit scarves beside a ribbon-tied New Year gift box and strawberry sparkler cake"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full scale-[1.18] object-cover object-center transition-transform duration-700 hover:scale-[1.22]"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-[#F6E6EC] p-8 text-center">
                    <p className="font-display text-3xl italic text-[#C83E62]">2027</p>
                    <p className="mt-2 text-sm text-[#765D67]">
                      Wrapped with love for {config.bestieName}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Full-width 4-column Countdown Strip */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-y border-[#EADCE1] py-6 sm:grid-cols-4 sm:gap-8">
            {countdown.reached ? (
              <>
                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#3A262E]">
                    2027
                  </p>
                  <p className="mt-1 text-xs text-[#765D67]">Officially started</p>
                </div>
                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#3A262E]">
                    365
                  </p>
                  <p className="mt-1 text-xs text-[#765D67]">Fresh days ahead</p>
                </div>
                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#3A262E]">
                    04
                  </p>
                  <p className="mt-1 text-xs text-[#765D67]">Interactive mystery boxes</p>
                </div>
                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#C83E62]">
                    01
                  </p>
                  <p className="mt-1 text-xs text-[#765D67]">Irreplaceable bestie</p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#3A262E]">
                    {countdown.days}
                  </p>
                  <p className="mt-1 text-xs text-[#765D67]">Days until 2027</p>
                </div>
                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#3A262E]">
                    {countdown.hours}
                  </p>
                  <p className="mt-1 text-xs text-[#765D67]">Hours left</p>
                </div>
                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#3A262E]">
                    {countdown.minutes}
                  </p>
                  <p className="mt-1 text-xs text-[#765D67]">Minutes left</p>
                </div>
                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#C83E62]">
                    {countdown.seconds}
                  </p>
                  <p className="mt-1 text-xs text-[#765D67]">Seconds left</p>
                </div>
              </>
            )}
          </div>
        </section>

        {/* Subtle Editorial Ribbon */}
        <div className="overflow-hidden border-b border-[#EADCE1] bg-[#F8EFF2] py-3">
          <div className="animate-marquee-soft flex w-max items-center gap-8 text-xs font-medium text-[#7A5B67]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
                <span>Tap-to-unwrap gift box</span>
                <span aria-hidden="true">·</span>
                <span>Gold-foil scratch ticket</span>
                <span aria-hidden="true">·</span>
                <span>Virtual hug &amp; calm breath boxes</span>
                <span aria-hidden="true">·</span>
                <span>Compliment glass jar</span>
                <span aria-hidden="true">·</span>
                <span>Tap-for-fireworks wish sky</span>
                <span aria-hidden="true">·</span>
                <span>Wax-sealed secret letter</span>
                <span aria-hidden="true">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* CHAPTER 01: REAL GOLD-FOIL SCRATCH-OFF SURPRISE */}
        <section id="surprise" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <p className="text-xs font-medium text-[#C83E62]">Chapter 01 · Hidden Inside</p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#3A262E]">
              Scratch Off Your Golden Ticket
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#765D67]">
              Drag your finger or mouse right across the shimmering gold foil below to uncover the real-life New Year surprise waiting for you.
            </p>
          </div>

          <ScratchRevealCard
            bestieName={config.bestieName}
            senderName={config.senderName}
            surpriseTitle={config.goldenSurpriseTitle}
            surpriseDetail={config.goldenSurpriseDetail}
            revealed={progress.scratchRevealed}
            onRevealComplete={handleScratchComplete}
            onResetScratch={handleResetScratch}
          />
        </section>

        {/* CHAPTER 02: 4 INTERACTIVE "OPEN WHEN..." MYSTERY BOXES */}
        <section
          id="open-when"
          className="border-y border-[#EADCE1] bg-[#FAF2F5]/75 py-16 lg:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-medium text-[#C83E62]">Chapter 02 · Mystery Boxes</p>
              <h2 className="font-display mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#3A262E]">
                Four Little Boxes for Any Moment
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#765D67]">
                Each box holds a tiny interactive comfort — a heart-shower hug, bestie laugh roulette, a guided breathing calm circle, or private midnight fireworks.
              </p>
            </div>

            <OpenWhenBoxes
              bestieName={config.bestieName}
              onTriggerHug={() => {
                playChime(soundEnabled, 'unseal');
                triggerSparkle('hearts');
              }}
              onTriggerFireworks={() => {
                playChime(soundEnabled, 'celebrate');
                triggerSparkle('fireworks');
              }}
              onSoftChime={() => playChime(soundEnabled, 'flip')}
            />
          </div>
        </section>

        {/* CHAPTER 03: COMPLIMENT GLASS JAR */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col items-center lg:col-span-5">
              <button
                type="button"
                onClick={handlePullJarNote}
                aria-label="Pull a cute note from the jar"
                className="group relative flex w-full max-w-[300px] items-center justify-center rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E62] cursor-pointer"
              >
                {!jarImgFailed ? (
                  <img
                    key={jarWiggleKey}
                    src={KEEPSAKE_IMAGES.wishJar}
                    alt="Watercolor illustration of a vintage glass jar tied with a dusty raspberry ribbon bow filled with glowing folded paper notes"
                    referrerPolicy="no-referrer"
                    onError={() => setJarImgFailed(true)}
                    className={`h-auto w-full rounded-2xl mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.03] ${
                      jarWiggleKey > 0 ? 'animate-jar-wiggle' : 'animate-float-gentle'
                    }`}
                  />
                ) : (
                  <div className="flex h-64 w-56 items-center justify-center rounded-2xl border border-[#DFC7D0] bg-white">
                    <span className="font-display text-lg italic text-[#C83E62]">
                      Tap for a note
                    </span>
                  </div>
                )}
              </button>
              <p className="mt-2 text-xs text-[#765D67]">
                Tap the glass jar to pull a folded note
              </p>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#C83E62]">Chapter 03 · Compliment Jar</p>
              <h2 className="font-display mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#3A262E]">
                Tiny Notes for Any Kind of Day
              </h2>

              <div
                key={slipKey}
                className="animate-slip-rise mt-6 rounded-2xl border border-[#EADCE1] bg-white p-7 sm:p-9 shadow-[0_14px_38px_-24px_rgba(58,38,46,0.22)]"
              >
                <div className="flex items-center justify-between text-xs text-[#765D67]">
                  <span className="font-medium text-[#B88A44]">
                    {activeJarNote.mood.english}
                  </span>
                  <span className="font-mono tabular-nums">
                    {String((currentJarIndex % allJarNotes.length) + 1).padStart(2, '0')} /{' '}
                    {String(allJarNotes.length).padStart(2, '0')}
                  </span>
                </div>

                <p className="font-display mt-4 text-2xl sm:text-[1.75rem] italic leading-snug text-[#3A262E]">
                  “{activeJarNote.text.english}”
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handlePullJarNote}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#C83E62] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A83050] cursor-pointer"
                >
                  <Shuffle className="h-4 w-4" aria-hidden="true" />
                  Pull Another Note
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="text-sm font-medium text-[#765D67] hover:text-[#3A262E] hover:underline underline-offset-4 cursor-pointer"
                >
                  + Add your own secret note
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 04: INTERACTIVE FIREWORKS & LANTERN SKY */}
        <section id="sky" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-medium text-[#C83E62]">Chapter 04 · Midnight Sky</p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#3A262E]">
              Release a Lantern for 2027
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#765D67]">
              Tap anywhere across the starry sky to burst mini fireworks, or type a wish for 2027 and watch your glowing lantern drift upward.
            </p>
          </div>

          <WishSkyCanvas
            wishes={progress.wishes}
            bestieName={config.bestieName}
            onReleaseWish={handleReleaseWish}
            onSkyTap={() => playChime(soundEnabled, 'flip')}
          />
        </section>

        {/* CHAPTER 05: WAX-SEALED SECRET LETTER & PLAYFUL PROMISE */}
        <section id="letter" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="text-center">
            <p className="text-xs font-medium text-[#C83E62]">Chapter 05 · For Your Eyes Only</p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#3A262E]">
              One Last Sealed Letter
            </h2>
          </div>

          {!progress.letterUnsealed ? (
            <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-[#DFC7D0] bg-white px-6 py-16 text-center shadow-[0_18px_46px_-26px_rgba(58,38,46,0.24)]">
              <p className="text-xs text-[#765D67]">
                To: <span className="font-medium text-[#3A262E]">{config.bestieName}</span>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                From: <span className="font-medium text-[#3A262E]">{config.senderName}</span>
              </p>

              <p className="font-display mt-4 max-w-md text-2xl italic text-[#3A262E]">
                Tap the wax seal below to open your letter
              </p>

              <button
                type="button"
                onClick={handleUnsealLetter}
                aria-label="Break the wax seal and read the secret letter"
                className="group mt-8 flex h-24 w-24 items-center justify-center rounded-full bg-[#B53154] text-[#FDECF0] shadow-[0_14px_30px_-10px_rgba(181,49,84,0.65)] ring-4 ring-[#F6DEE5] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E62] focus-visible:ring-offset-4 cursor-pointer"
              >
                <span className="font-display text-lg font-semibold tracking-wide">2027</span>
              </button>

              <p className="mt-5 text-xs text-[#765D67]">Tap to break the seal</p>
            </div>
          ) : (
            <div className="animate-seal-open mt-8">
              <article className="rounded-2xl border border-[#DFC7D0] bg-white px-7 py-10 sm:px-14 sm:py-12 shadow-[0_18px_46px_-26px_rgba(58,38,46,0.22)]">
                <div className="flex items-center justify-between border-b border-[#F1E6EA] pb-4 text-xs text-[#765D67]">
                  <span>Dear {config.bestieName}</span>
                  <span className="font-mono tabular-nums">31 Dec 2026</span>
                </div>

                <div className="mt-6 space-y-5 text-[15px] sm:text-base leading-[1.85] text-[#452E37]">
                  {letterParagraphs.map((para, index) => (
                    <p key={index}>{para}</p>
                  ))}
                </div>

                <div className="mt-8 border-t border-[#F1E6EA] pt-5 flex items-end justify-between">
                  <div>
                    <p className="text-xs text-[#765D67]">Always yours,</p>
                    <p className="font-display mt-1 text-2xl italic text-[#C83E62]">
                      {config.senderName}
                    </p>
                  </div>
                  <span className="text-xs text-[#B88A44] font-medium">Sealed with love</span>
                </div>
              </article>

              {!progress.promisedForever ? (
                <div className="mt-8 overflow-hidden rounded-2xl border border-[#EADCE1] bg-[#FAF2F5] px-6 py-9 text-center">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#3A262E]">
                    Do you promise to stay my bestie all through 2027?
                  </h3>
                  <p className="mt-2 text-sm text-[#765D67]">Choose very carefully…</p>

                  <div className="relative mt-7 flex min-h-[60px] flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={handlePromiseYes}
                      className="whitespace-nowrap shrink-0 rounded-lg bg-[#C83E62] px-7 py-3 text-sm font-medium text-white shadow-[0_10px_24px_-12px_rgba(200,62,98,0.65)] transition-all hover:bg-[#A83050] hover:scale-[1.03] cursor-pointer"
                    >
                      Yes, Forever!
                    </button>

                    <button
                      type="button"
                      onMouseEnter={handleDodgeNo}
                      onClick={handleDodgeNo}
                      style={{
                        transform: `translate(${noOffset.x}px, ${noOffset.y}px)`,
                      }}
                      className="whitespace-nowrap shrink-0 rounded-lg border border-[#D9C2CA] bg-white px-5 py-3 text-sm font-medium text-[#765D67] transition-transform duration-200 cursor-pointer"
                    >
                      {currentNoLabel}
                    </button>
                  </div>
                </div>
              ) : (
                <KeepsakeCertificate
                  bestieName={config.bestieName}
                  senderName={config.senderName}
                  nickname={config.nickname}
                  language="english"
                />
              )}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-[#EADCE1] bg-white/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-xs text-[#765D67] sm:flex-row sm:px-6 lg:px-8">
          <p>
            Made for <span className="font-medium text-[#3A262E]">{config.bestieName}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            Happy New Year 2027
          </p>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="font-medium text-[#C83E62] hover:underline underline-offset-4 cursor-pointer"
          >
            Personalize &amp; copy share link
          </button>
        </div>
      </footer>

      <GiftUnwrapStage
        open={unwrapOpen}
        bestieName={config.bestieName}
        senderName={config.senderName}
        onClose={() => setUnwrapOpen(false)}
        onTapChime={handleUnwrapStepChime}
        onComplete={handleUnwrapComplete}
      />

      <CustomizeDrawer
        open={drawerOpen}
        config={config}
        onClose={() => setDrawerOpen(false)}
        onSave={(next) => {
          setConfig(next);
          playChime(soundEnabled, 'soft');
        }}
        onResetAll={handleResetProgress}
      />
    </div>
  );
}
