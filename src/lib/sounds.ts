"use client";

let audioContext: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  if (audioContext.state === "suspended") {
    void audioContext.resume();
  }
  return audioContext;
}

function playTone(
  frequency: number,
  startTime: number,
  duration: number,
  type: OscillatorType = "sine",
  volume = 0.2
) {
  const ctx = getContext();
  if (!ctx) return;

  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startTime);
  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.05);
}

/** Short twing / alert on successful login */
export function playLoginTwing() {
  const ctx = getContext();
  if (!ctx) return;

  const t = ctx.currentTime;
  playTone(880, t, 0.12, "square", 0.15);
  playTone(1174, t + 0.1, 0.15, "square", 0.18);
  playTone(1480, t + 0.22, 0.2, "sine", 0.12);
}

/** Sad descending tone on logout */
export function playLogoutSad() {
  const ctx = getContext();
  if (!ctx) return;

  const t = ctx.currentTime;
  playTone(440, t, 0.25, "sine", 0.16);
  playTone(349.23, t + 0.2, 0.3, "sine", 0.14);
  playTone(261.63, t + 0.45, 0.5, "triangle", 0.12);
}

/** Pleasant welcome chime on dashboard */
export function playWelcomeChime() {
  const ctx = getContext();
  if (!ctx) return;

  const t = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    playTone(freq, t + i * 0.18, 0.45, "sine", 0.14);
  });
}

export const WELCOME_SOUND_KEY = "play-welcome-sound";
