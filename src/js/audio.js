import { NOTES } from './config.js';

// Музыкальная шкатулка на Web Audio API: 12 нот, финальная фраза и тёплый пэд.
// AudioContext создаётся только после явного жеста (клик по звуку или по окну при включённом звуке).

export function createAudio() {
  let ctx = null;
  let master = null;
  let reverb = null;

  function makeImpulse(context, duration, decay) {
    const rate = context.sampleRate;
    const length = Math.floor(rate * duration);
    const buffer = context.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = buffer.getChannelData(ch);
      for (let i = 0; i < length; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    return buffer;
  }

  function ensure() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
    } catch {
      return null;
    }
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);

    reverb = ctx.createConvolver();
    reverb.buffer = makeImpulse(ctx, 2.6, 2.8);
    const wet = ctx.createGain();
    wet.gain.value = 0.3;
    reverb.connect(wet);
    wet.connect(master);
    return ctx;
  }

  function note(freq, when = 0, { gain = 0.2, dur = 2.4 } = {}) {
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(gain, t + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    env.connect(master);
    env.connect(reverb);

    const partials = [
      [1, 1, 'sine'],
      [2, 0.3, 'sine'],
      [3.01, 0.12, 'sine'],
      [4.2, 0.05, 'triangle'],
    ];
    partials.forEach(([mult, amp, type]) => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = freq * mult;
      const pg = ctx.createGain();
      pg.gain.value = amp;
      osc.connect(pg);
      pg.connect(env);
      osc.start(t);
      osc.stop(t + dur + 0.06);
    });
  }

  function pad(freqs, when = 0, dur = 7) {
    if (!ctx) return;
    const t = ctx.currentTime + when;
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = (i - 1) * 2.5;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.028, t + 1.4);
      env.gain.setValueAtTime(0.028, t + dur - 2.2);
      env.gain.linearRampToValueAtTime(0.0001, t + dur);
      osc.connect(env);
      env.connect(master);
      env.connect(reverb);
      osc.start(t);
      osc.stop(t + dur + 0.1);
    });
  }

  return {
    playWindow(id) {
      if (!ensure()) return;
      const freq = NOTES.window[(id - 1) % NOTES.window.length];
      note(freq, 0, { gain: 0.19, dur: 2.3 });
      if (id % 4 === 0) note(freq / 2, 0.03, { gain: 0.07, dur: 2.9 });
    },

    playToggle() {
      if (!ensure()) return;
      NOTES.toggle.forEach((f, i) => note(f, i * 0.09, { gain: 0.12, dur: 1.4 }));
    },

    playFinale() {
      if (!ensure()) return;
      NOTES.finale.forEach((f, i) => note(f, i * 0.16, { gain: 0.17, dur: 3.4 }));
      note(NOTES.finale[NOTES.finale.length - 1], 1.25, { gain: 0.1, dur: 3.8 });
      pad(NOTES.pad, 0.1, 7.5);
    },

    playReset() {
      if (!ctx) return;
      note(440, 0, { gain: 0.08, dur: 1.4 });
      note(293.66, 0.12, { gain: 0.08, dur: 1.8 });
    },

    resume() {
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    },

    suspend() {
      if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {});
    },
  };
}
