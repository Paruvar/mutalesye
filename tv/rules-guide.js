/* Built-in Interactive Rules Block with Electronic (2:40) & Physical d6 (2:52) Voiceovers */
(() => {
  'use strict';

  const EDITIONS = {
    electronic: {
      id: 'electronic',
      label: '💻 Электронная версия (2:40)',
      eyebrow: '📖 Электронная версия · Правила и озвучка',
      audioSrc: 'assets/audio/rules-voiceover.mp3',
      duration: 160,
      chapters: [
        {
          id: 'goal', icon: '🌲', title: '1. Цель игры (2–8 игроков)', start: 0, end: 23,
          summary: 'Добро пожаловать в Муталесье — приключение для 2–8 игроков за одним экраном.',
          bullets: [
            'Исследуйте неизвестный лес, находите кристаллы и доставляйте их в свой лагерь.',
            'Побеждает игрок (отряд), который к концу партии принёс в лагерь больше всего кристаллов.',
            'Размер леса выбирается по числу игроков или вручную: 117, 200, 220 или 300 тайлов.'
          ]
        },
        {
          id: 'explore', icon: '🧭', title: '2. Исследование леса', start: 23, end: 39,
          summary: 'Лес состоит из закрытых карточек. При первом шаге на закрытую клетку карточка открывается.',
          bullets: [
            'На открытой карточке может оказаться тропа, опасность, кристалл, мешочек с травами, свиток, союзник или особое место.',
            'Открывать закрытые клетки может только герой со свободными руками (без кристалла и без мешочка).',
            'Открытые карточки навсегда остаются на карте и образуют сеть знакомых троп.'
          ]
        },
        {
          id: 'skills', icon: '✨', title: '3. Способности всех героев', start: 39, end: 62,
          summary: 'У каждого героя есть собственный навык. Когда способность готова — герой подсвечен аурой; при срабатывании игра показывает уведомление и магический эффект.',
          bullets: [
            '🐷 Свинка — проходит яму, верёвочную ловушку и колодец с лебёдкой без задержки.',
            '🏹 Лучник — без груза вне лагеря может вместо шага выстрелить через 1 клетку по незащищённой цели.',
            '🪶 Ворон-проводник (союзник) — без груза перелетает через 1 клетку на открытую поляну.',
            '🍄 Лесовичок (союзник) — носит 1 предмет за рейс; сам в ближнем бою не атакует.',
            '🧙 Лесной отшельник (союзник) — защищает всех на своей клетке от выстрелов и боя; груз не носит.'
          ]
        },
        {
          id: 'engineer', icon: '⚙️', title: '4. Инженер', start: 62, end: 72,
          summary: 'Инженер умеет открывать дополнительную закрытую карточку рядом с собой.',
          bullets: [
            'При самостоятельном открытии новой клетки игра сама выполняет проверку и сразу показывает результат.',
            'Если проверка успешна, автоматически разведывается ещё одна закрытая соседняя клетка.'
          ]
        },
        {
          id: 'cargo', icon: '🎒', title: '5. Предметы и переносимый груз', start: 72, end: 100,
          summary: 'У каждого героя есть ограничение на переносимый груз.',
          bullets: [
            'Герой может взять 1 кристалл (или Сердце Леса) ИЛИ 1 мешочек с травами — одновременно нести оба нельзя.',
            'Отдельно от груза герой может нести 1 личный свиток спасения.',
            'Вы не обязаны поднимать каждую находку: нажмите «Оставить на поляне», чтобы продолжить путь налегке.'
          ]
        },
        {
          id: 'delivery', icon: '🏕️', title: '6. Доставка кристаллов в лагерь', start: 100, end: 111,
          summary: 'Кристалл приносит очки только после того, как герой доставит его в свой лагерь.',
          bullets: [
            'С грузом в руках герой ходит только по уже открытым полянам к флагу своего лагеря.',
            'Обычный кристалл и Сердце Леса при доставке добавляют +1 на общее табло кристаллов команды.'
          ]
        },
        {
          id: 'scrolls', icon: '📜', title: '7. Мешочки с травами и свитки', start: 111, end: 123,
          summary: 'В электронной версии мешочек с травами является одноразовым ресурсом и действует как свиток.',
          bullets: [
            'Доставленный в лагерь мешочек пополняет запас лагеря на +1 свиток спасения.',
            'Свиток мгновенно снимает задержку (яму, болото, ловушку) через «Применить свиток» — герой сразу может ходить.'
          ]
        },
        {
          id: 'hazards', icon: '🕳️', title: '8. Опасности, преграды и события', start: 123, end: 134,
          summary: 'Внимательно читайте буллиты каждой открытой карточки: она может изменить маршрут, задержать героя или запустить событие.',
          bullets: [
            'Яма / ловушка / задержка: герой остаётся на месте. Освободиться можно сразу свитком или нажать «Отдохнуть» в следующий ход.',
            'Звери и логова отбрасывают первого вошедшего героя назад, после чего путь становится свободным.'
          ]
        },
        {
          id: 'saves', icon: '💾', title: '9. Сохранения, управление и победа', start: 134, end: 160,
          summary: 'Игру можно сохранить под любым именем и продолжить позже с того же места.',
          bullets: [
            'После каждого хода партия сохраняется автоматически; через «Меню» можно сделать именованный снимок хода.',
            'Управление на ПК: мышь или стрелки + Enter. На Smart TV: крестовина + OK; нажатие OK на своего героя открывает выбор героя и меню.'
          ]
        }
      ]
    },
    physical: {
      id: 'physical',
      label: '🎲 Физическая версия d6 (2:52)',
      eyebrow: '🎲 Настольная (физическая) версия · Правила с кубиком d6',
      audioSrc: 'assets/audio/rules-physical-voiceover.mp3',
      duration: 172,
      chapters: [
        {
          id: 'p_goal', icon: '🌲', title: '1. Цель игры (2–8 игроков)', start: 0, end: 21,
          summary: 'Добро пожаловать в настольное «Муталесье» — приключение для 2–8 игроков за одним столом.',
          bullets: [
            'Компоненты: карточки леса, герои, кристаллы, свитки и шестигранная кость d6.',
            'Ваша цель — исследовать лес, найти кристаллы и доставить их в свой лагерь.',
            'Побеждает игрок, который принёс в лагерь больше всего кристаллов.'
          ]
        },
        {
          id: 'p_explore', icon: '🧭', title: '2. Раскладка и исследование леса', start: 21, end: 48,
          summary: 'Перед началом разложите закрытые карточки леса и разместите героев в лагерях.',
          bullets: [
            'За каждой закрытой карточкой может скрываться тропа, опасность, кристалл, свиток или особое место.',
            'Когда герой наступает на закрытую карточку, откройте её и выполните указания.',
            'Карточка может изменить маршрут, задержать героя, отнять ресурс или запустить событие.'
          ]
        },
        {
          id: 'p_engineer', icon: '🎲', title: '3. Способности героев с d6 (Инженер, Свинка, Лучник)', start: 48, end: 83,
          summary: 'В настольной версии способности героев проверяются кубиком d6 по единому правилу: 1–3 — успех, 4–6 — не сработало.',
          bullets: [
            '⚙️ Инженер — попытка открыть 1 соседнюю закрытую карточку: 1–3 открывает, 4–6 остаётся закрытой (не заменяет обычный ход).',
            '🐷 Свинка — при попадании в ловушку бросает d6: 1–3 проходит ловушку без задержки, 4–6 задерживается.',
            '🏹 Лучник — когда через клетку враг, может выстрелить по d6: 1–3 попадание (соперник отступает в лагерь, груз падает), 4–6 промах.'
          ]
        },
        {
          id: 'p_cargo', icon: '📜', title: '4. Свитки вместо мешочков и перенос', start: 83, end: 106,
          summary: 'В физической версии отдельные мешочки не используются — их заменяют жёлтые свитки.',
          bullets: [
            'Герой может нести 1 кристалл ИЛИ 1 свиток — одновременно нести кристалл и свиток нельзя.',
            'Если герой не хочет брать найденный предмет, его можно оставить на карточке и забрать позже.'
          ]
        },
        {
          id: 'p_delivery', icon: '🏕️', title: '5. Доставка кристаллов в лагерь', start: 106, end: 116,
          summary: 'Кристалл приносит очки только после возвращения героя в лагерь.',
          bullets: [
            'Пока кристалл лежит в лесу или находится у героя, который ещё не вернулся домой, он не считается доставленным.'
          ]
        },
        {
          id: 'p_scroll_d6', icon: '⚡', title: '6. Применение свитка (кубик d6)', start: 116, end: 143,
          summary: 'Свиток используется для активации указанного эффекта; исход действия проверяется броском d6.',
          bullets: [
            'Бросок d6 после объявления свитка: 1–3 — эффект срабатывает, и герой сохраняет оставшееся действие.',
            'Выпало 4–6 — эффект срабатывает, но герой теряет оставшееся действие и завершает ход.',
            'После применения свиток сбрасывается.'
          ]
        },
        {
          id: 'p_route', icon: '🗺️', title: '7. Выбор маршрута и тактика', start: 143, end: 154,
          summary: 'Не обязательно забирать всё сразу — планируйте обратную дорогу в лагерь.',
          bullets: [
            'Иногда безопаснее оставить находку на поляне и продолжить путь налегке.',
            'Стройте маршрут так, чтобы герой смог безопасно вернуться в свой лагерь.'
          ]
        },
        {
          id: 'p_victory', icon: '🏆', title: '8. Подсчёт очков и победа', start: 154, end: 172,
          summary: 'В конце партии подсчитайте все кристаллы, доставленные в лагерь.',
          bullets: [
            'Побеждает игрок с наибольшим количеством доставленных кристаллов.',
            'В Муталесье важен не только найденный кристалл, но и возвращение домой!'
          ]
        }
      ]
    }
  };

  let currentEdition = 'electronic';
  let modal = null;
  let audio = null;
  let audioEdition = null;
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

  function ed() { return EDITIONS[currentEdition]; }

  function ensureAudio() {
    const curEd = ed();
    if (audio && audioEdition === curEd.id) return audio;
    if (audio) { audio.pause(); }
    audio = new Audio(curEd.audioSrc);
    audio.preload = 'metadata';
    audioEdition = curEd.id;
    audio.addEventListener('timeupdate', () => {
      updatePlayerUI();
      if (stopAtSec !== null && audio.currentTime >= stopAtSec) {
        audio.pause();
        stopAtSec = null;
        activeChapterId = null;
        updatePlayerUI();
      } else if (playAllMode) {
        const cur = ed().chapters.find(c => audio.currentTime >= c.start && audio.currentTime < c.end);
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
    try { a.currentTime = ch.start; } catch {}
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
    if (a.ended || a.currentTime >= ed().duration - 1) a.currentTime = 0;
    const cur = ed().chapters.find(c => a.currentTime >= c.start && a.currentTime < c.end) || ed().chapters[0];
    activeChapterId = cur.id;
    a.play().catch(() => {});
    updatePlayerUI();
  }

  function stopVoiceover() {
    if (audio) audio.pause();
    playAllMode = false;
    stopAtSec = null;
    activeChapterId = null;
    updatePlayerUI();
  }

  function switchEdition(nextId) {
    if (nextId === 'dice') {
      stopVoiceover();
      currentEdition = 'dice';
      renderEditionContent();
      return;
    }
    if (!EDITIONS[nextId] || nextId === currentEdition) return;
    stopVoiceover();
    currentEdition = nextId;
    renderEditionContent();
  }

  function updatePlayerUI() {
    if (!modal) return;
    const curEd = ed();
    if (!curEd) return;
    const playing = audio && audioEdition === curEd.id && !audio.paused;
    const playAllBtn = modal.querySelector('#rgPlayAll');
    const timeEl = modal.querySelector('#rgTime');
    const fillEl = modal.querySelector('#rgProgressFill');
    const nowLabel = modal.querySelector('#rgNowPlaying');

    if (playAllBtn) {
      playAllBtn.textContent = (playing && playAllMode) ? '⏸ Пауза' : ('▶ Слушать целиком (' + fmt(curEd.duration) + ')');
    }
    if (timeEl && fillEl) {
      const dur = (audio && audioEdition === curEd.id && Number.isFinite(audio.duration) && audio.duration > 0) ? audio.duration : curEd.duration;
      const curTime = (audio && audioEdition === curEd.id) ? audio.currentTime : 0;
      timeEl.textContent = fmt(curTime) + ' / ' + fmt(dur);
      fillEl.style.width = Math.min(100, (curTime / dur) * 100).toFixed(1) + '%';
    }
    if (nowLabel) {
      const ch = curEd.chapters.find(c => c.id === activeChapterId);
      nowLabel.textContent = playing && ch ? ('🔊 Сейчас звучит: ' + ch.title) : 'Выберите главу ниже или включите полную озвучку';
    }

    modal.querySelectorAll('.rg-card').forEach(card => {
      const id = card.dataset.chapter;
      const isThis = playing && activeChapterId === id;
      card.classList.toggle('is-playing', isThis);
      const btn = card.querySelector('.rg-play-btn');
      if (btn) btn.textContent = isThis ? '⏸ Пауза' : '🔊 Слушать';
    });
  }

  function renderEditionContent() {
    if (!modal) return;
    modal.querySelectorAll('.rg-tab').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.edition === currentEdition);
      btn.setAttribute('aria-pressed', String(btn.dataset.edition === currentEdition));
    });
    const playerEl = modal.querySelector('.rg-player');
    const grid = modal.querySelector('#rgGrid');

    if (currentEdition === 'dice') {
      modal.querySelector('#rgEyebrow').textContent = '🎲 Интерактивный 3D-кубик d6 · Инженер, Свинка, Лучник, Свиток';
      if (playerEl) playerEl.hidden = true;
      grid.style.display = 'block';
      grid.replaceChildren();
      const wrap = document.createElement('div');
      grid.appendChild(wrap);
      if (window.MutalesyeDice3D) window.MutalesyeDice3D.mount(wrap);
      return;
    }

    if (playerEl) playerEl.hidden = false;
    grid.style.display = '';
    const curEd = ed();
    modal.querySelector('#rgEyebrow').textContent = curEd.eyebrow;

    grid.replaceChildren();
    curEd.chapters.forEach(ch => {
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
    updatePlayerUI();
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
            <span class="rg-eyebrow" id="rgEyebrow"></span>
            <h2>Правила игры «Муталесье»</h2>
          </div>
          <div class="rg-head-actions">
            <button type="button" class="rg-atlas-btn" id="rgOpenAtlas">▦ Каталог 117 карточек</button>
            <button type="button" class="rg-close-btn" id="rgCloseBtn">✕ Закрыть</button>
          </div>
        </header>

        <div class="rg-tabs" role="group" aria-label="Выбор версии правил">
          <button type="button" class="rg-tab is-active" data-edition="electronic" aria-pressed="true">💻 Электронная версия (2:40)</button>
          <button type="button" class="rg-tab" data-edition="physical" aria-pressed="false">📖 Физическая версия d6 (2:52)</button>
          <button type="button" class="rg-tab" data-edition="dice" aria-pressed="false">🎲 Бросить кубик d6</button>
        </div>

        <div class="rg-player">
          <button type="button" class="primary rg-play-all" id="rgPlayAll">▶ Слушать целиком (2:40)</button>
          <div class="rg-player-mid">
            <div class="rg-now" id="rgNowPlaying">Выберите главу ниже или включите полную озвучку</div>
            <div class="rg-bar" id="rgProgressBar" title="Перемотать озвучку"><div class="rg-bar-fill" id="rgProgressFill"></div></div>
          </div>
          <span class="rg-time" id="rgTime">0:00 / 2:40</span>
        </div>

        <div class="rg-grid" id="rgGrid"></div>
      </div>
    `;

    modal.querySelectorAll('.rg-tab').forEach(btn => {
      btn.addEventListener('click', () => switchEdition(btn.dataset.edition));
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
      const dur = (Number.isFinite(a.duration) && a.duration > 0) ? a.duration : ed().duration;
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
    renderEditionContent();
    return modal;
  }

  function open(edition = null) {
    buildModal();
    if (edition && EDITIONS[edition]) switchEdition(edition);
    preOpenFocus = document.activeElement;
    modal.hidden = false;
    updatePlayerUI();
    const playAll = modal.querySelector('#rgPlayAll');
    if (playAll) playAll.focus({ preventScroll: true });
  }

  function close() {
    if (!modal || modal.hidden) return;
    stopVoiceover();
    modal.hidden = true;
    if (preOpenFocus && preOpenFocus.focus) {
      try { preOpenFocus.focus({ preventScroll: true }); } catch {}
    }
  }

  document.addEventListener('click', e => {
    const link = e.target.closest('a[href*="rules.html#start"]');
    if (!link) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const dlg = document.getElementById('dialog');
    if (dlg && dlg.open) dlg.close();
    open();
  }, true);

  document.addEventListener('keydown', e => {
    if (!modal || modal.hidden) return;
    const kc = e.keyCode;
    if (e.key === 'Escape' || e.key === 'GoBack' || e.key === 'BrowserBack' || kc === 4 || kc === 10009 || kc === 461) {
      e.preventDefault();
      e.stopImmediatePropagation();
      close();
    }
  }, true);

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

  window.MutalesyeRulesGuide = { open, close, switchEdition, editions: EDITIONS, stopVoiceover };
})();
