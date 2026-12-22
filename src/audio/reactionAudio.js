// Lightweight Web Audio API synthesizer for realistic chemical reaction SFX
// 100% offline, zero external audio files, zero API keys.

let audioCtx = null;
let noiseBuffer = null;
let activeNodes = [];
let activeTimers = [];

function getCtx() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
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
  activeNodes.push(node);
  return node;
}

function schedule(fn, ms) {
  const id = setTimeout(fn, ms);
  activeTimers.push(id);
  return id;
}

export function stopReactionSound() {
  activeTimers.forEach(id => clearTimeout(id));
  activeTimers = [];
  activeNodes.forEach(node => {
    try {
      if (node.stop) node.stop();
      if (node.disconnect) node.disconnect();
    } catch {
      // Ignore already stopped nodes
    }
  });
  activeNodes = [];
}

function playFilteredNoise(ctx, { freq = 1200, q = 1.0, type = 'bandpass', dur = 1.6, gain = 0.08, attack = 0.08 }) {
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
  env.connect(ctx.destination);
  src.start(now);
  src.stop(now + dur + 0.05);
}

function playBubblePop(ctx, baseFreq = 320, endFreq = 680, dur = 0.085, vol = 0.06) {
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
  env.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

function playChime(ctx, freq = 1046, dur = 0.42, vol = 0.04, type = 'triangle') {
  const osc = trackNode(ctx.createOscillator());
  osc.type = type;
  const now = ctx.currentTime;
  osc.frequency.setValueAtTime(freq, now);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(vol, now + 0.018);
  env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  osc.connect(env);
  env.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

function playWarnBeep(ctx, freq = 520, dur = 0.16, vol = 0.055) {
  const osc = trackNode(ctx.createOscillator());
  osc.type = 'triangle';
  const now = ctx.currentTime;
  osc.frequency.setValueAtTime(freq, now);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(vol, now + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  osc.connect(env);
  env.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

export function playReactionSound(rx, enabled = true) {
  stopReactionSound();
  if (!enabled || !rx) return;

  const ctx = getCtx();
  if (!ctx || ctx.state !== 'running') return;

  const a = rx.anim;

  if (a === 'bubbles_co2' || a === 'bubbles_h2' || a === 'o2_catalysis' || a === 'soda_fizz' || a === 'volcano_foam') {
    const dense = a === 'volcano_foam' || a === 'soda_fizz';
    playFilteredNoise(ctx, { freq: 2400, q: 1.4, dur: dense ? 2.4 : 2.0, gain: dense ? 0.065 : 0.045, attack: 0.1 });
    const count = dense ? 14 : 9;
    for (let i = 0; i < count; i++) {
      schedule(() => {
        const bf = 240 + Math.random() * 340;
        playBubblePop(ctx, bf, bf * (1.8 + Math.random() * 0.6), 0.075 + Math.random() * 0.04, 0.045);
      }, i * (dense ? 150 : 210) + Math.random() * 60);
    }
  } else if (a === 'toxic_gas') {
    // Low cautionary double-pulse + menacing fizzing fume hiss
    playWarnBeep(ctx, 440, 0.18, 0.06);
    schedule(() => playWarnBeep(ctx, 330, 0.24, 0.06), 240);
    playFilteredNoise(ctx, { freq: 1100, q: 0.9, dur: 2.3, gain: 0.07, attack: 0.18 });
    for (let i = 0; i < 6; i++) {
      schedule(() => {
        const bf = 190 + Math.random() * 140;
        playBubblePop(ctx, bf, bf * 1.9, 0.1, 0.04);
      }, 300 + i * 280);
    }
  } else if (a === 'sodium_water' || a === 'potassium_water') {
    // Energetic alkali fizz + mini pop
    playFilteredNoise(ctx, { freq: 1850, q: 0.8, dur: 2.3, gain: a === 'potassium_water' ? 0.1 : 0.08, attack: 0.05 });
    for (let i = 0; i < 7; i++) {
      schedule(() => playFilteredNoise(ctx, { freq: 900 + Math.random() * 1400, q: 2.0, dur: 0.12, gain: 0.09, attack: 0.01 }), 180 + i * 260);
    }
  } else if (a === 'mg_flash') {
    // Bright energetic burst + soft crackling white flare
    playFilteredNoise(ctx, { freq: 3000, q: 0.6, dur: 0.65, gain: 0.11, attack: 0.02 });
    schedule(() => playFilteredNoise(ctx, { freq: 1600, q: 1.0, dur: 1.6, gain: 0.06, attack: 0.08 }), 160);
    playChime(ctx, 880, 0.55, 0.045, 'sine');
  } else if (a === 'sulfur_flame' || a === 'carbon_burn' || a === 'blue_flame' || a === 'fe_s_glow') {
    // Warm crackling flame whoosh
    playFilteredNoise(ctx, { freq: a === 'blue_flame' ? 680 : 480, q: 0.7, type: 'lowpass', dur: 2.2, gain: 0.1, attack: 0.15 });
    for (let i = 0; i < 5; i++) {
      schedule(() => playFilteredNoise(ctx, { freq: 2200, q: 2.5, dur: 0.06, gain: 0.055, attack: 0.005 }), 250 + i * 340);
    }
  } else if (a === 'water_synth') {
    // Soft flame whoosh + gentle water drop plinks
    playFilteredNoise(ctx, { freq: 720, q: 0.7, type: 'lowpass', dur: 1.4, gain: 0.075, attack: 0.12 });
    [520, 640, 580, 720].forEach((f, i) => {
      schedule(() => playBubblePop(ctx, f * 0.7, f * 1.4, 0.09, 0.05), 450 + i * 380);
    });
  } else if (a === 'salt_crystal' || a === 'ionic_synth') {
    // Spark crackles + crystalline chimes
    playFilteredNoise(ctx, { freq: 2600, q: 1.4, dur: 1.1, gain: 0.065, attack: 0.04 });
    [1046, 1318, 1568, 1760].forEach((f, i) => {
      schedule(() => playChime(ctx, f, 0.45, 0.036, 'triangle'), 280 + i * 260);
    });
  } else if (a === 'silver_tree' || a === 'copper_replace') {
    // Delicate metallic crystal growth shimmer
    [880, 1174, 1396, 1568, 1760].forEach((f, i) => {
      schedule(() => playChime(ctx, f, 0.52, 0.034, 'sine'), 180 + i * 320);
    });
  } else if (a === 'neutralize') {
    // Pipette liquid drops + gentle warm tone
    [420, 480, 540].forEach((f, i) => {
      schedule(() => playBubblePop(ctx, f * 0.75, f * 1.5, 0.085, 0.05), 140 + i * 480);
    });
    schedule(() => playChime(ctx, 523, 0.5, 0.032, 'sine'), 900);
  } else if (a === 'limewater_cloudy' || a === 'precipitate_snow') {
    // Soft shimmering precipitation notes
    [659, 784, 987, 1046].forEach((f, i) => {
      schedule(() => playChime(ctx, f, 0.48, 0.028, 'sine'), 180 + i * 360);
    });
  } else if (a === 'steam_heat') {
    // Boiling pressurized steam hiss
    playFilteredNoise(ctx, { freq: 1600, q: 0.75, dur: 2.3, gain: 0.08, attack: 0.2 });
    for (let i = 0; i < 6; i++) {
      schedule(() => playBubblePop(ctx, 180 + Math.random() * 120, 420 + Math.random() * 180, 0.11, 0.045), 250 + i * 310);
    }
  } else if (a === 'radioactive_glow') {
    // Subtle Geiger-counter ticks
    for (let i = 0; i < 12; i++) {
      schedule(() => playFilteredNoise(ctx, { freq: 3800, q: 4.0, dur: 0.018, gain: 0.075, attack: 0.002 }), i * 160 + Math.random() * 90);
    }
  } else if (a === 'noble_shield') {
    // Gentle bouncy glass deflect boop
    playBubblePop(ctx, 320, 210, 0.14, 0.055);
    schedule(() => playBubblePop(ctx, 360, 220, 0.14, 0.05), 650);
  } else if (a === 'iron_rust' || a === 'copper_oxidize' || a === 'gas_merge' || a === 'alloy_mix') {
    playFilteredNoise(ctx, { freq: 520, q: 0.8, type: 'lowpass', dur: 1.4, gain: 0.045, attack: 0.25 });
  }
}
