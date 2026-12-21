/* Realistic Interactive 3D Tabletop Die (d6) with Wooden Rattle SFX, Roll History & 8-Language i18n */
(() => {
  'use strict';

  const FACE_ROTATIONS = {
    1: [0, 0],
    2: [-90, 0],
    3: [0, -90],
    4: [0, 90],
    5: [90, 0],
    6: [180, 0]
  };

  const MODE_KEYS = ['any', 'engineer', 'pig', 'archer', 'scroll'];

  function dt(path, params, fallback) {
    if (window.MutalesyeI18n) {
      const val = window.MutalesyeI18n.t(path, params);
      if (val !== path) return val;
    }
    if (!params) return fallback || path;
    return (fallback || path).replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? String(params[k]) : '{' + k + '}'));
  }

  let diceAudioCtx = null;
  function playDiceSound(isSuccess) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!diceAudioCtx) diceAudioCtx = new AC();
      if (diceAudioCtx.state === 'suspended') diceAudioCtx.resume().catch(() => {});
      const ctx = diceAudioCtx;
      const now = ctx.currentTime;

      const hits = [0.00, 0.08, 0.17, 0.28, 0.42, 0.59, 0.78];
      hits.forEach((offset, idx) => {
        const t = now + offset;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const baseFreq = 260 + Math.random() * 190 - idx * 14;
        osc.frequency.setValueAtTime(baseFreq, t);
        osc.frequency.exponentialRampToValueAtTime(95, t + 0.045);
        const vol = Math.max(0.04, 0.20 - idx * 0.02);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(vol, t + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.06);
      });

      const landT = now + 0.92;
      const notes = isSuccess ? [523.25, 659.25, 783.99] : [260, 210];
      notes.forEach((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = isSuccess ? 'sine' : 'triangle';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, landT + i * 0.06);
        g.gain.linearRampToValueAtTime(0.11, landT + i * 0.06 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, landT + i * 0.06 + 0.28);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(landT + i * 0.06);
        o.stop(landT + i * 0.06 + 0.30);
      });
    } catch {}
  }

  function injectStyles() {
    if (document.getElementById('mutalesye-dice3d-style')) return;
    const style = document.createElement('style');
    style.id = 'mutalesye-dice3d-style';
    style.textContent = `
      .d3-widget {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        padding: 20px 22px;
        border-radius: 20px;
        background: linear-gradient(150deg, rgba(255, 255, 255, 0.09), rgba(14, 34, 30, 0.76));
        border: 1px solid rgba(255, 236, 184, 0.28);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 14px 36px rgba(4, 14, 12, 0.42);
      }
      .d3-modes { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
      .d3-mode-btn {
        padding: 7px 13px; min-height: 36px; border-radius: 999px;
        background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(226, 246, 232, 0.24);
        color: #e6f4ec; font: 650 0.85rem/1.1 system-ui, sans-serif; cursor: pointer;
        transition: transform 120ms ease, background 120ms ease;
      }
      .d3-mode-btn.is-active {
        background: linear-gradient(135deg, #ffe394, #e8a448); color: #1d291e; border-color: #fff4c8;
      }
      .d3-stage-wrap {
        display: flex; align-items: center; justify-content: center; gap: 28px; flex-wrap: wrap; width: 100%;
      }
      .d3-scene {
        position: relative; width: 136px; height: 136px; perspective: 540px;
        display: grid; place-items: center; cursor: pointer; user-select: none; -webkit-tap-highlight-color: transparent;
      }
      .d3-shadow {
        position: absolute; bottom: 6px; width: 84px; height: 20px; border-radius: 50%;
        background: radial-gradient(circle, rgba(4, 12, 10, 0.65) 0%, rgba(4, 12, 10, 0) 72%);
        transition: transform 920ms cubic-bezier(.22, .85, .36, 1), opacity 920ms ease;
      }
      .d3-scene.rolling .d3-shadow { transform: scale(0.58); opacity: 0.35; }
      .d3-bounce { width: 92px; height: 92px; transform-style: preserve-3d; transition: transform 460ms cubic-bezier(.2, .9, .3, 1); }
      @keyframes d3Hop {
        0% { transform: translateY(0) scale(1); }
        32% { transform: translateY(-34px) scale(1.08); }
        68% { transform: translateY(4px) scale(0.97); }
        84% { transform: translateY(-10px) scale(1.02); }
        100% { transform: translateY(0) scale(1); }
      }
      .d3-scene.rolling .d3-bounce { animation: d3Hop 940ms cubic-bezier(.25, .8, .3, 1); }
      .d3-cube {
        width: 92px; height: 92px; position: relative; transform-style: preserve-3d;
        transition: transform 940ms cubic-bezier(.16, .88, .26, 1);
      }
      .d3-face {
        position: absolute; inset: 0; border-radius: 18px;
        background: radial-gradient(circle at 28% 24%, #fffdf5 0%, #f5e6c4 58%, #d8bd8a 100%);
        border: 2px solid #c6a164;
        box-shadow: inset 0 2px 5px rgba(255, 255, 255, 0.85), inset 0 -4px 10px rgba(108, 76, 36, 0.34);
        display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(3, 1fr);
        padding: 13px; gap: 4px; backface-visibility: hidden;
      }
      .d3-face.f1 { transform: rotateY(0deg) translateZ(46px); }
      .d3-face.f2 { transform: rotateX(90deg) translateZ(46px); }
      .d3-face.f3 { transform: rotateY(90deg) translateZ(46px); }
      .d3-face.f4 { transform: rotateY(-90deg) translateZ(46px); }
      .d3-face.f5 { transform: rotateX(-90deg) translateZ(46px); }
      .d3-face.f6 { transform: rotateY(180deg) translateZ(46px); }
      .d3-pip {
        width: 16px; height: 16px; border-radius: 50%; justify-self: center; align-self: center;
        box-shadow: inset 0 2px 3px rgba(0, 0, 0, 0.55), 0 1px 0 rgba(255, 255, 255, 0.65);
      }
      .d3-face.good .d3-pip { background: radial-gradient(circle at 35% 35%, #2d8a64, #144432); }
      .d3-face.warn .d3-pip { background: radial-gradient(circle at 35% 35%, #b84b36, #5e1f16); }
      .d3-face.f1 .d3-pip { width: 22px; height: 22px; }
      .d3-controls { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; max-width: 420px; min-width: 240px; flex: 1; }
      .d3-roll-btn {
        min-height: 48px; padding: 11px 24px; border-radius: 13px; border: 1px solid #fff4c8;
        background: linear-gradient(135deg, #ffe394 0%, #f0b254 55%, #df943c 100%);
        color: #1d291e; font: 800 1rem/1.2 system-ui, sans-serif; cursor: pointer;
        box-shadow: 0 8px 22px rgba(240, 178, 84, 0.34);
      }
      .d3-result {
        min-height: 44px; padding: 10px 14px; border-radius: 12px;
        background: rgba(10, 24, 22, 0.72); border: 1px solid rgba(255, 234, 178, 0.25);
        border-left: 4px solid #ffd87d; color: #f4f8f0; font: 600 0.94rem/1.35 system-ui, sans-serif; width: 100%;
      }
      .d3-result.is-ok { border-left-color: #6ce8a0; color: #e8fff0; }
      .d3-result.is-fail { border-left-color: #ff9476; color: #ffebe4; }
      .d3-history { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; font: 600 0.8rem/1 system-ui, sans-serif; color: #c2dcd0; }
      .d3-hist-chip { display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 7px; font-weight: 800; font-size: 0.85rem; }
      .d3-hist-chip.ok { background: rgba(66, 176, 120, 0.28); border: 1px solid #6ce8a0; color: #c8ffe0; }
      .d3-hist-chip.fail { background: rgba(212, 86, 62, 0.26); border: 1px solid #ff9476; color: #ffdcd2; }

      .d3-modal {
        position: fixed; inset: 0; z-index: 9650; background: rgba(8, 20, 18, 0.86);
        display: flex; align-items: center; justify-content: center; padding: 18px;
      }
      .d3-modal[hidden] { display: none !important; }
      .d3-modal-shell {
        width: min(700px, 95vw); max-height: 92vh; overflow-y: auto;
        background: linear-gradient(155deg, #1b3830 0%, #122622 100%);
        border: 1.5px solid rgba(255, 232, 174, 0.48); border-radius: 22px; padding: 0 0 22px;
        box-shadow: 0 28px 72px rgba(0, 0, 0, 0.72);
      }
      .d3-modal-banner {
        position: relative; height: 118px; overflow: hidden; border-radius: 20px 20px 0 0;
        background: url("assets/menu-banner.jpg") center 54% / cover no-repeat;
        display: flex; align-items: flex-end; justify-content: space-between; gap: 12px;
        padding: 16px 22px; border-bottom: 1px solid rgba(255, 234, 178, 0.28);
      }
      .d3-modal-banner::before {
        content: ""; position: absolute; inset: 0;
        background: linear-gradient(180deg, rgba(10, 26, 22, 0.25) 0%, rgba(10, 26, 22, 0.86) 100%);
      }
      .d3-modal-banner > * { position: relative; z-index: 1; }
      .d3-modal-banner h2 { margin: 0; font: 700 1.4rem/1.2 Georgia, serif; color: #fff6de; text-shadow: 0 2px 12px rgba(0,0,0,0.7); }
      .d3-modal-inner { padding: 18px 22px 0; }
    `;
    document.head.appendChild(style);
  }

  const PIP_MAP = {
    1: [5], 2: [3, 7], 3: [3, 5, 7],
    4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9]
  };

  function makeFace(n) {
    const face = document.createElement('div');
    face.className = `d3-face f${n} ${n <= 3 ? 'good' : 'warn'}`;
    for (let pos = 1; pos <= 9; pos++) {
      const cell = document.createElement('span');
      if (PIP_MAP[n].includes(pos)) cell.className = 'd3-pip';
      face.appendChild(cell);
    }
    return face;
  }

  function mount(container) {
    injectStyles();
    let mode = 'any';
    let spinning = false;
    let spinX = 0, spinY = 0;
    let lastValue = null;
    const history = [];

    const root = document.createElement('div');
    root.className = 'd3-widget';

    const modesRow = document.createElement('div');
    modesRow.className = 'd3-modes';
    const modeButtons = new Map();
    MODE_KEYS.forEach(key => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'd3-mode-btn' + (key === mode ? ' is-active' : '');
      b.addEventListener('click', () => {
        mode = key;
        modesRow.querySelectorAll('.d3-mode-btn').forEach(x => x.classList.remove('is-active'));
        b.classList.add('is-active');
        if (lastValue !== null) renderResult(lastValue);
      });
      modeButtons.set(key, b);
      modesRow.appendChild(b);
    });

    const stageWrap = document.createElement('div');
    stageWrap.className = 'd3-stage-wrap';

    const scene = document.createElement('div');
    scene.className = 'd3-scene';
    const shadow = document.createElement('div'); shadow.className = 'd3-shadow';
    const bounce = document.createElement('div'); bounce.className = 'd3-bounce';
    const cube = document.createElement('div'); cube.className = 'd3-cube';
    for (let f = 1; f <= 6; f++) cube.appendChild(makeFace(f));
    cube.style.transform = 'rotateX(-18deg) rotateY(22deg)';
    bounce.appendChild(cube);
    scene.append(shadow, bounce);

    const controls = document.createElement('div'); controls.className = 'd3-controls';
    const rollBtn = document.createElement('button'); rollBtn.type = 'button'; rollBtn.className = 'd3-roll-btn';
    const resultEl = document.createElement('div'); resultEl.className = 'd3-result';
    const histEl = document.createElement('div'); histEl.className = 'd3-history';

    controls.append(rollBtn, resultEl, histEl);
    stageWrap.append(scene, controls);
    root.append(modesRow, stageWrap);
    container.replaceChildren(root);

    function renderHistory() {
      if (!history.length) { histEl.innerHTML = ''; return; }
      histEl.innerHTML = `<span>${dt('dice.history', null, 'Последние броски:')}</span>` + history.map(v =>
        `<span class="d3-hist-chip ${v <= 3 ? 'ok' : 'fail'}">${v}</span>`
      ).join('');
    }

    function renderResult(val) {
      const ok = val <= 3;
      resultEl.className = 'd3-result ' + (ok ? 'is-ok' : 'is-fail');
      resultEl.textContent = dt(`dice.modes.${mode}.${ok ? 'ok' : 'fail'}`, { r: val }, String(val));
    }

    function applyLabels() {
      MODE_KEYS.forEach(key => {
        const b = modeButtons.get(key);
        if (b) b.textContent = dt(`dice.modes.${key}.label`, null, key);
      });
      scene.title = dt('dice.clickTitle', null, 'Нажмите на кубик, чтобы бросить');
      rollBtn.textContent = dt('dice.rollBtn', null, '🎲 Бросить кубик d6');
      if (spinning) resultEl.textContent = dt('dice.rolling', null, 'Кубик катится...');
      else if (lastValue !== null) renderResult(lastValue);
      else resultEl.textContent = dt('dice.idle', null, '1–3 зелёные (успех), 4–6 красные.');
      renderHistory();
    }

    function roll() {
      if (spinning) return;
      spinning = true;
      const value = Math.floor(Math.random() * 6) + 1;
      const [rx, ry] = FACE_ROTATIONS[value];
      const ok = value <= 3;

      spinX += 360 * (2 + Math.floor(Math.random() * 2));
      spinY += 360 * (2 + Math.floor(Math.random() * 2));

      scene.classList.remove('rolling');
      void scene.offsetWidth;
      scene.classList.add('rolling');
      resultEl.className = 'd3-result';
      resultEl.textContent = dt('dice.rolling', null, 'Кубик катится...');

      cube.style.transform = `rotateX(${spinX + rx}deg) rotateY(${spinY + ry}deg)`;
      playDiceSound(ok);

      setTimeout(() => {
        spinning = false;
        lastValue = value;
        scene.classList.remove('rolling');
        renderResult(value);
        history.unshift(value);
        if (history.length > 8) history.pop();
        renderHistory();
      }, 950);
    }

    scene.addEventListener('click', roll);
    rollBtn.addEventListener('click', roll);
    applyLabels();
    window.addEventListener('mutalesye:langchange', applyLabels);
    return { roll, applyLabels };
  }

  let diceModal = null;
  function updateModalChrome() {
    if (!diceModal) return;
    const h2 = diceModal.querySelector('h2');
    const closeBtn = diceModal.querySelector('#d3CloseBtn');
    if (h2) h2.textContent = dt('dice.modalTitle', null, '🎲 Бросок кубика d6');
    if (closeBtn) closeBtn.textContent = '✕ ' + dt('close', null, 'Закрыть');
  }

  function openModal() {
    injectStyles();
    if (!diceModal) {
      diceModal = document.createElement('div');
      diceModal.id = 'dice3dModal';
      diceModal.className = 'd3-modal';
      diceModal.setAttribute('role', 'dialog');
      diceModal.setAttribute('aria-modal', 'true');
      diceModal.innerHTML = `
        <div class="d3-modal-shell">
          <div class="d3-modal-banner">
            <h2>🎲 Бросок кубика d6</h2>
            <button type="button" class="rg-close-btn" id="d3CloseBtn">✕ Закрыть</button>
          </div>
          <div class="d3-modal-inner"><div id="dice3dModalMount"></div></div>
        </div>
      `;
      diceModal.querySelector('#d3CloseBtn').addEventListener('click', closeModal);
      diceModal.addEventListener('click', e => { if (e.target === diceModal) closeModal(); });
      document.body.appendChild(diceModal);
      mount(diceModal.querySelector('#dice3dModalMount'));
      window.addEventListener('mutalesye:langchange', updateModalChrome);
    }
    updateModalChrome();
    diceModal.hidden = false;
    diceModal.querySelector('.d3-roll-btn')?.focus({ preventScroll: true });
  }

  function closeModal() {
    if (diceModal) diceModal.hidden = true;
  }

  document.addEventListener('keydown', e => {
    if (diceModal && !diceModal.hidden && e.key === 'Escape') {
      e.preventDefault();
      closeModal();
    }
  });

  function injectTopBarButton() {
    const nav = document.querySelector('.mast nav');
    if (!nav || document.getElementById('navDiceBtn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'navDiceBtn';
    btn.className = 'navbtn';
    btn.textContent = '🎲 ' + dt('diceBtn', null, 'Кубик d6');
    btn.addEventListener('click', openModal);
    const atlas = nav.querySelector('a.navbtn');
    if (atlas) nav.insertBefore(btn, atlas);
    else nav.appendChild(btn);
  }

  window.MutalesyeDice3D = { mount, openModal, closeModal };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectTopBarButton);
  else injectTopBarButton();
})();
