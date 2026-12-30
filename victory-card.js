/* Mutalesye Festive Victory Podium, Match Awards & Shareable PNG Postcard Generator (8 Languages) */
(() => {
  'use strict';

  const I18N = {
    ru: {
      podiumSub: 'Праздничные итоги экспедиции',
      awardsTitle: 'Награды и номинации партии',
      saveCard: '📸 Сохранить открытку итогов',
      shareCard: '📤 Поделиться открыткой',
      savedOk: '✅ Открытка сохранена!',
      roundLabel: 'Круг {r} · Открыто {o} из {t} тайлов',
      awCollector: '💎 Главный кладоискатель',
      awExplorer: '🗺️ Первооткрыватель леса',
      awTraps: '🕳️ Магнит для ловушек',
      awSniper: '🏹 Снайпер чащи',
      awScrolls: '📜 Мастер свитков',
      awAllies: '🤝 Друг зверей',
      unitOpened: '{n} полян',
      unitTraps: '{n} раз',
      unitShots: '{n} выстр.',
      unitScrolls: '{n} свитк.',
      unitCrystals: '{n} крист.'
    },
    en: {
      podiumSub: 'Expedition Finale & Highlights',
      awardsTitle: 'Match Awards & Titles',
      saveCard: '📸 Save Victory Postcard',
      shareCard: '📤 Share Postcard',
      savedOk: '✅ Postcard Saved!',
      roundLabel: 'Round {r} · {o} of {t} tiles revealed',
      awCollector: '💎 Master Treasurer',
      awExplorer: '🗺️ Forest Pathfinder',
      awTraps: '🕳️ Trap Magnet',
      awSniper: '🏹 Woodland Sniper',
      awScrolls: '📜 Scroll Sage',
      awAllies: '🤝 Friend of the Wild',
      unitOpened: '{n} tiles',
      unitTraps: '{n} hits',
      unitShots: '{n} shots',
      unitScrolls: '{n} scrolls',
      unitCrystals: '{n} gems'
    },
    es: {
      podiumSub: 'Resumen de la expedición', awardsTitle: 'Premios de la partida',
      saveCard: '📸 Guardar postal', shareCard: '📤 Compartir postal', savedOk: '✅ ¡Guardada!',
      roundLabel: 'Ronda {r} · {o} de {t} losetas',
      awCollector: '💎 Gran Tesorero', awExplorer: '🗺️ Gran Explorador', awTraps: '🕳️ Imán de Trampas',
      awSniper: '🏹 Francotirador', awScrolls: '📜 Maestro de Pergaminos', awAllies: '🤝 Amigo del Bosque',
      unitOpened: '{n} losetas', unitTraps: '{n} veces', unitShots: '{n} disp.', unitScrolls: '{n} perg.', unitCrystals: '{n} crist.'
    },
    de: {
      podiumSub: 'Expeditions-Finale', awardsTitle: 'Auszeichnungen der Partie',
      saveCard: '📸 Siegerkarte speichern', shareCard: '📤 Karte teilen', savedOk: '✅ Gespeichert!',
      roundLabel: 'Runde {r} · {o} von {t} Feldern',
      awCollector: '💎 Schatzmeister', awExplorer: '🗺️ Waldpfadfinder', awTraps: '🕳️ Fallenmagnet',
      awSniper: '🏹 Meisterschütze', awScrolls: '📜 Schriftrollen-Weiser', awAllies: '🤝 Waldfreund',
      unitOpened: '{n} Felder', unitTraps: '{n}×', unitShots: '{n} Schüsse', unitScrolls: '{n} Rollen', unitCrystals: '{n} Krist.'
    },
    fr: {
      podiumSub: 'Bilan de l’expédition', awardsTitle: 'Trophées de la partie',
      saveCard: '📸 Enregistrer la carte', shareCard: '📤 Partager', savedOk: '✅ Enregistrée !',
      roundLabel: 'Tour {r} · {o} / {t} tuiles',
      awCollector: '💎 Grand Chasseur', awExplorer: '🗺️ Éclaireur', awTraps: '🕳️ Aimant à Pièges',
      awSniper: '🏹 Tireur d’élite', awScrolls: '📜 Maître des Parchemins', awAllies: '🤝 Ami des Bois',
      unitOpened: '{n} tuiles', unitTraps: '{n} fois', unitShots: '{n} tirs', unitScrolls: '{n} parch.', unitCrystals: '{n} crist.'
    },
    pt: {
      podiumSub: 'Resumo da expedição', awardsTitle: 'Prêmios da partida',
      saveCard: '📸 Salvar cartão', shareCard: '📤 Compartilhar', savedOk: '✅ Salvo!',
      roundLabel: 'Rodada {r} · {o} de {t} peças',
      awCollector: '💎 Mestre dos Cristais', awExplorer: '🗺️ Desbravador', awTraps: '🕳️ Ímã de Armadilhas',
      awSniper: '🏹 Arqueiro da Mata', awScrolls: '📜 Sábio dos Pergaminhos', awAllies: '🤝 Amigo da Mata',
      unitOpened: '{n} peças', unitTraps: '{n}×', unitShots: '{n} tiros', unitScrolls: '{n} perg.', unitCrystals: '{n} crist.'
    },
    zh: {
      podiumSub: '森林探险战报', awardsTitle: '本局趣味勋章',
      saveCard: '📸 保存战绩明信片', shareCard: '📤 分享战绩', savedOk: '✅ 已保存！',
      roundLabel: '第 {r} 回合 · 已探索 {o}/{t} 格',
      awCollector: '💎 寻宝之王', awExplorer: '🗺️ 森林开拓者', awTraps: '🕳️ 陷阱磁铁',
      awSniper: '🏹 林间神射手', awScrolls: '📜 卷轴大师', awAllies: '🤝 森林之友',
      unitOpened: '{n} 格', unitTraps: '{n} 次', unitShots: '{n} 箭', unitScrolls: '{n} 卷', unitCrystals: '{n} 晶'
    },
    ja: {
      podiumSub: '探検リザルト＆表彰', awardsTitle: 'マッチアワード',
      saveCard: '📸 結果カードを保存', shareCard: '📤 結果をシェア', savedOk: '✅ 保存しました！',
      roundLabel: 'ラウンド {r} · {o}/{t} 解放',
      awCollector: '💎 秘宝ハンター', awExplorer: '🗺️ 森の開拓者', awTraps: '🕳️ 罠マグネット',
      awSniper: '🏹 森のスナイパー', awScrolls: '📜 巻物マスター', awAllies: '🤝 森の友',
      unitOpened: '{n} マス', unitTraps: '{n} 回', unitShots: '{n} 射', unitScrolls: '{n} 巻', unitCrystals: '{n} 個'
    }
  };

  function lang() { return window.MutalesyeI18n?.lang || 'ru'; }
  function vt(key, params) {
    const d = I18N[lang()] || I18N.ru;
    let s = d[key] || I18N.en[key] || I18N.ru[key] || key;
    if (params) s = s.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? String(params[k]) : '{' + k + '}'));
    return s;
  }

  function ensureStyles() {
    if (document.getElementById('mutalesye-victory-css')) return;
    const style = document.createElement('style');
    style.id = 'mutalesye-victory-css';
    style.textContent = `
      .vc-wrap { position: relative; display: grid; gap: 12px; margin: 10px 0 4px; overflow: hidden; }
      .vc-confetti { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 0; }
      .vc-confetti span {
        position: absolute; top: -12px; width: 7px; height: 7px; border-radius: 50%;
        background: radial-gradient(circle, #fff8d6 0%, #f5c962 60%, transparent 100%);
        box-shadow: 0 0 10px #ffe08a;
        animation: vcFall var(--dur, 4s) linear var(--del, 0s) infinite;
      }
      @keyframes vcFall {
        0% { transform: translateY(0) translateX(0) scale(0.7); opacity: 0; }
        15% { opacity: 0.9; }
        85% { opacity: 0.85; }
        100% { transform: translateY(340px) translateX(var(--dx, 24px)) scale(1.1); opacity: 0; }
      }
      .vc-podium {
        position: relative; z-index: 1;
        display: flex; align-items: flex-end; justify-content: center; gap: 12px; flex-wrap: wrap;
        padding: 16px 12px 12px; border-radius: 16px;
        background: radial-gradient(ellipse at 50% 25%, rgba(255, 224, 138, 0.16), rgba(10, 26, 23, 0.65) 70%);
        border: 1px solid rgba(255, 230, 166, 0.28);
      }
      .vc-winner-figs { display: flex; align-items: flex-end; justify-content: center; gap: 10px; }
      .vc-winner-figs img {
        width: 72px; height: 72px; object-fit: contain;
        filter: drop-shadow(0 10px 14px rgba(0, 0, 0, 0.65));
        animation: vcBounce 2.2s ease-in-out infinite;
      }
      .vc-winner-figs img:nth-child(2) { width: 84px; height: 84px; animation-delay: 0.25s; }
      .vc-winner-figs img:nth-child(3) { animation-delay: 0.5s; }
      @keyframes vcBounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-6px); }
      }
      .vc-meta { position: relative; z-index: 1; text-align: center; font-size: 0.84rem; color: #cde2d7; }
      .vc-awards {
        position: relative; z-index: 1;
        display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 8px;
      }
      .vc-award {
        padding: 9px 11px; border-radius: 12px;
        background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 232, 174, 0.22);
        display: flex; flex-direction: column; gap: 3px;
      }
      .vc-award small { font-size: 0.74rem; color: #f5d88b; font-weight: 700; }
      .vc-award strong { font-size: 0.88rem; color: #fff6dc; }
      .vc-award span { font-size: 0.77rem; color: #bed8cb; }
      .vc-share-row { position: relative; z-index: 1; display: flex; gap: 8px; flex-wrap: wrap; }
      .vc-share-row button { flex: 1 1 170px; }
    `;
    document.head.appendChild(style);
  }

  function ensureStats(state) {
    if (!state) return [];
    if (!Array.isArray(state.stats) || state.stats.length !== state.players.length) {
      state.stats = state.players.map(() => ({ opened: 0, traps: 0, shots: 0, scrolls: 0, allies: 0 }));
    }
    return state.stats;
  }

  function recordEvent(state, playerIdx, kind, delta = 1) {
    const arr = ensureStats(state);
    if (arr[playerIdx] && kind in arr[playerIdx]) arr[playerIdx][kind] += delta;
  }

  function computeAwards(state) {
    const stats = ensureStats(state);
    const awards = [];
    const pickBest = (fn, titleKey, unitKey) => {
      let bestI = -1, bestVal = 0;
      state.players.forEach((p, i) => {
        const v = fn(p, stats[i] || {});
        if (v > bestVal) { bestVal = v; bestI = i; }
      });
      if (bestI >= 0 && bestVal > 0) {
        awards.push({
          title: vt(titleKey),
          winner: state.players[bestI].name,
          value: vt(unitKey, { n: bestVal })
        });
      }
    };
    pickBest(p => p.score || 0, 'awCollector', 'unitCrystals');
    pickBest((_, s) => s.opened || 0, 'awExplorer', 'unitOpened');
    pickBest((_, s) => s.traps || 0, 'awTraps', 'unitTraps');
    pickBest((_, s) => s.shots || 0, 'awSniper', 'unitShots');
    pickBest((_, s) => s.scrolls || 0, 'awScrolls', 'unitScrolls');
    return awards.slice(0, 4);
  }

  function loadImg(src) {
    return new Promise(resolve => {
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });
  }

  async function generatePostcardBlob(state, { heroSkin, T }) {
    const c = document.createElement('canvas');
    c.width = 1200; c.height = 675;
    const ctx = c.getContext('2d');

    // Background artwork
    const bg = await loadImg('assets/cover-hero.jpg');
    if (bg) {
      const sc = Math.max(c.width / bg.naturalWidth, c.height / bg.naturalHeight);
      const dw = bg.naturalWidth * sc, dh = bg.naturalHeight * sc;
      ctx.drawImage(bg, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
    }
    const grd = ctx.createLinearGradient(0, 0, 0, c.height);
    grd.addColorStop(0, 'rgba(9, 24, 20, 0.72)');
    grd.addColorStop(0.5, 'rgba(10, 28, 24, 0.84)');
    grd.addColorStop(1, 'rgba(7, 18, 16, 0.96)');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, c.width, c.height);

    // Golden frame
    ctx.strokeStyle = 'rgba(255, 227, 148, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, c.width - 52, c.height - 52);

    // Header
    const winners = (state.winners || [0]).map(i => state.players[i]).filter(Boolean);
    const title = (winners.length === 1 ? '🏆 ' + (T('victory') || 'Победа!') : '🤝 ' + (T('draw') || 'Ничья!')) + ' · ' + (T('title') || 'Муталесье');
    ctx.fillStyle = '#ffe59c';
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText(vt('podiumSub').toUpperCase(), 62, 82);

    ctx.fillStyle = '#fff7e0';
    ctx.font = 'bold 52px Georgia, serif';
    ctx.fillText(title, 62, 144);

    const openCount = state.tiles.filter(t => t.camp === null && t.revealed).length;
    ctx.fillStyle = '#cbe2d5';
    ctx.font = '600 24px system-ui, sans-serif';
    ctx.fillText(vt('roundLabel', { r: state.round, o: openCount, t: state.size }), 62, 186);

    // Draw winning squad's hero figurines on right
    const winLead = winners[0] || state.players[0];
    const figs = await Promise.all((winLead?.heroes || []).slice(0, 3).map(h => loadImg(heroSkin(h).sprite)));
    figs.forEach((im, idx) => {
      if (!im) return;
      const sz = idx === 1 ? 210 : 178;
      const fx = 760 + idx * 125 - sz / 2;
      const fy = 260 - sz / 2 + (idx === 1 ? -14 : 10);
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.65)';
      ctx.shadowBlur = 22;
      ctx.drawImage(im, fx, fy, sz, sz);
      ctx.restore();
    });

    // Leaderboard on left
    const sorted = state.players.slice().sort((a, b) => b.score - a.score);
    sorted.slice(0, 5).forEach((pl, idx) => {
      const y = 230 + idx * 54;
      ctx.fillStyle = idx === 0 ? 'rgba(255, 224, 138, 0.18)' : 'rgba(255, 255, 255, 0.07)';
      ctx.fillRect(62, y, 540, 44);
      ctx.fillStyle = pl.color || '#ffe394';
      ctx.fillRect(62, y, 8, 44);
      ctx.fillStyle = '#fff6dc';
      ctx.font = idx === 0 ? 'bold 24px system-ui, sans-serif' : '600 22px system-ui, sans-serif';
      ctx.fillText(`${idx + 1}. ${pl.name}`, 86, y + 30);
      ctx.fillStyle = '#ffe59c';
      ctx.textAlign = 'right';
      ctx.fillText(`💎 ${pl.score}`, 584, y + 30);
      ctx.textAlign = 'left';
    });

    // Awards strip at bottom
    const awards = computeAwards(state);
    awards.forEach((aw, idx) => {
      const w = 258, x = 62 + idx * 274, y = 515;
      ctx.fillStyle = 'rgba(18, 46, 38, 0.85)';
      ctx.fillRect(x, y, w, 92);
      ctx.strokeStyle = 'rgba(255, 227, 148, 0.34)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, w, 92);
      ctx.fillStyle = '#f5d88b';
      ctx.font = 'bold 16px system-ui, sans-serif';
      ctx.fillText(aw.title.slice(0, 24), x + 14, y + 28);
      ctx.fillStyle = '#fff6dc';
      ctx.font = 'bold 21px Georgia, serif';
      ctx.fillText(aw.winner.slice(0, 18), x + 14, y + 58);
      ctx.fillStyle = '#bfe0d0';
      ctx.font = '600 16px system-ui, sans-serif';
      ctx.fillText(aw.value, x + 14, y + 80);
    });

    // Footer watermark
    ctx.fillStyle = 'rgba(210, 232, 220, 0.72)';
    ctx.font = '600 16px system-ui, sans-serif';
    ctx.fillText('paruvar.github.io/mutalesye · ' + new Date().toLocaleDateString(), 62, 636);

    return new Promise(resolve => c.toBlob(resolve, 'image/png'));
  }

  function renderInto(bodyEl, state, { heroSkin, T, button }) {
    ensureStyles();
    const wrap = document.createElement('div');
    wrap.className = 'vc-wrap';

    // Golden firefly confetti
    const conf = document.createElement('div');
    conf.className = 'vc-confetti';
    for (let i = 0; i < 16; i++) {
      const sp = document.createElement('span');
      sp.style.left = ((i * 6.3 + 3) % 96) + '%';
      sp.style.setProperty('--dur', (3.2 + (i % 4) * 0.7) + 's');
      sp.style.setProperty('--del', ((i * 0.31) % 2.4) + 's');
      sp.style.setProperty('--dx', ((i % 2 ? 1 : -1) * (14 + (i % 3) * 14)) + 'px');
      conf.appendChild(sp);
    }
    wrap.appendChild(conf);

    // Podium figurines of winner(s)
    const winners = (state.winners || [0]).map(i => state.players[i]).filter(Boolean);
    const lead = winners[0] || state.players[0];
    const podium = document.createElement('div');
    podium.className = 'vc-podium';
    const figRow = document.createElement('div');
    figRow.className = 'vc-winner-figs';
    (lead?.heroes || []).slice(0, 3).forEach(h => {
      const sk = heroSkin(h);
      const im = document.createElement('img');
      im.src = sk.sprite;
      im.alt = h.role;
      figRow.appendChild(im);
    });
    podium.appendChild(figRow);
    wrap.appendChild(podium);

    const openCount = state.tiles.filter(t => t.camp === null && t.revealed).length;
    const meta = document.createElement('div');
    meta.className = 'vc-meta';
    meta.textContent = vt('roundLabel', { r: state.round, o: openCount, t: state.size });
    wrap.appendChild(meta);

    // Awards cards
    const awards = computeAwards(state);
    if (awards.length) {
      const awGrid = document.createElement('div');
      awGrid.className = 'vc-awards';
      awards.forEach(aw => {
        const card = document.createElement('div');
        card.className = 'vc-award';
        const sm = document.createElement('small'); sm.textContent = aw.title;
        const st = document.createElement('strong'); st.textContent = aw.winner;
        const sp = document.createElement('span'); sp.textContent = aw.value;
        card.append(sm, st, sp);
        awGrid.appendChild(card);
      });
      wrap.appendChild(awGrid);
    }

    // Save / Share PNG Postcard
    const shareRow = document.createElement('div');
    shareRow.className = 'vc-share-row';
    const saveBtn = button(vt('saveCard'), 'secondary', async () => {
      const blob = await generatePostcardBlob(state, { heroSkin, T });
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mutalesye-victory-r${state.round}.png`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      saveBtn.textContent = vt('savedOk');
      setTimeout(() => { saveBtn.textContent = vt('saveCard'); }, 2400);
    });
    shareRow.appendChild(saveBtn);

    if (navigator.share && navigator.canShare) {
      const shBtn = button(vt('shareCard'), 'secondary', async () => {
        const blob = await generatePostcardBlob(state, { heroSkin, T });
        if (!blob) return;
        const file = new File([blob], `mutalesye-victory-r${state.round}.png`, { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          navigator.share({ title: T('title') || 'Муталесье', files: [file] }).catch(() => {});
        }
      });
      shareRow.appendChild(shBtn);
    }
    wrap.appendChild(shareRow);
    bodyEl.appendChild(wrap);
  }

  window.MutalesyeVictory = {
    t: vt,
    ensureStats,
    recordEvent,
    computeAwards,
    renderInto,
    generatePostcardBlob
  };
})();
