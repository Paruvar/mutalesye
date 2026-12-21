/* Built-in Interactive Rules Block with Electronic (2:40) & Physical d6 (2:52) Voiceovers + 8-Language Support */
(() => {
  'use strict';

  const EDITIONS_META = {
    electronic: { id: 'electronic', audioSrc: 'assets/audio/rules-voiceover.mp3', duration: 160 },
    physical: { id: 'physical', audioSrc: 'assets/audio/rules-physical-voiceover.mp3', duration: 172 }
  };

  let currentEdition = 'electronic';
  let modal = null;
  let audio = null;
  let audioEdition = null;
  let activeChapterId = null;
  let stopAtSec = null;
  let playAllMode = false;
  let preOpenFocus = null;

  function uiText() {
    return window.MutalesyeRulesI18n ? window.MutalesyeRulesI18n.ui() : {
      modalTitle: 'Правила игры «Муталесье»', atlasBtn: '▦ Каталог 117 карточек', closeBtn: '✕ Закрыть',
      tabElectronic: '💻 Электронная версия (2:40)', tabPhysical: '📖 Физическая версия d6 (2:52)', tabDice: '🎲 Бросить кубик d6',
      eyebrowElec: '📖 Электронная версия · Правила и озвучка', eyebrowPhys: '🎲 Настольная версия · Кубик d6',
      eyebrowDice: '🎲 Интерактивный 3D-кубик d6', playAll: '▶ Слушать целиком', pause: '⏸ Пауза', listen: '🔊 Слушать',
      nowPlaying: '🔊 Сейчас звучит: ', pickChapter: 'Выберите главу ниже или включите полную озвучку', audioLangNote: ''
    };
  }

  function chaptersFor(edId) {
    return window.MutalesyeRulesI18n ? window.MutalesyeRulesI18n.getChapters(edId) : [];
  }

  function fmt(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ':' + (r < 10 ? '0' + r : r);
  }

  function edMeta() { return EDITIONS_META[currentEdition]; }

  function ensureAudio() {
    const curEd = edMeta();
    if (!curEd) return null;
    if (audio && audioEdition === curEd.id) return audio;
    if (audio) audio.pause();
    audio = new Audio(curEd.audioSrc);
    audio.preload = 'metadata';
    audioEdition = curEd.id;
    audio.addEventListener('timeupdate', () => {
      updatePlayerUI();
      if (stopAtSec !== null && audio.currentTime >= stopAtSec) {
        audio.pause(); stopAtSec = null; activeChapterId = null; updatePlayerUI();
      } else if (playAllMode) {
        const cur = chaptersFor(curEd.id).find(c => audio.currentTime >= c.start && audio.currentTime < c.end);
        if (cur && cur.id !== activeChapterId) { activeChapterId = cur.id; updatePlayerUI(); }
      }
    });
    audio.addEventListener('ended', () => {
      playAllMode = false; stopAtSec = null; activeChapterId = null;
      if (window.ForestAudio?.setDucking) window.ForestAudio.setDucking(false);
      updatePlayerUI();
    });
    audio.addEventListener('pause', () => {
      if (window.ForestAudio?.setDucking) window.ForestAudio.setDucking(false);
      updatePlayerUI();
    });
    audio.addEventListener('play', () => {
      if (window.ForestAudio?.setDucking) window.ForestAudio.setDucking(true);
      updatePlayerUI();
    });
    return audio;
  }

  function playChapter(ch) {
    const a = ensureAudio();
    if (!a) return;
    if (activeChapterId === ch.id && !a.paused && !playAllMode) { a.pause(); return; }
    playAllMode = false;
    activeChapterId = ch.id;
    stopAtSec = ch.end;
    try { a.currentTime = ch.start; } catch {}
    a.play().catch(() => {});
    updatePlayerUI();
  }

  function togglePlayAll() {
    const a = ensureAudio();
    const curEd = edMeta();
    if (!a || !curEd) return;
    if (!a.paused && playAllMode) { a.pause(); return; }
    playAllMode = true;
    stopAtSec = null;
    if (a.ended || a.currentTime >= curEd.duration - 1) a.currentTime = 0;
    const list = chaptersFor(curEd.id);
    const cur = list.find(c => a.currentTime >= c.start && a.currentTime < c.end) || list[0];
    activeChapterId = cur ? cur.id : null;
    a.play().catch(() => {});
    updatePlayerUI();
  }

  function stopVoiceover() {
    if (audio) audio.pause();
    playAllMode = false; stopAtSec = null; activeChapterId = null;
    if (window.ForestAudio?.setDucking) window.ForestAudio.setDucking(false);
    updatePlayerUI();
  }

  function switchEdition(nextId) {
    if (nextId === 'dice') {
      stopVoiceover();
      currentEdition = 'dice';
      renderEditionContent();
      return;
    }
    if (!EDITIONS_META[nextId]) return;
    if (nextId !== currentEdition) stopVoiceover();
    currentEdition = nextId;
    renderEditionContent();
  }

  function updatePlayerUI() {
    if (!modal) return;
    const curEd = edMeta();
    if (!curEd) return;
    const u = uiText();
    const playing = audio && audioEdition === curEd.id && !audio.paused;
    const playAllBtn = modal.querySelector('#rgPlayAll');
    const timeEl = modal.querySelector('#rgTime');
    const fillEl = modal.querySelector('#rgProgressFill');
    const nowLabel = modal.querySelector('#rgNowPlaying');

    if (playAllBtn) {
      playAllBtn.textContent = (playing && playAllMode) ? u.pause : (u.playAll + ' (' + fmt(curEd.duration) + ')');
    }
    if (timeEl && fillEl) {
      const dur = (audio && audioEdition === curEd.id && Number.isFinite(audio.duration) && audio.duration > 0) ? audio.duration : curEd.duration;
      const curTime = (audio && audioEdition === curEd.id) ? audio.currentTime : 0;
      timeEl.textContent = fmt(curTime) + ' / ' + fmt(dur);
      fillEl.style.width = Math.min(100, (curTime / dur) * 100).toFixed(1) + '%';
    }
    if (nowLabel) {
      const ch = chaptersFor(curEd.id).find(c => c.id === activeChapterId);
      nowLabel.textContent = playing && ch ? (u.nowPlaying + ch.title) : u.pickChapter;
    }

    modal.querySelectorAll('.rg-card').forEach(card => {
      const id = card.dataset.chapter;
      const isThis = playing && activeChapterId === id;
      card.classList.toggle('is-playing', isThis);
      const btn = card.querySelector('.rg-play-btn');
      if (btn) btn.textContent = isThis ? u.pause : u.listen;
    });
  }

  function renderChromeText() {
    if (!modal) return;
    const u = uiText();
    modal.querySelector('#rgMainTitle').textContent = u.modalTitle;
    modal.querySelector('#rgOpenAtlas').textContent = u.atlasBtn;
    modal.querySelector('#rgCloseBtn').textContent = u.closeBtn;
    modal.querySelector('[data-edition="electronic"]').textContent = u.tabElectronic;
    modal.querySelector('[data-edition="physical"]').textContent = u.tabPhysical;
    modal.querySelector('[data-edition="dice"]').textContent = u.tabDice;
    const noteEl = modal.querySelector('#rgAudioNote');
    if (noteEl) {
      noteEl.textContent = u.audioLangNote || '';
      noteEl.hidden = !u.audioLangNote;
    }
  }

  function renderEditionContent() {
    if (!modal) return;
    renderChromeText();
    const u = uiText();
    modal.querySelectorAll('.rg-tab').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.edition === currentEdition);
      btn.setAttribute('aria-pressed', String(btn.dataset.edition === currentEdition));
    });
    const playerEl = modal.querySelector('.rg-player');
    const grid = modal.querySelector('#rgGrid');

    if (currentEdition === 'dice') {
      modal.querySelector('#rgEyebrow').textContent = u.eyebrowDice;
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
    modal.querySelector('#rgEyebrow').textContent = currentEdition === 'physical' ? u.eyebrowPhys : u.eyebrowElec;

    grid.replaceChildren();
    chaptersFor(currentEdition).forEach(ch => {
      const card = document.createElement('article');
      card.className = 'rg-card';
      card.dataset.chapter = ch.id;

      const top = document.createElement('div');
      top.className = 'rg-card-top';
      const head = document.createElement('div');
      head.className = 'rg-card-head';
      const icon = document.createElement('span'); icon.className = 'rg-icon'; icon.textContent = ch.icon;
      const h3 = document.createElement('h3'); h3.textContent = ch.title;
      head.append(icon, h3);

      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'rg-play-btn';
      playBtn.textContent = u.listen;
      playBtn.setAttribute('aria-label', u.listen + ' ' + ch.title);
      playBtn.addEventListener('click', () => playChapter(ch));
      top.append(head, playBtn);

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

    modal.innerHTML = `
      <div class="rg-shell">
        <header class="rg-head rg-head-illustrated">
          <div class="rg-title-wrap">
            <span class="rg-eyebrow" id="rgEyebrow"></span>
            <h2 id="rgMainTitle"></h2>
          </div>
          <div class="rg-head-actions">
            <button type="button" class="rg-atlas-btn" id="rgOpenAtlas"></button>
            <button type="button" class="rg-close-btn" id="rgCloseBtn"></button>
          </div>
        </header>

        <div class="rg-tabs" role="group">
          <button type="button" class="rg-tab is-active" data-edition="electronic" aria-pressed="true"></button>
          <button type="button" class="rg-tab" data-edition="physical" aria-pressed="false"></button>
          <button type="button" class="rg-tab" data-edition="dice" aria-pressed="false"></button>
        </div>

        <div class="rg-player">
          <button type="button" class="primary rg-play-all" id="rgPlayAll"></button>
          <div class="rg-player-mid">
            <div class="rg-now" id="rgNowPlaying"></div>
            <div class="rg-bar" id="rgProgressBar"><div class="rg-bar-fill" id="rgProgressFill"></div></div>
            <small class="rg-audio-note" id="rgAudioNote" hidden></small>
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
      const curEd = edMeta();
      if (!a || !curEd) return;
      const rect = bar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const dur = (Number.isFinite(a.duration) && a.duration > 0) ? a.duration : curEd.duration;
      playAllMode = true;
      stopAtSec = null;
      a.currentTime = ratio * dur;
      a.play().catch(() => {});
      updatePlayerUI();
    });

    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    document.body.appendChild(modal);
    renderEditionContent();
    window.addEventListener('mutalesye:langchange', () => {
      if (modal) renderEditionContent();
    });
    return modal;
  }

  function open(edition = null) {
    buildModal();
    if (edition && (EDITIONS_META[edition] || edition === 'dice')) switchEdition(edition);
    preOpenFocus = document.activeElement;
    modal.hidden = false;
    updatePlayerUI();
    const first = modal.querySelector('#rgPlayAll:not([hidden]), .rg-tab.is-active, #rgCloseBtn');
    if (first) first.focus({ preventScroll: true });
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
    open();
  }, true);

  document.addEventListener('keydown', e => {
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }
  });

  window.MutalesyeRulesGuide = { open, close, stopVoiceover };
})();
