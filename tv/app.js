(() => {
  'use strict';
  const data = window.MUTALESYE_DATA, game = window.ForestGame;
  const $ = id => document.getElementById(id);
  const cards = new Map(data.tiles.map(c => [c.id, c]));
  const figure = (role, skinId = null) => {
    const sk = window.MutalesyeSkins?.getSkin(role, skinId);
    return sk ? sk.sprite : ('assets/figures/' + role + '.webp');
  };
  function heroSkin(hero) {
    if (!hero) return { sprite: 'assets/figures/pig.webp', filter: '', aura: null };
    const sk = window.MutalesyeSkins?.getSkin(hero.role, hero.skinId || null);
    return sk || { sprite: 'assets/figures/' + hero.role + '.webp', filter: '', aura: null };
  }
  function applyEquippedSkins(st) {
    if (!st || !window.MutalesyeSkins) return;
    const isOnline = window.MutalesyeOnline?.isActive();
    const mySeat = isOnline ? window.MutalesyeOnline.getMySeat() : -1;
    st.players.forEach((pl, idx) => {
      if (isOnline && idx !== mySeat) return;
      pl.heroes.forEach(h => {
        h.skinId = window.MutalesyeSkins.getEquippedId(h.role);
      });
    });
  }
  const saves = window.ForestSaves;
  const dialog = $('dialog'), body = $('dialogBody');
  const T = (key, params, fallback) => {
    if (window.MutalesyeI18n) {
      const val = window.MutalesyeI18n.t(key, params);
      if (val !== key) return val;
    }
    if (!params) return fallback || key;
    return (fallback || key).replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? String(params[k]) : '{' + k + '}'));
  };
  const cardName = card => (window.MutalesyeCardsI18n ? window.MutalesyeCardsI18n.cardTitle(card) : (card?.title || ''));
  const heroLabel = h => (game.roleNames[h?.role] || h?.name || '');

  let state = null, board = null, heroIndex = 0, mode = 'move', count = 2, gridToTile = [];
  let names = Array.from({ length: 8 }, (_, i) => T('squadN', { n: i + 1 }, 'Отряд ' + (i + 1)));
  let customNames = Array(8).fill(false);
  let activeSlot = null, partyName = '', storeAvailable = true;
  $('sessionName').value = saves.defaultName();

  function currentSeason() {
    if (board && typeof board.getSeason === 'function') return board.getSeason();
    const s = localStorage.getItem('mutalesye.season') || 'winter';
    return s === 'summer' ? 'summer' : 'winter';
  }
  function seasonImg(url) {
    if (!url || currentSeason() !== 'winter') return url;
    return String(url)
      .replace(/^assets\/tiles\//, 'assets/tiles-winter/')
      .replace(/^assets\/camps\//, 'assets/camps-winter/')
      .replace(/^assets\/terrain\/canopy\.webp$/, 'assets/terrain/canopy-winter.webp')
      .replace(/^assets\/cover-hero\.jpg$/, 'assets/cover-hero-winter.jpg');
  }
  function syncSeasonClass() {
    document.body.classList.toggle('season-winter', currentSeason() === 'winter');
    const sb = document.getElementById('seasonNavBtn');
    if (sb) {
      const l = window.MutalesyeI18n?.lang || 'ru';
      const wMap = { ru: '❄️ Зима', en: '❄️ Winter', es: '❄️ Invierno', de: '❄️ Winter', fr: '❄️ Hiver', pt: '❄️ Inverno', zh: '❄️ 冰雪', ja: '❄️ 冬' };
      const sMap = { ru: '🌲 Лето', en: '🌲 Summer', es: '🌲 Verano', de: '🌲 Sommer', fr: '🌲 Été', pt: '🌲 Verão', zh: '🌲 夏日', ja: '🌲 夏' };
      sb.textContent = currentSeason() === 'winter' ? (wMap[l] || wMap.en) : (sMap[l] || sMap.en);
    }
  }
  function toggleGlobalSeason() {
    const next = currentSeason() === 'winter' ? 'summer' : 'winter';
    if (board && typeof board.setSeason === 'function') {
      board.setSeason(next);
    } else {
      try { localStorage.setItem('mutalesye.season', next); } catch {}
      window.dispatchEvent(new CustomEvent('mutalesye:seasonchange', { detail: next }));
    }
  }
  syncSeasonClass();
  {
    const nav = document.querySelector('.mast nav');
    if (nav && !document.getElementById('seasonNavBtn')) {
      const sBtn = document.createElement('button');
      sBtn.type = 'button';
      sBtn.id = 'seasonNavBtn';
      sBtn.className = 'navbtn';
      sBtn.onclick = toggleGlobalSeason;
      nav.prepend(sBtn);
      syncSeasonClass();
    }
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function button(label, cls, fn) {
    const b = el('button', cls, label);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }
  function art(url, alt = '') {
    const node = el('img'); node.src = url; node.alt = alt; node.draggable = false;
    return node;
  }
  function dialogBanner(eyebrowText, titleText, subtitleText = '') {
    const banner = el('div', 'dialog-art-banner');
    const copy = el('div', 'dialog-art-copy');
    if (eyebrowText) copy.append(el('span', 'eyebrow', eyebrowText));
    if (titleText) copy.append(el('h2', '', titleText));
    if (subtitleText) copy.append(el('p', 'dialog-art-sub', subtitleText));
    banner.append(copy);
    return banner;
  }
  function cargoName(value) {
    if (value === 'herb') return T('herbBag', null, 'Мешочек с травами');
    if (value === 3) return T('forestHeart', null, 'Сердце Леса');
    return value === 2 ? T('crystal2', null, '2 кристалла') : T('crystal1', null, '1 кристалл');
  }

  const skillTip = $('skillTip'), skillNotice = $('skillNotice');
  let noticeTimer, tipTimer;
  function skillRow(role, description) {
    const row = el('div', 'skill-row'), copy = el('div');
    copy.append(el('strong', '', game.roleNames[role] + ' · ' + game.skillNames[role]), el('span', '', description));
    row.append(art(figure(role)), copy); return row;
  }
  function hideSkillTip() { clearTimeout(tipTimer); skillTip.hidden = true; }
  function showSkillTip(role) {
    clearTimeout(tipTimer);
    if (window.innerWidth <= 767) { hideSkillTip(); return; }
    if (!role || !state || dialog.open) { hideSkillTip(); return; }
    skillTip.replaceChildren(skillRow(role, game.heroRule(role))); skillTip.hidden = false;
  }
  function deferHideTip() { clearTimeout(tipTimer); tipTimer = setTimeout(hideSkillTip, 160); }
  skillTip.onpointerenter = () => clearTimeout(tipTimer);
  skillTip.onpointerleave = deferHideTip;
  document.addEventListener('pointerdown', e => {
    if (!e.target.closest('#heroes, #skillTip')) hideSkillTip();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hideSkillTip(); });
  function clearSkillNotice() { clearTimeout(noticeTimer); skillNotice.replaceChildren(); }
  function actionFeedback() {
    const notes = [];
    return {
      notes,
      onSkill(role, result, tile) {
        const card = tile && cards.get(tile.cardId);
        const title = card ? cardName(card) : '';
        notes.push({ role, text: result + (title ? ' «' + title + '»' : '') + '.', tileIndex: tile ? tile.index : -1 });
      }
    };
  }

  const SKILL_COLORS = {
    pig: { color: '#ffd86b', icon: '🐷' },
    archer: { color: '#56f0b0', icon: '🏹' },
    engineer: { color: '#6bd8ff', icon: '⚙️' },
    raven: { color: '#b2e8ff', icon: '🪶' },
    woodsman: { color: '#a7f07c', icon: '🌿' },
    hermit: { color: '#ffe9a6', icon: '✨' }
  };
  function skillMeta(role) {
    const base = SKILL_COLORS[role] || { color: '#ffe49c', icon: '✨' };
    return { ...base, badge: T('skillBadges.' + role, null, base.icon) };
  }

  let bannerTimer = null;
  function showTvBanner(icon, title, detail, tone = 'info') {
    let box = document.getElementById('tvEventBanner');
    if (!box) {
      box = el('div', 'tv-event-banner');
      box.id = 'tvEventBanner';
      box.setAttribute('role', 'status');
      box.setAttribute('aria-live', 'polite');
      document.body.appendChild(box);
    }
    clearTimeout(bannerTimer);
    box.className = 'tv-event-banner visible tone-' + tone;
    box.innerHTML = '';
    box.append(el('span', 'tv-banner-icon', icon));
    const txt = el('div', 'tv-banner-copy');
    txt.append(el('strong', '', title));
    if (detail) txt.append(el('span', '', detail));
    box.append(txt);
    bannerTimer = setTimeout(() => box.classList.remove('visible'), 5800);
  }

  function heroAbilityReady(p, h, i) {
    if (!state || state.finished) return null;
    const isActivePlayer = p.id === state.active;
    const tile = state.tiles[h.pos];
    if (h.role === 'hermit' && tile && tile.camp === null) {
      return { ready: true, ...skillMeta('hermit') };
    }
    if (!isActivePlayer || state.acted || h.delay) return null;
    if (h.role === 'archer' && game.shots(state, i).length > 0) {
      return { ready: true, ...skillMeta('archer') };
    }
    if (h.role === 'raven' && !h.cargo && tile && tile.camp === null) {
      const m = game.moves(state, i);
      const canFly = m.some(idx => {
        const dst = state.tiles[idx];
        return dst && Math.max(Math.abs(dst.x - tile.x), Math.abs(dst.y - tile.y)) === 2;
      });
      if (canFly) return { ready: true, ...skillMeta('raven') };
    }
    if ((h.role === 'engineer' || h.role === 'pig') && !h.cargo) {
      const m = game.moves(state, i);
      const hasClosed = m.some(idx => state.tiles[idx] && !state.tiles[idx].revealed);
      if (hasClosed) return { ready: true, ...skillMeta(h.role) };
    }
    if (h.role === 'woodsman' && (h.cargo || game.lootOptions(h, tile).length > 0)) {
      return { ready: true, ...skillMeta('woodsman') };
    }
    return null;
  }

  function buildCardBullets(card, options = {}) {
    const k = card.marking?.kind || card.category || card.kind || 'neutral';
    const v = Number(card.marking?.value) || 1;
    const titleLower = (card.title || '').toLowerCase();
    const isPit = /ям|колод|провал/.test(titleLower);
    const pigAvoided = (options.skills || []).some(n => n.role === 'pig');
    const heroName = state && !options.atlas ? heroLabel(state.players[state.active]?.heroes[heroIndex]) : T('roles.engineer', null, 'Hero');
    const bullets = [];
    if (k === 'trap') {
      if (pigAvoided) {
        bullets.push({ icon: '🐷', tone: 'magic', title: T('bullets.pigAvoidedT'), text: T('bullets.pigAvoidedD') });
      } else {
        bullets.push({ icon: '🕳️', tone: 'warn', title: T(isPit ? 'bullets.pitT' : 'bullets.trapT', { hero: heroName }), text: T('bullets.trapD') });
        bullets.push({ icon: '📜', tone: 'good', title: T('bullets.scrollFreeT'), text: T('bullets.scrollFreeD') });
        bullets.push({ icon: '⏳', tone: 'info', title: T('bullets.restFreeT'), text: T('bullets.restFreeD') });
      }
    } else if (['skip', 'delay', 'confusion'].includes(k)) {
      bullets.push({ icon: '⚠️', tone: 'warn', title: T('bullets.delayT', { hero: heroName }), text: T('bullets.delayD') });
      bullets.push({ icon: '📜', tone: 'good', title: T('bullets.scrollFreeT'), text: T('bullets.scrollFreeD') });
      bullets.push({ icon: '⏳', tone: 'info', title: T('bullets.restFreeT'), text: T('bullets.restFreeD') });
    } else if (k === 'retreat' || k === 'lair') {
      bullets.push({ icon: '🐾', tone: 'warn', title: T('bullets.retreatT'), text: T('bullets.retreatD', { hero: heroName }) });
      bullets.push({ icon: '✅', tone: 'good', title: T('bullets.pathFreeT'), text: T('bullets.pathFreeD') });
    } else if (k === 'treasure') {
      bullets.push({ icon: '💎', tone: 'good', title: T('bullets.treasureT', { v }), text: T('bullets.treasureD') });
      bullets.push({ icon: '🏕️', tone: 'info', title: T('bullets.deliverT'), text: T('bullets.deliverD') });
      bullets.push({ icon: '🧭', tone: 'info', title: T('bullets.cargoLimitT'), text: T('bullets.cargoLimitD') });
    } else if (k === 'special_treasure') {
      bullets.push({ icon: '✨', tone: 'magic', title: T('bullets.heartT'), text: T('bullets.heartD') });
      bullets.push({ icon: '🏕️', tone: 'good', title: T('bullets.deliverT'), text: T('bullets.heartDeliverD') });
    } else if (k === 'source' && game.isHerbBag(card.id)) {
      bullets.push({ icon: '🌿', tone: 'good', title: T('bullets.herbsT', { v }), text: T('bullets.herbsD') });
      bullets.push({ icon: '📜', tone: 'info', title: T('bullets.herbsCampT'), text: T('bullets.herbsCampD') });
    } else if (k === 'source') {
      bullets.push({ icon: '📜', tone: 'good', title: T('bullets.scrollsT', { v }), text: T('bullets.scrollsD') });
      bullets.push({ icon: '⚡', tone: 'info', title: T('bullets.scrollUseT'), text: T('bullets.scrollUseD') });
    } else if (k === 'ally') {
      const id = String(card.id).replace(/\D/g, '');
      const role = ({ 102: 'raven', 103: 'woodsman', 104: 'hermit' })[id] || 'raven';
      bullets.push({ icon: '🤝', tone: 'magic', title: T('bullets.allyT', { role: game.roleNames[role] }), text: T('bullets.allyD') });
      bullets.push({ icon: '✨', tone: 'good', title: T('bullets.allySkillT'), text: game.heroRule(role) });
    } else if (k === 'home') {
      bullets.push({ icon: '🌀', tone: 'magic', title: T('bullets.homeT'), text: T('bullets.homeD') });
      bullets.push({ icon: '🏕️', tone: 'good', title: T('bullets.homeLootT'), text: T('bullets.homeLootD') });
    } else if (k === 'portal' || k === 'cave') {
      bullets.push({ icon: '🌀', tone: 'magic', title: T('bullets.portalT'), text: T('bullets.portalD') });
    } else if (['direction', 'slide', 'launch', 'flight', 'knight'].includes(k)) {
      bullets.push({ icon: '💨', tone: 'magic', title: T('bullets.jumpT'), text: T('bullets.jumpD') });
    } else if (['corruption', 'quake', 'reveal', 'rotate', 'swap', 'lookout'].includes(k)) {
      bullets.push({ icon: '🔭', tone: 'magic', title: T('bullets.scoutT'), text: T('bullets.scoutD', { v: k === 'lookout' ? 2 : 1 }) });
    } else if (['fortress', 'sanctuary', 'shelter'].includes(k)) {
      bullets.push({ icon: '🛡️', tone: 'good', title: T('bullets.safeT'), text: T('bullets.safeD') });
    } else if (k === 'shout') {
      bullets.push({ icon: '🐦', tone: 'info', title: T('bullets.shoutT'), text: T('bullets.shoutD') });
    } else {
      bullets.push({ icon: '🌲', tone: 'info', title: T('bullets.neutralT'), text: T('bullets.neutralD') });
    }
    if (options.atlas) {
      const jokeKey = ['skip', 'delay', 'confusion'].includes(k) ? 'delay'
        : (k === 'lair' ? 'retreat' : (k === 'cave' ? 'portal' : k));
      const joke = T('atlasJokes.' + jokeKey, null, '') || T('atlasJokes.neutral', null, '');
      if (joke && !joke.startsWith('atlasJokes.')) {
        bullets.push({ icon: '🍄', tone: 'magic', title: T('bullets.rangerTipT'), text: joke });
      }
    }
    return bullets;
  }

  function triggerSkillMagic(notes, originGridIndex) {
    if (!notes || !notes.length) return;
    const first = notes[0];
    const targetGrid = first.tileIndex >= 0 && state?.tiles[first.tileIndex] ? toGrid(state.tiles[first.tileIndex]) : -1;
    if (board && typeof board.magicBurst === 'function' && originGridIndex >= 0) {
      board.magicBurst(originGridIndex, first.role, targetGrid);
    }
    window.ForestAudio?.skill(first.role);
    const meta = skillMeta(first.role);
    showTvBanner(meta.icon, T('skillTriggeredTitle', { role: game.roleNames[first.role] || '' }), first.text, 'magic');
    setTimeout(() => {
      const btns = document.querySelectorAll('#heroes button');
      const btn = btns[heroIndex];
      if (btn) { btn.classList.remove('skill-triggered'); void btn.offsetWidth; btn.classList.add('skill-triggered'); }
    }, 40);
  }

  function announceSkills(notes) {
    clearSkillNotice();
    if (!notes.length) return;
    skillNotice.append(...notes.map(n => skillRow(n.role, n.text)));
    noticeTimer = setTimeout(clearSkillNotice, 7000);
  }

  function openDialog(label) {
    hideSkillTip();
    body.replaceChildren();
    dialog.classList.remove('discovery', 'has-banner', 'party-menu-dlg');
    dialog.setAttribute('aria-label', label);
    if (!dialog.open) dialog.showModal();
  }
  let cardSpeakTimer = 0;
  function dismiss() {
    clearTimeout(cardSpeakTimer);
    window.ForestAudio?.stopSpeech?.();
    if (dialog.open) dialog.close();
  }
  dialog.querySelector('.x').onclick = dismiss;
  dialog.addEventListener('click', e => { if (e.target === dialog) dismiss(); });
  function foot(...buttons) {
    const row = el('div', 'dialog-foot'); row.append(...buttons); body.append(row);
  }
  function save() {
    if (window.MutalesyeOnline?.isActive() && window.MutalesyeOnline.getRole() === 'guest') return true;
    try { activeSlot = saves.write('live', partyName, state, heroIndex, activeSlot); storeAvailable = true; return true; }
    catch { storeAvailable = false; return false; }
  }
  let botTimer = null;
  function cancelBotTurn() {
    if (botTimer) { clearTimeout(botTimer); botTimer = null; }
  }
  function myTurn() {
    if (window.MutalesyeBot?.isCurrentTurnBot?.(state)) return false;
    return !window.MutalesyeOnline?.isActive() || window.MutalesyeOnline.isMyTurn(state);
  }
  function scheduleBotTurn() {
    if (!state || state.finished || $('table').hidden) return;
    if (!window.MutalesyeBot?.isCurrentTurnBot?.(state)) return;
    if (botTimer) return;
    const activePl = state.players[state.active];
    if (activePl) $('event').textContent = window.MutalesyeBot.t('thinking', { name: activePl.name });
    botTimer = setTimeout(() => {
      botTimer = null;
      runBotStep();
    }, state.acted ? 780 : 620);
  }
  function runBotStep() {
    if (!state || state.finished || $('table').hidden) return;
    if (!window.MutalesyeBot?.isCurrentTurnBot?.(state)) return;
    const level = window.MutalesyeBot.getBotLevel(state);
    const act = window.MutalesyeBot.chooseAction(state, level);
    const p = state.players[state.active];
    if (!act || act.type === 'endTurn' || act.type === 'pass') {
      if (game.endTurn(state)) {
        window.ForestAudio?.turnChime?.();
        heroIndex = 0; mode = 'move'; save(); render();
        if (state.finished) showWinners();
        else if (!window.MutalesyeBot.isCurrentTurnBot(state)) board?.focusHero?.(true);
      }
      return;
    }
    if (act.type === 'take' || act.type === 'takeNow') {
      const h = p.heroes[act.heroIndex];
      const feedback = actionFeedback();
      if (game.take(state, act.heroIndex, act.item, feedback)) {
        heroIndex = act.heroIndex;
        const gIdx = toGrid(state.tiles[h.pos]);
        if (act.item === 'crystal' || act.item === 'heart') board?.flyCrystal?.(gIdx, gIdx, act.item === 'heart');
        save(); render();
      } else {
        game.leaveLoot(state, act.heroIndex);
        save(); render();
      }
      return;
    }
    if (act.type === 'leaveLoot') {
      game.leaveLoot(state, act.heroIndex);
      save(); render();
      return;
    }
    if (act.type === 'equipScroll') {
      game.equipScroll(state, act.heroIndex);
      save(); render();
      return;
    }
    if (act.type === 'rest') {
      const hadScroll = !!(p.heroes[act.heroIndex]?.scroll);
      if (game.rest(state, act.heroIndex)) {
        if (hadScroll) window.MutalesyeVictory?.recordEvent?.(state, state.active, 'scrolls');
        heroIndex = act.heroIndex;
        window.MutalesyeHud?.pushLog?.({ actor: p.name, color: p.color, text: state.lastEvent, grid: toGrid(state.tiles[p.heroes[act.heroIndex].pos]) });
        save(); render();
      }
      return;
    }
    if (act.type === 'shoot') {
      const feedback = actionFeedback();
      heroIndex = act.heroIndex;
      const fromG = toGrid(state.tiles[p.heroes[act.heroIndex].pos]);
      const toG = toGrid(state.tiles[act.target]);
      if (game.shoot(state, act.heroIndex, act.target, feedback)) {
        window.MutalesyeVictory?.recordEvent?.(state, state.active, 'shots');
        window.ForestAudio?.shoot();
        board?.shootArrow?.(fromG, toG);
        board?.panToCell?.(toG, true);
        window.MutalesyeHud?.pushLog?.({ actor: p.name, color: p.color, text: state.lastEvent, grid: toG });
        window.MutalesyeHud?.showReplayToast?.({ actor: p.name, title: '🏹 ' + T('actShoot'), text: state.lastEvent, grid: toG });
        save(); render();
      }
      return;
    }
    if (act.type === 'move') {
      heroIndex = act.heroIndex;
      const h = p.heroes[act.heroIndex];
      const tile = state.tiles[act.target];
      const hidden = !tile.revealed;
      const startG = toGrid(state.tiles[h.pos]);
      const prevScore = p.score, prevScrolls = p.scrolls, wasDelay = h.delay;
      const isFlight = h.role === 'raven' && Math.max(Math.abs(tile.x - state.tiles[h.pos].x), Math.abs(tile.y - state.tiles[h.pos].y)) === 2;
      const arrival = ForestScenes.effect(tile);
      const feedback = actionFeedback();
      if (game.move(state, act.heroIndex, act.target, feedback)) {
        if (hidden && tile.revealed) window.MutalesyeVictory?.recordEvent?.(state, state.active, 'opened');
        if (!wasDelay && h.delay) window.MutalesyeVictory?.recordEvent?.(state, state.active, 'traps');
        const dstG = toGrid(state.tiles[h.pos]);
        window.ForestAudio?.step(isFlight);
        if (h.pos === tile.index) board?.queueStep?.(startG, toGrid(tile), isFlight);
        board?.arrival?.(toGrid(tile), feedback.notes.some(n => n.role === 'pig') ? 'trail' : arrival);
        board?.panToCell?.(dstG, true);
        if (p.score > prevScore) board?.flyCrystal?.(startG, dstG, false);
        if (p.score > prevScore || p.scrolls > prevScrolls) window.ForestAudio?.deliver(p.score);
        if (feedback.notes.length) triggerSkillMagic(feedback.notes, dstG);
        const card = tile.cardId ? cards.get(tile.cardId) : null;
        const cTitle = card ? cardName(card) : '';
        window.MutalesyeHud?.pushLog?.({ actor: p.name, color: p.color, text: (hidden && cTitle ? cTitle + ' — ' : '') + state.lastEvent, grid: dstG });
        if (hidden && card) {
          window.ForestAudio?.card(tile.kind, feedback.notes.some(n => n.role === 'pig'));
          window.MutalesyeHud?.showReplayToast?.({ actor: p.name, title: cTitle, text: state.lastEvent, image: seasonImg(card.image), grid: dstG });
        }
        save(); render();
      } else {
        game.endTurn(state);
        save(); render();
      }
    }
  }
  function syncOnline(fx = null) {
    if (window.MutalesyeOnline?.isActive() && state) {
      window.MutalesyeOnline.pushState(state, heroIndex, fx);
    }
  }
  function canLeaveUnsaved() {
    return !state || storeAvailable || save() || window.confirm(T('unsavedConfirm'));
  }
  window.addEventListener('beforeunload', e => { if (state && !storeAvailable) { e.preventDefault(); e.returnValue = ''; } });

  function openRecord(id) {
    if (!canLeaveUnsaved()) return;
    const slot = saves.read(id); if (!slot) { showLibrary(T('saveUnavailable')); return; }
    dismiss(); state = slot.state; activeSlot = slot.kind === 'live' ? slot : null;
    partyName = slot.kind === 'legacy' ? saves.defaultName() : slot.label;
    heroIndex = state.pickupHero ?? Math.min(Math.max(0, Number(slot.hero) || 0), state.players[state.active].heroes.length - 1); mode = 'move';
    const upgraded = game.upgradeCargo(state);
    if (slot.kind !== 'live' || upgraded) save();
    showGame(); if (state.finished) showWinners();
  }
  function recordType(rec) {
    return rec.kind === 'point' ? T('recPoint') : rec.kind === 'legacy' ? T('recLegacy') : T('recLive');
  }
  function rosterText(rec) {
    const players = rec.state.players;
    return T('playersCount', { n: players.length }) + ' · ' + players.map(p => p.name).join(', ');
  }
  function saveInfo(rec) {
    const info = el('div', 'save-info'), s = rec.state;
    info.append(
      el('strong', '', rec.label),
      el('span', 'save-roster', rosterText(rec)),
      el('small', '', recordType(rec) + (rec.time ? ' · ' + saves.dateText(rec.time) : '')),
      el('small', '', T('roundN', { n: s.round }) + ' · ' + (s.finished ? T('finishedLabel') : T('turnOf', { name: s.players[s.active].name })) + (rec.id === activeSlot?.id ? ' · ' + T('openedNow') : ''))
    );
    return info;
  }

  function showLibrary(note = '') {
    openDialog(T('saves'));
    dialog.classList.add('has-banner');
    body.append(dialogBanner(T('title'), T('saves')));
    if (note) body.append(el('p', 'guidance', note));
    const entries = saves.list();
    const list = el('div', 'savelist');
    const search = el('input'); search.type = 'search'; search.placeholder = T('findPlaceholder');
    const label = el('label', 'session-label', T('findMatch')); label.append(search);
    if (entries.length) body.append(label);
    function showMatches() {
      const norm = value => value.toLocaleLowerCase().replace(/ё/g, 'е');
      const words = norm(search.value).trim().split(/\s+/).filter(Boolean);
      const matches = entries.filter(rec => {
        const text = norm([rec.label, rosterText(rec), recordType(rec), rec.time ? saves.dateText(rec.time) : ''].join(' '));
        return words.every(word => text.includes(word));
      });
      list.replaceChildren();
      for (const rec of matches) {
        const row = el('div', 'saverow'); row.append(saveInfo(rec), button(T('open'), 'secondary', () => openRecord(rec.id)));
        if (rec.kind !== 'legacy' && rec.id !== activeSlot?.id) row.append(button(T('delete'), 'textbtn', () => {
          openDialog(T('delConfirmTitle')); body.append(el('h2', '', T('delConfirmTitle')), el('p', '', rec.label));
          foot(button(T('back'), 'secondary', () => showLibrary()), button(T('delete'), 'primary', () => {
            try { saves.remove(rec.id); showResume(); showLibrary(); } catch { showLibrary(T('delBlocked')); }
          }));
        }));
        list.append(row);
      }
      if (!matches.length) list.append(el('p', 'notice', entries.length ? T('noMatches') : T('noSavesYet')));
    }
    search.oninput = showMatches; showMatches(); body.append(list); foot(button(T('close'), 'secondary', dismiss));
  }

  function checkpoint() {
    openDialog(T('saveMoveTitle')); body.append(el('h2', '', T('saveMoveTitle')));
    const label = el('label', 'session-label', T('saveNameLabel')), input = el('input'); input.maxLength = 80;
    input.value = (partyName + ' · ' + T('roundN', { n: state.round })).slice(0, 80); label.append(input); body.append(label);
    const msg = el('p', 'notice', T('saveCopyNote')); body.append(msg);
    const commit = () => {
      try { saves.write('point', input.value, state, heroIndex); showLibrary(T('saveCopyDone')); }
      catch { msg.textContent = T('saveCopyErr'); }
    };
    foot(button(T('back'), 'secondary', dismiss), button(T('saveCopyBtn'), 'primary', commit));
    input.addEventListener('keydown', e => { if (e.key === 'Enter') commit(); }); input.focus(); input.select();
  }
  $('libraryBtn').onclick = () => showLibrary();

  function fullScreen() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {
      openDialog(T('fullScreenTitle')); body.append(el('h2', '', T('fullScreenTitle')), el('p', '', T('fullScreenHint'))); foot(button(T('ok'), 'primary', dismiss));
    });
  }
  $('fullBtn').hidden = !document.fullscreenEnabled;
  $('fullBtn').onclick = fullScreen;

  function bookLink(label, route, cls = 'book-detail') {
    const a = el('a', cls, label); a.href = 'rules.html#' + route; a.target = '_blank'; a.rel = 'noopener';
    return a;
  }

  function showCard(card, options = {}) {
    const atlas = !!options.atlas;
    const titleStr = cardName(card);
    openDialog(titleStr);
    dialog.classList.toggle('discovery', !!options.reveal);
    const fig = el('figure', 'card-figure'), cap = el('figcaption');
    fig.append(art(seasonImg(card.image), titleStr));
    const order = data.tiles.indexOf(card);
    const total = data.tiles.length;
    cap.append(el('div', 'eyebrow', atlas ? T('atlasCounter', { n: order + 1, total }) : options.reveal ? T('newDiscovery') : T('openTile')));
    cap.append(el('h2', '', titleStr));
    for (const note of options.skills || []) cap.append(skillRow(note.role, note.text));
    const taleText = ForestScenes.line(card);
    if (taleText) cap.append(el('p', 'card-tale', taleText));
    const builtBullets = buildCardBullets(card, options);
    const bulletList = el('ul', 'tv-card-bullets');
    for (const b of builtBullets) {
      const li = el('li', 'tv-bullet tone-' + b.tone);
      li.append(el('span', 'tv-bullet-icon', b.icon));
      const copy = el('div', 'tv-bullet-copy');
      copy.append(el('strong', '', b.title), el('span', '', b.text));
      li.append(copy);
      bulletList.append(li);
    }
    cap.append(bulletList);
    fig.append(cap);
    const cardKind = card.marking?.kind || card.category || card.kind || 'neutral';
    const isUniqueEffectCard = cardKind !== 'neutral';
    const speechSummary = builtBullets.length ? (builtBullets[0].title + '. ' + builtBullets[0].text) : '';
    const toolsRow = el('div');
    toolsRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:6px 0 4px;';
    toolsRow.append(bookLink(T('detailedRules'), 'card-' + card.id));
    if (speechSummary && 'speechSynthesis' in window) {
      const speakLbls = { ru: '🔊 Озвучить эффект', en: '🔊 Speak effect', es: '🔊 Escuchar efecto', de: '🔊 Effekt vorlesen', fr: '🔊 Lire l’effet', pt: '🔊 Ouvir efeito', zh: '🔊 语音播报效果', ja: '🔊 効果を読み上げ' };
      const spBtn = button(speakLbls[window.MutalesyeI18n?.lang] || speakLbls.ru, 'secondary', () => {
        window.ForestAudio?.speakCard?.(titleStr, speechSummary, true);
      });
      spBtn.style.cssText = 'padding:6px 12px;font-size:0.84rem;min-height:34px;';
      toolsRow.append(spBtn);
    }
    body.append(fig, toolsRow);
    clearTimeout(cardSpeakTimer);
    if (options.reveal && isUniqueEffectCard && speechSummary) {
      cardSpeakTimer = setTimeout(() => {
        if (dialog.open) window.ForestAudio?.speakCard?.(titleStr, speechSummary, false);
      }, 320);
    }
    const openedPrefix = T('eng.openedNew');
    const outcome = options.event ? options.event.replace(openedPrefix, '').trim() : '';
    if (outcome) body.append(el('p', 'guidance', outcome));
    if (atlas) foot(
      button(T('prev'), 'secondary', () => showCard(data.tiles[(order + total - 1) % total], { atlas: true })),
      button(T('next'), 'primary', () => showCard(data.tiles[(order + 1) % total], { atlas: true }))
    );
    else if (options.reveal && state?.pickupHero != null) lootButtons(state.pickupHero);
    else if (state?.pickupHero != null) foot(button(T('chooseLoot'), 'primary', () => chooseLoot(state.pickupHero)));
    else if (options.reveal && state.acted && !state.finished) foot(button(T('toBoard'), 'secondary', dismiss), button(T('nextPlayer'), 'primary', () => { dismiss(); endTurn(); }));
    else foot(button(T('toBoard'), 'primary', dismiss));
  }

  function renderSamples() {
    const samplesEl = $('samples');
    if (!samplesEl) return;
    samplesEl.replaceChildren();
    ['003', '078', '104'].forEach(id => {
      const card = cards.get(id), b = button('', 'sample', () => showCard(card, { atlas: true }));
      b.append(art(seasonImg(card.image), cardName(card)), el('span', '', cardName(card)));
      samplesEl.append(b);
    });
  }
  renderSamples();

  // Funny rotating tips inside Forest Atlas
  let tipIdx = 0;
  let tipTextEl = null;
  function getTips() {
    const arr = T('atlasTips');
    return Array.isArray(arr) && arr.length ? arr : ['🐷 Mutalesye'];
  }
  const albumPanel = document.querySelector('.album.panel');
  if (albumPanel) {
    const tips = getTips();
    tipIdx = Math.floor(Math.random() * tips.length);
    const tipBox = el('div', 'atlas-tip-box');
    tipTextEl = el('p', 'atlas-tip-text', tips[tipIdx]);
    const nextTip = button(T('moreTip'), 'atlas-tip-btn', () => {
      const list = getTips();
      tipIdx = (tipIdx + 1) % list.length;
      tipTextEl.textContent = list[tipIdx];
      window.ForestAudio?.ui('ok');
    });
    tipBox.append(tipTextEl, nextTip);
    albumPanel.append(tipBox);
  }

  function selectCount(n) {
    count = n;
    $('counts').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.n) === n)));
    $('mapSize').value = n >= 7 ? '300' : n === 6 ? '220' : n === 5 ? '200' : '117';
  }
  $('counts').onclick = e => { if (e.target.dataset.n) selectCount(Number(e.target.dataset.n)); };
  $('namesBtn').onclick = () => {
    openDialog(T('playerNames')); body.append(el('h2', '', T('playerNames')));
    const fields = el('div', 'names'), inputs = [];
    for (let i = 0; i < count; i++) {
      const label = el('label', '', T('playerN', { n: i + 1 })), input = el('input');
      input.type = 'text'; input.maxLength = 24; input.value = names[i];
      label.append(input); fields.append(label); inputs.push(input);
    }
    body.append(fields); foot(button(T('save'), 'primary', () => {
      inputs.forEach((input, i) => {
        const val = input.value.trim();
        if (val) { names[i] = val; customNames[i] = true; }
        else { names[i] = T('squadN', { n: i + 1 }); customNames[i] = false; }
      });
      dismiss();
    }));
  };

  function showGame() {
    hideSkillTip(); clearSkillNotice();
    $('lobby').hidden = true; $('table').hidden = false; document.body.classList.add('playing');
    if (!board) board = new ForestBoard($('board'), {
      onCell: chooseCell,
      onHover: () => { hideSkillTip(); },
      getInsets: () => {
        const isMobilePortrait = window.innerWidth <= 767 && window.innerHeight > 500;
        const partyEl = document.querySelector('.party.hud');
        const dockEl = document.querySelector('.field-dock');
        const headEl = document.querySelector('.map-head');
        const ordersEl = document.querySelector('.orders');
        const headBottom = headEl ? headEl.getBoundingClientRect().bottom : 56;
        if (isMobilePortrait) {
          const dockTop = dockEl ? dockEl.getBoundingClientRect().top : (partyEl ? partyEl.getBoundingClientRect().top : window.innerHeight - 180);
          return {
            left: 10, right: 48,
            top: headBottom + 8,
            bottom: Math.max(20, window.innerHeight - dockTop + 10)
          };
        }
        const partyRight = partyEl ? partyEl.getBoundingClientRect().right : 12;
        const ordersTop = ordersEl ? ordersEl.getBoundingClientRect().top : window.innerHeight - 72;
        return {
          left: Math.min(Math.max(12, partyRight + 16), window.innerWidth * 0.34),
          right: window.innerHeight <= 500 ? 52 : 76,
          top: headBottom + 10,
          bottom: Math.max(16, window.innerHeight - ordersTop + 12)
        };
      },
      onViewChange: view => {
        $('fit').setAttribute('aria-pressed', String(view.mode === 'overview'));
        $('follow').setAttribute('aria-pressed', String(view.mode === 'hero'));
      }
    });
    render(); board.focusHero(false); window.scrollTo(0, 0);
    window.MutalesyeGrand?.applyPrefs?.(board);
    window.MutalesyeHud?.clearLog?.();
    if (!window.MutalesyeOnline?.isActive?.()) {
      setTimeout(() => window.MutalesyeHud?.startTutorial?.(false), 650);
    }
  }
  $('smaller').onclick = () => board?.zoomBy(1 / 1.25);
  $('larger').onclick = () => board?.zoomBy(1.25);
  $('fit').onclick = () => board?.resetView();
  $('follow').onclick = () => board?.focusHero();
  if ($('oracleBtn')) {
    $('oracleBtn').onclick = () => {
      if (!state || state.finished || !myTurn() || window.MutalesyeBot?.isCurrentTurnBot?.(state)) return;
      window.MutalesyeGrand?.showOracle?.(state, {
        toGrid, board,
        selectHero: idx => { heroIndex = idx; mode = 'move'; render(); },
        heroLabelFn: heroLabel,
        cardTitleFn: t => (t.cardId && cards.get(t.cardId) ? cardName(cards.get(t.cardId)) : T('openTile'))
      });
    };
  }
  $('startForm').onsubmit = e => {
    e.preventDefault(); dismiss(); cancelBotTurn();
    partyName = $('sessionName').value.trim() || saves.defaultName(); activeSlot = null;
    const rawSeed = ($('forestSeed')?.value || '').trim();
    const botModeVal = $('botMode')?.value || 'off';
    const plNames = names.slice(0, count);
    if (botModeVal !== 'off' && window.MutalesyeBot) {
      const botBase = window.MutalesyeBot.t('botName');
      for (let i = 1; i < plNames.length; i++) {
        if (/^(Отряд|Squad|Escuadrón|Trupp|Équipe|Esquadrão|小队|部隊)\s+\d+$/i.test(plNames[i])) {
          plNames[i] = '🤖 ' + botBase + (plNames.length > 2 ? ' ' + i : '');
        }
      }
    }
    const opts = {
      players: plNames,
      size: Number($('mapSize').value),
      peaceful: !!$('modPeaceful')?.checked,
      maxRounds: $('modBlitz')?.checked ? 10 : null,
      startScroll: !!$('modScroll')?.checked,
      heartBonus3: !!$('modHeart3')?.checked,
      luckyEngineer: !!$('modLuckyEng')?.checked
    };
    if (rawSeed) opts.seed = rawSeed;
    state = game.create(opts, data.tiles);
    if (botModeVal !== 'off') {
      state.bots = Array.from({ length: count - 1 }, (_, i) => i + 1);
      state.botLevel = botModeVal;
    }
    applyEquippedSkins(state);
    heroIndex = 0; mode = 'move'; save(); showGame();
  };

  function startDailyForest(dateKey) {
    dismiss(); cancelBotTurn();
    const today = dateKey || window.MutalesyeProgress?.todayIso?.() || '2026-12-31';
    const pl1 = names[0] || T('squadN', { n: 1 });
    const botNm = '🤖 ' + (window.MutalesyeBot?.t('botName') || 'Лесной Бот');
    partyName = '📅 ' + (window.MutalesyeProgress?.t('dailyBtn') || 'Лес дня') + ' · ' + today;
    activeSlot = null;
    state = game.create({ players: [pl1, botNm], size: 64, seed: 'DAILY-' + today }, data.tiles);
    state.bots = [1];
    state.botLevel = 'tactician';
    state.dailyDate = today;
    applyEquippedSkins(state);
    heroIndex = 0; mode = 'move'; save(); showGame();
  }

  function showResume() {
    const entries = saves.list();
    $('recentPanel').hidden = !entries.length;
    const recent = $('recentGames'); recent.replaceChildren();
    for (const rec of entries.slice(0, 3)) {
      const row = button('', 'recent-game', () => openRecord(rec.id));
      row.append(saveInfo(rec), el('span', 'resume-arrow', '→'));
      row.setAttribute('aria-label', T('open') + ' «' + rec.label + '». ' + rosterText(rec));
      recent.append(row);
    }
  }
  $('allSaves').onclick = () => showLibrary();
  window.addEventListener('storage', e => { if (!$('lobby').hidden && (!e.key || e.key.startsWith('mutalesye.'))) showResume(); });

  function leaveTable() {
    if (!canLeaveUnsaved()) return;
    cancelBotTurn();
    window.MutalesyeProgress?.stopTurnTimer?.();
    document.title = T('title') + ' · ' + T('brand');
    window.MutalesyeHud?.hideAll?.();
    window.MutalesyeGrand?.syncHud?.(null, {});
    if (window.MutalesyeOnline?.isInRoom()) window.MutalesyeOnline.leaveRoom();
    dismiss(); state = null; activeSlot = null; $('sessionName').value = saves.defaultName();
    $('table').hidden = true; $('lobby').hidden = false; document.body.classList.remove('playing');
    if (board && typeof board.pauseLoop === 'function') board.pauseLoop();
    showResume(); window.scrollTo(0, 0);
  }

  $('mapMenu').onclick = () => {
    openDialog(T('partyMenuTitle'));
    dialog.classList.add('has-banner', 'party-menu-dlg');
    const openCount = state.tiles.filter(t => t.camp === null && t.revealed).length;
    body.append(dialogBanner(
      T('roundN', { n: state.round }),
      T('partyMenuTitle'),
      T('partyMenuMeta', { name: partyName, round: state.round, open: openCount, total: state.size })
    ));

    const curLang = window.MutalesyeI18n?.lang || 'ru';
    const secTitles = {
      ru: { play: 'Партия и онлайн', look: 'Атмосфера и экран', sound: 'Звук и озвучка', docs: 'Справка и выход' },
      en: { play: 'Match & Online', look: 'Atmosphere & Display', sound: 'Audio & Voice', docs: 'Rules & Utility' },
      es: { play: 'Partida y Online', look: 'Atmósfera y Pantalla', sound: 'Sonido y Voz', docs: 'Reglas y Salida' },
      de: { play: 'Partie & Online', look: 'Stimmung & Anzeige', sound: 'Ton & Sprache', docs: 'Regeln & Menü' },
      fr: { play: 'Partie & En ligne', look: 'Ambiance & Écran', sound: 'Audio & Voix', docs: 'Règles & Sortie' },
      pt: { play: 'Partida e Online', look: 'Atmosfera e Tela', sound: 'Som e Voz', docs: 'Regras e Saída' },
      zh: { play: '对局与联机', look: '光影与画面', sound: '声音与播报', docs: '规则与退出' },
      ja: { play: '対局とオンライン', look: '演出と表示', sound: 'サウンドと音声', docs: 'ルールと終了' }
    }[curLang] || { play: 'Партия и онлайн', look: 'Атмосфера и экран', sound: 'Звук и озвучка', docs: 'Справка и выход' };

    const layout = el('div', 'pm-layout');
    const makeCard = (heading) => {
      const card = el('section', 'pm-card');
      card.append(el('div', 'pm-card-head', heading));
      return card;
    };

    // ===== BLOCK 1: MATCH & QUICK ACTIONS (Online CTA + 2x2 Grid) =====
    const playCard = makeCard(secTitles.play);
    if (window.MutalesyeOnline?.isActive()) {
      const olBtn = button('🌐 ' + window.MutalesyeOnline.t('roomStatusTitle', { code: window.MutalesyeOnline.getRoomCode() }), 'secondary pm-online-cta', () => {
        dismiss();
        window.MutalesyeOnline.openModal();
      });
      playCard.append(olBtn);
    } else if (window.MutalesyeOnline?.hostSavedMatch && state && state.players.length >= 2) {
      const olBtn = button(window.MutalesyeOnline.t('resumeOnlineMenu'), 'secondary pm-online-cta', () => {
        dismiss();
        window.MutalesyeOnline.hostSavedMatch({ state, heroIndex, partyName }, 0);
      });
      playCard.append(olBtn);
    }
    const quickGrid = el('div', 'pm-grid-2');
    const saveBtn = button('💾 ' + T('saveMoveTitle'), 'primary', checkpoint);
    const savesBtn = button('📂 ' + T('mySaves'), 'secondary pm-chip', () => showLibrary());
    const diceBtn = button('🎲 ' + T('diceBtn'), 'secondary pm-chip', () => {
      dismiss();
      window.MutalesyeDice3D?.openModal();
    });
    const skinsBtn = window.MutalesyeSkins ? button('✨ ' + window.MutalesyeSkins.t('title'), 'secondary pm-chip', () => {
      dismiss();
      window.MutalesyeSkins.openModal();
    }) : null;
    const progBtn = window.MutalesyeProgress ? button('🏅 ' + window.MutalesyeProgress.t('btnRewards'), 'secondary pm-chip', () => {
      dismiss();
      window.MutalesyeProgress.openModal();
    }) : null;
    const timerLabel = () => {
      const s = window.MutalesyeProgress?.getTurnTimerSec?.() || 0;
      const lbl = window.MutalesyeProgress?.t('timerLabel') || '⏱️ Таймер';
      const val = s === 30 ? window.MutalesyeProgress.t('timer30') : s === 60 ? window.MutalesyeProgress.t('timer60') : window.MutalesyeProgress.t('timerOff');
      return `${lbl}: ${val}`;
    };
    const timerBtn = window.MutalesyeProgress ? button(timerLabel(), 'secondary pm-chip', () => {
      const next = window.MutalesyeProgress.cycleTurnTimer();
      timerBtn.textContent = timerLabel();
      timerBtn.classList.toggle('is-on', next > 0);
      if (next > 0 && myTurn() && !state.finished) {
        window.MutalesyeProgress.startTurnTimer(() => { if (myTurn() && !state.finished && state.pickupHero == null) endTurn(); });
      }
    }) : null;
    if (timerBtn) timerBtn.classList.toggle('is-on', (window.MutalesyeProgress?.getTurnTimerSec?.() || 0) > 0);
    quickGrid.append(saveBtn, savesBtn, ...(skinsBtn ? [skinsBtn] : []), diceBtn, ...(progBtn ? [progBtn] : []), ...(timerBtn ? [timerBtn] : []));
    playCard.append(quickGrid);

    // ===== BLOCK 2: ATMOSPHERE & DISPLAY (Compact Interactive Chips 2x2) =====
    const lookCard = makeCard(secTitles.look);
    const lookGrid = el('div', 'pm-grid-2');
    const atmosLabels = {
      ru: { title: 'Освещение', auto: 'Авто', day: 'День', sunset: 'Закат', night: 'Ночь' },
      en: { title: 'Atmosphere', auto: 'Auto', day: 'Day', sunset: 'Sunset', night: 'Night' },
      es: { title: 'Atmósfera', auto: 'Auto', day: 'Día', sunset: 'Atardecer', night: 'Noche' },
      de: { title: 'Stimmung', auto: 'Auto', day: 'Tag', sunset: 'Abend', night: 'Nacht' },
      fr: { title: 'Ambiance', auto: 'Auto', day: 'Jour', sunset: 'Soir', night: 'Nuit' },
      pt: { title: 'Atmosfera', auto: 'Auto', day: 'Dia', sunset: 'Tarde', night: 'Noite' },
      zh: { title: '光影', auto: '自动', day: '白昼', sunset: '黄昏', night: '月夜' },
      ja: { title: '光影', auto: '自動', day: '昼', sunset: '夕暮れ', night: '月夜' }
    };
    const atmosIcon = m => (m === 'night' ? '🌙' : m === 'sunset' ? '🌅' : m === 'day' ? '☀️' : '🌗');
    const atmosLabel = () => {
      const m = board?.getAtmosphereMode?.() || 'auto';
      const dict = atmosLabels[curLang] || atmosLabels.ru;
      return `${atmosIcon(m)} ${dict.title}: ${dict[m] || dict.auto}`;
    };
    const atmosBtn = button(atmosLabel(), 'secondary pm-chip is-on', () => {
      board?.cycleAtmosphereMode?.();
      atmosBtn.textContent = atmosLabel();
    });

    const seasonLabels = {
      ru: { title: 'Сезон', summer: '🌲 Лето', winter: '❄️ Зима' },
      en: { title: 'Season', summer: '🌲 Summer', winter: '❄️ Winter' },
      es: { title: 'Estación', summer: '🌲 Verano', winter: '❄️ Invierno' },
      de: { title: 'Jahreszeit', summer: '🌲 Sommer', winter: '❄️ Winter' },
      fr: { title: 'Saison', summer: '🌲 Été', winter: '❄️ Hiver' },
      pt: { title: 'Estação', summer: '🌲 Verão', winter: '❄️ Inverno' },
      zh: { title: '季节', summer: '🌲 夏日', winter: '❄️ 冰雪' },
      ja: { title: '季節', summer: '🌲 夏', winter: '❄️ 冬' }
    };
    const seasonLabel = () => {
      const s = board?.getSeason?.() || 'summer';
      const dict = seasonLabels[curLang] || seasonLabels.ru;
      return `${dict.title}: ${dict[s] || dict.summer}`;
    };
    const seasonBtn = button(seasonLabel(), 'secondary pm-chip', () => {
      board?.toggleSeason?.();
      seasonBtn.textContent = seasonLabel();
      seasonBtn.classList.toggle('is-on', (board?.getSeason?.() || 'summer') === 'winter');
    });
    seasonBtn.classList.toggle('is-on', (board?.getSeason?.() || 'summer') === 'winter');

    const tvScaleLabels = {
      ru: '📺 Крупный режим ТВ', en: '📺 Large TV Mode', es: '📺 Modo TV grande',
      de: '📺 Großer TV-Modus', fr: '📺 Mode TV grand', pt: '📺 Modo TV Grande',
      zh: '📺 电视大字模式', ja: '📺 テレビ大画面'
    };
    const tvScaleLabel = () => {
      const base = tvScaleLabels[curLang] || tvScaleLabels.ru;
      return `${base}: ${window.MutalesyeTVScale?.isEnabled?.() ? T('on') : T('off')}`;
    };
    const tvScaleBtn = button(tvScaleLabel(), 'secondary pm-chip', () => {
      window.MutalesyeTVScale?.toggle?.();
      tvScaleBtn.textContent = tvScaleLabel();
      tvScaleBtn.classList.toggle('is-on', !!window.MutalesyeTVScale?.isEnabled?.());
    });
    tvScaleBtn.classList.toggle('is-on', !!window.MutalesyeTVScale?.isEnabled?.());

    const weatherLabels = {
      ru: { title: 'Погода', auto: 'Авто', rain: 'Дождь', stars: 'Звездопад', clear: 'Ясно' },
      en: { title: 'Weather', auto: 'Auto', rain: 'Rain', stars: 'Starfall', clear: 'Clear' },
      es: { title: 'Clima', auto: 'Auto', rain: 'Lluvia', stars: 'Estrellas', clear: 'Despejado' },
      de: { title: 'Wetter', auto: 'Auto', rain: 'Regen', stars: 'Sternschnuppen', clear: 'Klar' },
      fr: { title: 'Météo', auto: 'Auto', rain: 'Pluie', stars: 'Étoiles', clear: 'Clair' },
      pt: { title: 'Clima', auto: 'Auto', rain: 'Chuva', stars: 'Estrelas', clear: 'Limpo' },
      zh: { title: '天气', auto: '自动', rain: '林间微雨', stars: '流星雨', clear: '晴朗' },
      ja: { title: '天気', auto: '自動', rain: '森の雨', stars: '流星群', clear: '晴れ' }
    };
    const weatherIcon = m => (m === 'rain' ? '🌧️' : m === 'stars' ? '🌠' : m === 'clear' ? '☀️' : '🌦️');
    const weatherLabel = () => {
      const m = board?.getWeatherMode?.() || 'auto';
      const dict = weatherLabels[curLang] || weatherLabels.ru;
      return `${weatherIcon(m)} ${dict.title}: ${dict[m] || dict.auto}`;
    };
    const weatherBtn = button(weatherLabel(), 'secondary pm-chip', () => {
      const next = board?.cycleWeatherMode?.();
      weatherBtn.textContent = weatherLabel();
      weatherBtn.classList.toggle('is-on', next === 'rain' || next === 'stars');
      setTimeout(() => window.ForestAudio?.syncWeather?.(), 60);
    });
    const curW = board?.getWeatherMode?.() || 'auto';
    weatherBtn.classList.toggle('is-on', curW === 'rain' || curW === 'stars');

    lookGrid.append(atmosBtn, seasonBtn, weatherBtn, tvScaleBtn);
    if (document.fullscreenEnabled) {
      const fsBtn = button((document.fullscreenElement ? '⛶ ' + T('exitFullScreen') : '⛶ ' + T('fullScreen')), 'secondary pm-chip', () => {
        dismiss();
        fullScreen();
      });
      fsBtn.classList.toggle('is-on', !!document.fullscreenElement);
      lookGrid.append(fsBtn);
    }
    lookCard.append(lookGrid);

    // ===== BLOCK 3: AUDIO & VOICEOVER (2 Toggles + 3 Compact Sliders) =====
    const soundCard = makeCard(secTitles.sound);
    const soundGrid = el('div', 'pm-grid-2');
    const volBox = el('div', 'pm-audio-sliders');

    const audioLabel = () => T('audioToggle', { state: window.ForestAudio?.isEnabled() ? T('on') : T('off') });
    const syncAudioUi = () => {
      const on = !!window.ForestAudio?.isEnabled?.();
      audioBtn.textContent = (on ? '🔊 ' : '🔇 ') + audioLabel();
      audioBtn.classList.toggle('is-on', on);
      volBox.classList.toggle('is-muted', !on);
    };
    const audioBtn = button('', 'secondary pm-chip', () => {
      window.ForestAudio?.toggle();
      syncAudioUi();
    });

    const voiceLabels = {
      ru: '🗣️ Озвучка карточек', en: '🗣️ Card Voiceover', es: '🗣️ Voz de cartas',
      de: '🗣️ Kartensprache', fr: '🗣️ Voix des cartes', pt: '🗣️ Narração',
      zh: '🗣️ 卡牌语音', ja: '🗣️ カード音声'
    };
    const voiceLabel = () => `${voiceLabels[curLang] || voiceLabels.ru}: ${window.ForestAudio?.isCardVoiceEnabled?.() ? T('on') : T('off')}`;
    const voiceBtn = button(voiceLabel(), 'secondary pm-chip', () => {
      window.ForestAudio?.toggleCardVoice?.();
      voiceBtn.textContent = voiceLabel();
      voiceBtn.classList.toggle('is-on', !!window.ForestAudio?.isCardVoiceEnabled?.());
    });
    voiceBtn.classList.toggle('is-on', !!window.ForestAudio?.isCardVoiceEnabled?.());
    syncAudioUi();
    soundGrid.append(audioBtn, voiceBtn);

    const volNames = {
      ru: ['🎵 Музыка', '🌿 Природа', '✨ Эффекты'],
      en: ['🎵 Music', '🌿 Nature', '✨ Effects'],
      es: ['🎵 Música', '🌿 Naturaleza', '✨ Efectos'],
      de: ['🎵 Musik', '🌿 Natur', '✨ Effekte'],
      fr: ['🎵 Musique', '🌿 Nature', '✨ Effets'],
      pt: ['🎵 Música', '🌿 Natureza', '✨ Efeitos'],
      zh: ['🎵 音乐', '🌿 自然声', '✨ 音效'],
      ja: ['🎵 音楽', '🌿 自然音', '✨ 効果音']
    };
    const vLbls = volNames[curLang] || volNames.ru;
    const curVols = window.ForestAudio?.getVolumes?.() || { music: 0.72, nature: 0.65, sfx: 0.85 };
    [['music', vLbls[0]], ['nature', vLbls[1]], ['sfx', vLbls[2]]].forEach(([ch, lbl]) => {
      const row = el('label', 'pm-slider-row');
      const valSpan = el('span', 'pm-slider-val', Math.round((curVols[ch] ?? 0.7) * 100) + '%');
      const inp = document.createElement('input');
      inp.type = 'range'; inp.min = '0'; inp.max = '100'; inp.value = String(Math.round((curVols[ch] ?? 0.7) * 100));
      inp.oninput = () => {
        const v = Number(inp.value) / 100;
        window.ForestAudio?.setVolume?.(ch, v);
        valSpan.textContent = inp.value + '%';
      };
      row.append(el('span', '', lbl), inp, valSpan);
      volBox.append(row);
    });
    soundCard.append(soundGrid, volBox);

    // ===== BLOCK 4: RULES, SEED & EXIT =====
    const docsCard = makeCard(secTitles.docs);
    const docsGrid = el('div', 'pm-grid-2');
    docsGrid.append(
      bookLink('📖 ' + T('rulesAndControls'), 'start', 'secondary pm-chip book-link'),
      bookLink('▦ ' + T('cardCatalog'), 'cards', 'secondary pm-chip book-link')
    );
    if (window.MutalesyeHud) {
      docsGrid.append(button(window.MutalesyeHud.t('tutMenuBtn'), 'secondary pm-chip', () => {
        dismiss();
        window.MutalesyeHud.startTutorial(true);
      }));
    }
    if (window.MutalesyeGrand) {
      docsGrid.append(button(window.MutalesyeGrand.t('keysBtn'), 'secondary pm-chip', () => {
        dismiss();
        window.MutalesyeGrand.openShortcutsModal();
      }));
    }
    const utilRow = el('div', 'pm-util-row');
    const seedPrefix = (curLang === 'ru') ? '🌱 Зерно карты: ' : '🌱 Map Seed: ';
    const seedBtn = button(seedPrefix + state.seed, 'secondary pm-seed-btn', async () => {
      try { await navigator.clipboard.writeText(state.seed); } catch {}
      seedBtn.textContent = '✅ ' + state.seed;
      setTimeout(() => { seedBtn.textContent = seedPrefix + state.seed; }, 1800);
    });
    const exitBtn = button('🏠 ' + T('toMainMenu'), 'secondary pm-exit-btn', leaveTable);
    utilRow.append(seedBtn, exitBtn);
    docsCard.append(docsGrid, utilRow);

    layout.append(playCard, lookCard, soundCard, docsCard);
    body.append(layout);
    foot(button(T('backToForest'), 'primary', dismiss));
    requestAnimationFrame(() => { dialog.scrollTop = 0; });
  };

  $('scoreBtn').onclick = () => {
    openDialog(T('scoresTitle'));
    dialog.classList.add('has-banner');
    body.append(dialogBanner(
      T('roundN', { n: state.round }),
      T('scoresTitle'),
      state.target === null ? T('scoresLead') : T('scoresLegacy', { target: state.target })
    ));
    const list = el('ol', 'camp-scores');
    state.players.forEach(p => {
      const row = el('li'), mark = el('span', 'team-mark'); mark.style.setProperty('--team', p.color);
      row.append(mark, el('span', '', p.name), el('strong', '', '💎 ' + String(p.score))); list.append(row);
    });
    body.append(list); foot(button(T('toBoard'), 'primary', dismiss));
  };

  function toGrid(t) { return t.y * state.cols + t.x; }
  function allowed() { if (mode === 'inspect' || !myTurn()) return []; return mode === 'shoot' ? game.shots(state, heroIndex) : game.moves(state, heroIndex); }
  function drawBoard() {
    const cells = Array(state.rows * state.cols).fill(null);
    const activePlayer = state.players[state.active], activeHero = activePlayer.heroes[heroIndex];
    gridToTile = Array(cells.length).fill(null);
    const maxScore = Math.max(...state.players.map(pl => pl.score));
    for (const tile of state.tiles) {
      const isCamp = tile.camp !== null;
      const player = isCamp ? state.players[tile.camp] : null;
      const card = tile.revealed && !isCamp ? cards.get(tile.cardId) : null;
      const index = toGrid(tile);
      gridToTile[index] = tile;
      const hasHermitHere = state.players.some(pl => pl.heroes.some(hr => hr.pos === tile.index && hr.role === 'hermit'));
      cells[index] = {
        revealed: tile.revealed,
        art: seasonImg(card?.image || (isCamp ? data.camps[tile.camp % data.camps.length].image : undefined)),
        title: isCamp ? T('campOf', { name: player.name }) : (card ? cardName(card) : T('closedTile')),
        campColor: player?.color, deliveryCamp: !state.finished && tile.index === activePlayer.home && !!activeHero.cargo,
        isLeaderCamp: isCamp && maxScore > 0 && player.score === maxScore,
        hermitProtected: hasHermitHere,
        portalKind: (tile.revealed && (tile.kind === 'portal' || tile.kind === 'cave')) ? tile.kind : null,
        herbs: tile.herbs || 0, pieces: [], crystal: tile.crystals + (tile.special ? 3 : 0)
      };
    }
    state.players.forEach(p => p.heroes.forEach((h, i) => {
      const ab = heroAbilityReady(p, h, i);
      const sk = heroSkin(h);
      cells[toGrid(state.tiles[h.pos])].pieces.push({
        color: p.color, selected: !state.finished && p.id === state.active && i === heroIndex,
        label: heroLabel(h) + ' · ' + p.name, role: h.role, sprite: sk.sprite,
        skinFilter: sk.filter || '', skinAura: sk.aura || null, cargo: h.cargo,
        skillReady: !!ab, skillColor: ab?.color
      });
    }));
    const h = state.players[state.active].heroes[heroIndex];
    board.render({
      cols: state.cols, rows: state.rows, cells, seed: state.seed, focusKey: state.active + ':' + heroIndex,
      terrain: 'assets/terrain/canopy.webp', selectedIndex: state.finished ? -1 : toGrid(state.tiles[h.pos]),
      reachable: allowed().map(i => toGrid(state.tiles[i])), back: data.back
    });
  }

  function inspect(tile) {
    if (tile.camp !== null) {
      const p = state.players[tile.camp]; openDialog(T('campOf', { name: p.name }));
      const fig = el('figure', 'card-figure'); fig.append(art(seasonImg(data.camps[p.id % data.camps.length].image)));
      body.append(fig, el('h2', '', T('campOf', { name: p.name })), el('p', '', T('campStats', { score: p.score, scrolls: p.scrolls })));
      foot(button(T('toBoard'), 'primary', dismiss));
    } else if (tile.revealed) showCard(cards.get(tile.cardId));
    else $('event').textContent = T('hintClosedInspect');
  }

  function openTvQuickHub() {
    const p = state.players[state.active];
    openDialog(T('tvHubTitle'));
    dialog.classList.add('has-banner');
    body.append(dialogBanner(p.name + ' · ' + T('roundN', { n: state.round }), T('tvHubTitle')));
    const list = el('div', 'map-menu-list');
    p.heroes.forEach((item, i) => {
      const st = item.delay ? T('stDelayed') : item.cargo === 'herb' ? T('stHerb') : item.cargo ? T('stCrystal') : item.pos === p.home ? T('stCamp') : T('stForest');
      const ab = heroAbilityReady(p, item, i);
      const label = (i === heroIndex ? '★ ' : '') + heroLabel(item) + ' — ' + st + (ab ? ' · ' + ab.badge : '');
      list.append(button(label, i === heroIndex ? 'primary' : 'secondary', () => {
        heroIndex = i; mode = 'move'; if (!state.finished) save(); dismiss(); render(); board.focusHero();
      }));
    });
    list.append(
      button(T('tvHubActions'), 'secondary', () => { dismiss(); showHeroActions(); }),
      button(T('tvHubCamera'), 'secondary', () => {
        dismiss();
        if ($('fit').getAttribute('aria-pressed') === 'true') $('follow').click();
        else $('fit').click();
      }),
      button(T('tvHubMenu'), 'secondary', () => { dismiss(); $('mapMenu').click(); })
    );
    body.append(list);
    foot(button(T('tvHubBack'), 'primary', dismiss));
  }

  function chooseCell(gridIndex) {
    const tile = gridToTile[gridIndex]; if (!tile) return;
    if (!myTurn() && !state.finished) {
      if (tile.revealed || tile.camp !== null) return inspect(tile);
      $('event').textContent = window.MutalesyeOnline.t('notYourTurn', { name: state.players[state.active].name });
      return;
    }
    if (mode === 'inspect' || state.acted || state.finished) return inspect(tile);
    const curHero = state.players[state.active]?.heroes[heroIndex];
    if (document.documentElement.classList.contains('tv-mode') && curHero && tile.index === curHero.pos) {
      return openTvQuickHub();
    }
    if (!allowed().includes(tile.index)) {
      if (tile.revealed) return inspect(tile);
      $('event').textContent = T('hintPickHighlighted'); return;
    }
    const hidden = !tile.revealed, walking = mode === 'move';
    const activePlayer = state.players[state.active], activeHero = activePlayer.heroes[heroIndex], start = toGrid(state.tiles[activeHero.pos]);
    const prevScore = activePlayer.score, prevScrolls = activePlayer.scrolls, wasDelay = activeHero.delay, prevCargo = activeHero.cargo;
    const isFlight = activeHero.role === 'raven' && Math.max(Math.abs(tile.x - state.tiles[activeHero.pos].x), Math.abs(tile.y - state.tiles[activeHero.pos].y)) === 2;
    const arrival = walking ? ForestScenes.effect(tile) : null;
    const feedback = actionFeedback();
    const ok = mode === 'shoot' ? game.shoot(state, heroIndex, tile.index, feedback) : game.move(state, heroIndex, tile.index, feedback);
    if (!ok) return;
    if (board?.getSeason?.() === 'winter') window.MutalesyeProgress?.unlock?.('winter_walk');
    const curWth = board?.getWeatherMode?.();
    if (curWth === 'rain' || curWth === 'stars') window.MutalesyeProgress?.unlock?.('rain_or_star');
    let isFirstDiscovery = false;
    if (mode === 'shoot') {
      window.MutalesyeVictory?.recordEvent?.(state, state.active, 'shots');
      window.MutalesyeProgress?.unlock?.('sniper');
      window.ForestAudio?.shoot();
    } else {
      if (hidden && tile.revealed) {
        window.MutalesyeVictory?.recordEvent?.(state, state.active, 'opened');
        isFirstDiscovery = !!window.MutalesyeProgress?.recordCardDiscovered?.(tile.cardId);
      }
      if (!wasDelay && activeHero.delay) {
        window.MutalesyeVictory?.recordEvent?.(state, state.active, 'traps');
        board?.trapShake?.();
        board?.popText?.(toGrid(tile), '🕳️', '#ffae8a');
      }
      const cardInfo = tile.cardId ? cards.get(tile.cardId) : null;
      const tName = ((cardInfo?.title || '') + ' ' + (tile.kind || '')).toLowerCase();
      const surf = /болот|рек|вод|озер|руч|топ|swamp|river|water/.test(tName) ? 'water'
        : /камен|руин|крепост|скал|пещер|stone|fortress|cave/.test(tName) ? 'stone' : '';
      window.ForestAudio?.step(isFlight, surf);
    }
    if (walking && activeHero.pos === tile.index) board.queueStep(start, toGrid(tile), isFlight);
    if (walking) board.arrival(toGrid(tile), feedback.notes.some(n => n.role === 'pig') ? 'trail' : arrival);
    mode = 'move'; save(); render();
    const heroNowGrid = toGrid(state.tiles[activeHero.pos]);
    const delivered = activePlayer.score > prevScore || activePlayer.scrolls > prevScrolls;
    if (activePlayer.score > prevScore) {
      const gained = activePlayer.score - prevScore;
      window.MutalesyeSkins?.awardCrystal();
      if (prevCargo === 3) {
        window.MutalesyeProgress?.unlock?.('forest_heart');
        window.MutalesyeGrand?.recordHeartDelivered?.(!!state.heartBonus3);
      }
      board.flyCrystal(start, heroNowGrid, prevCargo === 3);
      board.popText?.(heroNowGrid, prevCargo === 3 ? `+${gained} 💖` : `+${gained} 💎`, prevCargo === 3 ? '#ffd977' : '#8ef4ff');
    } else if (activePlayer.scrolls > prevScrolls) {
      board.popText?.(heroNowGrid, `+${activePlayer.scrolls - prevScrolls} 📜`, '#c7f5a8');
    }
    if (delivered) {
      window.ForestAudio?.deliver(activePlayer.score);
      showTvBanner('🏕️', T('deliveredTitle'), state.lastEvent, 'good');
    }
    if (feedback.notes.length) {
      triggerSkillMagic(feedback.notes, heroNowGrid);
    }
    const openedCardObj = (hidden && tile.revealed && tile.cardId) ? cards.get(tile.cardId) : null;
    const fx = {
      step: (walking && activeHero.pos === tile.index) ? { from: start, to: toGrid(tile), isFlight, arrival: feedback.notes.some(n => n.role === 'pig') ? 'trail' : arrival } : null,
      shoot: !walking ? { from: start, to: toGrid(tile) } : false,
      delivered,
      actorName: activePlayer.name,
      actorColor: activePlayer.color,
      cardKind: (hidden && tile.revealed) ? tile.kind : null,
      cardTitle: openedCardObj ? cardName(openedCardObj) : '',
      cardImage: openedCardObj ? seasonImg(openedCardObj.image) : '',
      eventText: state.lastEvent,
      avoided: feedback.notes.some(n => n.role === 'pig'),
      skills: feedback.notes,
      heroGrid: heroNowGrid,
      focusGrid: heroNowGrid
    };
    window.MutalesyeHud?.pushLog?.({
      actor: activePlayer.name,
      color: activePlayer.color,
      text: (fx.cardTitle ? fx.cardTitle + ' — ' : '') + state.lastEvent,
      grid: heroNowGrid
    });
    syncOnline(fx);
    if (hidden && tile.revealed) {
      const avoided = feedback.notes.some(n => n.role === 'pig');
      window.ForestAudio?.card(tile.kind, avoided);
      if (!wasDelay && activeHero.delay) {
        const cTitle = cardName(cards.get(tile.cardId)) || '';
        showTvBanner('🕳️', T('delayedBannerTitle', { hero: heroLabel(activeHero), card: cTitle }), T('delayedBannerSub'), 'warn');
      }
      clearSkillNotice();
      showCard(cards.get(tile.cardId), { reveal: true, event: state.lastEvent, skills: feedback.notes });
      if (isFirstDiscovery && window.MutalesyeProgress) {
        const h2 = body.querySelector('h2');
        if (h2) h2.append(el('span', 'pr-new-badge', window.MutalesyeProgress.t('newCardBadge')));
      }
    } else if (state.pickupHero != null) {
      window.ForestAudio?.card(tile.kind, false);
      chooseLoot(state.pickupHero, feedback.notes);
    } else announceSkills(feedback.notes);
  }

  function showWinners() {
    window.MutalesyeProgress?.stopTurnTimer?.();
    if (state && !state._coinsAwarded) {
      state._coinsAwarded = true;
      const isOnline = !!window.MutalesyeOnline?.isActive();
      const mySeat = isOnline ? window.MutalesyeOnline.getMySeat() : 0;
      const won = !isOnline || (Array.isArray(state.winners) && state.winners.includes(mySeat));
      const humanWonVsBot = Array.isArray(state.bots) && Array.isArray(state.winners) && state.winners.includes(0);
      window.MutalesyeSkins?.awardMatchComplete({ won, online: isOnline });
      if (won && (!Array.isArray(state.bots) || humanWonVsBot)) {
        window.MutalesyeProgress?.unlock?.('first_win');
        if (humanWonVsBot && state.botLevel === 'tactician') window.MutalesyeProgress?.unlock?.('beat_tact');
      }
      if (state.dailyDate) {
        window.MutalesyeProgress?.recordDailyResult?.(state.dailyDate, state.players[0]?.score || 0, state.round, humanWonVsBot);
      }
      window.MutalesyeGrand?.recordMatch?.(state, { humanWon: won && (!Array.isArray(state.bots) || humanWonVsBot), humanSeat: mySeat });
    }
    window.ForestAudio?.victory();
    openDialog(T('winnersBtn'));
    dialog.classList.add('has-banner');
    const winners = state.winners.map(i => state.players[i]);
    body.append(dialogBanner(
      T('winnersBtn'),
      winners.length === 1 ? '🏆 ' + T('victory') : '🤝 ' + T('draw'),
      winners.map(p => '«' + p.name + '»').join(', ') + ' · ' + T('crystalsN', { n: winners[0].score })
    ));
    const list = el('ol', 'camp-scores');
    state.players.slice().sort((a, b) => b.score - a.score).forEach(p => {
      const row = el('li'), mark = el('span', 'team-mark'); mark.style.setProperty('--team', p.color);
      row.append(mark, el('span', '', p.name), el('strong', '', '💎 ' + String(p.score)));
      list.append(row);
    });
    body.append(list);
    window.MutalesyeVictory?.renderInto?.(body, state, { heroSkin, T, button });
    foot(button(T('toBoard'), 'secondary', dismiss), button(T('toMainMenu'), 'primary', leaveTable));
  }

  function endTurn() {
    if (!myTurn()) return;
    clearSkillNotice();
    const wasExploring = board.mode === 'free';
    if (!game.endTurn(state)) return;
    window.ForestAudio?.turnChime?.();
    heroIndex = 0; mode = 'move'; save(); render();
    syncOnline({ turnEnded: true });
    if (state.finished) showWinners();
    else if (wasExploring) board.focusHero();
  }
  function pass() {
    openDialog(T('passTitle')); body.append(el('h2', '', T('passTitle')), el('p', '', T('passDesc')));
    foot(button(T('toBoard'), 'secondary', dismiss), button(T('passBtn'), 'primary', () => { dismiss(); endTurn(); }));
  }
  function lootButtons(i) {
    const h = state.players[state.active].heroes[i];
    const labels = { crystal: T('takeCrystal'), herb: T('takeHerb'), heart: T('takeHeart') };
    const choices = game.lootOptions(h, state.tiles[h.pos]).map(option => button(labels[option], 'primary', () => {
      if (!myTurn()) return;
      const feedback = actionFeedback();
      if (game.take(state, i, option, feedback)) {
        if (option === 'crystal' || option === 'heart') {
          const gIdx = toGrid(state.tiles[h.pos]);
          board?.flyCrystal?.(gIdx, gIdx, option === 'heart');
        }
        heroIndex = i; save(); dismiss(); render(); syncOnline({ skills: feedback.notes }); announceSkills(feedback.notes);
      }
    }));
    foot(...choices, button(T('leaveLoot'), 'secondary', () => {
      if (!myTurn()) return;
      if (game.leaveLoot(state, i)) { heroIndex = i; save(); render(); syncOnline(null); }
      dismiss();
    }));
  }
  function chooseLoot(i, notes = []) {
    clearSkillNotice();
    openDialog(T('chooseLoot'));
    const h = state.players[state.active].heroes[i];
    body.append(el('h2', '', T('takeLootTitle')), el('p', '', T('takeLootDesc', { hero: heroLabel(h) })));
    for (const note of notes) body.append(skillRow(note.role, note.text));
    lootButtons(i);
  }

  function showHeroActions() {
    const p = state.players[state.active], h = p.heroes[heroIndex];
    openDialog(T('heroActionsTitle'));
    const head = el('div', 'hero-dialog-head');
    const hSk = heroSkin(h);
    const hImg = art(hSk.sprite, heroLabel(h));
    if (hSk.filter) hImg.style.filter = hSk.filter;
    head.append(hImg);
    const headCopy = el('div');
    headCopy.append(el('div', 'eyebrow', p.name), el('h2', '', heroLabel(h)), el('p', '', game.heroRule(h.role)));
    head.append(headCopy);
    body.append(head);
    const cargo = h.cargo ? cargoName(h.cargo) : T('none');
    body.append(el('p', 'notice', T('heroCargoLine', { cargo, scroll: h.scroll || 0, campScrolls: p.scrolls })));
    const list = el('div', 'map-menu-list');
    const item = (name, fn) => list.append(button(name, 'secondary', () => { dismiss(); fn(); }));
    if (!state.finished && !state.acted && myTurn()) {
      if (!h.scroll && h.pos === p.home && p.scrolls) item('📜 ' + T('actEquipScroll'), () => { game.equipScroll(state, heroIndex); save(); render(); syncOnline(null); });
      if (h.delay) item(h.scroll ? '📜 ' + T('actUseScroll') : '⏳ ' + T('rest'), () => {
        const usedScroll = !!h.scroll;
        if (game.rest(state, heroIndex) && usedScroll) window.MutalesyeVictory?.recordEvent?.(state, state.active, 'scrolls');
        mode = 'move'; save(); render(); syncOnline(null);
      });
      if (game.shots(state, heroIndex).length) item('🏹 ' + T('actShoot'), () => { mode = 'shoot'; render(); });
      if (h.cargo && !h.delay) item('📦 ' + T('actDrop'), () => { game.drop(state, heroIndex); mode = 'move'; save(); render(); syncOnline(null); });
      if (!h.delay && game.lootOptions(h, state.tiles[h.pos]).length) item('💎 ' + T('actTake'), () => chooseLoot(heroIndex));
      item('⏭ ' + T('actPass'), pass);
    }
    item('🔍 ' + T('actInspect'), () => { mode = 'inspect'; render(); });
    body.append(list); foot(button(T('toBoard'), 'primary', dismiss));
  }
  $('moreActions').onclick = showHeroActions;

  function render() {
    if (!state) return;
    const p = state.players[state.active], h = p.heroes[heroIndex];
    $('round').textContent = (state.finalRound !== null && !state.finished ? T('finalRound') : T('roundN', { n: state.round }));
    $('turnName').textContent = p.name; $('table').style.setProperty('--team', p.color);
    $('selectedRole').textContent = heroLabel(h) + (h.cargo ? ' · ' + cargoName(h.cargo) : '') + (h.scroll ? ' · ' + T('scrollWord') : '');
    $('scoreTotal').textContent = state.target === null ? String(p.score) : p.score + ' / ' + state.target;
    $('scoreBtn').setAttribute('aria-label', T('scoresTitle') + '. ' + p.name + ': ' + p.score);

    let scoreBar = document.getElementById('teamScoresBar');
    if (!scoreBar) {
      scoreBar = el('div', 'team-scores-bar');
      scoreBar.id = 'teamScoresBar';
      scoreBar.setAttribute('aria-label', T('scoresTitle'));
      const mapSystem = document.querySelector('.map-system');
      if (mapSystem) mapSystem.prepend(scoreBar);
    }
    scoreBar.replaceChildren();
    state.players.forEach(pl => {
      const chip = button('', 'team-score-chip' + (pl.id === state.active ? ' is-active' : ''), () => $('scoreBtn').click());
      chip.style.setProperty('--chip-team', pl.color);
      const emb = window.MutalesyeGrand ? el('span', 'cb-emblem', window.MutalesyeGrand.emblem(pl.id)) : null;
      chip.append(el('span', 'chip-dot'), ...(emb ? [emb] : []), el('span', 'chip-name', pl.name), el('strong', 'chip-val', '💎 ' + pl.score));
      scoreBar.append(chip);
    });
    hideSkillTip();
    const heroes = $('heroes'); heroes.replaceChildren();
    p.heroes.forEach((item, i) => {
      const b = button('', 'roster-token', () => {
        if (!myTurn()) {
          board?.panToCell(toGrid(state.tiles[item.pos]));
          return;
        }
        heroIndex = i; mode = 'move'; if (!state.finished) save(); render(); board.focusHero(); syncOnline(null);
        heroes.children[i]?.focus({ preventScroll: true }); showSkillTip(item.role);
      });
      const srStatus = item.delay ? T('srDelayed') : item.cargo ? T('srCargo') : item.pos === p.home ? T('srCamp') : T('srForest');
      const hNm = heroLabel(item);
      b.setAttribute('aria-pressed', String(i === heroIndex)); b.setAttribute('aria-label', hNm);
      const description = el('span', 'sr-only', srStatus + '. ' + game.skillNames[item.role] + '. ' + game.heroRule(item.role));
      description.id = 'hero-skill-' + i; b.append(description); b.setAttribute('aria-describedby', description.id);
      b.onpointerenter = e => { if (e.pointerType !== 'touch') showSkillTip(item.role); }; b.onpointerleave = deferHideTip;
      b.onfocus = () => showSkillTip(item.role); b.onblur = deferHideTip;
      const avatar = el('span', 'hero-avatar');
      const itemSk = heroSkin(item);
      const avImg = art(itemSk.sprite, hNm);
      if (itemSk.filter) avImg.style.filter = itemSk.filter;
      avatar.append(avImg);
      if (item.scroll) { const mark = el('span', 'scroll-badge', '📜'); mark.setAttribute('aria-label', T('scrollWord')); avatar.append(mark); }
      if (item.cargo === 'herb') { const badge = art('assets/herb-bag.svg', T('herbBag')); badge.className = 'herb-badge'; avatar.append(badge); }
      if (item.delay || (item.cargo && item.cargo !== 'herb')) avatar.append(el('small', 'token-status', item.delay ? '🕳️' : '💎'));
      b.append(avatar);

      const meta = el('div', 'hero-meta');
      meta.append(el('strong', 'hero-name', hNm));
      const statusText = item.delay ? T('stDelayed') : item.cargo === 'herb' ? T('stHerb') : item.cargo ? T('stCrystal') : item.pos === p.home ? T('stCamp') : T('stForest');
      meta.append(el('span', 'hero-state' + (item.delay ? ' is-delay' : ''), statusText));
      const readyAb = heroAbilityReady(p, item, i);
      if (readyAb) {
        b.classList.add('skill-ready');
        b.style.setProperty('--skill-glow', readyAb.color);
        meta.append(el('span', 'skill-ready-pill', readyAb.badge));
      }
      b.append(meta);
      heroes.append(b);
    });

    let hint = state.lastEvent;
    if (state.finished) hint = T('hintFinished');
    else if (window.MutalesyeBot?.isCurrentTurnBot?.(state)) hint = window.MutalesyeBot.t('thinking', { name: p.name });
    else if (!myTurn()) hint = window.MutalesyeOnline.t('waitingTurn', { name: p.name }) + (state.lastEvent ? ' · ' + state.lastEvent : '');
    else if (mode === 'inspect') hint = T('hintInspect');
    else if (mode === 'shoot') hint = T('hintShoot');
    else if (!state.acted && h.delay) hint = T('hintDelayed');
    else if (!state.acted) hint = h.cargo ? T('hintCargo') : T('hintDefault');
    $('event').textContent = hint + (storeAvailable ? '' : T('hintNoStorage'));

    const actions = $('actions'); actions.replaceChildren();
    const action = (text, cls, fn) => actions.append(button(text, cls, fn));
    if (state.finished) action(T('winnersBtn'), 'primary', showWinners);
    else if (!myTurn()) action(T('inspect'), 'secondary', () => { mode = mode === 'inspect' ? 'move' : 'inspect'; render(); });
    else if (mode !== 'move') action(T('normalMove'), 'secondary', () => { mode = 'move'; render(); });
    else if (state.pickupHero != null) action(T('chooseLoot'), 'primary', () => chooseLoot(state.pickupHero));
    else if (state.acted) action(T('nextPlayer'), 'primary', endTurn);
    else if (h.delay) action(h.scroll ? T('useScroll') : T('rest'), 'primary', () => {
      const usedScroll = !!h.scroll;
      if (game.rest(state, heroIndex) && usedScroll) {
        window.MutalesyeVictory?.recordEvent?.(state, state.active, 'scrolls');
        window.MutalesyeProgress?.unlock?.('scroll_save');
      }
      mode = 'move'; save(); render(); syncOnline(null);
    });
    else action(T('inspect'), 'secondary', () => { mode = 'inspect'; render(); });
    if (h.cargo && !state.finished && myTurn()) action(T('showCamp'), 'secondary locate-camp', () => board.panToCell(toGrid(state.tiles[p.home])));
    drawBoard();
    window.MutalesyeHud?.sync?.(state, heroIndex, g => board?.panToCell?.(g, true));
    window.MutalesyeGrand?.syncHud?.(state, { toGrid, board });
    // Tab title turn alert for online play + optional soft turn timer
    if (window.MutalesyeOnline?.isActive?.() && !state.finished) {
      document.title = myTurn() ? ('✨ ' + window.MutalesyeOnline.t('yourTurnToast') + ' · ' + T('title')) : (T('title') + ' · ' + T('brand'));
    } else {
      document.title = T('title') + ' · ' + T('brand');
    }
    if (!state.finished && myTurn() && !state.acted && !window.MutalesyeBot?.isCurrentTurnBot?.(state)) {
      if ((window.MutalesyeProgress?.getTurnTimerSec?.() || 0) > 0 && state._timerTurnKey !== `${state.round}:${state.active}`) {
        state._timerTurnKey = `${state.round}:${state.active}`;
        window.MutalesyeProgress.startTurnTimer(() => {
          if (state && myTurn() && !state.finished && state.pickupHero == null) {
            window.MutalesyeOnline?.showToast?.(window.MutalesyeProgress.t('timerUp'), 'warn');
            endTurn();
          }
        });
      }
    } else if (!myTurn() || state.finished) {
      window.MutalesyeProgress?.stopTurnTimer?.();
    }
    scheduleBotTurn();
  }

  function refreshBotSelectI18n() {
    const lbl = $('botModeLabel');
    const sel = $('botMode');
    if (lbl && sel && window.MutalesyeBot) {
      if (lbl.firstChild && lbl.firstChild.nodeType === 3) lbl.firstChild.nodeValue = window.MutalesyeBot.t('label');
      const opts = sel.options;
      if (opts[0]) opts[0].textContent = window.MutalesyeBot.t('off');
      if (opts[1]) opts[1].textContent = window.MutalesyeBot.t('calm');
      if (opts[2]) opts[2].textContent = window.MutalesyeBot.t('tactician');
    }
    if (window.MutalesyeProgress) {
      const p = $('modPeacefulLbl'); if (p) p.textContent = window.MutalesyeProgress.t('modePeaceful');
      const b = $('modBlitzLbl'); if (b) b.textContent = window.MutalesyeProgress.t('modeBlitz');
      const s = $('modScrollLbl'); if (s) s.textContent = window.MutalesyeProgress.t('modeScroll');
    }
    if (window.MutalesyeGrand) {
      const h3 = $('modHeart3Lbl'); if (h3) h3.textContent = window.MutalesyeGrand.t('modeHeart3');
      const le = $('modLuckyEngLbl'); if (le) le.textContent = window.MutalesyeGrand.t('modeLuckyEng');
    }
  }
  refreshBotSelectI18n();
  window.MutalesyeProgress?.mountNavAndLobby?.(startDailyForest);

  // Desktop power-user keyboard shortcuts (1-6 hero, Space center, H oracle, C crystal, F fit/follow, R radar, L log, M menu, Enter end turn, ? help)
  document.addEventListener('keydown', e => {
    if (!state || $('table').hidden || dialog.open) return;
    const tag = (e.target?.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.querySelector('#onlineModal:not([hidden]), #skinsModal:not([hidden]), #dice3dModal:not([hidden]), #rulesGuideModal:not([hidden]), #progressionModal:not([hidden]), #shortcutsModal:not([hidden])')) return;
    const k = e.key.toLowerCase();
    if (k >= '1' && k <= '6') {
      const idx = Number(k) - 1;
      const heroes = $('heroes')?.children;
      if (heroes && heroes[idx]) { e.preventDefault(); heroes[idx].click(); }
    } else if (e.code === 'Space') {
      e.preventDefault(); board?.focusHero?.(true);
    } else if (k === 'h' || k === 'р') {
      e.preventDefault(); $('oracleBtn')?.click();
    } else if (k === 'c' || k === 'с') {
      e.preventDefault(); window.MutalesyeGrand?.cycleCrystalCamera?.(state, { toGrid, board });
    } else if (k === 'f' || k === 'а') {
      e.preventDefault();
      if ($('fit').getAttribute('aria-pressed') === 'true') $('follow').click();
      else $('fit').click();
    } else if (e.key === 'Enter' && state.acted && state.pickupHero == null && myTurn() && !state.finished) {
      e.preventDefault(); endTurn();
    } else if (e.key === '?') {
      e.preventDefault(); window.MutalesyeGrand?.openShortcutsModal?.();
    } else if (k === 'r' || k === 'к') {
      $('radarToggleBtn')?.click();
    } else if (k === 'l' || k === 'д') {
      $('logToggleBtn')?.click();
    } else if (k === 'm' || k === 'ь') {
      $('mapMenu')?.click();
    }
  });

  // Live re-render everything when user switches season or language
  window.addEventListener('mutalesye:seasonchange', () => {
    syncSeasonClass();
    renderSamples();
    if (state) drawBoard();
  });
  window.addEventListener('mutalesye:langchange', () => {
    syncSeasonClass();
    refreshBotSelectI18n();
    for (let i = 0; i < 8; i++) {
      if (!customNames[i]) names[i] = T('squadN', { n: i + 1 });
    }
    if (!state) $('sessionName').value = saves.defaultName();
    renderSamples();
    if (tipTextEl) {
      const list = getTips();
      tipTextEl.textContent = list[tipIdx % list.length];
    }
    showResume();
    if (state) render();
  });

  window.MutalesyeOnline?.init({
    startOnlineGame({ playersNames, mapSize, isHost, initialState, heroIndex: initHero, partyName: pName, roomCode }) {
      dismiss();
      window.MutalesyeProgress?.unlock?.('online_friend');
      if (isHost && !initialState) {
        state = game.create({ players: playersNames, size: mapSize }, data.tiles);
        applyEquippedSkins(state);
        partyName = '🌐 ' + T('title') + ' · ' + roomCode;
        heroIndex = 0;
        activeSlot = null;
        mode = 'move';
        save();
        showGame();
        return state;
      }
      state = initialState;
      applyEquippedSkins(state);
      partyName = pName || ('🌐 ' + T('title') + ' · ' + roomCode);
      heroIndex = Math.min(Math.max(0, Number(initHero) || 0), state.players[state.active].heroes.length - 1);
      activeSlot = null;
      mode = 'move';
      if (isHost) save();
      showGame();
      if (state.finished) showWinners();
      return state;
    },
    applyRemoteState({ state: nextState, heroIndex: nextHero, fx }) {
      if (!nextState) return;
      const prevActive = state ? state.active : -1;
      state = nextState;
      heroIndex = Math.min(Math.max(0, Number(nextHero) || 0), state.players[state.active].heroes.length - 1);
      mode = 'move';
      if (window.MutalesyeOnline.getRole() === 'host') save();
      if (fx?.step && board) {
        board.queueStep(fx.step.from, fx.step.to);
        board.arrival(fx.step.to, fx.step.arrival || 'trail');
        window.ForestAudio?.step(!!fx.step.isFlight);
      }
      if (fx?.shoot) {
        window.ForestAudio?.shoot();
        if (typeof fx.shoot === 'object' && fx.shoot.from != null && fx.shoot.to != null) {
          board?.shootArrow?.(fx.shoot.from, fx.shoot.to);
        }
      }
      if (fx?.cardKind) window.ForestAudio?.card(fx.cardKind, !!fx.avoided);
      if (fx?.delivered) {
        window.ForestAudio?.deliver();
        showTvBanner('🏕️', T('deliveredTitle'), state.lastEvent, 'good');
      }
      if (fx && (fx.cardTitle || fx.step || fx.shoot || fx.delivered)) {
        window.MutalesyeHud?.pushLog?.({
          actor: fx.actorName || state.players[prevActive]?.name || '',
          color: fx.actorColor || state.players[prevActive]?.color || '#ffe394',
          text: (fx.cardTitle ? fx.cardTitle + ' — ' : '') + (fx.eventText || state.lastEvent),
          grid: fx.focusGrid ?? -1
        });
        window.MutalesyeHud?.showReplayToast?.({
          actor: fx.actorName || state.players[prevActive]?.name || '',
          title: fx.cardTitle || (fx.delivered ? T('deliveredTitle') : (fx.shoot ? '🏹 ' + T('actShoot') : '')),
          text: fx.eventText || state.lastEvent,
          image: fx.cardImage || '',
          grid: fx.focusGrid ?? -1
        });
      }
      render();
      if (fx?.skills?.length) triggerSkillMagic(fx.skills, fx.heroGrid ?? -1);
      if (state.finished) {
        showWinners();
        return;
      }
      if (fx?.focusGrid != null && fx.focusGrid >= 0) {
        board?.panToCell(fx.focusGrid, true);
      }
      const mySeat = window.MutalesyeOnline.getMySeat();
      if (prevActive !== state.active && state.active === mySeat) {
        window.ForestAudio?.ui('ok');
        window.MutalesyeOnline.showToast(window.MutalesyeOnline.t('yourTurnToast'), 'ok');
        setTimeout(() => board?.focusHero(true), fx?.focusGrid != null ? 1400 : 120);
      }
    },
    getLocalState: () => ({ state, heroIndex, partyName }),
    onStatusChange: () => { if (state) render(); }
  });

  window.addEventListener('mutalesye:skinschange', () => {
    if (!state) return;
    applyEquippedSkins(state);
    save();
    render();
    if (myTurn()) syncOnline(null);
  });

  showResume();
})();
