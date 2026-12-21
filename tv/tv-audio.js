/* Procedural Nature Ambient Music & Tactile SFX Engine for Муталесье TV (100% offline Web Audio API) */
(() => {
  'use strict';

  const STORAGE_KEY = 'mutalesye.tv.audioEnabled';
  let ctx = null;
  let master = null;
  let musicGain = null;
  let sfxGain = null;
  let enabled = true;
  let ambientStarted = false;
  let birdTimer = null;
  let melodyTimer = null;
  let windVol = null;
  let bgmTrack = null;
  let bgmUsingFile = false;
  let bgmDucked = false;
  const BGM_VOL_NORMAL = 0.36;
  const BGM_VOL_DUCKED = 0.06;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === '0') enabled = false;
  } catch {}

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.85;
      master.connect(ctx.destination);

      musicGain = ctx.createGain();
      musicGain.gain.value = 0.34;
      musicGain.connect(master);

      sfxGain = ctx.createGain();
      sfxGain.gain.value = 0.72;
      sfxGain.connect(master);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().then(() => {
        if (!ambientStarted && enabled && ctx && ctx.state === 'running') startAmbient();
        if (enabled && !document.hidden && bgmTrack && bgmUsingFile && bgmTrack.paused) {
          bgmTrack.play().catch(() => {});
        }
      }).catch(() => {});
    }
    if (!ambientStarted && ctx.state === 'running') {
      startAmbient();
    } else if (enabled && !document.hidden && bgmTrack && bgmUsingFile && bgmTrack.paused) {
      bgmTrack.play().catch(() => {});
    }
    return ctx;
  }

  function makeNoiseBuffer(durationSec, pink = true) {
    const sr = ctx.sampleRate;
    const len = Math.floor(sr * durationSec);
    const buf = ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      if (pink) {
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
        b6 = white * 0.115926;
      } else {
        data[i] = white * 0.3;
      }
    }
    return buf;
  }

  function applyBgmBalance() {
    if (bgmTrack) {
      bgmTrack.volume = bgmDucked ? BGM_VOL_DUCKED : BGM_VOL_NORMAL;
    }
    if (windVol && ctx) {
      const targetWind = bgmUsingFile ? (bgmDucked ? 0.04 : 0.13) : (bgmDucked ? 0.10 : 0.42);
      windVol.gain.setTargetAtTime(targetWind, ctx.currentTime, 0.35);
    }
  }

  function startBgmTrack() {
    if (bgmTrack) {
      applyBgmBalance();
      if (enabled && !document.hidden && bgmUsingFile && bgmTrack.paused) bgmTrack.play().catch(() => {});
      return;
    }
    try {
      const a = new Audio('assets/audio/forest-music.mp3');
      a.loop = true;
      a.volume = bgmDucked ? BGM_VOL_DUCKED : BGM_VOL_NORMAL;
      a.preload = 'auto';
      a.addEventListener('canplaythrough', () => {
        bgmUsingFile = true;
        applyBgmBalance();
        if (enabled && !document.hidden) {
          stopSchedulers();
          a.play().catch(() => {});
        }
      }, { once: true });
      a.addEventListener('error', () => {
        bgmUsingFile = false;
        applyBgmBalance();
      }, { once: true });
      bgmTrack = a;
      if (enabled && !document.hidden) {
        a.play().then(() => {
          bgmUsingFile = true;
          stopSchedulers();
          applyBgmBalance();
        }).catch(() => {});
      }
    } catch {}
  }

  function startAmbient() {
    if (ambientStarted || !ctx) return;
    ambientStarted = true;
    startBgmTrack();

    // 1. Gentle Forest Wind through leaves (looping filtered pink noise + slow LFO swell)
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = makeNoiseBuffer(6.0, true);
    windSrc.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 420;
    windFilter.Q.value = 0.9;

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.11;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(windFilter.frequency);

    windVol = ctx.createGain();
    windVol.gain.value = bgmUsingFile ? 0.13 : 0.42;

    windSrc.connect(windFilter);
    windFilter.connect(windVol);
    windVol.connect(musicGain);
    windSrc.start();
    lfo.start();

    // 2. Soft Woodland Birdsong scheduler (fallback if external soundtrack is unavailable)
    if (!bgmUsingFile) startSchedulers();
  }

  function stopSchedulers() {
    if (birdTimer) { clearTimeout(birdTimer); birdTimer = null; }
    if (melodyTimer) { clearTimeout(melodyTimer); melodyTimer = null; }
  }

  function startSchedulers() {
    stopSchedulers();
    if (!ctx || !enabled) return;
    const scheduleBird = () => {
      if (!ctx || !enabled) return;
      const delay = 3800 + Math.random() * 6500;
      birdTimer = setTimeout(() => {
        if (ctx && enabled && !document.hidden && ctx.state === 'running') playBirdChirp();
        scheduleBird();
      }, delay);
    };
    scheduleBird();

    const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
    const scheduleNote = () => {
      if (!ctx || !enabled) return;
      const delay = 2600 + Math.random() * 4200;
      melodyTimer = setTimeout(() => {
        if (ctx && enabled && !document.hidden && ctx.state === 'running') {
          const base = scale[Math.floor(Math.random() * scale.length)];
          playAmbientChime(base, 0.11, 2.4);
          if (Math.random() < 0.45) {
            setTimeout(() => {
              if (ctx && enabled && !document.hidden && ctx.state === 'running') {
                const second = scale[Math.floor(Math.random() * scale.length)];
                playAmbientChime(second, 0.08, 2.1);
              }
            }, 340 + Math.random() * 260);
          }
        }
        scheduleNote();
      }, delay);
    };
    scheduleNote();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (ctx) ctx.suspend().catch(() => {});
      if (bgmTrack && !bgmTrack.paused) bgmTrack.pause();
    } else if (enabled) {
      if (ctx) ctx.resume().catch(() => {});
      if (bgmTrack && bgmUsingFile) bgmTrack.play().catch(() => {});
    }
  });

  function playBirdChirp() {
    const now = ctx.currentTime;
    const chirps = 2 + Math.floor(Math.random() * 2);
    const baseFreq = 2200 + Math.random() * 1100;
    for (let i = 0; i < chirps; i++) {
      const t = now + i * 0.14;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, t);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.32, t + 0.05);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.92, t + 0.11);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.045, t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      osc.connect(g);
      g.connect(musicGain);
      osc.start(t);
      osc.stop(t + 0.13);
    }
  }

  function playAmbientChime(freq, vol, dur) {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc2.type = 'sine';
    osc.frequency.value = freq;
    osc2.frequency.value = freq * 2;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.09);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    const g2 = ctx.createGain();
    g2.gain.value = 0.25;
    osc2.connect(g2);
    g2.connect(g);
    osc.connect(g);
    g.connect(musicGain);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + dur + 0.05);
    osc2.stop(now + dur + 0.05);
  }

  function tone(freq, startOffset, duration, type = 'sine', volume = 0.2, endFreq = null) {
    if (!ensureContext()) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(volume, now + Math.min(0.025, duration * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(sfxGain);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  function noiseBurst(startOffset, duration, filterFreq, q, volume) {
    if (!ensureContext()) return;
    const now = ctx.currentTime + startOffset;
    const src = ctx.createBufferSource();
    src.buffer = makeNoiseBuffer(Math.max(0.25, duration + 0.05), true);
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(filterFreq, now);
    flt.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(volume, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(flt);
    flt.connect(g);
    g.connect(sfxGain);
    src.start(now);
    src.stop(now + duration + 0.04);
  }

  const AudioAPI = {
    isEnabled: () => enabled,
    setEnabled(val) {
      enabled = !!val;
      try { localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0'); } catch {}
      if (master && ctx) {
        master.gain.setTargetAtTime(enabled ? 0.85 : 0.0001, ctx.currentTime, 0.08);
      }
      if (enabled) {
        ensureContext();
        if (bgmTrack && bgmUsingFile) bgmTrack.play().catch(() => {});
        else if (ambientStarted) startSchedulers();
      } else {
        stopSchedulers();
        if (bgmTrack && !bgmTrack.paused) bgmTrack.pause();
      }
      return enabled;
    },
    toggle() {
      return AudioAPI.setEnabled(!enabled);
    },
    unlock() {
      ensureContext();
      if (enabled && !document.hidden && bgmTrack && bgmUsingFile && bgmTrack.paused) {
        bgmTrack.play().catch(() => {});
      }
    },
    setDucking(val) {
      bgmDucked = !!val;
      applyBgmBalance();
    },

    // Tactile remote UI sounds
    ui(type = 'move') {
      if (!ensureContext()) return;
      if (type === 'move') {
        tone(520, 0, 0.045, 'triangle', 0.06, 610);
      } else if (type === 'ok') {
        tone(580, 0, 0.065, 'triangle', 0.11, 780);
      } else if (type === 'back') {
        tone(440, 0, 0.075, 'triangle', 0.09, 310);
      }
    },

    // Movement & footsteps
    step(isFlight = false) {
      if (!ensureContext()) return;
      if (isFlight) {
        noiseBurst(0, 0.24, 900, 1.2, 0.32);
        noiseBurst(0.11, 0.22, 1250, 1.4, 0.26);
        tone(420, 0.02, 0.22, 'sine', 0.11, 680);
        return;
      }
      // Three light forest footsteps on moss & leaves
      noiseBurst(0.00, 0.07, 620, 1.8, 0.34);
      tone(135, 0.00, 0.06, 'sine', 0.16, 85);
      noiseBurst(0.10, 0.07, 740, 1.8, 0.30);
      tone(150, 0.10, 0.06, 'sine', 0.14, 92);
      noiseBurst(0.20, 0.08, 560, 1.5, 0.26);
      tone(125, 0.20, 0.07, 'sine', 0.12, 80);
    },

    // Card discovery & obstacle event sounds
    card(kind, avoidedTrap = false) {
      if (!ensureContext()) return;
      if (avoidedTrap) {
        AudioAPI.skill('pig');
        return;
      }
      if (kind === 'trap' || kind === 'delay' || kind === 'skip' || kind === 'confusion') {
        // Falling into a pit / caught in snare
        tone(210, 0.00, 0.26, 'sawtooth', 0.14, 72);
        tone(145, 0.08, 0.32, 'triangle', 0.22, 58);
        noiseBurst(0.05, 0.22, 340, 1.2, 0.35);
        return;
      }
      if (kind === 'retreat' || kind === 'lair') {
        // Beast / obstacle pushback
        tone(160, 0.00, 0.18, 'sawtooth', 0.16, 95);
        tone(120, 0.14, 0.24, 'triangle', 0.20, 68);
        noiseBurst(0.02, 0.18, 480, 1.1, 0.32);
        return;
      }
      if (kind === 'special_treasure') {
        // Heart of the Forest shimmer
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, i * 0.065, 0.45, 'triangle', 0.18));
        return;
      }
      if (kind === 'treasure') {
        // Crystal discovery chime
        [587.33, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.07, 0.36, 'sine', 0.18));
        return;
      }
      if (kind === 'source') {
        // Herb bag / Scroll chime
        noiseBurst(0, 0.14, 1500, 1.4, 0.22);
        [440, 554.37, 659.25].forEach((f, i) => tone(f, i * 0.07, 0.30, 'triangle', 0.15));
        return;
      }
      if (kind === 'ally') {
        // Heroic forest ally horn/flute triad
        [392.0, 493.88, 587.33, 783.99].forEach((f, i) => tone(f, i * 0.08, 0.42, 'triangle', 0.19));
        return;
      }
      if (kind === 'portal' || kind === 'cave' || kind === 'home' || ['direction','slide','launch','flight','knight'].includes(kind)) {
        // Mystic passage / wind jump
        tone(340, 0, 0.35, 'sine', 0.16, 720);
        noiseBurst(0.04, 0.28, 1200, 2.0, 0.24);
        return;
      }
      // Soft leaf reveal for neutral/safe tiles
      noiseBurst(0, 0.16, 1100, 1.2, 0.18);
      tone(392, 0.02, 0.18, 'sine', 0.09, 440);
    },

    // Archer bow shot
    shoot() {
      if (!ensureContext()) return;
      tone(280, 0, 0.10, 'triangle', 0.22, 160);
      noiseBurst(0.04, 0.22, 2200, 2.2, 0.34);
      tone(190, 0.20, 0.14, 'sine', 0.20, 90);
    },

    // Hero special ability magical chime
    skill(role) {
      if (!ensureContext()) return;
      const chords = {
        pig: [440, 554.37, 659.25, 880],
        archer: [392, 523.25, 659.25, 987.77],
        engineer: [493.88, 659.25, 783.99, 1174.66],
        raven: [523.25, 659.25, 987.77, 1318.5],
        woodsman: [349.23, 440, 523.25, 698.46],
        hermit: [392, 493.88, 739.99, 987.77]
      };
      const notes = chords[role] || chords.engineer;
      notes.forEach((f, i) => {
        tone(f, i * 0.055, 0.42, 'sine', 0.16);
        tone(f * 2, i * 0.055 + 0.02, 0.28, 'triangle', 0.07);
      });
    },

    // Crystal or herb delivered to camp
    deliver() {
      if (!ensureContext()) return;
      [392.0, 523.25, 659.25, 783.99].forEach((f, i) => tone(f, i * 0.08, 0.48, 'triangle', 0.20));
    },

    // Victory fanfare
    victory() {
      if (!ensureContext()) return;
      [392.0, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        tone(f, i * 0.10, 0.65, 'triangle', 0.22);
        tone(f * 1.5, i * 0.10 + 0.03, 0.45, 'sine', 0.10);
      });
    }
  };

  // Unlock audio on first remote press or click
  const unlockOnce = () => {
    AudioAPI.unlock();
  };
  document.addEventListener('keydown', unlockOnce, { passive: true });
  document.addEventListener('pointerdown', unlockOnce, { passive: true });

  window.ForestAudio = AudioAPI;
})();
