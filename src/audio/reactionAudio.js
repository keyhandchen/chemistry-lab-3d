// Lightweight Web Audio API synthesizer for continuous chemical reaction SFX
// Synchronized with live 3D animation phases (both Macro beaker & Micro molecule collisions).
// Loops smoothly until switching reactions, muting, or switching to Periodic Table.
// 100% offline, zero external audio files, zero API keys.

let audioCtx = null;
let masterGain = null;
let noiseBuffer = null;
let activeNodes = new Set();
let activeTimers = new Set();
let loopToken = 0;

let currentRx = null;
let currentMode = 'macro';
let lastMicroCycle = 0;
let lastDropPhase = 0;

function getCtx() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(1.0, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getDest(ctx) {
  return masterGain || ctx.destination;
}

function getNoiseBuffer(ctx) {
  if (noiseBuffer) return noiseBuffer;
  const sr = ctx.sampleRate;
  const len = sr * 2.5;
  const buf = ctx.createBuffer(1, len, sr);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buf;
  return buf;
}

function trackNode(node) {
  activeNodes.add(node);
  node.onended = () => {
    try { node.disconnect(); } catch {}
    activeNodes.delete(node);
  };
  return node;
}

function schedule(fn, ms, token) {
  const id = setTimeout(() => {
    activeTimers.delete(id);
    if (token !== loopToken) return;
    fn();
  }, ms);
  activeTimers.add(id);
  return id;
}

export function stopReactionSound() {
  loopToken++;
  currentRx = null;
  activeTimers.forEach(id => clearTimeout(id));
  activeTimers.clear();
  activeNodes.forEach(node => {
    try {
      node.onended = null;
      if (node.stop) node.stop();
      if (node.disconnect) node.disconnect();
    } catch {
      // Ignore already stopped nodes
    }
  });
  activeNodes.clear();
}

function playContinuousNoise(ctx, { freq = 1200, q = 1.0, type = 'bandpass', gain = 0.05, attack = 0.25 }) {
  const src = trackNode(ctx.createBufferSource());
  src.buffer = getNoiseBuffer(ctx);
  src.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(freq, ctx.currentTime);
  filter.Q.setValueAtTime(q, ctx.currentTime);

  const env = ctx.createGain();
  const now = ctx.currentTime;
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(gain, now + attack);

  src.connect(filter);
  filter.connect(env);
  env.connect(getDest(ctx));
  src.start(now);
  return { src, filter, env };
}

function playNoiseBurst(ctx, { freq = 1200, q = 1.0, type = 'bandpass', dur = 0.4, gain = 0.07, attack = 0.02 }) {
  const src = trackNode(ctx.createBufferSource());
  src.buffer = getNoiseBuffer(ctx);
  src.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(freq, ctx.currentTime);
  filter.Q.setValueAtTime(q, ctx.currentTime);

  const env = ctx.createGain();
  const now = ctx.currentTime;
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(gain, now + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  src.connect(filter);
  filter.connect(env);
  env.connect(getDest(ctx));
  src.start(now);
  src.stop(now + dur + 0.05);
}

function playBubblePop(ctx, baseFreq = 320, endFreq = 680, dur = 0.085, vol = 0.05) {
  const osc = trackNode(ctx.createOscillator());
  osc.type = 'sine';
  const now = ctx.currentTime;
  osc.frequency.setValueAtTime(baseFreq, now);
  osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(vol, now + 0.01);
  env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  osc.connect(env);
  env.connect(getDest(ctx));
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

function playChime(ctx, freq = 1046, dur = 0.46, vol = 0.036, type = 'triangle') {
  const osc = trackNode(ctx.createOscillator());
  osc.type = type;
  const now = ctx.currentTime;
  osc.frequency.setValueAtTime(freq, now);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(vol, now + 0.02);
  env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  osc.connect(env);
  env.connect(getDest(ctx));
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

function playWarnBeep(ctx, freq = 440, dur = 0.18, vol = 0.055) {
  const osc = trackNode(ctx.createOscillator());
  osc.type = 'triangle';
  const now = ctx.currentTime;
  osc.frequency.setValueAtTime(freq, now);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(vol, now + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  osc.connect(env);
  env.connect(getDest(ctx));
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

function repeatCycle(fn, intervalMs, token) {
  if (token !== loopToken) return;
  fn();
  schedule(() => repeatCycle(fn, intervalMs, token), intervalMs, token);
}

export function playReactionSound(rx, enabled = true, mode = 'macro') {
  stopReactionSound();
  if (!enabled || !rx) return;

  const ctx = getCtx();
  if (!ctx || ctx.state !== 'running') return;

  currentRx = rx;
  currentMode = mode;
  lastMicroCycle = 0;
  lastDropPhase = 0;
  masterGain.gain.setTargetAtTime(1.0, ctx.currentTime, 0.06);

  const token = loopToken;

  // MICRO MODE: molecular collision & bond-break soundscape synced to 6.0s cycle
  if (mode === 'micro') {
    playContinuousNoise(ctx, { freq: 340, q: 1.2, type: 'lowpass', gain: 0.032, attack: 0.2 });
    return;
  }

  // MACRO MODE: tailored physical soundscape synced to the exact reaction animation
  const a = rx.anim;
  if (a === 'bubbles_co2' || a === 'bubbles_h2' || a === 'o2_catalysis' || a === 'soda_fizz' || a === 'volcano_foam') {
    const dense = a === 'volcano_foam' || a === 'soda_fizz';
    playContinuousNoise(ctx, { freq: 2400, q: 1.4, gain: dense ? 0.05 : 0.036 });
    repeatCycle(() => {
      const bf = 240 + Math.random() * 340;
      playBubblePop(ctx, bf, bf * (1.8 + Math.random() * 0.6), 0.075 + Math.random() * 0.04, 0.042);
    }, dense ? 190 : 280, token);
  } else if (a === 'toxic_gas') {
    playContinuousNoise(ctx, { freq: 1100, q: 0.9, gain: 0.055 });
    repeatCycle(() => {
      playWarnBeep(ctx, 440, 0.16, 0.05);
      schedule(() => playWarnBeep(ctx, 330, 0.22, 0.05), 220, token);
      schedule(() => {
        const bf = 190 + Math.random() * 140;
        playBubblePop(ctx, bf, bf * 1.9, 0.1, 0.036);
      }, 650, token);
    }, 2400, token);
  } else if (a === 'sodium_water' || a === 'potassium_water') {
    playContinuousNoise(ctx, { freq: 1850, q: 0.8, gain: a === 'potassium_water' ? 0.08 : 0.06 });
    repeatCycle(() => {
      playNoiseBurst(ctx, { freq: 900 + Math.random() * 1400, q: 2.0, dur: 0.13, gain: 0.085, attack: 0.01 });
    }, 340, token);
  } else if (a === 'mg_flash') {
    playNoiseBurst(ctx, { freq: 3000, q: 0.6, dur: 0.65, gain: 0.1, attack: 0.02 });
    playContinuousNoise(ctx, { freq: 1800, q: 1.0, gain: 0.05, attack: 0.18 });
    repeatCycle(() => {
      playNoiseBurst(ctx, { freq: 2600 + Math.random() * 900, q: 2.2, dur: 0.07, gain: 0.05, attack: 0.008 });
    }, 280, token);
  } else if (a === 'sulfur_flame' || a === 'carbon_burn' || a === 'blue_flame' || a === 'fe_s_glow') {
    playContinuousNoise(ctx, { freq: a === 'blue_flame' ? 680 : 480, q: 0.7, type: 'lowpass', gain: 0.085 });
    repeatCycle(() => {
      playNoiseBurst(ctx, { freq: 2200 + Math.random() * 600, q: 2.5, dur: 0.065, gain: 0.05, attack: 0.006 });
    }, 420, token);
  } else if (a === 'water_synth') {
    playContinuousNoise(ctx, { freq: 720, q: 0.7, type: 'lowpass', gain: 0.06 });
    const notes = [520, 640, 580, 720];
    let i = 0;
    repeatCycle(() => {
      const f = notes[i++ % notes.length];
      playBubblePop(ctx, f * 0.7, f * 1.4, 0.09, 0.048);
    }, 520, token);
  } else if (a === 'salt_crystal' || a === 'ionic_synth') {
    playContinuousNoise(ctx, { freq: 2600, q: 1.4, gain: 0.032 });
    const notes = [1046, 1318, 1568, 1760];
    let i = 0;
    repeatCycle(() => {
      playChime(ctx, notes[i++ % notes.length], 0.48, 0.034, 'triangle');
    }, 480, token);
  } else if (a === 'silver_tree' || a === 'copper_replace') {
    const notes = [880, 1174, 1396, 1568, 1760];
    let i = 0;
    repeatCycle(() => {
      playChime(ctx, notes[i++ % notes.length], 0.56, 0.03, 'sine');
    }, 620, token);
  } else if (a === 'neutralize') {
    // Pipette liquid drops are triggered frame-synced inside syncReactionSound()!
    playContinuousNoise(ctx, { freq: 420, q: 0.9, type: 'lowpass', gain: 0.018 });
  } else if (a === 'limewater_cloudy' || a === 'precipitate_snow') {
    const notes = [659, 784, 987, 1046];
    let i = 0;
    repeatCycle(() => {
      playChime(ctx, notes[i++ % notes.length], 0.52, 0.026, 'sine');
    }, 600, token);
  } else if (a === 'steam_heat') {
    playContinuousNoise(ctx, { freq: 1600, q: 0.75, gain: 0.068 });
    repeatCycle(() => {
      playBubblePop(ctx, 180 + Math.random() * 120, 420 + Math.random() * 180, 0.11, 0.04);
    }, 380, token);
  } else if (a === 'radioactive_glow') {
    repeatCycle(() => {
      playNoiseBurst(ctx, { freq: 3800, q: 4.0, dur: 0.018, gain: 0.07, attack: 0.002 });
    }, 240, token);
  } else if (a === 'noble_shield') {
    // Deflect boop is triggered frame-synced inside syncReactionSound() when intruder bounces!
  } else if (a === 'iron_rust' || a === 'copper_oxidize' || a === 'gas_merge' || a === 'alloy_mix') {
    playContinuousNoise(ctx, { freq: 520, q: 0.8, type: 'lowpass', gain: 0.042 });
  }
}

// Called on every render tick with live lab3D.elapsed & sceneMode to keep audio tightly synced to visuals
export function syncReactionSound(elapsedSec, mode = 'macro', enabled = true) {
  if (!enabled || !currentRx || !audioCtx || audioCtx.state !== 'running' || !masterGain) return;

  const now = audioCtx.currentTime;

  if (mode === 'micro') {
    const cycle = (elapsedSec % 6.0) / 6.0;
    // Trigger exact collision burst when the yellow shockwave ring appears at cycle 0.42
    if (lastMicroCycle < 0.42 && cycle >= 0.42) {
      playNoiseBurst(audioCtx, { freq: 1500, q: 0.9, dur: 0.28, gain: 0.095, attack: 0.012 });
      playChime(audioCtx, 880, 0.45, 0.055, 'triangle');
      playChime(audioCtx, 1318, 0.52, 0.04, 'sine');
    }
    // Gently swell volume as reactants approach collision, then soften as products float apart
    const vol = cycle < 0.42
      ? 0.45 + (cycle / 0.42) * 0.55
      : cycle < 0.56
        ? 1.0
        : Math.max(0.38, 1.0 - (cycle - 0.56) * 1.1);
    masterGain.gain.setTargetAtTime(vol, now, 0.08);
    lastMicroCycle = cycle;
    return;
  }

  // Macro mode frame-exact syncs
  const a = currentRx.anim;
  if (a === 'neutralize') {
    // Matches drop cycle `(t * 1.25) % 1` in labScene.js
    const dropPhase = (elapsedSec * 1.25) % 1;
    if (dropPhase < lastDropPhase) {
      const f = 430 + Math.random() * 90;
      playBubblePop(audioCtx, f * 0.72, f * 1.55, 0.09, 0.058);
      if (Math.random() > 0.55) {
        playChime(audioCtx, 659, 0.36, 0.025, 'sine');
      }
    }
    lastDropPhase = dropPhase;
  } else if (a === 'noble_shield') {
    // Matches `const bounce = Math.abs(Math.sin(t * 2.4))` hitting the shield when bounce < 0.15
    const bounce = Math.abs(Math.sin(elapsedSec * 2.4));
    const phase = bounce < 0.15 ? 1 : 0;
    if (phase === 1 && lastDropPhase === 0) {
      playBubblePop(audioCtx, 340, 195, 0.15, 0.065);
    }
    lastDropPhase = phase;
  } else if (a === 'mg_flash' || a === 'salt_crystal' || a === 'ionic_synth' || a === 'water_synth') {
    // Subtle natural pulsing synced to flame/spark flicker
    const pulse = 0.78 + 0.22 * Math.sin(elapsedSec * 6.5);
    masterGain.gain.setTargetAtTime(pulse, now, 0.08);
  } else if (a === 'toxic_gas') {
    // Breathing intensity matching the pulsing toxic rim light `Math.sin(t * 7)`
    const pulse = 0.75 + 0.25 * Math.sin(elapsedSec * 7.0);
    masterGain.gain.setTargetAtTime(pulse, now, 0.08);
  } else if (a === 'sodium_water' || a === 'potassium_water') {
    // Modulate fizz intensity as molten sphere skims faster/slower
    const speedPulse = 0.72 + 0.28 * Math.abs(Math.sin(elapsedSec * 3.2));
    masterGain.gain.setTargetAtTime(speedPulse, now, 0.08);
  }
}
