/* Studio Music, Day/Night Nature Soundscape, Tactile Surface SFX & Haptics for Муталесье (100% offline Web Audio API) */
(() => {
  'use strict';

  const STORAGE_KEY = 'mutalesye.tv.audioEnabled';
  const VOL_KEY = 'mutalesye.audio.volumes';
  const CARD_VOICE_KEY = 'mutalesye.audio.cardVoice';
  let ctx = null;
  let master = null;
  let musicGain = null;
  let natureGain = null;
  let sfxGain = null;
  let enabled = true;
  let cardVoiceEnabled = true;
  let ambientStarted = false;
  let natureTimer = null;
  let melodyTimer = null;
  let windVol = null;
  let rainVol = null;
  let bgmTrack = null;
  let bgmUsingFile = false;
  let bgmDucked = false;
  let deliverCount = 0;

  const vols = { music: 0.72, nature: 0.65, sfx: 0.85 };
  const BGM_BASE = 0.48;
  const BGM_DUCK_FACTOR = 0.18;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === '0') enabled = false;
    const cv = localStorage.getItem(CARD_VOICE_KEY);
    if (cv === '0') cardVoiceEnabled = false;
    const sv = JSON.parse(localStorage.getItem(VOL_KEY) || 'null');
    if (sv && typeof sv === 'object') {
      if (typeof sv.music === 'number') vols.music = Math.max(0, Math.min(1, sv.music));
      if (typeof sv.nature === 'number') vols.nature = Math.max(0, Math.min(1, sv.nature));
      if (typeof sv.sfx === 'number') vols.sfx = Math.max(0, Math.min(1, sv.sfx));
    }
  } catch {}

  function saveVols() {
    try { localStorage.setItem(VOL_KEY, JSON.stringify(vols)); } catch {}
  }

  function applyVolumes() {
    const duck = bgmDucked ? BGM_DUCK_FACTOR : 1;
    const musicMuted = !enabled || vols.music <= 0.005;
    if (bgmTrack) {
      bgmTrack.muted = musicMuted;
      bgmTrack.volume = musicMuted ? 0 : Math.max(0, Math.min(1, BGM_BASE * vols.music * duck));
      if (musicMuted) {
        if (!bgmTrack.paused) bgmTrack.pause();
      } else if (!document.hidden && bgmUsingFile && bgmTrack.paused) {
        bgmTrack.play().catch(() => {});
      }
    }
    if (ctx) {
      const t = ctx.currentTime;
      if (master) {
        master.gain.cancelScheduledValues(t);
        if (!enabled) master.gain.setValueAtTime(0, t);
        else master.gain.setTargetAtTime(0.88, t, 0.05);
      }
      if (musicGain) {
        musicGain.gain.cancelScheduledValues(t);
        musicGain.gain.setValueAtTime(musicMuted ? 0 : 0.45 * vols.music * duck, t);
      }
      if (natureGain) {
        natureGain.gain.cancelScheduledValues(t);
        const natMuted = !enabled || vols.nature <= 0.005;
        natureGain.gain.setValueAtTime(natMuted ? 0 : 0.75 * vols.nature * duck, t);
      }
      if (sfxGain) {
        sfxGain.gain.cancelScheduledValues(t);
        const sfxMuted = !enabled || vols.sfx <= 0.005;
        sfxGain.gain.setValueAtTime(sfxMuted ? 0 : 0.85 * vols.sfx, t);
      }
      if (windVol) {
        const baseWind = bgmUsingFile ? 0.18 : 0.42;
        windVol.gain.setTargetAtTime((!enabled || vols.nature <= 0.005) ? 0 : baseWind, t, 0.1);
      }
      if (rainVol) {
        const rMix = window.__mutalesyeWeather?.rainIntensity || 0;
        const targetRain = (!enabled || vols.nature <= 0.005) ? 0 : (rMix * 0.34);
        rainVol.gain.setTargetAtTime(targetRain, t, 0.45);
      }
    }
  }

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.88;
      master.connect(ctx.destination);

      musicGain = ctx.createGain();
      musicGain.connect(master);

      natureGain = ctx.createGain();
      natureGain.connect(master);

      sfxGain = ctx.createGain();
      sfxGain.connect(master);
      applyVolumes();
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

  function startBgmTrack() {
    if (bgmTrack) {
      applyVolumes();
      if (enabled && !document.hidden && bgmUsingFile && bgmTrack.paused) bgmTrack.play().catch(() => {});
      return;
    }
    try {
      const a = new Audio('assets/audio/forest-music.mp3');
      a.loop = true;
      a.preload = 'auto';
      a.addEventListener('play', () => {
        if (!enabled || vols.music <= 0.005) {
          a.muted = true;
          a.volume = 0;
          try { a.pause(); } catch {}
        }
      });
      a.addEventListener('canplaythrough', () => {
        bgmUsingFile = true;
        applyVolumes();
        if (enabled && vols.music > 0.005 && !document.hidden) {
          if (melodyTimer) { clearTimeout(melodyTimer); melodyTimer = null; }
          a.play().catch(() => {});
        }
      }, { once: true });
      a.addEventListener('error', () => {
        bgmUsingFile = false;
        applyVolumes();
      }, { once: true });
      bgmTrack = a;
      applyVolumes();
      if (enabled && vols.music > 0.005 && !document.hidden) {
        a.play().then(() => {
          bgmUsingFile = true;
          if (melodyTimer) { clearTimeout(melodyTimer); melodyTimer = null; }
          applyVolumes();
        }).catch(() => {});
      }
    } catch {}
  }

  function startAmbient() {
    if (ambientStarted || !ctx) return;
    ambientStarted = true;
    startBgmTrack();

    // 1. Gentle Forest Wind (looping filtered pink noise + slow LFO)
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
    windVol.gain.value = bgmUsingFile ? 0.18 : 0.42;

    windSrc.connect(windFilter);
    windFilter.connect(windVol);
    windVol.connect(natureGain);
    windSrc.start();
    lfo.start();

    // 2. Soft Woodland Rain on Leaves (continuous layer smoothly faded by weather mode!)
    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = makeNoiseBuffer(5.0, false);
    rainSrc.loop = true;
    const rainHP = ctx.createBiquadFilter();
    rainHP.type = 'bandpass';
    rainHP.frequency.value = 1850;
    rainHP.Q.value = 0.55;
    rainVol = ctx.createGain();
    rainVol.gain.value = (window.__mutalesyeWeather?.rainIntensity || 0) * 0.34;
    rainSrc.connect(rainHP);
    rainHP.connect(rainVol);
    rainVol.connect(natureGain);
    rainSrc.start();

    startNatureScheduler();
    if (!bgmUsingFile) startMelodyFallback();
  }

  function stopSchedulers() {
    if (natureTimer) { clearTimeout(natureTimer); natureTimer = null; }
    if (melodyTimer) { clearTimeout(melodyTimer); melodyTimer = null; }
  }

  // Day/Night living nature cues (birds by day, crickets & distant owl by night!)
  function startNatureScheduler() {
    if (natureTimer) { clearTimeout(natureTimer); natureTimer = null; }
    if (!ctx || !enabled) return;
    const tick = () => {
      if (!ctx || !enabled) return;
      const night = (window.__mutalesyeAtmos?.nightStrength || 0) > 0.32;
      const winter = window.__mutalesyeSeason === 'winter';
      const rMix = window.__mutalesyeWeather?.rainIntensity || 0;
      const sMix = window.__mutalesyeWeather?.starfallIntensity || 0;
      if (rainVol && ctx) {
        rainVol.gain.setTargetAtTime((!enabled || vols.nature <= 0.005) ? 0 : rMix * 0.34, ctx.currentTime, 0.6);
      }
      const delay = night ? (2800 + Math.random() * 4400) : (4800 + Math.random() * 6800);
      natureTimer = setTimeout(() => {
        if (ctx && enabled && !document.hidden && ctx.state === 'running' && vols.nature > 0.02) {
          if (sMix > 0.35 && Math.random() < 0.42) {
            playStarChime();
          } else if (rMix < 0.55) {
            if (night) {
              if (Math.random() < 0.24) playDistantOwl();
              else if (!winter) playNightCrickets();
            } else {
              playBirdChirp(winter);
            }
          }
        }
        tick();
      }, delay);
    };
    tick();
  }

  function startMelodyFallback() {
    if (melodyTimer) { clearTimeout(melodyTimer); melodyTimer = null; }
    if (!ctx || !enabled) return;
    const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
    const scheduleNote = () => {
      if (!ctx || !enabled || bgmUsingFile) return;
      const delay = 2600 + Math.random() * 4200;
      melodyTimer = setTimeout(() => {
        if (ctx && enabled && !bgmUsingFile && !document.hidden && ctx.state === 'running') {
          const base = scale[Math.floor(Math.random() * scale.length)];
          playAmbientChime(base, 0.11, 2.4);
          if (Math.random() < 0.45) {
            setTimeout(() => {
              if (ctx && enabled && !bgmUsingFile && !document.hidden && ctx.state === 'running') {
                playAmbientChime(scale[Math.floor(Math.random() * scale.length)], 0.08, 2.1);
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

  function playBirdChirp(winter = false) {
    const now = ctx.currentTime;
    const chirps = winter ? 2 : (2 + Math.floor(Math.random() * 2));
    const baseFreq = (winter ? 2600 : 2100) + Math.random() * 950;
    for (let i = 0; i < chirps; i++) {
      const t = now + i * 0.15;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, t);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.28, t + 0.05);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.90, t + 0.11);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.032, t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      osc.connect(g); g.connect(natureGain);
      osc.start(t); osc.stop(t + 0.13);
    }
  }

  function playNightCrickets() {
    const now = ctx.currentTime;
    const pulses = 3 + Math.floor(Math.random() * 3);
    const freq = 4150 + Math.random() * 420;
    for (let i = 0; i < pulses; i++) {
      const t = now + i * 0.085;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.setValueAtTime(freq * 1.03, t + 0.025);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.014, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.062);
      osc.connect(g); g.connect(natureGain);
      osc.start(t); osc.stop(t + 0.07);
    }
  }

  function playStarChime() {
    if (!ctx || !natureGain) return;
    const now = ctx.currentTime;
    [1318.5, 1760.0, 2093.0].forEach((freq, i) => {
      const t = now + i * 0.09;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.026, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
      osc.connect(g); g.connect(natureGain);
      osc.start(t); osc.stop(t + 0.7);
    });
  }

  function playDistantOwl() {
    const now = ctx.currentTime;
    // Classic cozy two-note woodland owl "hoo... hoo-hoo"
    const notes = [[0, 415, 385, 0.28, 0.034], [0.46, 405, 360, 0.44, 0.038]];
    for (const [off, f1, f2, dur, vol] of notes) {
      const t = now + off;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f1, t);
      osc.frequency.exponentialRampToValueAtTime(f2, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g); g.connect(natureGain);
      osc.start(t); osc.stop(t + dur + 0.04);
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
    osc2.connect(g2); g2.connect(g);
    osc.connect(g); g.connect(musicGain);
    osc.start(now); osc2.start(now);
    osc.stop(now + dur + 0.05); osc2.stop(now + dur + 0.05);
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
    osc.connect(g); g.connect(sfxGain);
    osc.start(now); osc.stop(now + duration + 0.03);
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
    src.connect(flt); flt.connect(g); g.connect(sfxGain);
    src.start(now); src.stop(now + duration + 0.04);
  }

  function haptic(kind = 'ui') {
    try {
      if (!navigator.vibrate) return;
      const map = { ui: 8, step: 11, crystal: [14, 28, 22], trap: [32, 28, 18], deliver: [16, 24, 16, 24, 28], dice: [10, 22, 10, 18, 16] };
      navigator.vibrate(map[kind] || 10);
    } catch {}
  }

  const AudioAPI = {
    isEnabled: () => enabled,
    getVolumes: () => ({ ...vols }),
    setVolume(channel, value) {
      if (!(channel in vols)) return vols;
      vols[channel] = Math.max(0, Math.min(1, Number(value) || 0));
      saveVols();
      applyVolumes();
      return { ...vols };
    },
    setEnabled(val) {
      enabled = !!val;
      try { localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0'); } catch {}
      applyVolumes();
      if (enabled) {
        ensureContext();
        if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
        if (bgmTrack && bgmUsingFile && vols.music > 0.005) {
          bgmTrack.muted = false;
          bgmTrack.play().catch(() => {});
        } else if (ambientStarted && vols.music > 0.005) {
          startMelodyFallback();
        }
        if (ambientStarted) startNatureScheduler();
      } else {
        stopSchedulers();
        AudioAPI.stopSpeech();
        if (bgmTrack) {
          bgmTrack.muted = true;
          bgmTrack.volume = 0;
          try { bgmTrack.pause(); } catch {}
        }
        if (ctx && ctx.state === 'running') {
          ctx.suspend().catch(() => {});
        }
      }
      return enabled;
    },
    toggle() { return AudioAPI.setEnabled(!enabled); },
    unlock() {
      if (!enabled) return;
      ensureContext();
      if (enabled && vols.music > 0.005 && !document.hidden && bgmTrack && bgmUsingFile && bgmTrack.paused) {
        bgmTrack.muted = false;
        bgmTrack.play().catch(() => {});
      }
    },
    setDucking(val) { bgmDucked = !!val; applyVolumes(); },
    syncWeather() { applyVolumes(); },
    haptic,

    // Spoken voiceover for unique / effect cards (8 languages, auto-ducks music!)
    isCardVoiceEnabled: () => cardVoiceEnabled,
    setCardVoiceEnabled(val) {
      cardVoiceEnabled = !!val;
      try { localStorage.setItem(CARD_VOICE_KEY, cardVoiceEnabled ? '1' : '0'); } catch {}
      if (!cardVoiceEnabled) AudioAPI.stopSpeech();
      return cardVoiceEnabled;
    },
    toggleCardVoice() { return AudioAPI.setCardVoiceEnabled(!cardVoiceEnabled); },
    stopSpeech() {
      try {
        if (window.speechSynthesis) window.speechSynthesis.cancel();
      } catch {}
      bgmDucked = false;
      applyVolumes();
    },
    speakCard(title, summaryText, force = false) {
      if (!enabled || (!cardVoiceEnabled && !force)) return false;
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return false;
      const clean = [title, summaryText]
        .filter(Boolean)
        .join('. ')
        .replace(/[✨💎🕳️📜⏳🐾🧭🌿⚡🤝🌀💨🔭🛡️🐦🌲🍄🐷🏹⚙️🦅🧙‍♂️]/gu, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (!clean) return false;
      try {
        window.speechSynthesis.cancel();
        const langMap = { ru: 'ru-RU', en: 'en-US', es: 'es-ES', de: 'de-DE', fr: 'fr-FR', pt: 'pt-BR', zh: 'zh-CN', ja: 'ja-JP' };
        const curLang = window.MutalesyeI18n?.lang || 'ru';
        const bcp = langMap[curLang] || 'ru-RU';
        const utt = new SpeechSynthesisUtterance(clean);
        utt.lang = bcp;
        utt.rate = curLang === 'ru' ? 0.98 : 0.96;
        utt.pitch = 1.0;
        utt.volume = Math.max(0.25, Math.min(1, vols.sfx || 0.85));
        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const prefix = bcp.slice(0, 2).toLowerCase();
        const best = voices.find(v => v.lang && v.lang.toLowerCase() === bcp.toLowerCase() && /natural|neural|google|milena|yuri|irina|samantha|monica/i.test(v.name))
          || voices.find(v => v.lang && v.lang.toLowerCase().startsWith(prefix));
        if (best) utt.voice = best;
        utt.onstart = () => { bgmDucked = true; applyVolumes(); };
        utt.onend = () => { bgmDucked = false; applyVolumes(); };
        utt.onerror = () => { bgmDucked = false; applyVolumes(); };
        window.speechSynthesis.speak(utt);
        return true;
      } catch {
        return false;
      }
    },

    ui(type = 'move') {
      if (type === 'ok') haptic('ui');
      if (!ensureContext()) return;
      if (type === 'move') tone(520, 0, 0.045, 'triangle', 0.06, 610);
      else if (type === 'ok') tone(580, 0, 0.065, 'triangle', 0.11, 780);
      else if (type === 'back') tone(440, 0, 0.075, 'triangle', 0.09, 310);
    },

    // Movement & surface-aware tactile footsteps (moss, stone, water, snow, raven flight)
    step(isFlight = false, surface = '') {
      haptic('step');
      if (!ensureContext()) return;
      if (isFlight) {
        noiseBurst(0, 0.24, 900, 1.2, 0.32);
        noiseBurst(0.11, 0.22, 1250, 1.4, 0.26);
        tone(420, 0.02, 0.22, 'sine', 0.11, 680);
        return;
      }
      const surf = surface || (window.__mutalesyeSeason === 'winter' ? 'snow' : 'moss');
      if (surf === 'snow') {
        noiseBurst(0.00, 0.08, 2200, 1.4, 0.26);
        tone(175, 0.00, 0.05, 'sine', 0.10, 110);
        noiseBurst(0.11, 0.09, 2500, 1.5, 0.24);
        tone(190, 0.11, 0.05, 'sine', 0.09, 120);
        return;
      }
      if (surf === 'water') {
        noiseBurst(0.00, 0.10, 1350, 1.1, 0.28);
        tone(290, 0.01, 0.09, 'sine', 0.12, 460);
        noiseBurst(0.12, 0.11, 1550, 1.2, 0.24);
        tone(340, 0.13, 0.08, 'sine', 0.10, 520);
        return;
      }
      if (surf === 'stone') {
        tone(310, 0.00, 0.045, 'triangle', 0.18, 180);
        tone(360, 0.10, 0.045, 'triangle', 0.16, 200);
        tone(295, 0.20, 0.050, 'triangle', 0.14, 170);
        return;
      }
      // Three warm wooden footsteps on mossy leaves
      noiseBurst(0.00, 0.07, 620, 1.8, 0.32);
      tone(135, 0.00, 0.06, 'sine', 0.16, 85);
      noiseBurst(0.10, 0.07, 740, 1.8, 0.28);
      tone(150, 0.10, 0.06, 'sine', 0.14, 92);
      noiseBurst(0.20, 0.08, 560, 1.5, 0.24);
      tone(125, 0.20, 0.07, 'sine', 0.12, 80);
    },

    card(kind, avoidedTrap = false) {
      if (kind === 'treasure' || kind === 'special_treasure') haptic('crystal');
      else if (!avoidedTrap && (kind === 'trap' || kind === 'delay' || kind === 'skip' || kind === 'confusion')) haptic('trap');
      if (!ensureContext()) return;
      if (avoidedTrap) { AudioAPI.skill('pig'); return; }
      // Gentle leaf rustle on reveal
      noiseBurst(0, 0.14, 1300, 1.3, 0.14);
      if (kind === 'trap' || kind === 'delay' || kind === 'skip' || kind === 'confusion') {
        tone(210, 0.00, 0.26, 'sawtooth', 0.14, 72);
        tone(145, 0.08, 0.32, 'triangle', 0.22, 58);
        noiseBurst(0.05, 0.22, 340, 1.2, 0.35);
        return;
      }
      if (kind === 'retreat' || kind === 'lair') {
        tone(160, 0.00, 0.18, 'sawtooth', 0.16, 95);
        tone(120, 0.14, 0.24, 'triangle', 0.20, 68);
        noiseBurst(0.02, 0.18, 480, 1.1, 0.32);
        return;
      }
      if (kind === 'special_treasure') {
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, i * 0.065, 0.45, 'triangle', 0.18));
        return;
      }
      if (kind === 'treasure') {
        [587.33, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.07, 0.36, 'sine', 0.18));
        return;
      }
      if (kind === 'source') {
        noiseBurst(0, 0.14, 1500, 1.4, 0.22);
        [440, 554.37, 659.25].forEach((f, i) => tone(f, i * 0.07, 0.30, 'triangle', 0.15));
        return;
      }
      if (kind === 'ally') {
        [392.0, 493.88, 587.33, 783.99].forEach((f, i) => tone(f, i * 0.08, 0.42, 'triangle', 0.19));
        return;
      }
      if (kind === 'portal' || kind === 'cave' || kind === 'home' || ['direction','slide','launch','flight','knight'].includes(kind)) {
        tone(340, 0, 0.35, 'sine', 0.16, 720);
        noiseBurst(0.04, 0.28, 1200, 2.0, 0.24);
        return;
      }
      tone(392, 0.02, 0.18, 'sine', 0.09, 440);
    },

    shoot() {
      haptic('step');
      if (!ensureContext()) return;
      tone(280, 0, 0.10, 'triangle', 0.22, 160);
      noiseBurst(0.04, 0.22, 2200, 2.2, 0.34);
      tone(190, 0.20, 0.14, 'sine', 0.20, 90);
    },

    skill(role) {
      haptic('crystal');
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

    // Rising crystalline chime for each delivered crystal!
    deliver(scoreStreak) {
      haptic('deliver');
      if (!ensureContext()) return;
      const s = typeof scoreStreak === 'number' ? Math.max(0, scoreStreak - 1) : deliverCount++;
      const mul = Math.min(1.42, 1 + s * 0.065);
      [392.0, 523.25, 659.25, 783.99].forEach((f, i) => tone(f * mul, i * 0.075, 0.50, 'triangle', 0.20));
    },

    turnChime() {
      if (!ensureContext()) return;
      tone(523.25, 0, 0.18, 'sine', 0.08, 659.25);
    },

    achievement() {
      haptic('deliver');
      if (!ensureContext()) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        tone(f, i * 0.075, 0.42, 'triangle', 0.17);
      });
    },

    timerTick() {
      if (!ensureContext()) return;
      tone(760, 0, 0.035, 'triangle', 0.09, 520);
    },

    victory() {
      haptic('deliver');
      if (!ensureContext()) return;
      [392.0, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        tone(f, i * 0.10, 0.65, 'triangle', 0.22);
        tone(f * 1.5, i * 0.10 + 0.03, 0.45, 'sine', 0.10);
      });
    }
  };

  const unlockOnce = () => { AudioAPI.unlock(); };
  document.addEventListener('keydown', unlockOnce, { passive: true });
  document.addEventListener('pointerdown', unlockOnce, { passive: true });

  window.ForestAudio = AudioAPI;
})();
