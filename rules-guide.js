/* Built-in Interactive Rules Block with Clarifications & Chapter Voiceover for Муталесье */
(() => {
  'use strict';

  const AUDIO_SRC = 'assets/audio/rules-voiceover.mp3';

  const CHAPTERS = [
    {
      id: 'intro',
      icon: '🌲',
      title: '1. Введение и цель игры',
      start: 0,
      end: 35,
      summary: 'Добро пожаловать в Муталесье — опасный мистический лес, полный тайн, древних кристаллов и забытых троп.',
      bullets: [
        'В партии участвуют от 2 до 8 игроков (отрядов) за одним экраном или телевизором.',
        'У каждого игрока свой лагерь, три стартовых героя (Свинка, Лучник, Инженер) и возможность найти до трёх союзников в лесу.',
        'Главная цель — исследовать лес, собрать как можно больше кристаллов и доставить их в свой лагерь.'
      ]
    },
    {
      id: 'start',
      icon: '🏕️',
      title: '2. Начало партии и порядок хода',
      start: 35,
      end: 69,
      summary: 'В начале партии герои выходят из своего лагеря в лес, составленный из закрытых карточек.',
      bullets: [
        'Размер поля выбирается вручную или по числу игроков: 117 (2–4), 200 (5), 220 (6) или 300 (7–8) тайлов.',
        'Игроки ходят по очереди. В свой ход выберите одного героя и выполните одно основное действие (шаг, выстрел, отдых или пропуск).',
        'Пока карточка закрыта, никто не знает, что под ней: тропа, кристалл, травы, свиток, союзник, ловушка или особое место.'
      ]
    },
    {
      id: 'explore',
      icon: '🧭',
      title: '3. Исследование леса',
      start: 69,
      end: 103,
      summary: 'Когда герой впервые наступает на закрытую клетку, карточка открывается и навсегда остаётся частью карты.',
      bullets: [
        'Открывать закрытые клетки может только герой со свободными руками (без кристалла и без мешочка).',
        'Внимательно читайте буллиты открытой карточки: некоторые эффекты срабатывают сразу, а переходы (порталы, пещеры, трамплины) работают и в будущие ходы.',
        'Постепенно чаща превращается в сеть знакомых и безопасных троп для быстрой доставки добычи.'
      ]
    },
    {
      id: 'crystals',
      icon: '💎',
      title: '4. Кристаллы и ограничение груза',
      start: 103,
      end: 157,
      summary: 'Кристаллы — главная цель экспедиции. У каждого героя, способного нести груз, ровно одно место в руках.',
      bullets: [
        'В руки помещается либо 1 кристалл (или 1 Сердце Леса), либо 1 мешочек с травами — одновременно нести оба нельзя.',
        'Отдельно от груза герой может иметь 1 личный свиток спасения.',
        'Находку можно забрать или нажать «Оставить на поляне» — тогда руки останутся свободными, чтобы разведывать лес дальше (но оставить предмет может подобрать и соперник).'
      ]
    },
    {
      id: 'camp',
      icon: '🚩',
      title: '5. Возвращение и доставка в лагерь',
      start: 157,
      end: 186,
      summary: 'Просто найти кристалл недостаточно — очко засчитывается только после доставки в свой лагерь.',
      bullets: [
        'С грузом в руках герой передвигается только по уже открытым клеткам к флагу своего лагеря.',
        'Обычный кристалл и Сердце Леса при доставке добавляют +1 в общий счёт команды (видно на верхнем табло кристаллов).',
        'Если героя выбили с клетки выстрелом или в бою, его груз остаётся лежать на этой поляне, а сам герой возвращается в лагерь.'
      ]
    },
    {
      id: 'herbs',
      icon: '🌿',
      title: '6. Мешочки с травами (и свитки в настолке)',
      start: 186,
      end: 215,
      summary: 'Мешочки с травами — одноразовый ресурс, который в электронной версии при доставке даёт свиток спасения, а в физической версии сразу представлен свитком.',
      bullets: [
        'В электронной версии мешочек занимает место груза (вместо кристалла). При доставке в лагерь он даёт +1 свиток спасения.',
        'В физической (настольной) версии отдельные мешочки не используются — вместо них сразу кладётся и используется жёлтый свиток.',
        'Если нужен кристалл, мешочек можно оставить на текущей клетке через «Действия героя».'
      ]
    },
    {
      id: 'scrolls',
      icon: '📜',
      title: '7. Свитки спасения',
      start: 215,
      end: 244,
      summary: 'Свитки снимают задержку (яма, болото, ловушка) и активируют особые эффекты.',
      bullets: [
        'В электронной версии каждый герой может носить 1 личный свиток (отдельно от кристалла) — при задержке «Применить свиток» мгновенно снимает её без потери хода.',
        'В физической версии герой несёт 1 кристалл ИЛИ 1 свиток; при применении свитка бросается кубик d6: 1–3 — эффект срабатывает и ход сохраняется; 4–6 — эффект срабатывает, но ход завершается; после применения свиток сбрасывается.'
      ]
    },
    {
      id: 'heroes',
      icon: '✨',
      title: '8. Навыки всех 6 героев',
      start: 244,
      end: 293,
      summary: 'У каждого героя своя особая способность. Когда навык готов — герой подсвечен аурой; при срабатывании появляется магический эффект.',
      bullets: [
        '🐷 Свинка — проходит яму, верёвочную ловушку и колодец с лебёдкой без задержки.',
        '🏹 Лучник — вне лагеря без груза может вместо шага выстрелить через 1 клетку по незащищённой цели (соперники отступают в лагерь, их груз падает на клетку).',
        '⚙️ Инженер — открывая новую клетку своим шагом, с шансом 1/3 разведывает ещё одну закрытую соседнюю поляну.',
        '🪶 Ворон-проводник (союзник) — без груза вне лагеря перелетает через 1 клетку на открытую поляну.',
        '🍄 Лесовичок (союзник) — переносит 1 предмет за рейс; в ближнем бою сам не атакует.',
        '🧙 Лесной отшельник (союзник) — защищает всех на своей клетке от выстрелов и ближнего боя; груз не носит.'
      ]
    },
    {
      id: 'hazards',
      icon: '🕳️',
      title: '9. Опасности, ловушки и встречи',
      start: 293,
      end: 325,
      summary: 'Не каждая поляна безопасна: в лесу есть ямы, болота, звери и ловушки.',
      bullets: [
        'Если герой попал в яму или на клетку задержки — он не может идти дальше. Освободиться можно сразу личным свитком либо нажать «Отдохнуть» в следующий ход.',
        'Звери и логова отбрасывают первого вошедшего героя на предыдущую клетку, но после первой встречи путь становится свободным.',
        'На безопасных стоянках (убежище, святилище, крепость и рядом с Отшельником) соперники встречаются без боя. На обычной клетке атакующий герой без груза выбивает соперника в его лагерь.'
      ]
    },
    {
      id: 'routes',
      icon: '🗺️',
      title: '10. Выбор маршрута и тайные тропы',
      start: 325,
      end: 356,
      summary: 'Не всегда выгодно бежать напрямую к ближайшему кристаллу — планируйте безопасный путь обратно в лагерь.',
      bullets: [
        'Порталы и пещеры связывают между собой любые открытые клетки того же типа — используйте их как быстрый коридор домой.',
        'Трамплины, скольжение и указатели позволяют шагнуть сразу через 1 клетку на открытый тайл.',
        'Пояснение по управлению: на ПК — мышь или стрелки + Enter; на Smart TV — крестовина + OK, а нажатие OK на своего героя открывает быстрый выбор героя и меню.'
      ]
    },
    {
      id: 'victory',
      icon: '🏆',
      title: '11. Очки, окончание партии и победа',
      start: 356,
      end: 368,
      summary: 'Побеждает отряд, доставивший и сохранивший в своём лагере больше всего кристаллов.',
      bullets: [
        'Когда на карте и на руках у героев больше не осталось кристаллов, участники доигрывают текущий круг до конца.',
        'Партия также завершается, если все игроки пропустили ход 3 полных круга подряд.',
        'При равном количестве кристаллов у лидеров объявляется общая победа (ничья).'
      ]
    },
    {
      id: 'physical',
      icon: '🎲',
      title: '12. Физическая (настольная) версия и кубик d6',
      start: 244,
      end: 293,
      summary: 'Памятка для игры в напечатанную настольную версию с кубиком d6 и жёлтыми свитками (без отдельных мешочков).',
      bullets: [
        'Компоненты: карточки леса, герои, кристаллы, свитки (заменяют мешочки из электронной версии) и шестигранный кубик d6.',
        'Перенос в настолке: герой несёт 1 кристалл ИЛИ 1 свиток (от находки можно отказаться, оставив её на карточке).',
        'Инженер с кубиком d6: бросает d6 в свой ход (1–3 — открывает соседнюю закрытую карточку; 4–6 — не срабатывает; для строгого шанса 1 к 3 используйте 1–2 на d6). Проверка не заменяет обычный ход.',
        'Свиток с кубиком d6: 1–3 — эффект срабатывает и герой сохраняет ход; 4–6 — эффект срабатывает, но герой завершает ход. После применения свиток сбрасывается.'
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
    if (a.ended || a.currentTime >= 366) a.currentTime = 0;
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
      playAllBtn.textContent = (playing && playAllMode) ? '⏸ Пауза' : '▶ Слушать все правила (6:07)';
    }
    if (audio && timeEl && fillEl) {
      const dur = (Number.isFinite(audio.duration) && audio.duration > 0) ? audio.duration : 367;
      timeEl.textContent = fmt(audio.currentTime) + ' / ' + fmt(dur);
      fillEl.style.width = Math.min(100, (audio.currentTime / dur) * 100).toFixed(1) + '%';
    }
    if (nowLabel) {
      const ch = CHAPTERS.find(c => c.id === activeChapterId);
      nowLabel.textContent = playing && ch ? ('🔊 Сейчас звучит: ' + ch.title) : 'Выберите любую главу ниже или включите полную озвучку правил';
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
    modal.setAttribute('aria-label', 'Правила игры Муталесье с озвучкой');

    modal.innerHTML = `
      <div class="rg-shell">
        <header class="rg-head">
          <div class="rg-title-wrap">
            <span class="rg-eyebrow">📖 Полный гид и аудио-озвучка</span>
            <h2>Правила игры «Муталесье»</h2>
          </div>
          <div class="rg-head-actions">
            <button type="button" class="rg-atlas-btn" id="rgOpenAtlas">▦ Каталог 117 карточек</button>
            <button type="button" class="rg-close-btn" id="rgCloseBtn">✕ Закрыть</button>
          </div>
        </header>

        <div class="rg-player">
          <button type="button" class="primary rg-play-all" id="rgPlayAll">▶ Слушать все правила (6:07)</button>
          <div class="rg-player-mid">
            <div class="rg-now" id="rgNowPlaying">Выберите любую главу ниже или включите полную озвучку правил</div>
            <div class="rg-bar" id="rgProgressBar" title="Перемотать озвучку"><div class="rg-bar-fill" id="rgProgressFill"></div></div>
          </div>
          <span class="rg-time" id="rgTime">0:00 / 6:07</span>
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
      const dur = a.duration || 367;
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

  // Add a prominent «🔊 Правила (с озвучкой)» button inside the Lobby setup row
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
