/* Mutalesye HUD Widgets: Interactive Mini-Radar, Move Log, Online Opponent Replay Toast & 30s Onboarding Tutorial */
(() => {
  'use strict';

  const TUT_KEY = 'mutalesye.tutorial.v1';

  const I18N = {
    ru: {
      radarTitle: 'Мини-карта',
      logTitle: 'Последние ходы',
      logEmpty: 'Сделайте первый ход — здесь появится хроника экспедиции.',
      tutMenuBtn: '🎓 Обучение (30 сек)',
      tutSkip: 'Пропустить',
      tutNext: 'Далее →',
      tutDone: '✨ В лес!',
      tutSteps: [
        { badge: 'ШАГ 1 ИЗ 3', title: '👆 Выберите героя отряда', body: 'Внизу панели стоят Свинка (обходит ловушки), Лучник (стреляет через клетку) и Инженер (разведует соседний тайл). Нажмите на любого, кем хотите пойти.' },
        { badge: 'ШАГ 2 ИЗ 3', title: '✨ Откройте соседнюю поляну', body: 'Нажмите на клетку с золотой меткой вокруг героя, чтобы сделать шаг и открыть скрытую карточку леса.' },
        { badge: 'ШАГ 3 ИЗ 3', title: '💎 Доставьте кристаллы в лагерь', body: 'Найденный кристалл приносит очки только после возвращения к флагу своего лагеря! Используйте мини-карту 🗺️ справа для быстрого обзора.' }
      ],
      replaySub: 'Ход соперника'
    },
    en: {
      radarTitle: 'Mini-Map',
      logTitle: 'Recent Moves',
      logEmpty: 'Make your first move to start the expedition log.',
      tutMenuBtn: '🎓 Quick Tutorial (30s)',
      tutSkip: 'Skip',
      tutNext: 'Next →',
      tutDone: '✨ Play!',
      tutSteps: [
        { badge: 'STEP 1 OF 3', title: '👆 Pick a Squad Hero', body: 'Your squad starts with Piglet (passes traps), Archer (shoots 2 tiles away), and Engineer (scouts bonus tiles). Tap any hero to select.' },
        { badge: 'STEP 2 OF 3', title: '✨ Reveal a Forest Tile', body: 'Tap any golden highlighted clearing next to your hero to step onto it and flip its hidden card.' },
        { badge: 'STEP 3 OF 3', title: '💎 Carry Crystals Back to Camp', body: 'Crystals only score once delivered to your camp flag! Use the 🗺️ mini-map on the right to jump anywhere fast.' }
      ],
      replaySub: 'Opponent move'
    },
    es: {
      radarTitle: 'Minimapa', logTitle: 'Últimos turnos', logEmpty: 'Haz el primer movimiento para ver el historial.',
      tutMenuBtn: '🎓 Tutorial (30 s)', tutSkip: 'Omitir', tutNext: 'Siguiente →', tutDone: '✨ ¡A jugar!',
      tutSteps: [
        { badge: 'PASO 1 DE 3', title: '👆 Elige un héroe', body: 'Cerdito evita trampas, Arquero dispara a distancia e Ingeniero explora casillas extra.' },
        { badge: 'PASO 2 DE 3', title: '✨ Abre una casilla', body: 'Toca cualquier claro dorado junto a tu héroe para avanzar y revelar su carta.' },
        { badge: 'PASO 3 DE 3', title: '💎 Lleva cristales al campamento', body: 'Los cristales solo puntúan al entregarlos en tu bandera.' }
      ],
      replaySub: 'Turno rival'
    },
    de: {
      radarTitle: 'Minikarte', logTitle: 'Letzte Züge', logEmpty: 'Mache den ersten Zug für die Chronik.',
      tutMenuBtn: '🎓 Einführung (30s)', tutSkip: 'Überspringen', tutNext: 'Weiter →', tutDone: '✨ Los geht’s!',
      tutSteps: [
        { badge: 'SCHRITT 1 VON 3', title: '👆 Wähle einen Helden', body: 'Schweinchen meidet Fallen, Bogenschütze schießt über ein Feld, Ingenieur späht Bonusfelder aus.' },
        { badge: 'SCHRITT 2 VON 3', title: '✨ Decke ein Feld auf', body: 'Tippe auf ein gold markiertes Feld neben deinem Helden, um den Wald zu erkunden.' },
        { badge: 'SCHRITT 3 VON 3', title: '💎 Bringe Kristalle ins Lager', body: 'Kristalle zählen erst, wenn du sie zu deiner Lagerflagge bringst.' }
      ],
      replaySub: 'Gegnerzug'
    },
    fr: {
      radarTitle: 'Mini-carte', logTitle: 'Derniers coups', logEmpty: 'Jouez le premier tour pour remplir le journal.',
      tutMenuBtn: '🎓 Tutoriel (30 s)', tutSkip: 'Passer', tutNext: 'Suivant →', tutDone: '✨ C’est parti !',
      tutSteps: [
        { badge: 'ÉTAPE 1 SUR 3', title: '👆 Choisissez un héros', body: 'Cochonnet évite les pièges, Archer tire à distance, Ingénieur éclaire des tuiles bonus.' },
        { badge: 'ÉTAPE 2 SUR 3', title: '✨ Révélez une clairière', body: 'Touchez une case dorée adjacente pour avancer et retourner sa carte.' },
        { badge: 'ÉTAPE 3 SUR 3', title: '💎 Rapportez les cristaux au camp', body: 'Les cristaux comptent une fois livrés au drapeau de votre camp.' }
      ],
      replaySub: 'Coup adverse'
    },
    pt: {
      radarTitle: 'Minimapa', logTitle: 'Últimas jogadas', logEmpty: 'Faça a primeira jogada para iniciar o diário.',
      tutMenuBtn: '🎓 Tutorial (30s)', tutSkip: 'Pular', tutNext: 'Próximo →', tutDone: '✨ Jogar!',
      tutSteps: [
        { badge: 'PASSO 1 DE 3', title: '👆 Escolha um herói', body: 'Porquinho passa armadilhas, Arqueiro atira à distância e Engenheiro revela peças extras.' },
        { badge: 'PASSO 2 DE 3', title: '✨ Revele uma clareira', body: 'Toque em qualquer casa dourada ao lado do herói para explorar.' },
        { badge: 'PASSO 3 DE 3', title: '💎 Leve cristais ao acampamento', body: 'Os cristais só pontuam quando entregues na bandeira do seu acampamento.' }
      ],
      replaySub: 'Jogada rival'
    },
    zh: {
      radarTitle: '小地图', logTitle: '最近行动', logEmpty: '迈出第一步后这里将显示探险记录。',
      tutMenuBtn: '🎓 新手引导 (30秒)', tutSkip: '跳过', tutNext: '下一步 →', tutDone: '✨ 开始探险！',
      tutSteps: [
        { badge: '第 1 / 3 步', title: '👆 选择一名英雄', body: '小猪免疫陷阱、弓箭手可隔格射击、工程师可额外侦察相邻地块。' },
        { badge: '第 2 / 3 步', title: '✨ 翻开相邻森林地块', body: '点击英雄周围带金色标记的地块即可移动并翻开隐藏卡牌。' },
        { badge: '第 3 / 3 步', title: '💎 将水晶带回营地', body: '只有把水晶运回己方营地旗帜才能计分！右侧 🗺️ 小地图可快速跳转视角。' }
      ],
      replaySub: '对手回合'
    },
    ja: {
      radarTitle: 'ミニマップ', logTitle: '最近の動き', logEmpty: '最初の移動を行うとログが表示されます。',
      tutMenuBtn: '🎓 チュートリアル (30秒)', tutSkip: 'スキップ', tutNext: '次へ →', tutDone: '✨ 冒険へ！',
      tutSteps: [
        { badge: 'ステップ 1 / 3', title: '👆 英雄を選ぼう', body: 'ブタは罠回避、弓使いは遠距離射撃、技術者は隣接偵察が使えます。' },
        { badge: 'ステップ 2 / 3', title: '✨ 隣のマスを開こう', body: '光る金色マーカーをタップして森のカードを裏返します。' },
        { badge: 'ステップ 3 / 3', title: '💎 クリスタルをキャンプへ', body: '自分のキャンプ旗に持ち帰ることで得点になります！' }
      ],
      replaySub: '相手のターン'
    }
  };

  function lang() { return window.MutalesyeI18n?.lang || 'ru'; }
  function ht(key) {
    const d = I18N[lang()] || I18N.ru;
    return d[key] || I18N.en[key] || I18N.ru[key] || key;
  }

  function ensureStyles() {
    if (document.getElementById('mutalesye-hud-widgets-css')) return;
    const style = document.createElement('style');
    style.id = 'mutalesye-hud-widgets-css';
    style.textContent = `
      /* Interactive Mini-Radar */
      .hw-radar {
        position: fixed; right: max(12px, env(safe-area-inset-right));
        bottom: max(84px, calc(env(safe-area-inset-bottom) + 74px));
        z-index: 18;
        padding: 7px; border-radius: 14px;
        background: rgba(10, 26, 22, 0.84);
        backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
        border: 1px solid rgba(255, 232, 174, 0.34);
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.52);
        display: flex; flex-direction: column; gap: 4px; align-items: center;
        user-select: none; touch-action: none;
      }
      .hw-radar[hidden] { display: none !important; }
      .hw-radar-head {
        width: 100%; display: flex; align-items: center; justify-content: space-between;
        font: 700 0.68rem/1 system-ui, sans-serif; color: #edd596; letter-spacing: 0.08em; text-transform: uppercase;
        padding: 0 2px;
      }
      .hw-radar-close {
        border: 0; background: transparent; color: #cde2d6; cursor: pointer;
        font-size: 0.82rem; padding: 0 2px; line-height: 1;
      }
      .hw-radar canvas {
        width: 138px; height: 138px; border-radius: 8px; display: block; cursor: crosshair;
        border: 1px solid rgba(255, 232, 174, 0.22);
      }
      html.tv-mode .hw-radar canvas { width: 176px; height: 176px; }
      @media (max-width: 767px) {
        .hw-radar { bottom: calc(184px + env(safe-area-inset-bottom)); right: 10px; padding: 6px; }
        .hw-radar canvas { width: 112px; height: 112px; }
      }

      /* Recent Move Log Panel */
      .hw-log {
        position: fixed; right: max(12px, env(safe-area-inset-right));
        top: max(66px, calc(env(safe-area-inset-top) + 58px));
        width: min(300px, calc(100vw - 24px)); max-height: 300px;
        z-index: 26;
        padding: 10px 11px; border-radius: 14px;
        background: rgba(10, 26, 22, 0.92);
        backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
        border: 1px solid rgba(255, 232, 174, 0.36);
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.58);
        display: flex; flex-direction: column; gap: 7px;
      }
      .hw-log[hidden] { display: none !important; }
      .hw-log-list {
        list-style: none; margin: 0; padding: 0; display: grid; gap: 5px;
        overflow-y: auto; max-height: 240px;
      }
      .hw-log-item {
        width: 100%; text-align: left; cursor: pointer;
        padding: 7px 9px; border-radius: 9px;
        background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 232, 174, 0.16);
        color: #eef6ef; font: 500 0.78rem/1.3 system-ui, sans-serif;
        display: flex; align-items: flex-start; gap: 7px;
      }
      .hw-log-item:hover { border-color: rgba(255, 224, 138, 0.52); background: rgba(255, 224, 138, 0.12); }
      .hw-log-dot { width: 8px; height: 8px; border-radius: 50%; flex: none; margin-top: 4px; }

      /* Online / Bot Opponent Move Replay Toast */
      .hw-replay {
        position: fixed; left: 50%; top: max(62px, calc(env(safe-area-inset-top) + 56px));
        transform: translate(-50%, -14px); opacity: 0; pointer-events: none; z-index: 42;
        max-width: min(440px, calc(100vw - 24px));
        display: flex; align-items: center; gap: 11px;
        padding: 9px 13px; border-radius: 15px;
        background: linear-gradient(145deg, rgba(16, 40, 34, 0.96), rgba(10, 24, 21, 0.96));
        border: 1.5px solid rgba(255, 227, 148, 0.58);
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.58);
        transition: opacity 220ms ease, transform 220ms ease;
      }
      .hw-replay.is-show { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; cursor: pointer; }
      .hw-replay img {
        width: 44px; height: 44px; border-radius: 9px; object-fit: cover; flex: none;
        border: 1px solid rgba(255, 227, 148, 0.45);
      }
      .hw-replay-copy { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
      .hw-replay-copy small { font-size: 0.72rem; font-weight: 700; color: #ffe394; }
      .hw-replay-copy strong { font-size: 0.88rem; color: #fff6dc; line-height: 1.22; }
      .hw-replay-copy span { font-size: 0.78rem; color: #cde2d6; line-height: 1.25; }

      /* 30-Second Interactive Onboarding Tutorial Card */
      .hw-tut {
        position: fixed; left: 50%; bottom: max(112px, calc(env(safe-area-inset-bottom) + 104px));
        transform: translateX(-50%); z-index: 60;
        width: min(440px, calc(100vw - 24px));
        padding: 14px 16px; border-radius: 18px;
        background: linear-gradient(155deg, rgba(18, 46, 39, 0.97), rgba(10, 26, 23, 0.98));
        border: 1.5px solid rgba(255, 227, 148, 0.65);
        box-shadow: 0 20px 56px rgba(0, 0, 0, 0.68), 0 0 0 4px rgba(255, 227, 148, 0.14);
        color: #f4f8f0;
        display: grid; gap: 8px;
      }
      .hw-tut[hidden] { display: none !important; }
      .hw-tut-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .hw-tut-badge {
        display: inline-block; padding: 3px 9px; border-radius: 999px;
        background: rgba(255, 227, 148, 0.18); border: 1px solid rgba(255, 227, 148, 0.45);
        color: #ffe59e; font: 700 0.7rem/1.2 system-ui, sans-serif; letter-spacing: 0.08em;
      }
      .hw-tut h3 { margin: 0; font: 700 1.08rem/1.2 Georgia, serif; color: #fff6dc; }
      .hw-tut p { margin: 0; font-size: 0.87rem; line-height: 1.42; color: #dceee3; }
      .hw-tut-acts { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 2px; }
      .hw-tut-skip {
        border: 0; background: transparent; color: #aec9bc; font: 600 0.82rem system-ui, sans-serif;
        cursor: pointer; padding: 6px 8px;
      }
      .hw-tut-next {
        min-height: 38px; padding: 7px 16px; border-radius: 10px;
        border: 1px solid #fff4c8; background: linear-gradient(135deg, #ffe394, #e69d45);
        color: #1c281e; font: 750 0.86rem system-ui, sans-serif; cursor: pointer;
      }
      .hw-tut-pulse {
        box-shadow: 0 0 0 3px #ffe394, 0 0 24px rgba(255, 227, 148, 0.65) !important;
      }
    `;
    document.head.appendChild(style);
  }

  let radarEl = null, radarCanvas = null, logEl = null, replayEl = null, tutEl = null;
  let replayTimer = null;
  let moveHistory = [];
  let lastState = null, lastHeroIdx = 0, panCb = null;
  let radarVisible = window.innerWidth >= 900;
  let tutStep = 0;

  function ensureWidgets() {
    ensureStyles();
    const table = document.getElementById('table');
    if (!table) return;

    // 1. Mount toggle buttons in .navigation bar
    const nav = table.querySelector('.navigation');
    if (nav && !document.getElementById('radarToggleBtn')) {
      const rBtn = document.createElement('button');
      rBtn.type = 'button';
      rBtn.id = 'radarToggleBtn';
      rBtn.textContent = '🗺️';
      rBtn.title = ht('radarTitle');
      rBtn.setAttribute('aria-label', ht('radarTitle'));
      rBtn.onclick = () => {
        radarVisible = !radarVisible;
        if (radarEl) radarEl.hidden = !radarVisible;
        if (radarVisible && lastState) drawRadar(lastState, lastHeroIdx);
      };

      const lBtn = document.createElement('button');
      lBtn.type = 'button';
      lBtn.id = 'logToggleBtn';
      lBtn.textContent = '📜';
      lBtn.title = ht('logTitle');
      lBtn.setAttribute('aria-label', ht('logTitle'));
      lBtn.onclick = () => {
        if (logEl) {
          logEl.hidden = !logEl.hidden;
          if (!logEl.hidden) renderLog();
        }
      };
      nav.append(rBtn, lBtn);
    }

    // 2. Mini-radar box
    if (!radarEl) {
      radarEl = document.createElement('div');
      radarEl.id = 'miniRadarWrap';
      radarEl.className = 'hw-radar';
      radarEl.hidden = !radarVisible;
      radarEl.innerHTML = `<div class="hw-radar-head"><span id="hwRadarLbl">${ht('radarTitle')}</span><button type="button" class="hw-radar-close" aria-label="Close">✕</button></div><canvas width="180" height="180"></canvas>`;
      radarCanvas = radarEl.querySelector('canvas');
      radarEl.querySelector('.hw-radar-close').onclick = () => { radarVisible = false; radarEl.hidden = true; };

      const jumpFromEvent = ev => {
        if (!lastState || !panCb) return;
        const rect = radarCanvas.getBoundingClientRect();
        const nx = Math.max(0, Math.min(0.999, (ev.clientX - rect.left) / rect.width));
        const ny = Math.max(0, Math.min(0.999, (ev.clientY - rect.top) / rect.height));
        const cx = Math.floor(nx * lastState.cols);
        const cy = Math.floor(ny * lastState.rows);
        panCb(cy * lastState.cols + cx);
      };
      let dragging = false;
      radarCanvas.addEventListener('pointerdown', ev => { dragging = true; jumpFromEvent(ev); });
      radarCanvas.addEventListener('pointermove', ev => { if (dragging) jumpFromEvent(ev); });
      window.addEventListener('pointerup', () => { dragging = false; });
      table.appendChild(radarEl);
    }

    // 3. Move Log box
    if (!logEl) {
      logEl = document.createElement('div');
      logEl.id = 'moveLogPanel';
      logEl.className = 'hw-log';
      logEl.hidden = true;
      logEl.innerHTML = `<div class="hw-radar-head"><span id="hwLogLbl">${ht('logTitle')}</span><button type="button" class="hw-radar-close" aria-label="Close">✕</button></div><ul class="hw-log-list" id="hwLogList"></ul>`;
      logEl.querySelector('.hw-radar-close').onclick = () => { logEl.hidden = true; };
      table.appendChild(logEl);
    }

    // 4. Replay toast
    if (!replayEl) {
      replayEl = document.createElement('div');
      replayEl.id = 'opponentReplayToast';
      replayEl.className = 'hw-replay';
      table.appendChild(replayEl);
    }
  }

  function drawRadar(state, heroIndex = 0) {
    if (!radarCanvas || !state || !radarVisible) return;
    const ctx = radarCanvas.getContext('2d');
    const W = radarCanvas.width, H = radarCanvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#091815';
    ctx.fillRect(0, 0, W, H);

    const cw = W / state.cols, ch = H / state.rows;
    for (const t of state.tiles) {
      const x = t.x * cw, y = t.y * ch;
      if (t.camp !== null) {
        ctx.fillStyle = state.players[t.camp]?.color || '#ffe394';
        ctx.fillRect(x + 1, y + 1, Math.max(2, cw - 2), Math.max(2, ch - 2));
      } else if (t.revealed) {
        ctx.fillStyle = (t.kind === 'portal' || t.kind === 'cave') ? '#7d5cc8'
          : (t.kind === 'home') ? '#49b995'
          : '#2d5746';
        ctx.fillRect(x + 0.6, y + 0.6, Math.max(2, cw - 1.2), Math.max(2, ch - 1.2));
        if (t.special || t.crystals > 0) {
          ctx.fillStyle = t.special ? '#ffe47a' : '#7ae8ff';
          ctx.beginPath();
          ctx.arc(x + cw / 2, y + ch / 2, Math.max(2.2, Math.min(cw, ch) * 0.28), 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        ctx.fillStyle = '#142c25';
        ctx.fillRect(x + 0.6, y + 0.6, Math.max(2, cw - 1.2), Math.max(2, ch - 1.2));
      }
    }

    // Heroes
    state.players.forEach((p, pi) => {
      p.heroes.forEach((h, hi) => {
        const t = state.tiles[h.pos];
        if (!t) return;
        const cx = (t.x + 0.5) * cw, cy = (t.y + 0.5) * ch;
        const isAct = pi === state.active && hi === heroIndex;
        ctx.fillStyle = p.color || '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, isAct ? Math.max(4, cw * 0.36) : Math.max(2.6, cw * 0.24), 0, Math.PI * 2);
        ctx.fill();
        if (isAct) {
          ctx.strokeStyle = '#fff5cc';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      });
    });
  }

  function renderLog() {
    const list = document.getElementById('hwLogList');
    if (!list) return;
    list.replaceChildren();
    if (!moveHistory.length) {
      const li = document.createElement('li');
      li.style.cssText = 'font-size:0.78rem;color:#9ebdb0;padding:6px 2px;';
      li.textContent = ht('logEmpty');
      list.appendChild(li);
      return;
    }
    moveHistory.slice(0, 8).forEach(entry => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hw-log-item';
      const dot = document.createElement('span');
      dot.className = 'hw-log-dot';
      dot.style.background = entry.color || '#ffe394';
      const txt = document.createElement('span');
      txt.textContent = `${entry.actor}: ${entry.text}`;
      btn.append(dot, txt);
      btn.onclick = () => { if (entry.grid >= 0 && panCb) panCb(entry.grid); };
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  function pushLog(entry) {
    if (!entry || !entry.text) return;
    moveHistory.unshift({ ...entry, ts: Date.now() });
    if (moveHistory.length > 20) moveHistory.length = 20;
    if (logEl && !logEl.hidden) renderLog();
  }

  function clearLog() {
    moveHistory = [];
    if (logEl && !logEl.hidden) renderLog();
  }

  function showReplayToast({ actor, title, text, image, grid }) {
    ensureWidgets();
    if (!replayEl) return;
    replayEl.replaceChildren();
    if (image) {
      const im = document.createElement('img');
      im.src = image;
      im.alt = title || '';
      replayEl.appendChild(im);
    }
    const copy = document.createElement('div');
    copy.className = 'hw-replay-copy';
    const sm = document.createElement('small'); sm.textContent = (actor || ht('replaySub'));
    const st = document.createElement('strong'); st.textContent = title || text || '';
    copy.append(sm, st);
    if (title && text && text !== title) {
      const sp = document.createElement('span'); sp.textContent = text;
      copy.appendChild(sp);
    }
    replayEl.appendChild(copy);
    replayEl.onclick = () => {
      if (grid >= 0 && panCb) panCb(grid);
      replayEl.classList.remove('is-show');
    };
    replayEl.classList.add('is-show');
    clearTimeout(replayTimer);
    replayTimer = setTimeout(() => replayEl?.classList.remove('is-show'), 4600);
  }

  // ==================== 30-SECOND ONBOARDING TUTORIAL ====================
  function clearTutHighlights() {
    document.querySelectorAll('.hw-tut-pulse').forEach(el => el.classList.remove('hw-tut-pulse'));
  }

  function closeTutorial(markDone = true) {
    clearTutHighlights();
    if (tutEl) tutEl.hidden = true;
    if (markDone) {
      try { localStorage.setItem(TUT_KEY, '1'); } catch {}
    }
  }

  function renderTutStep() {
    const steps = ht('tutSteps');
    const step = steps[tutStep];
    if (!step || !tutEl) return closeTutorial(true);
    clearTutHighlights();
    const targetSel = tutStep === 0 ? '.party.hud' : tutStep === 1 ? '.orders' : '#scoreBtn';
    document.querySelector(targetSel)?.classList.add('hw-tut-pulse');

    tutEl.innerHTML = `
      <div class="hw-tut-top">
        <span class="hw-tut-badge">${step.badge}</span>
        <button type="button" class="hw-tut-skip" id="hwTutSkip">${ht('tutSkip')}</button>
      </div>
      <h3>${step.title}</h3>
      <p>${step.body}</p>
      <div class="hw-tut-acts">
        <span style="font-size:0.74rem;color:#9ebdb0;">${tutStep + 1} / ${steps.length}</span>
        <button type="button" class="hw-tut-next" id="hwTutNext">${tutStep === steps.length - 1 ? ht('tutDone') : ht('tutNext')}</button>
      </div>
    `;
    tutEl.querySelector('#hwTutSkip').onclick = () => closeTutorial(true);
    tutEl.querySelector('#hwTutNext').onclick = () => {
      if (tutStep < steps.length - 1) { tutStep++; renderTutStep(); }
      else closeTutorial(true);
    };
  }

  function startTutorial(force = false) {
    if (!force) {
      try { if (localStorage.getItem(TUT_KEY) === '1') return; } catch {}
    }
    ensureWidgets();
    const table = document.getElementById('table');
    if (!table || table.hidden) return;
    if (!tutEl) {
      tutEl = document.createElement('div');
      tutEl.id = 'onboardingTutorial';
      tutEl.className = 'hw-tut';
      tutEl.setAttribute('role', 'region');
      table.appendChild(tutEl);
    }
    tutStep = 0;
    tutEl.hidden = false;
    renderTutStep();
  }

  function sync(state, heroIndex, onPanToGrid) {
    lastState = state;
    lastHeroIdx = heroIndex;
    if (onPanToGrid) panCb = onPanToGrid;
    ensureWidgets();
    if (radarEl && state) drawRadar(state, heroIndex);
  }

  function hideAll() {
    clearTutHighlights();
    if (tutEl) tutEl.hidden = true;
    if (logEl) logEl.hidden = true;
    if (replayEl) replayEl.classList.remove('is-show');
  }

  window.addEventListener('mutalesye:langchange', () => {
    const rl = document.getElementById('hwRadarLbl'); if (rl) rl.textContent = ht('radarTitle');
    const ll = document.getElementById('hwLogLbl'); if (ll) ll.textContent = ht('logTitle');
    if (tutEl && !tutEl.hidden) renderTutStep();
  });

  window.MutalesyeHud = {
    t: ht,
    sync,
    pushLog,
    clearLog,
    showReplayToast,
    startTutorial,
    closeTutorial,
    hideAll
  };
})();
