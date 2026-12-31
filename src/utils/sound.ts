// Gentle synthesized Web Audio API sound effects & speech helpers (no external audio files needed)

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  delay = 0,
  volume = 0.14
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

    gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.02);
  } catch {
    // Audio playback ignored if blocked
  }
}

export const soundFX = {
  tap(enabled: boolean) {
    if (!enabled) return;
    playTone(520, 0.08, 'sine', 0, 0.1);
  },
  flip(enabled: boolean) {
    if (!enabled) return;
    playTone(440, 0.07, 'triangle', 0, 0.09);
    playTone(620, 0.08, 'triangle', 0.04, 0.09);
  },
  success(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 0.12, 'sine', 0, 0.14);
    playTone(659.25, 0.12, 'sine', 0.09, 0.14);
    playTone(783.99, 0.22, 'sine', 0.18, 0.15);
  },
  oops(enabled: boolean) {
    if (!enabled) return;
    playTone(300, 0.14, 'triangle', 0, 0.1);
    playTone(240, 0.18, 'triangle', 0.1, 0.1);
  },
  win(enabled: boolean) {
    if (!enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.18, 'sine', idx * 0.1, 0.15);
    });
  },
};

export function speakText(text: string, enabled: boolean) {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const wasSpeaking = window.speechSynthesis.speaking || window.speechSynthesis.pending;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.92;
    utterance.pitch = 1.08;
    utterance.lang = 'en-GB';
    const voice = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith('en-gb'));
    if (voice) utterance.voice = voice;
    // Chrome drops an utterance spoken immediately after cancel(); defer briefly.
    if (wasSpeaking) window.setTimeout(() => window.speechSynthesis.speak(utterance), 80);
    else window.speechSynthesis.speak(utterance);
  } catch {
    // Speech synthesis unavailable
  }
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}

const LETTER_SOUNDS: Record<string, string> = { A:'ah', B:'buh', C:'kuh', D:'duh', E:'eh', F:'fff', G:'guh', H:'huh', I:'ih', J:'juh', K:'kuh', L:'lll', M:'mmm', N:'nnn', O:'oh', P:'puh', Q:'kwuh', R:'rrr', S:'sss', T:'tuh', U:'uh', V:'vvv', W:'wuh', X:'ks', Y:'yuh', Z:'zzz' };
export function speakLetterSound(letter: string) {
  const key = letter.trim().toUpperCase();
  const sound = LETTER_SOUNDS[key];
  speakText(sound ? `${key}. ${key} says ${sound}.` : letter, true);
}
