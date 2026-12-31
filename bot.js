/* Mutalesye AI Bot Opponent (Solo vs 1-7 Bots, Calm & Tactician levels, 8 Languages) */
(() => {
  'use strict';

  const I18N = {
    ru: {
      label: 'Против ИИ-ботов',
      off: 'Нет (живые игроки)',
      calm: '🤖 Спокойный бот',
      tactician: '🧠 Бот-тактик',
      botName: 'Лесной Бот',
      thinking: '🤖 Ходит {name}…',
      botBadge: '🤖 ИИ'
    },
    en: {
      label: 'Play vs AI Bots',
      off: 'Off (Human players)',
      calm: '🤖 Calm Bot',
      tactician: '🧠 Tactician Bot',
      botName: 'Forest Bot',
      thinking: '🤖 {name} is thinking…',
      botBadge: '🤖 AI'
    },
    es: {
      label: 'Contra bots IA',
      off: 'No (jugadores humanos)',
      calm: '🤖 Bot tranquilo',
      tactician: '🧠 Bot táctico',
      botName: 'Bot del Bosque',
      thinking: '🤖 Turno de {name}…',
      botBadge: '🤖 IA'
    },
    de: {
      label: 'Gegen KI-Bots',
      off: 'Aus (echte Spieler)',
      calm: '🤖 Ruhiger Bot',
      tactician: '🧠 Taktik-Bot',
      botName: 'Waldbot',
      thinking: '🤖 {name} zieht…',
      botBadge: '🤖 KI'
    },
    fr: {
      label: 'Contre des bots IA',
      off: 'Non (joueurs humains)',
      calm: '🤖 Bot calme',
      tactician: '🧠 Bot tacticien',
      botName: 'Bot de la Forêt',
      thinking: '🤖 {name} joue…',
      botBadge: '🤖 IA'
    },
    pt: {
      label: 'Contra bots IA',
      off: 'Não (jogadores humanos)',
      calm: '🤖 Bot calmo',
      tactician: '🧠 Bot tático',
      botName: 'Bot da Floresta',
      thinking: '🤖 {name} está jogando…',
      botBadge: '🤖 IA'
    },
    zh: {
      label: '人机对战（AI）',
      off: '关闭（真人玩家）',
      calm: '🤖 轻松 AI',
      tactician: '🧠 战术 AI',
      botName: '森林机器人',
      thinking: '🤖 {name} 正在思考…',
      botBadge: '🤖 AI'
    },
    ja: {
      label: 'AIボット対戦',
      off: 'オフ（対人戦）',
      calm: '🤖 やさしいAI',
      tactician: '🧠 策士AI',
      botName: '森のボット',
      thinking: '🤖 {name} が思考中…',
      botBadge: '🤖 AI'
    }
  };

  function lang() { return window.MutalesyeI18n?.lang || 'ru'; }
  function bt(key, params) {
    const d = I18N[lang()] || I18N.ru;
    let s = d[key] || I18N.en[key] || I18N.ru[key] || key;
    if (params) s = s.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? String(params[k]) : '{' + k + '}'));
    return s;
  }

  function isBotPlayer(state, playerIndex) {
    if (!state || !Array.isArray(state.bots)) return false;
    return state.bots.includes(playerIndex);
  }

  function isCurrentTurnBot(state) {
    if (!state || state.finished) return false;
    if (window.MutalesyeOnline?.isActive?.()) return false;
    return isBotPlayer(state, state.active);
  }

  function getBotLevel(state) {
    return state?.botLevel === 'calm' ? 'calm' : 'tactician';
  }

  // BFS distance over revealed cells + own home camp (handles portals, caves & home tiles!)
  function bfsDistancesTo(state, goalIndices) {
    const dist = new Int16Array(state.tiles.length).fill(999);
    const queue = [];
    for (const g of goalIndices) {
      if (g >= 0 && g < state.tiles.length) { dist[g] = 0; queue.push(g); }
    }
    const byXY = new Map();
    const portals = [], caves = [];
    for (const t of state.tiles) {
      byXY.set(t.x + ',' + t.y, t.index);
      if (t.revealed && t.kind === 'portal') portals.push(t.index);
      if (t.revealed && t.kind === 'cave') caves.push(t.index);
    }
    let head = 0;
    while (head < queue.length) {
      const cur = queue[head++];
      const d = dist[cur];
      const t = state.tiles[cur];
      if (!t) continue;
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          if (!dx && !dy) continue;
          const nIdx = byXY.get((t.x + dx) + ',' + (t.y + dy));
          if (nIdx === undefined || dist[nIdx] <= d + 1) continue;
          const nt = state.tiles[nIdx];
          if (nt.revealed || nt.camp !== null) {
            dist[nIdx] = d + 1;
            queue.push(nIdx);
          }
        }
      }
      if (t.revealed && t.kind === 'portal') {
        for (const pIdx of portals) {
          if (dist[pIdx] > d + 1) { dist[pIdx] = d + 1; queue.push(pIdx); }
        }
      }
      if (t.revealed && t.kind === 'cave') {
        for (const cIdx of caves) {
          if (dist[cIdx] > d + 1) { dist[cIdx] = d + 1; queue.push(cIdx); }
        }
      }
    }
    return dist;
  }

  function enemiesAt(state, tileIndex, myPlayerIdx) {
    const out = [];
    state.players.forEach((pl, pi) => {
      if (pi === myPlayerIdx) return;
      pl.heroes.forEach(h => { if (h.pos === tileIndex) out.push({ player: pl, hero: h }); });
    });
    return out;
  }

  function isCellSafe(state, tileIndex) {
    if (state?.peaceful) return true;
    const t = state.tiles[tileIndex];
    if (!t) return true;
    if (['fortress', 'sanctuary', 'shelter'].includes(t.kind) || t.camp !== null) return true;
    return state.players.some(pl => pl.heroes.some(h => h.role === 'hermit' && h.pos === tileIndex));
  }

  function chooseLoot(state, heroIdx, level = 'tactician') {
    const G = window.ForestGame;
    const p = state.players[state.active];
    const h = p?.heroes?.[heroIdx];
    const t = h ? state.tiles[h.pos] : null;
    if (!h || !t || !G) return null;
    const opts = G.lootOptions(h, t);
    if (!opts.length) return null;
    if (opts.includes('heart')) return 'heart';
    if (opts.includes('crystal')) return 'crystal';
    if (opts.includes('herb')) {
      if (level === 'tactician' && p.scrolls >= 3) return null; // Leave herb if plenty of scrolls
      return 'herb';
    }
    return opts[0];
  }

  function chooseAction(state, level = 'tactician') {
    const G = window.ForestGame;
    if (!G || !state || state.finished) return { type: 'pass' };
    const pIdx = state.active;
    const p = state.players[pIdx];
    if (!p) return { type: 'pass' };

    // 1. Handle pending loot choice immediately
    if (state.pickupHero != null) {
      const pick = chooseLoot(state, state.pickupHero, level);
      return pick ? { type: 'take', heroIndex: state.pickupHero, item: pick } : { type: 'leaveLoot', heroIndex: state.pickupHero };
    }
    if (state.acted) return { type: 'endTurn' };

    // Precompute distance maps to Home (+ revealed home teleports) and to Revealed Treasures
    const homeGoals = [p.home];
    const lootGoals = [];
    for (const t of state.tiles) {
      if (t.revealed && t.kind === 'home') homeGoals.push(t.index);
      if (t.revealed && (t.special || t.crystals > 0 || (t.herbs > 0 && p.scrolls < 2))) lootGoals.push(t.index);
    }
    const distHome = bfsDistancesTo(state, homeGoals);
    const distLoot = lootGoals.length ? bfsDistancesTo(state, lootGoals) : null;
    const calm = level === 'calm';

    const candidates = [];

    p.heroes.forEach((h, hi) => {
      // A. Equip scroll in camp if available and free slot
      if (!h.scroll && h.pos === p.home && p.scrolls > 0 && !h.delay) {
        candidates.push({ type: 'equipScroll', heroIndex: hi, score: 45 });
      }

      // B. Delayed hero: use scroll (keeps turn!) or rest
      if (h.delay) {
        if (h.scroll) {
          candidates.push({ type: 'rest', heroIndex: hi, score: (h.cargo ? 680 : 320) * (calm ? 0.85 : 1) });
        } else {
          candidates.push({ type: 'rest', heroIndex: hi, score: h.cargo ? 190 : 42 });
        }
        return;
      }

      // C. Archer shots
      const shots = G.shots(state, hi) || [];
      for (const targetIdx of shots) {
        const foes = enemiesAt(state, targetIdx, pIdx);
        if (!foes.length) continue;
        const hasCrystalFoe = foes.some(f => f.hero.cargo && f.hero.cargo !== 'herb');
        const hasAnyCargo = foes.some(f => !!f.hero.cargo);
        let sc = hasCrystalFoe ? 520 : hasAnyCargo ? 280 : 145;
        if (calm) sc *= 0.65;
        candidates.push({ type: 'shoot', heroIndex: hi, target: targetIdx, score: sc });
      }

      // D. Pickup loot already lying on hero's current tile
      const curTile = state.tiles[h.pos];
      const curLoot = G.lootOptions(h, curTile);
      if (curLoot.length) {
        const bestItem = curLoot.includes('heart') ? 'heart' : curLoot.includes('crystal') ? 'crystal' : 'herb';
        candidates.push({
          type: 'takeNow', heroIndex: hi, item: bestItem,
          score: bestItem === 'heart' ? (state.heartBonus3 ? 940 : 760) : bestItem === 'crystal' ? 540 : 210
        });
      }

      // E. All legal moves
      const mvs = G.moves(state, hi) || [];
      const curDistHome = distHome[h.pos];
      const curDistLoot = distLoot ? distLoot[h.pos] : 999;

      for (const toIdx of mvs) {
        const t = state.tiles[toIdx];
        if (!t) continue;
        let sc = 10 + Math.random() * (calm ? 28 : 8);

        // 1) Carrying cargo -> race back to camp or home teleport!
        if (h.cargo) {
          const isCrystal = h.cargo !== 'herb';
          const blitzRush = (state.maxRounds && state.round >= state.maxRounds - 2) ? 380 : 0;
          if (toIdx === p.home || (t.revealed && t.kind === 'home')) {
            sc += (isCrystal ? 1200 : 620) + blitzRush;
          } else {
            const newDist = distHome[toIdx];
            if (newDist < curDistHome) sc += (isCrystal ? 360 : 190) + blitzRush * 0.5 + (curDistHome - newDist) * 75;
            else if (newDist === curDistHome) sc += 20;
            else sc -= 95;
            // Slight bonus for stepping on safe shelter when carrying crystal
            if (t.revealed && ['fortress', 'sanctuary', 'shelter'].includes(t.kind)) sc += 32;
          }
        } else {
          // 2) Free hands -> prioritize stealing/picking up crystals, fighting cargo carriers, exploring!
          const foes = enemiesAt(state, toIdx, pIdx);
          const canFight = foes.length > 0 && h.role !== 'woodsman' && h.role !== 'hermit' && !isCellSafe(state, toIdx);
          if (canFight) {
            const foeCrystal = foes.some(f => f.hero.cargo && f.hero.cargo !== 'herb');
            sc += (foeCrystal ? 490 : 155) * (calm ? 0.68 : 1);
          }

          if (t.revealed) {
            if (h.role !== 'hermit') {
              if (t.special) sc += 640;
              else if (t.crystals > 0) sc += 460;
              else if (t.herbs > 0 && p.scrolls < 2) sc += 195;
            }
            if (distLoot && distLoot[toIdx] < curDistLoot && h.role !== 'hermit') {
              sc += 165 + (curDistLoot - distLoot[toIdx]) * 45;
            }
            // Avoid wasting turn going back to camp empty-handed unless picking up scroll
            if (toIdx === p.home) sc -= (p.scrolls > 0 && !h.scroll) ? 10 : 120;
            if (t.kind === 'home') sc -= 110;
            // Hermit likes standing with own cargo-carrying ally!
            if (h.role === 'hermit') {
              const allyWithCargo = p.heroes.some((oh, ohi) => ohi !== hi && oh.pos === toIdx && oh.cargo);
              if (allyWithCargo) sc += 280;
            }
          } else {
            // Unrevealed tile: great for exploring!
            sc += 175;
            if (h.role === 'engineer') sc += 42; // 1/3 bonus reveal!
            if (h.role === 'pig') sc += 32;      // trap immunity!
            if (h.role === 'hermit') sc -= 25;
            // Prefer exploring closer to our own camp first
            const manhattan = Math.abs(t.x - state.tiles[p.home].x) + Math.abs(t.y - state.tiles[p.home].y);
            sc += Math.max(0, 28 - manhattan * 3);
          }
        }

        // Avoid stepping onto known un-triggered trap/delay if avoidable
        if (t.revealed && !t.used && ['trap', 'delay', 'skip', 'confusion'].includes(t.kind) && !(t.kind === 'trap' && h.role === 'pig')) {
          sc -= 140;
        }

        candidates.push({ type: 'move', heroIndex: hi, target: toIdx, score: sc });
      }
    });

    if (!candidates.length) return { type: 'pass' };
    candidates.sort((a, b) => b.score - a.score);

    // Calm bot occasionally picks #2/#3 move for a relaxed family feel
    if (calm && candidates.length >= 2 && candidates[0].score < 600 && Math.random() < 0.28) {
      return candidates[Math.min(candidates.length - 1, 1 + Math.floor(Math.random() * 2))];
    }
    return candidates[0];
  }

  window.MutalesyeBot = {
    t: bt,
    isBotPlayer,
    isCurrentTurnBot,
    getBotLevel,
    chooseAction,
    chooseLoot
  };
})();
