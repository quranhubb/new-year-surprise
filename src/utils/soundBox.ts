// Delicate Web Audio API music-box synthesizer (zero external audio assets)

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playBellTone(
  ctx: AudioContext,
  frequency: number,
  startOffset: number,
  duration: number,
  gainPeak: number
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(frequency, now);

  harmonic.type = 'triangle';
  harmonic.frequency.setValueAtTime(frequency * 2, now);

  const harmonicGain = ctx.createGain();
  harmonicGain.gain.setValueAtTime(gainPeak * 0.22, now);
  harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.65);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  harmonic.connect(harmonicGain);
  harmonicGain.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  harmonic.start(now);
  osc.stop(now + duration + 0.05);
  harmonic.stop(now + duration + 0.05);
}

export function playChime(enabled: boolean, kind: 'soft' | 'unseal' | 'flip' | 'lantern' | 'celebrate'): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    if (kind === 'flip') {
      playBellTone(ctx, 659.25, 0, 0.28, 0.05);
      playBellTone(ctx, 880, 0.06, 0.35, 0.04);
      return;
    }

    if (kind === 'soft') {
      playBellTone(ctx, 587.33, 0, 0.45, 0.06);
      playBellTone(ctx, 783.99, 0.08, 0.55, 0.05);
      return;
    }

    if (kind === 'unseal') {
      // Warm music-box major-7th arpeggio
      [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((freq, idx) => {
        playBellTone(ctx, freq, idx * 0.075, 0.75, 0.065);
      });
      return;
    }

    if (kind === 'lantern') {
      [587.33, 739.99, 880, 1174.66].forEach((freq, idx) => {
        playBellTone(ctx, freq, idx * 0.095, 1.0, 0.055);
      });
      return;
    }

    if (kind === 'celebrate') {
      // Sparkling New Year music-box motif
      const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1174.66, 1318.51, 1567.98];
      notes.forEach((freq, idx) => {
        playBellTone(ctx, freq, idx * 0.085, 0.9, 0.065);
      });
    }
  } catch {
    // Ignore audio context errors silently
  }
}
