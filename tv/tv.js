/* Android TV Remote Control & Spatial D-pad Navigation for Муталесье */
(() => {
  'use strict';

  const isRulesPage = !!document.getElementById('article') && !document.getElementById('table');
  document.documentElement.classList.add('tv-mode');
  if (window.AndroidTV) {
    document.documentElement.classList.add('android-tv-native');
  }
  // Register Samsung Tizen TV remote keys & keep screen awake if running as a Tizen Web App (.wgt)
  if (window.tizen) {
    document.documentElement.classList.add('tizen-tv-native');
    try {
      window.tizen.power?.request('SCREEN', 'SCREEN_NORMAL');
    } catch {}
    if (window.tizen.tvinputdevice) {
      try {
        window.tizen.tvinputdevice.registerKeyBatch([
          'ColorF0Red', 'ColorF1Green', 'ColorF2Yellow', 'ColorF3Blue',
          'ChannelUp', 'ChannelDown', 'Info', '0', '1', '2', '3', '4', '5', '6'
        ]);
      } catch {}
    }
  }
  if (isRulesPage) {
    document.documentElement.classList.add('tv-rules-page');
  }

  // Track visual focus class alongside native focus
  let lastFocused = null;
  function markFocus(el) {
    if (lastFocused && lastFocused !== el) {
      lastFocused.classList.remove('tv-focus');
    }
    lastFocused = el || null;
    if (el && el.classList) {
      el.classList.add('tv-focus');
    }
    updateHintBar();
  }

  document.addEventListener('focusin', e => {
    markFocus(e.target);
    if (e.target && e.target.scrollIntoView && !e.target.classList.contains('forest-board') && !e.target.closest('#lobby')) {
      try {
        e.target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      } catch {}
    }
  });

  // Visibility & focusability helpers
  const FOCUSABLE_SELECTOR = [
    'button:not([disabled]):not([hidden])',
    'a[href]:not([hidden])',
    'input:not([disabled]):not([type="hidden"]):not([hidden])',
    'select:not([disabled]):not([hidden])',
    'summary:not([hidden])',
    '[tabindex]:not([tabindex="-1"]):not([hidden])'
  ].join(',');

  function isVisible(el) {
    if (!el || el.hidden) return false;
    if (el.closest('[hidden]')) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.pointerEvents === 'none') {
      return false;
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 2 && rect.height > 2;
  }

  function getFocusable(root) {
    return Array.from(root.querySelectorAll(FOCUSABLE_SELECTOR)).filter(el => {
      if (el.id === 'fullBtn') return false;
      if (el.classList.contains('forest-board')) return false;
      return isVisible(el);
    });
  }

  function focusEl(el) {
    if (!el || !isVisible(el)) return false;
    el.focus({ preventScroll: false });
    markFocus(el);
    window.ForestAudio?.ui('move');
    return true;
  }

  // 2D Spatial Navigation inside a container
  function moveSpatial(root, direction, current) {
    const candidates = getFocusable(root);
    if (!candidates.length) return false;
    if (!current || !candidates.includes(current)) {
      return focusEl(candidates[0]);
    }

    const r = current.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;

    let best = null;
    let bestScore = Infinity;

    for (const el of candidates) {
      if (el === current) continue;
      const b = el.getBoundingClientRect();
      const bx = b.left + b.width / 2;
      const by = b.top + b.height / 2;
      const dx = bx - cx;
      const dy = by - cy;

      let primary = 0;
      let cross = 0;
      if (direction === 'ArrowUp') {
        if (dy >= -4) continue;
        primary = -dy;
        cross = Math.abs(dx);
      } else if (direction === 'ArrowDown') {
        if (dy <= 4) continue;
        primary = dy;
        cross = Math.abs(dx);
      } else if (direction === 'ArrowLeft') {
        if (dx >= -4) continue;
        primary = -dx;
        cross = Math.abs(dy);
      } else if (direction === 'ArrowRight') {
        if (dx <= 4) continue;
        primary = dx;
        cross = Math.abs(dy);
      }

      // Favor elements aligned along the travel axis
      const score = primary + cross * 2.4;
      if (score < bestScore) {
        bestScore = score;
        best = el;
      }
    }

    if (best) return focusEl(best);

    // Fallback: wrap linearly on Left/Right or Up/Down if nothing strictly in cone
    const idx = candidates.indexOf(current);
    if (direction === 'ArrowRight' || direction === 'ArrowDown') {
      return focusEl(candidates[(idx + 1) % candidates.length]);
    }
    if (direction === 'ArrowLeft' || direction === 'ArrowUp') {
      return focusEl(candidates[(idx - 1 + candidates.length) % candidates.length]);
    }
    return false;
  }

  // =========================================================================
  // Rules Page (iframe) TV Navigation
  // =========================================================================
  if (isRulesPage) {
    document.addEventListener('keydown', e => {
      const key = normalizeKey(e);
      if (key === 'Back') {
        e.preventDefault();
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: 'tv-close-rules' }, '*');
        } else {
          window.history.back();
        }
        return;
      }
      const article = document.getElementById('article');
      if (key === 'ArrowDown' && document.activeElement === article) {
        e.preventDefault();
        window.scrollBy({ top: 180, behavior: 'smooth' });
        return;
      }
      if (key === 'ArrowUp' && document.activeElement === article) {
        e.preventDefault();
        window.scrollBy({ top: -180, behavior: 'smooth' });
        return;
      }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) {
        e.preventDefault();
        moveSpatial(document.body, key, document.activeElement);
      }
    });
    return;
  }

  // =========================================================================
  // Main Game Page (index.html) TV Engine
  // =========================================================================
  const lobby = document.getElementById('lobby');
  const table = document.getElementById('table');
  const dialog = document.getElementById('dialog');
  const boardHost = document.getElementById('board');

  function getBoardEl() {
    return boardHost ? boardHost.querySelector('.forest-board') : null;
  }

  function isPlaying() {
    return table && !table.hidden;
  }

  function isDialogOpen() {
    return !!(dialog && dialog.open);
  }

  function isBoardFocused() {
    const b = getBoardEl();
    return !!(b && document.activeElement === b);
  }

  // ---- Bottom Remote Hint Bar ----
  const hintBar = document.createElement('div');
  hintBar.id = 'tvHintBar';
  hintBar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(hintBar);

  function setHints(pairs) {
    hintBar.innerHTML = pairs
      .map(([k, label]) => `<span class="tv-hint-item"><kbd>${k}</kbd> ${label}</span>`)
      .join('');
  }

  const tvT = (k, fb) => {
    if (window.MutalesyeI18n) {
      const v = window.MutalesyeI18n.t('tv.' + k);
      if (v !== 'tv.' + k) return v;
    }
    return fb;
  };

  function updateHintBar() {
    const rgModal = document.getElementById('rulesGuideModal');
    const diceModal = document.getElementById('dice3dModal');
    if ((rgModal && !rgModal.hidden) || (diceModal && !diceModal.hidden)) {
      setHints([
        ['▲▼◄►', tvT('hChooseBtn', 'Выбор кнопки')],
        ['OK', tvT('hConfirm', 'Подтвердить')],
        [tvT('hBackKey', '◀ Назад'), tvT('hCloseWin', 'Закрыть окно')]
      ]);
      return;
    }
    if (rulesOverlay && !rulesOverlay.hidden) {
      setHints([
        ['▲▼◄►', tvT('hNavScroll', 'Навигация / прокрутка')],
        ['OK', tvT('hOpen', 'Открыть')],
        [tvT('hBackKey', '◀ Назад'), tvT('hBackGame', 'Вернуться в игру')]
      ]);
      return;
    }
    if (isDialogOpen()) {
      setHints([
        ['▲▼◄►', tvT('hChooseBtn', 'Выбор кнопки')],
        ['OK', tvT('hConfirm', 'Подтвердить')],
        [tvT('hBackKey', '◀ Назад'), tvT('hCloseWin', 'Закрыть окно')]
      ]);
      return;
    }
    if (!isPlaying()) {
      setHints([
        ['▲▼◄►', tvT('hChoose', 'Выбор')],
        ['OK', tvT('hPress', 'Нажать')],
        [tvT('hBackKey', '◀ Назад'), tvT('hExit', 'Выход')]
      ]);
      return;
    }
    if (isBoardFocused()) {
      setHints([
        ['▲▼◄►', tvT('hCursor', 'Курсор по лесу')],
        [tvT('hOkCell', 'OK на клетку'), tvT('hMoveInspect', 'Ход / Осмотр')],
        [tvT('hOkHero', 'OK на своего героя'), tvT('hHeroMenu', 'Сменить героя и Меню')],
        [tvT('hBackKey', '◀ Назад'), tvT('hLeftPanel', 'Панель слева')]
      ]);
    } else {
      setHints([
        ['▲▼◄►', tvT('hHeroBtn', 'Выбор героя / кнопки')],
        ['OK', tvT('hApply', 'Применить')],
        [tvT('hBackKey', '◀ Назад'), tvT('hBackMap', 'Вернуться на карту')]
      ]);
    }
  }

  // ---- In-App Rules & Atlas Overlay ----
  const rulesOverlay = document.createElement('div');
  rulesOverlay.id = 'tvRulesOverlay';
  rulesOverlay.hidden = true;
  rulesOverlay.innerHTML = `
    <div id="tvRulesHeader">
      <strong id="tvRulesTitle">${tvT('rulesHeader', 'Муталесье · Правила и Атлас')}</strong>
      <button type="button" id="tvRulesClose">${tvT('rulesBack', '◀ Вернуться в игру')}</button>
    </div>
    <iframe id="tvRulesFrame" title="Rules & Atlas"></iframe>
  `;
  document.body.appendChild(rulesOverlay);

  window.addEventListener('mutalesye:langchange', () => {
    const rt = document.getElementById('tvRulesTitle');
    const rc = document.getElementById('tvRulesClose');
    if (rt) rt.textContent = tvT('rulesHeader', 'Муталесье · Правила и Атлас');
    if (rc) rc.textContent = tvT('rulesBack', '◀ Вернуться в игру');
    if (exitDialog) {
      const h2 = exitDialog.querySelector('h2'), p = exitDialog.querySelector('p');
      const c = document.getElementById('tvExitCancel'), y = document.getElementById('tvExitYes');
      if (h2) h2.textContent = tvT('exitTitle', 'Выйти из Муталесья?');
      if (p) p.textContent = tvT('exitDesc', 'Текущие партии автоматически сохраняются на устройстве.');
      if (c) c.textContent = tvT('exitStay', 'Остаться');
      if (y) y.textContent = tvT('exitLeave', 'Выйти');
    }
    updateHintBar();
  });

  const rulesFrame = document.getElementById('tvRulesFrame');
  const rulesCloseBtn = document.getElementById('tvRulesClose');
  let preRulesFocus = null;

  function openRulesOverlay(href) {
    preRulesFocus = document.activeElement;
    rulesFrame.src = href;
    rulesOverlay.hidden = false;
    focusEl(rulesCloseBtn);
    updateHintBar();
  }

  function closeRulesOverlay() {
    if (rulesOverlay.hidden) return;
    rulesOverlay.hidden = true;
    rulesFrame.src = 'about:blank';
    if (preRulesFocus && isVisible(preRulesFocus)) {
      focusEl(preRulesFocus);
    } else {
      restorePrimaryFocus();
    }
    updateHintBar();
  }

  rulesCloseBtn.addEventListener('click', closeRulesOverlay);
  window.addEventListener('message', e => {
    if (e.data && e.data.type === 'tv-close-rules') closeRulesOverlay();
  });

  // Intercept any target="_blank" rules.html link on TV
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href*="rules.html"]');
    if (!link) return;
    e.preventDefault();
    openRulesOverlay(link.getAttribute('href'));
  });

  // ---- Focus Restoration Logic ----
  function focusBoard() {
    const b = getBoardEl();
    if (!b || !isPlaying()) return false;
    b.focus({ preventScroll: true });
    markFocus(b);
    return true;
  }

  function focusHudDock() {
    // Prefer primary action if player needs to end turn or choose loot
    const primaryAction = document.querySelector('#actions button.primary');
    if (primaryAction && isVisible(primaryAction)) {
      return focusEl(primaryAction);
    }
    const activeHero = document.querySelector('#heroes button[aria-pressed="true"]') || document.querySelector('#heroes button');
    if (activeHero && isVisible(activeHero)) {
      return focusEl(activeHero);
    }
    const menuBtn = document.getElementById('mapMenu');
    return focusEl(menuBtn);
  }

  function focusDialogPrimary() {
    if (!isDialogOpen()) return false;
    const primary = dialog.querySelector('.dialog-foot button.primary, button.primary');
    if (primary && isVisible(primary)) return focusEl(primary);
    const items = getFocusable(dialog);
    if (items.length) return focusEl(items[0]);
    return false;
  }

  function focusLobbyDefault() {
    const recent = document.querySelector('#recentGames button.recent-game');
    if (recent && isVisible(recent)) return focusEl(recent);
    const startBtn = document.getElementById('startBtn');
    if (startBtn && isVisible(startBtn)) return focusEl(startBtn);
    const items = getFocusable(document.body);
    if (items.length) return focusEl(items[0]);
    return false;
  }

  function restorePrimaryFocus() {
    if (rulesOverlay && !rulesOverlay.hidden) {
      focusEl(rulesCloseBtn);
      return;
    }
    if (isDialogOpen()) {
      focusDialogPrimary();
      return;
    }
    if (isPlaying()) {
      // If a turn action is complete ("Следующий игрок" or "Выбрать груз" or "Итоги партии"), focus that button immediately!
      const primaryAction = document.querySelector('#actions button.primary');
      if (primaryAction && isVisible(primaryAction)) {
        focusEl(primaryAction);
      } else {
        focusBoard();
      }
      return;
    }
    focusLobbyDefault();
  }

  // Observe dialog open/close and lobby <-> table transitions
  const mo = new MutationObserver(() => {
    setTimeout(() => {
      if (isDialogOpen()) {
        if (!dialog.contains(document.activeElement) || document.activeElement?.classList?.contains('x')) {
          focusDialogPrimary();
        }
      } else if (isPlaying()) {
        const active = document.activeElement;
        if (!active || active === document.body || !table.contains(active)) {
          restorePrimaryFocus();
        }
      } else {
        const active = document.activeElement;
        if (!active || active === document.body || (table && table.contains(active))) {
          focusLobbyDefault();
        }
      }
      updateHintBar();
    }, 30);
  });

  mo.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  mo.observe(table, { attributes: true, attributeFilter: ['hidden'] });
  mo.observe(lobby, { attributes: true, attributeFilter: ['hidden'] });

  // After choosing a hero from the HUD dock, return focus to the board automatically
  document.getElementById('heroes')?.addEventListener('click', () => {
    setTimeout(() => {
      if (isPlaying() && !isDialogOpen()) {
        focusBoard();
      }
    }, 60);
  });

  // After clicking primary action ("Следующий игрок" etc.), restore focus nicely
  document.getElementById('actions')?.addEventListener('click', () => {
    setTimeout(() => {
      if (isPlaying() && !isDialogOpen()) {
        restorePrimaryFocus();
      }
    }, 80);
  });

  // ---- Exit Confirmation Dialog for Android TV ----
  let exitDialog = null;
  function showExitConfirm() {
    if (!exitDialog) {
      exitDialog = document.createElement('dialog');
      exitDialog.id = 'tvExitDialog';
      exitDialog.innerHTML = `
        <div class="dialog-body">
          <h2>${tvT('exitTitle', 'Выйти из Муталесья?')}</h2>
          <p>${tvT('exitDesc', 'Текущие партии автоматически сохраняются на устройстве.')}</p>
          <div class="dialog-foot">
            <button type="button" class="secondary" id="tvExitCancel">${tvT('exitStay', 'Остаться')}</button>
            <button type="button" class="primary" id="tvExitYes">${tvT('exitLeave', 'Выйти')}</button>
          </div>
        </div>
      `;
      document.body.appendChild(exitDialog);
      document.getElementById('tvExitCancel').addEventListener('click', () => {
        exitDialog.close();
        focusLobbyDefault();
      });
      document.getElementById('tvExitYes').addEventListener('click', () => {
        if (window.AndroidTV && typeof window.AndroidTV.exitApp === 'function') {
          window.AndroidTV.exitApp();
        } else if (window.tizen && window.tizen.application) {
          try { window.tizen.application.getCurrentApplication().exit(); } catch { exitDialog.close(); }
        } else {
          exitDialog.close();
        }
      });
    }
    if (!exitDialog.open) {
      exitDialog.showModal();
      focusEl(document.getElementById('tvExitCancel'));
    }
  }

  // ---- Normalize TV Remote Keys ----
  function normalizeKey(e) {
    const k = e.key;
    const kc = e.keyCode;
    if (k === 'Escape' || k === 'GoBack' || k === 'BrowserBack' || kc === 4 || kc === 10009 || kc === 461) {
      return 'Back';
    }
    if (k === 'Backspace') {
      const tag = document.activeElement?.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA') return 'Back';
    }
    if (k === 'Enter' || k === 'Select' || k === 'Accept' || kc === 23 || kc === 66) {
      return 'OK';
    }
    if (k === 'ArrowUp' || kc === 19) return 'ArrowUp';
    if (k === 'ArrowDown' || kc === 20) return 'ArrowDown';
    if (k === 'ArrowLeft' || kc === 21) return 'ArrowLeft';
    if (k === 'ArrowRight' || kc === 22) return 'ArrowRight';
    if (k === 'ContextMenu' || kc === 82 || kc === 18 || k === 'F1') return 'Menu';
    if (k === 'Info' || kc === 165 || kc === 457 || k === 'F2') return 'Info';
    if (k === 'ChannelUp' || k === 'PageUp' || kc === 166 || kc === 427) return 'ZoomIn';
    if (k === 'ChannelDown' || k === 'PageDown' || kc === 167 || kc === 428) return 'ZoomOut';
    if (k === 'ColorF0Red' || kc === 183 || kc === 403) return 'Red';
    if (k === 'ColorF1Green' || kc === 184 || kc === 404) return 'Green';
    if (k === 'ColorF2Yellow' || kc === 185 || kc === 405) return 'Yellow';
    if (k === 'ColorF3Blue' || kc === 186 || kc === 406) return 'Blue';
    return k;
  }

  // Global TV Key Handler (capture phase so we manage focus cleanly)
  document.addEventListener('keydown', e => {
    const key = normalizeKey(e);

    // 1. Exit confirmation dialog
    if (exitDialog && exitDialog.open) {
      if (key === 'Back') {
        e.preventDefault();
        exitDialog.close();
        focusLobbyDefault();
      } else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) {
        e.preventDefault();
        moveSpatial(exitDialog, key, document.activeElement);
      }
      return;
    }

    // 1.5 Interactive Rules Guide or 3D Dice Modal
    const diceModal = document.getElementById('dice3dModal');
    if (diceModal && !diceModal.hidden) {
      if (key === 'Back') {
        e.preventDefault();
        window.MutalesyeDice3D?.closeModal();
        restorePrimaryFocus();
      } else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) {
        e.preventDefault();
        moveSpatial(diceModal, key, document.activeElement);
      }
      return;
    }
    const rgModal = document.getElementById('rulesGuideModal');
    if (rgModal && !rgModal.hidden) {
      if (key === 'Back') {
        e.preventDefault();
        window.MutalesyeRulesGuide?.close();
        restorePrimaryFocus();
      } else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) {
        e.preventDefault();
        moveSpatial(rgModal, key, document.activeElement);
      }
      return;
    }

    // 2. Rules overlay
    if (rulesOverlay && !rulesOverlay.hidden) {
      if (key === 'Back') {
        e.preventDefault();
        closeRulesOverlay();
      } else if (key === 'ArrowDown') {
        e.preventDefault();
        try { rulesFrame.contentWindow.scrollBy({ top: 200, behavior: 'smooth' }); } catch {}
      } else if (key === 'ArrowUp') {
        e.preventDefault();
        try { rulesFrame.contentWindow.scrollBy({ top: -200, behavior: 'smooth' }); } catch {}
      }
      return;
    }

    // 3. Game modal dialog
    if (isDialogOpen()) {
      if (key === 'Back') {
        e.preventDefault();
        dialog.close();
        restorePrimaryFocus();
        return;
      }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) {
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' && (key === 'ArrowLeft' || key === 'ArrowRight')) return;
        e.preventDefault();
        moveSpatial(dialog, key, document.activeElement);
        return;
      }
      return;
    }

    // 4. Lobby screen
    if (!isPlaying()) {
      if (key === 'Back') {
        e.preventDefault();
        showExitConfirm();
        return;
      }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) {
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' && (key === 'ArrowLeft' || key === 'ArrowRight')) return;
        if (tag === 'SELECT' && (key === 'ArrowUp' || key === 'ArrowDown')) return;
        e.preventDefault();
        moveSpatial(document.body, key, document.activeElement);
        return;
      }
      return;
    }

    // 5. Playing on Game Table (#table)
    // Global table shortcuts (work in both Board and HUD focus)
    if (key === 'Menu' || key === 'Red') {
      e.preventDefault();
      document.getElementById('mapMenu')?.click();
      return;
    }
    if (key === 'Info' || key === 'Yellow') {
      e.preventDefault();
      document.getElementById('moreActions')?.click();
      return;
    }
    if (key === 'Blue') {
      e.preventDefault();
      document.getElementById('scoreBtn')?.click();
      return;
    }
    if (key === 'Green') {
      e.preventDefault();
      const fitBtn = document.getElementById('fit');
      const followBtn = document.getElementById('follow');
      if (fitBtn?.getAttribute('aria-pressed') === 'true') followBtn?.click();
      else fitBtn?.click();
      return;
    }
    if (key === 'ZoomIn') {
      e.preventDefault();
      document.getElementById('larger')?.click();
      return;
    }
    if (key === 'ZoomOut') {
      e.preventDefault();
      document.getElementById('smaller')?.click();
      return;
    }
    // Number keys 1..6 quickly select hero
    if (/^[1-6]$/.test(key)) {
      const heroBtns = document.querySelectorAll('#heroes button');
      const target = heroBtns[Number(key) - 1];
      if (target) {
        e.preventDefault();
        target.click();
      }
      return;
    }

    // Toggle between Board and HUD Dock via Back button
    if (key === 'Back') {
      e.preventDefault();
      if (isBoardFocused()) {
        focusHudDock();
      } else {
        focusBoard();
      }
      return;
    }

    // When HUD is focused, navigate HUD controls spatially
    if (!isBoardFocused()) {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) {
        e.preventDefault();
        moveSpatial(table, key, document.activeElement);
        return;
      }
    }
    // When Board is focused, let board.js handle ArrowUp/Down/Left/Right & Enter!
  }, true);

  // Hook for Android native Back key (called from MainActivity.java)
  window.__tvHandleBack = () => {
    const evt = new KeyboardEvent('keydown', { key: 'GoBack', keyCode: 4, bubbles: true, cancelable: true });
    document.dispatchEvent(evt);
    return true;
  };

  // Initial focus when page loads (never mutate CSS zoom on TV GPU layers)
  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      focusLobbyDefault();
      updateHintBar();
    }, 80);
  });
  setTimeout(() => {
    if (!document.activeElement || document.activeElement === document.body) {
      focusLobbyDefault();
    }
    updateHintBar();
  }, 160);
})();
