/* Realistic Interactive 3D Tabletop Die (d6) with Wooden Rattle SFX & Roll History */
(() => {
  'use strict';

  // Exact rotations so each face (1..6) faces the viewer cleanly
  const FACE_ROTATIONS = {
    1: [0, 0],
    2: [-90, 0],
    3: [0, -90],
    4: [0, 90],
    5: [90, 0],
    6: [180, 0]
  };

  const MODES = {
    any: {
      label: '🎲 Свободный бросок',
      ok: r => `Выпало ${r} — Удача (1–3)! Способность сработала / ход сохранён.`,
      fail: r => `Выпало ${r} — 4–6: способность не сработала / после свитка ход завершается.`
    },
    engineer: {
      label: '⚙️ Инженер',
      ok: r => `Выпало ${r} (1–3) — Инженер открывает 1 соседнюю закрытую карточку!`,
      fail: r => `Выпало ${r} (4–6) — Не сработало, карточка остаётся закрытой.`
    },
    pig: {
      label: '🐷 Свинка',
      ok: r => `Выпало ${r} (1–3) — Свинка ловко прошла ловушку без задержки!`,
      fail: r => `Выпало ${r} (4–6) — Ловушка сработала, Свинка задерживается.`
    },
    archer: {
      label: '🏹 Лучник',
      ok: r => `Выпало ${r} (1–3) — Точный выстрел! Соперник отступает в лагерь, груз падает.`,
      fail: r => `Выпало ${r} (4–6) — Промах! Соперник остался на месте.`
    },
    scroll: {
      label: '📜 Свиток',
      ok: r => `Выпало ${r} (1–3) — Эффект свитка сработал, оставшееся действие сохраняется!`,
      fail: r => `Выпало ${r} (4–6) — Эффект сработал, но герой завершает ход. Свиток сброшен.`
    }
  };

  // Procedural wooden dice rattle + bounce sound (Web Audio API, works standalone on /physical/ too)
  let diceAudioCtx = null;
  function playDiceSound(isSuccess) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!diceAudioCtx) diceAudioCtx = new AC();
      if (diceAudioCtx.state === 'suspended') diceAudioCtx.resume().catch(() => {});
      const ctx = diceAudioCtx;
      const now = ctx.currentTime;

      // Series of wooden clacks decelerating like a real die tumbling on a board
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

      // Subtle landing chime when the die settles (~0.92s)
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
        background: linear-gradient(150deg, rgba(255, 255, 255, 0.09), rgba(14, 34, 30, 0.72));
        border: 1px solid rgba(255, 236, 184, 0.28);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 14px 36px rgba(4, 14, 12, 0.42);
      }
      .d3-modes {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
      }
      .d3-mode-btn {
        padding: 7px 13px;
        min-height: 36px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(226, 246, 232, 0.24);
        color: #e6f4ec;
        font: 650 0.85rem/1.1 system-ui, sans-serif;
        cursor: pointer;
        transition: transform 120ms ease, background 120ms ease;
      }
      .d3-mode-btn.is-active {
        background: linear-gradient(135deg, #ffe394, #e8a448);
        color: #1d291e;
        border-color: #fff4c8;
      }
      .d3-stage-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 28px;
        flex-wrap: wrap;
        width: 100%;
      }
      .d3-scene {
        position: relative;
        width: 136px;
        height: 136px;
        perspective: 540px;
        display: grid;
        place-items: center;
        cursor: pointer;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
      }
      .d3-shadow {
        position: absolute;
        bottom: 6px;
        width: 84px;
        height: 20px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(4, 12, 10, 0.65) 0%, rgba(4, 12, 10, 0) 72%);
        transition: transform 920ms cubic-bezier(.22, .85, .36, 1), opacity 920ms ease;
      }
      .d3-scene.rolling .d3-shadow {
        transform: scale(0.58);
        opacity: 0.35;
      }
      .d3-bounce {
        width: 92px;
        height: 92px;
        transform-style: preserve-3d;
        transition: transform 460ms cubic-bezier(.2, .9, .3, 1);
      }
      @keyframes d3Hop {
        0% { transform: translateY(0) scale(1); }
        32% { transform: translateY(-34px) scale(1.08); }
        68% { transform: translateY(4px) scale(0.97); }
        84% { transform: translateY(-10px) scale(1.02); }
        100% { transform: translateY(0) scale(1); }
      }
      .d3-scene.rolling .d3-bounce {
        animation: d3Hop 940ms cubic-bezier(.25, .8, .3, 1);
      }
      .d3-cube {
        width: 92px;
        height: 92px;
        position: relative;
        transform-style: preserve-3d;
        transition: transform 940ms cubic-bezier(.16, .88, .26, 1);
      }
      .d3-face {
        position: absolute;
        inset: 0;
        border-radius: 18px;
        background:
          radial-gradient(circle at 28% 24%, #fffdf5 0%, #f5e6c4 58%, #d8bd8a 100%);
        border: 2px solid #c6a164;
        box-shadow:
          inset 0 2px 5px rgba(255, 255, 255, 0.85),
          inset 0 -4px 10px rgba(108, 76, 36, 0.34);
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        grid-template-rows: repeat(3, 1fr);
        padding: 13px;
        gap: 4px;
        backface-visibility: hidden;
      }
      .d3-face.f1 { transform: rotateY(0deg) translateZ(46px); }
      .d3-face.f2 { transform: rotateX(90deg) translateZ(46px); }
      .d3-face.f3 { transform: rotateY(90deg) translateZ(46px); }
      .d3-face.f4 { transform: rotateY(-90deg) translateZ(46px); }
      .d3-face.f5 { transform: rotateX(-90deg) translateZ(46px); }
      .d3-face.f6 { transform: rotateY(180deg) translateZ(46px); }

      .d3-pip {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        justify-self: center;
        align-self: center;
        box-shadow: inset 0 2px 3px rgba(0, 0, 0, 0.55), 0 1px 0 rgba(255, 255, 255, 0.65);
      }
      .d3-face.good .d3-pip {
        background: radial-gradient(circle at 35% 35%, #2d8a64, #144432);
      }
      .d3-face.warn .d3-pip {
        background: radial-gradient(circle at 35% 35%, #b84b36, #5e1f16);
      }
      .d3-face.f1 .d3-pip {
        width: 22px;
        height: 22px;
      }

      .d3-controls {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
        max-width: 420px;
        min-width: 240px;
      }
      .d3-roll-btn {
        min-height: 48px;
        padding: 11px 24px;
        border-radius: 13px;
        border: 1px solid #fff4c8;
        background: linear-gradient(135deg, #ffe394 0%, #f0b254 55%, #df943c 100%);
        color: #1d291e;
        font: 800 1rem/1.2 system-ui, sans-serif;
        cursor: pointer;
        box-shadow: 0 8px 22px rgba(240, 178, 84, 0.34);
      }
      .d3-result {
        min-height: 44px;
        padding: 10px 14px;
        border-radius: 12px;
        background: rgba(10, 24, 22, 0.72);
        border: 1px solid rgba(255, 234, 178, 0.25);
        border-left: 4px solid #ffd87d;
        color: #f4f8f0;
        font: 600 0.94rem/1.35 system-ui, sans-serif;
        width: 100%;
      }
      .d3-result.is-ok { border-left-color: #6ce8a0; color: #e8fff0; }
      .d3-result.is-fail { border-left-color: #ff9476; color: #ffebe4; }
      .d3-history {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
        font: 600 0.8rem/1 system-ui, sans-serif;
        color: #c2dcd0;
      }
      .d3-hist-chip {
        display: inline-grid;
        place-items: center;
        width: 26px;
        height: 26px;
        border-radius: 7px;
        font-weight: 800;
        font-size: 0.85rem;
      }
      .d3-hist-chip.ok { background: rgba(66, 176, 120, 0.28); border: 1px solid #6ce8a0; color: #c8ffe0; }
      .d3-hist-chip.fail { background: rgba(212, 86, 62, 0.26); border: 1px solid #ff9476; color: #ffdcd2; }

      /* Standalone Dice Modal inside Electronic Game */
      .d3-modal {
        position: fixed;
        inset: 0;
        z-index: 9650;
        background: rgba(8, 20, 18, 0.84);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 18px;
      }
      .d3-modal[hidden] { display: none !important; }
      .d3-modal-shell {
        width: min(680px, 95vw);
        background: linear-gradient(155deg, #1b3830 0%, #122622 100%);
        border: 1.5px solid rgba(255, 232, 174, 0.45);
        border-radius: 22px;
        padding: 20px 24px 24px;
        box-shadow: 0 28px 72px rgba(0, 0, 0, 0.72);
      }
      .d3-modal-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 14px;
      }
      .d3-modal-head h2 {
        margin: 0;
        font: 700 1.45rem/1.2 Georgia, serif;
        color: #fff6de;
      }
    `;
    document.head.appendChild(style);
  }

  // Pip grid positions (1..9 in 3x3 grid)
  const PIP_MAP = {
    1: [5],
    2: [3, 7],
    3: [3, 5, 7],
    4: [1, 3, 7, 9],
    5: [1, 3, 5, 7, 9],
    6: [1, 3, 4, 6, 7, 9]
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
    const history = [];

    const root = document.createElement('div');
    root.className = 'd3-widget';

    const modesRow = document.createElement('div');
    modesRow.className = 'd3-modes';
    Object.entries(MODES).forEach(([key, cfg]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'd3-mode-btn' + (key === mode ? ' is-active' : '');
      b.textContent = cfg.label;
      b.addEventListener('click', () => {
        mode = key;
        modesRow.querySelectorAll('.d3-mode-btn').forEach(btn => btn.classList.toggle('is-active', btn === b));
      });
      modesRow.appendChild(b);
    });

    const stageWrap = document.createElement('div');
    stageWrap.className = 'd3-stage-wrap';

    const scene = document.createElement('div');
    scene.className = 'd3-scene';
    scene.title = 'Нажмите на кубик, чтобы бросить';
    const shadow = document.createElement('div');
    shadow.className = 'd3-shadow';
    const bounce = document.createElement('div');
    bounce.className = 'd3-bounce';
    const cube = document.createElement('div');
    cube.className = 'd3-cube';
    for (let f = 1; f <= 6; f++) cube.appendChild(makeFace(f));
    cube.style.transform = 'rotateX(-18deg) rotateY(22deg)';
    bounce.appendChild(cube);
    scene.append(shadow, bounce);

    const controls = document.createElement('div');
    controls.className = 'd3-controls';
    const rollBtn = document.createElement('button');
    rollBtn.type = 'button';
    rollBtn.className = 'd3-roll-btn';
    rollBtn.textContent = '🎲 Бросить кубик d6';

    const resultEl = document.createElement('div');
    resultEl.className = 'd3-result';
    resultEl.textContent = 'Нажмите на кубик или кнопку — 1–3 зелёные (успех), 4–6 красные (не сработало / конец хода).';

    const histEl = document.createElement('div');
    histEl.className = 'd3-history';

    controls.append(rollBtn, resultEl, histEl);
    stageWrap.append(scene, controls);
    root.append(modesRow, stageWrap);
    container.replaceChildren(root);

    function roll() {
      if (spinning) return;
      spinning = true;
      const value = Math.floor(Math.random() * 6) + 1;
      const [rx, ry] = FACE_ROTATIONS[value];
      const ok = value <= 3;

      // Add multiple full 360-degree spins so every throw feels weighty and authentic
      spinX += 360 * (2 + Math.floor(Math.random() * 2));
      spinY += 360 * (2 + Math.floor(Math.random() * 2));

      scene.classList.remove('rolling');
      void scene.offsetWidth;
      scene.classList.add('rolling');
      resultEl.className = 'd3-result';
      resultEl.textContent = 'Кубик катится...';

      cube.style.transform = `rotateX(${spinX + rx}deg) rotateY(${spinY + ry}deg)`;
      playDiceSound(ok);

      setTimeout(() => {
        spinning = false;
        scene.classList.remove('rolling');
        const cfg = MODES[mode] || MODES.any;
        resultEl.className = 'd3-result ' + (ok ? 'is-ok' : 'is-fail');
        resultEl.textContent = ok ? cfg.ok(value) : cfg.fail(value);
        history.unshift(value);
        if (history.length > 8) history.pop();
        histEl.innerHTML = '<span>Последние броски:</span>' + history.map(v =>
          `<span class="d3-hist-chip ${v <= 3 ? 'ok' : 'fail'}">${v}</span>`
        ).join('');
      }, 950);
    }

    scene.addEventListener('click', roll);
    rollBtn.addEventListener('click', roll);
    return { roll };
  }

  // Standalone Dice Modal & Top-Bar Button inside the Electronic Game
  let diceModal = null;
  function openModal() {
    injectStyles();
    if (!diceModal) {
      diceModal = document.createElement('div');
      diceModal.id = 'dice3dModal';
      diceModal.className = 'd3-modal';
      diceModal.hidden = true;
      diceModal.setAttribute('role', 'dialog');
      diceModal.setAttribute('aria-modal', 'true');
      diceModal.innerHTML = `
        <div class="d3-modal-shell">
          <div class="d3-modal-head">
            <h2>🎲 Кубик Муталесья (d6)</h2>
            <button type="button" class="rg-close-btn" id="dice3dClose">✕ Закрыть</button>
          </div>
          <div id="dice3dHost"></div>
        </div>
      `;
      document.body.appendChild(diceModal);
      mount(diceModal.querySelector('#dice3dHost'));
      diceModal.querySelector('#dice3dClose').addEventListener('click', closeModal);
      diceModal.addEventListener('click', e => { if (e.target === diceModal) closeModal(); });
    }
    diceModal.hidden = false;
    diceModal.querySelector('.d3-roll-btn')?.focus({ preventScroll: true });
  }

  function closeModal() {
    if (diceModal) diceModal.hidden = true;
  }

  document.addEventListener('keydown', e => {
    if (!diceModal || diceModal.hidden) return;
    const kc = e.keyCode;
    if (e.key === 'Escape' || e.key === 'GoBack' || kc === 4 || kc === 10009) {
      e.preventDefault();
      e.stopImmediatePropagation();
      closeModal();
    }
  }, true);

  function injectTopNavButton() {
    const nav = document.querySelector('.mast nav');
    if (!nav || document.getElementById('topDiceBtn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'topDiceBtn';
    btn.className = 'navbtn';
    btn.innerHTML = '<span aria-hidden="true">🎲</span> Кубик';
    btn.addEventListener('click', openModal);
    const fullBtn = document.getElementById('fullBtn');
    if (fullBtn) nav.insertBefore(btn, fullBtn);
    else nav.appendChild(btn);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectTopNavButton);
  else injectTopNavButton();

  window.MutalesyeDice3D = { mount, openModal, closeModal };
})();
