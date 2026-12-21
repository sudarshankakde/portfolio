let sharedCtx = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) sharedCtx = new AudioCtx();
  if (sharedCtx.state === "suspended") {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone({ freq = 440, endFreq, duration = 0.1, type = "sine", gain = 0.08 }) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const vol = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }
  vol.gain.setValueAtTime(gain, now);
  vol.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(vol);
  vol.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

export function playLaser(enabled) {
  if (!enabled) return;
  playTone({ freq: 760, endFreq: 210, duration: 0.08, type: "triangle", gain: 0.05 });
}

export function playPop(enabled) {
  if (!enabled) return;
  playTone({ freq: 520, endFreq: 860, duration: 0.09, type: "sine", gain: 0.07 });
}

export function playFlip(enabled) {
  if (!enabled) return;
  playTone({ freq: 340, endFreq: 480, duration: 0.06, type: "triangle", gain: 0.05 });
}

export function playError(enabled) {
  if (!enabled) return;
  playTone({ freq: 220, endFreq: 130, duration: 0.16, type: "sawtooth", gain: 0.05 });
}

export function playFanfare(enabled) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    window.setTimeout(() => {
      playTone({ freq, duration: 0.16, type: "triangle", gain: 0.07 });
    }, idx * 75);
  });
}
