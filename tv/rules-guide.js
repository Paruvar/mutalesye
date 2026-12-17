/* Built-in Interactive Rules Block with Clarifications & Electronic Version Voiceover (2:40) */
(() => {
  'use strict';

  const AUDIO_SRC = 'assets/audio/rules-voiceover.mp3';
  const DEFAULT_DURATION = 160; // 2:40

  const CHAPTERS = [
    {
      id: 'goal',
      icon: '🌲',
      title: '1. Цель игры (2–8 игроков)',
      start: 0,
      end: 23,
      summary: 'Добро пожаловать в Муталесье — приключение для 2–8 игроков за одним экраном.',
      bullets: [
        'Исследуйте неизвестный лес, находите кристаллы и доставляйте их в свой лагерь.',
        'Побеждает игрок (отряд), который к концу партии принёс в лагерь больше всего кристаллов.',
        'Размер леса выбирается по числу игроков или вручную: 117, 200, 220 или 300 тайлов.'
      ]
    },
    {
      id: 'explore',
      icon: '🧭',
      title: '2. Исследование леса',
      start: 23,
      end: 39,
      summary: 'Лес состоит из закрытых карточек. При первом шаге на закрытую клетку карточка открывается.',
      bullets: [
        'На открытой карточке может оказаться тропа, опасность, кристалл, мешочек с травами, свиток, союзник или особое место.',
        'Открывать закрытые клетки может только герой со свободными руками (без кристалла и без мешочка).',
        'Открытые карточки навсегда остаются на карте и образуют сеть знакомых троп.'
      ]
    },
    {
      id: 'skills',
      icon: '✨',
      title: '3. Способности всех героев',
      start: 39,
      end: 62,
      summary: 'У каждого героя есть собственный навык. Когда способность готова — герой подсвечен аурой; при срабатывании игра показывает уведомление и магический эффект.',
      bullets: [
        '🐷 Свинка — проходит яму, верёвочную ловушку и колодец с лебёдкой без задержки.',
        '🏹 Лучник — без груза вне лагеря может вместо шага выстрелить через 1 клетку по незащищённой цели.',
        '🪶 Ворон-проводник (союзник) — без груза перелетает через 1 клетку на открытую поляну.',
        '🍄 Лесовичок (союзник) — носит 1 предмет за рейс; сам в ближнем бою не атакует.',
        '🧙 Лесной отшельник (союзник) — защищает всех на своей клетке от выстрелов и боя; груз не носит.',
        'Наведите курсор на героя слева, чтобы заранее увидеть его навык.'
      ]
    },
    {
      id: 'engineer',
      icon: '⚙️',
      title: '4. Инженер',
      start: 62,
      end: 72,
      summary: 'Инженер умеет открывать дополнительную закрытую карточку рядом с собой.',
      bullets: [
        'При самостоятельном открытии новой клетки игра сама выполняет проверку (шанс 1 из 3) и сразу показывает результат.',
        'Если проверка успешна, автоматически разведывается ещё одна закрытая соседняя клетка, а сам Инженер остаётся на первой.'
      ]
    },
    {
      id: 'cargo',
      icon: '🎒',
      title: '5. Предметы и переносимый груз',
      start: 72,
      end: 100,
      summary: 'У каждого героя есть ограничение на переносимый груз.',
      bullets: [
        'Герой может взять 1 кристалл (или Сердце Леса) ИЛИ 1 мешочек с травами — одновременно нести оба нельзя.',
        'Отдельно от груза герой может нести 1 личный свиток спасения.',
        'Вы не обязаны поднимать каждую находку: нажмите «Оставить на поляне», чтобы продолжить путь налегке и забрать предмет позже.'
      ]
    },
    {
      id: 'delivery',
      icon: '🏕️',
      title: '6. Доставка кристаллов в лагерь',
      start: 100,
      end: 111,
      summary: 'Кристалл приносит очки только после того, как герой доставит его в свой лагерь.',
      bullets: [
        'С грузом в руках герой ходит только по уже открытым полянам к флагу своего лагеря.',
        'Обычный кристалл и Сердце Леса при доставке добавляют +1 на общее табло кристаллов вашей команды.',
        'Если героя выбили с клетки выстрелом или в бою, его груз остаётся лежать на этой поляне.'
      ]
    },
    {
      id: 'scrolls',
      icon: '📜',
      title: '7. Мешочки с травами и свитки',
      start: 111,
      end: 123,
      summary: 'В электронной версии мешочек с травами является одноразовым ресурсом и действует как свиток.',
      bullets: [
        'Доставленный в лагерь мешочек пополняет запас лагеря на +1 свиток спасения.',
        'При выходе из лагеря герой автоматически берёт 1 личный свиток из запаса лагеря.',
        'Свиток мгновенно снимает задержку (яму, болото, ловушку) через «Применить свиток» — герой сразу может ходить.'
      ]
    },
    {
      id: 'hazards',
      icon: '🕳️',
      title: '8. Опасности, преграды и события',
      start: 123,
      end: 134,
      summary: 'Внимательно читайте буллиты каждой открытой карточки: она может изменить маршрут, задержать героя или запустить событие.',
      bullets: [
        'Яма / ловушка / задержка: герой остаётся на месте. Освободиться можно сразу свитком или нажать «Отдохнуть» в следующий ход.',
        'Звери и логова отбрасывают первого вошедшего героя назад, после чего путь становится свободным.',
        'Порталы, пещеры и трамплины позволяют быстро перемещаться по открытому лесу.'
      ]
    },
    {
      id: 'saves',
      icon: '💾',
      title: '9. Сохранения, управление и победа',
      start: 134,
      end: 160,
      summary: 'Игру можно сохранить под любым именем и продолжить позже с того же места.',
      bullets: [
        'После каждого хода партия сохраняется автоматически; через «Меню» можно сделать именованный снимок хода.',
        'Управление на ПК: мышь или стрелки + Enter. На Smart TV: крестовина + OK; нажатие OK на своего героя открывает выбор героя и меню.',
        'Когда кристаллы закончились на карте и на руках, доигрывается круг; побеждает команда с наибольшим числом кристаллов в лагере.'
      ]
    }
  ];

  let modal = null;
  let audio = null;
  let activeChapterId = null;
  let stopAtSec = null;
  let playAllMode = false;
  let preOpenFocus = null;

  function fmt(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ':' + (r < 10 ? '0' + r : r);
  }

  function ensureAudio() {
    if (audio) return audio;
    audio = new Audio(AUDIO_SRC);
    audio.preload = 'metadata';
    audio.addEventListener('timeupdate', () => {
      updatePlayerUI();
      if (stopAtSec !== null && audio.currentTime >= stopAtSec) {
        audio.pause();
        stopAtSec = null;
        activeChapterId = null;
        updatePlayerUI();
      } else if (playAllMode) {
        const cur = CHAPTERS.find(c => audio.currentTime >= c.start && audio.currentTime < c.end);
        if (cur && cur.id !== activeChapterId) {
          activeChapterId = cur.id;
          updatePlayerUI();
        }
      }
    });
    audio.addEventListener('ended', () => {
      playAllMode = false;
      stopAtSec = null;
      activeChapterId = null;
      updatePlayerUI();
    });
    audio.addEventListener('pause', updatePlayerUI);
    audio.addEventListener('play', updatePlayerUI);
    return audio;
  }

  function playChapter(ch) {
    const a = ensureAudio();
    if (activeChapterId === ch.id && !a.paused && !playAllMode) {
      a.pause();
      return;
    }
    playAllMode = false;
    activeChapterId = ch.id;
    stopAtSec = ch.end;
    try {
      a.currentTime = ch.start;
    } catch {}
    a.play().catch(() => {});
    updatePlayerUI();
  }

  function togglePlayAll() {
    const a = ensureAudio();
    if (!a.paused && playAllMode) {
      a.pause();
      return;
    }
    playAllMode = true;
    stopAtSec = null;
    if (a.ended || a.currentTime >= DEFAULT_DURATION - 1) a.currentTime = 0;
    const cur = CHAPTERS.find(c => a.currentTime >= c.start && a.currentTime < c.end) || CHAPTERS[0];
    activeChapterId = cur.id;
    a.play().catch(() => {});
    updatePlayerUI();
  }

  function stopVoiceover() {
    if (!audio) return;
    audio.pause();
    playAllMode = false;
    stopAtSec = null;
    activeChapterId = null;
    updatePlayerUI();
  }

  function updatePlayerUI() {
    if (!modal) return;
    const playing = audio && !audio.paused;
    const playAllBtn = modal.querySelector('#rgPlayAll');
    const timeEl = modal.querySelector('#rgTime');
    const fillEl = modal.querySelector('#rgProgressFill');
    const nowLabel = modal.querySelector('#rgNowPlaying');

    if (playAllBtn) {
      playAllBtn.textContent = (playing && playAllMode) ? '⏸ Пауза' : '▶ Слушать правила (2:40)';
    }
    if (audio && timeEl && fillEl) {
      const dur = (Number.isFinite(audio.duration) && audio.duration > 0) ? audio.duration : DEFAULT_DURATION;
      timeEl.textContent = fmt(audio.currentTime) + ' / ' + fmt(dur);
      fillEl.style.width = Math.min(100, (audio.currentTime / dur) * 100).toFixed(1) + '%';
    }
    if (nowLabel) {
      const ch = CHAPTERS.find(c => c.id === activeChapterId);
      nowLabel.textContent = playing && ch ? ('🔊 Сейчас звучит: ' + ch.title) : 'Выберите любую главу ниже или включите озвучку электронной версии';
    }

    modal.querySelectorAll('.rg-card').forEach(card => {
      const id = card.dataset.chapter;
      const isThis = playing && activeChapterId === id;
      card.classList.toggle('is-playing', isThis);
      const btn = card.querySelector('.rg-play-btn');
      if (btn) btn.textContent = isThis ? '⏸ Пауза' : '🔊 Слушать';
    });
  }

  function buildModal() {
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'rulesGuideModal';
    modal.className = 'rg-overlay';
    modal.hidden = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Правила электронной версии Муталесья с озвучкой');

    modal.innerHTML = `
      <div class="rg-shell">
        <header class="rg-head">
          <div class="rg-title-wrap">
            <span class="rg-eyebrow">📖 Электронная версия · Правила и озвучка</span>
            <h2>Правила игры «Муталесье»</h2>
          </div>
          <div class="rg-head-actions">
            <button type="button" class="rg-atlas-btn" id="rgOpenAtlas">▦ Каталог 117 карточек</button>
            <button type="button" class="rg-close-btn" id="rgCloseBtn">✕ Закрыть</button>
          </div>
        </header>

        <div class="rg-player">
          <button type="button" class="primary rg-play-all" id="rgPlayAll">▶ Слушать правила (2:40)</button>
          <div class="rg-player-mid">
            <div class="rg-now" id="rgNowPlaying">Выберите любую главу ниже или включите озвучку электронной версии</div>
            <div class="rg-bar" id="rgProgressBar" title="Перемотать озвучку"><div class="rg-bar-fill" id="rgProgressFill"></div></div>
          </div>
          <span class="rg-time" id="rgTime">0:00 / 2:40</span>
        </div>

        <div class="rg-grid" id="rgGrid"></div>
      </div>
    `;

    const grid = modal.querySelector('#rgGrid');
    CHAPTERS.forEach(ch => {
      const card = document.createElement('article');
      card.className = 'rg-card';
      card.dataset.chapter = ch.id;

      const top = document.createElement('div');
      top.className = 'rg-card-top';
      top.innerHTML = `<div class="rg-card-head"><span class="rg-icon">${ch.icon}</span><h3>${ch.title}</h3></div>`;

      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'rg-play-btn';
      playBtn.textContent = '🔊 Слушать';
      playBtn.setAttribute('aria-label', 'Слушать главу: ' + ch.title);
      playBtn.addEventListener('click', () => playChapter(ch));
      top.appendChild(playBtn);

      const summary = document.createElement('p');
      summary.className = 'rg-summary';
      summary.textContent = ch.summary;

      const ul = document.createElement('ul');
      ul.className = 'rg-bullets';
      ch.bullets.forEach(text => {
        const li = document.createElement('li');
        li.textContent = text;
        ul.appendChild(li);
      });

      card.append(top, summary, ul);
      grid.appendChild(card);
    });

    modal.querySelector('#rgPlayAll').addEventListener('click', togglePlayAll);
    modal.querySelector('#rgCloseBtn').addEventListener('click', close);
    modal.querySelector('#rgOpenAtlas').addEventListener('click', () => {
      close();
      const atlasLink = document.querySelector('a[href*="rules.html#cards"]');
      if (atlasLink) atlasLink.click();
      else window.open('rules.html#cards', '_blank', 'noopener');
    });

    const bar = modal.querySelector('#rgProgressBar');
    bar.addEventListener('click', e => {
      const a = ensureAudio();
      const rect = bar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const dur = (Number.isFinite(a.duration) && a.duration > 0) ? a.duration : DEFAULT_DURATION;
      playAllMode = true;
      stopAtSec = null;
      a.currentTime = ratio * dur;
      a.play().catch(() => {});
      updatePlayerUI();
    });

    modal.addEventListener('click', e => {
      if (e.target === modal) close();
    });

    document.body.appendChild(modal);
    return modal;
  }

  function open(chapterId = null) {
    buildModal();
    preOpenFocus = document.activeElement;
    modal.hidden = false;
    updatePlayerUI();
    const playAll = modal.querySelector('#rgPlayAll');
    if (playAll) playAll.focus({ preventScroll: true });
    if (chapterId) {
      const ch = CHAPTERS.find(c => c.id === chapterId);
      if (ch) {
        const el = modal.querySelector(`.rg-card[data-chapter="${ch.id}"]`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  function close() {
    if (!modal || modal.hidden) return;
    stopVoiceover();
    modal.hidden = true;
    if (preOpenFocus && preOpenFocus.focus) {
      try { preOpenFocus.focus({ preventScroll: true }); } catch {}
    }
  }

  // Intercept «Правила» links (#start) to open the built-in voiced Rules Guide directly inside the game
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href*="rules.html#start"]');
    if (!link) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const dlg = document.getElementById('dialog');
    if (dlg && dlg.open) dlg.close();
    open();
  }, true);

  // Handle Escape / Back inside Rules Guide modal
  document.addEventListener('keydown', e => {
    if (!modal || modal.hidden) return;
    const kc = e.keyCode;
    if (e.key === 'Escape' || e.key === 'GoBack' || e.key === 'BrowserBack' || kc === 4 || kc === 10009 || kc === 461) {
      e.preventDefault();
      e.stopImmediatePropagation();
      close();
    }
  }, true);

  // Add a prominent «🔊 Правила и озвучка» button inside the Lobby setup row
  function injectLobbyButton() {
    const row = document.querySelector('.start-row');
    if (!row || document.getElementById('lobbyRulesBtn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'lobbyRulesBtn';
    btn.className = 'textbtn';
    btn.textContent = '🔊 Правила и озвучка';
    btn.addEventListener('click', () => open());
    row.appendChild(btn);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectLobbyButton);
  else injectLobbyButton();

  window.MutalesyeRulesGuide = { open, close, chapters: CHAPTERS, playChapter, stopVoiceover };
})();
