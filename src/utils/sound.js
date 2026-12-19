/**
 * Lightweight, zero-asset Web Audio API synthesizer for payment-style
 * UI confirmation feedback on inquiry submission.
 */

export function unlockAudioContext() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  } catch {
    return null;
  }
}

export function playSuccessChime(existingCtx = null) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx && !existingCtx) return;

    const ctx = existingCtx || new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;

    // Master low-pass filter for a warm, silk-smooth chime tone
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, now);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.32, now);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Ascending harmonic major-triad + octave notes (C5 -> E5 -> G5 -> C6)
    const notes = [
      { freq: 523.25, delay: 0.0, duration: 0.24, gain: 0.35, type: 'sine' },
      { freq: 659.25, delay: 0.085, duration: 0.26, gain: 0.38, type: 'sine' },
      { freq: 783.99, delay: 0.17, duration: 0.34, gain: 0.42, type: 'triangle' },
      { freq: 1046.5, delay: 0.24, duration: 0.52, gain: 0.34, type: 'sine' }
    ];

    notes.forEach(({ freq, delay, duration, gain, type }) => {
      const startAt = now + delay;
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startAt);

      noteGain.gain.setValueAtTime(0.0001, startAt);
      noteGain.gain.linearRampToValueAtTime(gain, startAt + 0.015);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

      osc.connect(noteGain);
      noteGain.connect(filter);

      osc.start(startAt);
      osc.stop(startAt + duration + 0.02);
    });

    // Cleanly close temporary AudioContext after chime tail completes
    window.setTimeout(() => {
      if (ctx.state !== 'closed') {
        ctx.close().catch(() => {});
      }
    }, 1000);
  } catch {
    // Gracefully ignore audio errors on restricted devices/browsers
  }
}
