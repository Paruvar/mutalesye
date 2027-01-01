/* Mutalesye Visual Card Scanner — 100% On-Device Offline Camera & Photo Matcher
   Works across /physical/, /rules.html, and /index.html with zero external API keys. */
(() => {
  'use strict';

  const UI = {
    ru: {
      title: 'Сканер карточек',
      sub: 'Наведите камеру на карточку или загрузите фото — правило откроется сразу',
      close: 'Закрыть',
      startCam: '📷 Включить камеру',
      snapBtn: '🔍 Распознать сейчас',
      photoBtn: '🖼️ Фото / Галерея',
      torchBtn: '🔦 Свет',
      torchOn: '🔦 Свет: Вкл',
      searchPh: 'Или найдите по номеру / названию (напр. 078, T10, портал)...',
      hintFrame: 'Наведите на карточку (любой угол) — рамка поймает её сама',
      camStarting: 'Запускаем заднюю камеру...',
      camDenied: 'Нет доступа к живой камере. Нажмите «Фото / Галерея» — это работает на любом телефоне!',
      camHttps: 'Живая камера работает по HTTPS. Используйте «Фото / Галерея» или поиск ниже.',
      scanning: 'Ищем совпадение в базе из 127 карточек...',
      matchedExact: 'Точное совпадение',
      matchedHigh: 'Высокая точность',
      matchedCheck: 'Проверьте похожие ниже',
      speak: '🔊 Озвучить',
      stopSpeak: '⏹ Стоп',
      scanNext: '📷 Другая карточка',
      openAtlas: '📖 Открыть в Атласе',
      top3Title: 'Ближайшие совпадения (нажмите, если нужна другая):',
      d6Title: '🎲 Для настольной версии (d6)',
      printTitle: 'Оригинальное правило V5',
      searchResults: 'Результаты поиска',
      noSearch: 'Карточки не найдены. Попробуйте другое слово или номер от 001 до 117.',
      loadingDb: 'Загрузка базы отпечатков...',
      dbError: 'Не удалось загрузить базу карточек. Обновите страницу.',
      autoLock: 'Найдено: {title} — держите секунду...',
      cat: {
        neutral: 'Поляны и стоянки', safe: 'Безопасное убежище', path: 'Пути и переходы',
        delay: 'Задержки и ловушки', scout: 'Разведка леса', loot: 'Добыча и припасы', ally: 'Союзник отряда'
      }
    },
    en: {
      title: 'Card Scanner',
      sub: 'Point your camera at any card or upload a photo to view its rules instantly',
      close: 'Close',
      startCam: '📷 Start Camera',
      snapBtn: '🔍 Identify Now',
      photoBtn: '🖼️ Photo / Gallery',
      torchBtn: '🔦 Light',
      torchOn: '🔦 Light: On',
      searchPh: 'Or search by number / name (e.g. 078, T10, portal)...',
      hintFrame: 'Point at any card (any angle) — auto-locks when sharp',
      camStarting: 'Starting rear camera...',
      camDenied: 'Live camera unavailable. Tap "Photo / Gallery" — works on every phone!',
      camHttps: 'Live camera requires HTTPS. Use "Photo / Gallery" or search below.',
      scanning: 'Matching against all 127 cards...',
      matchedExact: 'Exact Match',
      matchedHigh: 'High Confidence',
      matchedCheck: 'Check close matches below',
      speak: '🔊 Read Aloud',
      stopSpeak: '⏹ Stop',
      scanNext: '📷 Scan Another',
      openAtlas: '📖 Open in Atlas',
      top3Title: 'Closest matches (tap if another card fits better):',
      d6Title: '🎲 Tabletop Edition (d6)',
      printTitle: 'Printed Edition Rule V5',
      searchResults: 'Search Results',
      noSearch: 'No cards found. Try another word or number (001–117).',
      loadingDb: 'Loading card database...',
      dbError: 'Failed to load card database. Please reload.',
      autoLock: 'Detected: {title} — hold steady...',
      cat: {
        neutral: 'Clearings & Camps', safe: 'Safe Sanctuary', path: 'Paths & Transitions',
        delay: 'Delays & Traps', scout: 'Forest Scouting', loot: 'Loot & Supplies', ally: 'Squad Ally'
      }
    },
    es: {
      title: 'Escáner de Cartas',
      sub: 'Apunta la cámara a una carta o sube una foto para ver su regla al instante',
      close: 'Cerrar',
      startCam: '📷 Activar cámara',
      snapBtn: '🔍 Identificar ahora',
      photoBtn: '🖼️ Foto / Galería',
      searchPh: 'O busca por número / nombre (ej. 078, portal)...',
      hintFrame: 'Coloca la carta cuadrada dentro del marco dorado',
      camStarting: 'Iniciando cámara trasera...',
      camDenied: 'Sin acceso a cámara en vivo. Usa «Foto / Galería» — ¡funciona en cualquier móvil!',
      camHttps: 'La cámara requiere HTTPS. Usa «Foto / Galería» o busca abajo.',
      scanning: 'Buscando entre las 117 cartas...',
      matchedExact: 'Coincidencia exacta',
      matchedHigh: 'Alta precisión',
      matchedCheck: 'Revisa opciones similares abajo',
      speak: '🔊 Escuchar',
      stopSpeak: '⏹ Detener',
      scanNext: '📷 Otra carta',
      openAtlas: '📖 Abrir en Atlas',
      top3Title: 'Coincidencias cercanas (toca para cambiar):',
      d6Title: '🎲 Edición Física (d6)',
      printTitle: 'Regla Impresa V5',
      searchResults: 'Resultados',
      noSearch: 'No se encontraron cartas.',
      loadingDb: 'Cargando base de cartas...',
      dbError: 'Error al cargar la base.',
      autoLock: 'Detectada: {title}...',
      cat: { neutral: 'Claros', safe: 'Refugio', path: 'Rutas', delay: 'Trampas', scout: 'Exploración', loot: 'Botín', ally: 'Aliado' }
    },
    de: {
      title: 'Karten-Scanner',
      sub: 'Kamera auf eine Karte richten oder Foto hochladen — Regel erscheint sofort',
      close: 'Schließen',
      startCam: '📷 Kamera starten',
      snapBtn: '🔍 Jetzt erkennen',
      photoBtn: '🖼️ Foto / Galerie',
      searchPh: 'Oder nach Nummer / Name suchen (z. B. 078)...',
      hintFrame: 'Quadratische Karte in den goldenen Rahmen halten',
      camStarting: 'Rückkamera wird gestartet...',
      camDenied: 'Live-Kamera blockiert. Tippe auf „Foto / Galerie“!',
      camHttps: 'Live-Kamera braucht HTTPS. Nutze „Foto / Galerie“.',
      scanning: 'Vergleiche mit allen 117 Karten...',
      matchedExact: 'Exakter Treffer',
      matchedHigh: 'Hohe Genauigkeit',
      matchedCheck: 'Ähnliche Karten unten prüfen',
      speak: '🔊 Vorlesen',
      stopSpeak: '⏹ Stopp',
      scanNext: '📷 Nächste Karte',
      openAtlas: '📖 Im Atlas öffnen',
      top3Title: 'Ähnlichste Treffer (antippen zum Wechseln):',
      d6Title: '🎲 Brettspiel-Edition (d6)',
      printTitle: 'Gedruckte Regel V5',
      searchResults: 'Suchergebnisse',
      noSearch: 'Keine Karten gefunden.',
      loadingDb: 'Kartendatenbank wird geladen...',
      dbError: 'Datenbank konnte nicht geladen werden.',
      autoLock: 'Erkannt: {title}...',
      cat: { neutral: 'Lichtungen', safe: 'Schutzort', path: 'Wege', delay: 'Fallen', scout: 'Aufklärung', loot: 'Beute', ally: 'Verbündeter' }
    },
    fr: {
      title: 'Scanner de Cartes',
      sub: 'Pointez la caméra vers une carte ou importez une photo pour lire sa règle',
      close: 'Fermer',
      startCam: '📷 Activer caméra',
      snapBtn: '🔍 Identifier',
      photoBtn: '🖼️ Photo / Galerie',
      searchPh: 'Ou cherchez par numéro / nom (ex. 078)...',
      hintFrame: 'Placez la carte carrée dans le cadre doré',
      camStarting: 'Démarrage de la caméra...',
      camDenied: 'Caméra indisponible. Utilisez « Photo / Galerie » !',
      camHttps: 'Caméra en direct disponible en HTTPS. Utilisez « Photo / Galerie ».',
      scanning: 'Recherche parmi 117 cartes...',
      matchedExact: 'Correspondance exacte',
      matchedHigh: 'Haute précision',
      matchedCheck: 'Vérifiez les cartes proches ci-dessous',
      speak: '🔊 Écouter',
      stopSpeak: '⏹ Stop',
      scanNext: '📷 Autre carte',
      openAtlas: '📖 Ouvrir l’Atlas',
      top3Title: 'Cartes les plus proches :',
      d6Title: '🎲 Édition Physique (d6)',
      printTitle: 'Règle Imprimée V5',
      searchResults: 'Résultats',
      noSearch: 'Aucune carte trouvée.',
      loadingDb: 'Chargement de la base...',
      dbError: 'Erreur de chargement.',
      autoLock: 'Détectée : {title}...',
      cat: { neutral: 'Clairières', safe: 'Refuge', path: 'Chemins', delay: 'Pièges', scout: 'Éclaireur', loot: 'Butin', ally: 'Allié' }
    },
    pt: {
      title: 'Scanner de Cartas',
      sub: 'Aponte a câmera para uma carta ou envie uma foto para ver sua regra',
      close: 'Fechar',
      startCam: '📷 Ligar câmera',
      snapBtn: '🔍 Identificar agora',
      photoBtn: '🖼️ Foto / Galeria',
      searchPh: 'Ou busque por número / nome (ex. 078)...',
      hintFrame: 'Alinhe a carta quadrada dentro da moldura dourada',
      camStarting: 'Iniciando câmera traseira...',
      camDenied: 'Câmera indisponível. Use «Foto / Galeria»!',
      camHttps: 'Câmera ao vivo exige HTTPS. Use «Foto / Galeria».',
      scanning: 'Buscando entre 117 cartas...',
      matchedExact: 'Correspondência exata',
      matchedHigh: 'Alta precisão',
      matchedCheck: 'Confira opções próximas abaixo',
      speak: '🔊 Ouvir',
      stopSpeak: '⏹ Parar',
      scanNext: '📷 Outra carta',
      openAtlas: '📖 Abrir no Atlas',
      top3Title: 'Cartas mais parecidas:',
      d6Title: '🎲 Edição Física (d6)',
      printTitle: 'Regra Impressa V5',
      searchResults: 'Resultados',
      noSearch: 'Nenhuma carta encontrada.',
      loadingDb: 'Carregando base...',
      dbError: 'Erro ao carregar a base.',
      autoLock: 'Detectada: {title}...',
      cat: { neutral: 'Clareiras', safe: 'Abrigo', path: 'Caminhos', delay: 'Armadilhas', scout: 'Exploração', loot: 'Tesouro', ally: 'Aliado' }
    },
    zh: {
      title: '卡牌拍照识别',
      sub: '将摄像头对准卡牌或上传照片，立即查看规则说明',
      close: '关闭',
      startCam: '📷 开启摄像头',
      snapBtn: '🔍 立即识别',
      photoBtn: '🖼️ 拍照 / 相册',
      searchPh: '或按编号/名称搜索（例如 078）...',
      hintFrame: '请将方形卡牌对准金色取景框内',
      camStarting: '正在开启后置摄像头...',
      camDenied: '无法打开实时摄像头，请点击「拍照 / 相册」。',
      camHttps: '实时摄像头需要 HTTPS，请使用「拍照 / 相册」。',
      scanning: '正在比对 117 张卡牌数据库...',
      matchedExact: '精准匹配',
      matchedHigh: '高置信度',
      matchedCheck: '可点击下方相似卡牌核对',
      speak: '🔊 语音播报',
      stopSpeak: '⏹ 停止',
      scanNext: '📷 扫描下一张',
      openAtlas: '📖 在图鉴中查看',
      top3Title: '最接近的候选卡牌（点击切换）：',
      d6Title: '🎲 实体桌游版 (d6)',
      printTitle: '纸质版规则 V5',
      searchResults: '搜索结果',
      noSearch: '未找到匹配卡牌。',
      loadingDb: '正在加载特征库...',
      dbError: '特征库加载失败。',
      autoLock: '识别到：{title}...',
      cat: { neutral: '普通林地', safe: '安全庇护所', path: '通道与路径', delay: '延迟与陷阱', scout: '森林侦察', loot: '宝物与补给', ally: '盟友' }
    },
    ja: {
      title: 'カードスキャナー',
      sub: 'カメラをカードに向けるか写真をアップロードしてルールを即表示',
      close: '閉じる',
      startCam: '📷 カメラ起動',
      snapBtn: '🔍 今すぐ判定',
      photoBtn: '🖼️ 写真 / ギャラリー',
      searchPh: '番号や名前で検索（例：078）...',
      hintFrame: '正方形のカードを金色の枠に合わせてください',
      camStarting: '背面カメラを起動中...',
      camDenied: 'カメラにアクセスできません。「写真 / ギャラリー」をお使いください。',
      camHttps: 'ライブカメラにはHTTPSが必要です。「写真 / ギャラリー」をご利用ください。',
      scanning: '全117枚のデータベースと照合中...',
      matchedExact: '完全一致',
      matchedHigh: '高精度一致',
      matchedCheck: '下の候補もご確認ください',
      speak: '🔊 読み上げ',
      stopSpeak: '⏹ 停止',
      scanNext: '📷 別のカードをスキャン',
      openAtlas: '📖 図鑑で開く',
      top3Title: '近い候補（タップで切替）：',
      d6Title: '🎲 ボードゲーム版 (d6)',
      printTitle: '印刷版ルール V5',
      searchResults: '検索結果',
      noSearch: '該当するカードがありません。',
      loadingDb: 'データベース読み込み中...',
      dbError: '読み込みに失敗しました。',
      autoLock: '検出：{title}...',
      cat: { neutral: '空き地', safe: '安全地帯', path: '道と移動', delay: '罠と足止め', scout: '偵察', loot: '宝と補給', ally: '仲間' }
    }
  };

  function getLang() {
    return window.MutalesyeI18n?.lang || 'ru';
  }
  function getLocale() {
    return window.MutalesyeI18n?.locale || 'ru-RU';
  }
  function tr(key) {
    const lang = getLang();
    return (UI[lang] && UI[lang][key]) || UI.ru[key] || key;
  }
  function defaultPrefix() {
    return /\/physical(\/|$)/i.test(location.pathname) ? '../' : './';
  }

  // --- Engine 1: Local ORB-256 Keypoints + 2D Similarity Geometric Verification (Rotation/Scale/Shift/Glare Invariant) ---
  const ORB_NBITS = 256;
  const BRIEF_PAIRS = (() => {
    let s = 13374209;
    const rand = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
    const gauss = () => {
      const u = Math.max(1e-6, rand()), v = rand();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };
    const pairs = new Int8Array(ORB_NBITS * 4);
    for (let i = 0; i < ORB_NBITS; i++) {
      let x1, y1, x2, y2;
      do {
        x1 = Math.max(-12, Math.min(12, Math.round(gauss() * 4.8)));
        y1 = Math.max(-12, Math.min(12, Math.round(gauss() * 4.8)));
        x2 = Math.max(-12, Math.min(12, Math.round(gauss() * 4.8)));
        y2 = Math.max(-12, Math.min(12, Math.round(gauss() * 4.8)));
      } while (Math.hypot(x1 - x2, y1 - y2) < 3);
      pairs[i * 4] = x1; pairs[i * 4 + 1] = y1; pairs[i * 4 + 2] = x2; pairs[i * 4 + 3] = y2;
    }
    return pairs;
  })();
  const FAST_OFF = [
    [0,-3],[1,-3],[2,-2],[3,-1],[3,0],[3,1],[2,2],[1,3],
    [0,3],[-1,3],[-2,2],[-3,1],[-3,0],[-3,-1],[-2,-2],[-1,-3]
  ];

  function popcnt32(v) {
    v = v - ((v >>> 1) & 0x55555555);
    v = (v & 0x33333333) + ((v >>> 2) & 0x33333333);
    return (((v + (v >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24;
  }

  function wrapAngle(a) {
    while (a > Math.PI) a -= 2 * Math.PI;
    while (a < -Math.PI) a += 2 * Math.PI;
    return a;
  }

  function canvasToGraySmooth(srcCanvas, targetMaxDim) {
    const sw = srcCanvas.width, sh = srcCanvas.height;
    const sc = targetMaxDim / Math.max(sw, sh);
    const w = Math.max(32, Math.round(sw * sc));
    const h = Math.max(32, Math.round(sh * sc));
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(srcCanvas, 0, 0, w, h);
    const d = ctx.getImageData(0, 0, w, h).data;
    const raw = new Uint8Array(w * h);
    for (let i = 0, p = 0; p < raw.length; p++, i += 4) {
      raw[p] = (77 * d[i] + 150 * d[i + 1] + 29 * d[i + 2]) >> 8;
    }
    const sm = new Uint8Array(w * h);
    for (let y = 1; y < h - 1; y++) {
      const row = y * w;
      for (let x = 1; x < w - 1; x++) {
        const p = row + x;
        sm[p] = (
          raw[p - w - 1] + 2 * raw[p - w] + raw[p - w + 1] +
          2 * raw[p - 1] + 4 * raw[p] + 2 * raw[p + 1] +
          raw[p + w - 1] + 2 * raw[p + w] + raw[p + w + 1]
        ) >> 4;
      }
    }
    return { w, h, gray: sm };
  }

  function detectOrbLevel(gray, w, h, maxPts, gridDiv, marginPx) {
    const m = Math.max(15, marginPx || 15);
    if (w <= m * 2 + 4 || h <= m * 2 + 4) return [];
    const off = FAST_OFF.map(([dx, dy]) => dy * w + dx);
    let cands = [];
    for (const thresh of [12, 6]) {
      cands = [];
      for (let y = m; y < h - m; y++) {
        const row = y * w;
        for (let x = m; x < w - m; x++) {
          const p = row + x;
          const v = gray[p];
          const hi = (gray[p + off[0]] > v + thresh) + (gray[p + off[4]] > v + thresh) + (gray[p + off[8]] > v + thresh) + (gray[p + off[12]] > v + thresh);
          const lo = (gray[p + off[0]] < v - thresh) + (gray[p + off[4]] < v - thresh) + (gray[p + off[8]] < v - thresh) + (gray[p + off[12]] < v - thresh);
          if (hi < 3 && lo < 3) continue;
          let runHi = 0, maxHi = 0, runLo = 0, maxLo = 0;
          for (let k = 0; k < 25; k++) {
            const pv = gray[p + off[k & 15]];
            if (pv > v + thresh) { runHi++; if (runHi > maxHi) maxHi = runHi; } else runHi = 0;
            if (pv < v - thresh) { runLo++; if (runLo > maxLo) maxLo = runLo; } else runLo = 0;
          }
          if (maxHi < 9 && maxLo < 9) continue;
          let sxx = 0, syy = 0, sxy = 0;
          for (let dy = -1; dy <= 1; dy++) {
            const rp = (y + dy) * w + x;
            for (let dx = -1; dx <= 1; dx++) {
              const q = rp + dx;
              const gx = gray[q + 1] - gray[q - 1];
              const gy = gray[q + w] - gray[q - w];
              sxx += gx * gx; syy += gy * gy; sxy += gx * gy;
            }
          }
          const tr = sxx + syy;
          const harris = (sxx * syy - sxy * sxy) - 0.04 * tr * tr;
          if (harris > 400) cands.push({ x, y, s: harris });
        }
      }
      if (cands.length >= maxPts * 2) break;
    }
    cands.sort((a, b) => b.s - a.s);
    const gDiv = gridDiv || 4;
    const perCell = Math.max(3, Math.ceil(maxPts / (gDiv * gDiv)) + 2);
    const cellCounts = new Int16Array(gDiv * gDiv);
    const kept = [];
    const nmsR2 = 20;
    for (let i = 0; i < cands.length && kept.length < maxPts; i++) {
      const pt = cands[i];
      const cx = Math.min(gDiv - 1, Math.floor(((pt.x - m) / Math.max(1, w - 2 * m)) * gDiv));
      const cy = Math.min(gDiv - 1, Math.floor(((pt.y - m) / Math.max(1, h - 2 * m)) * gDiv));
      const cellIdx = cy * gDiv + cx;
      if (cellCounts[cellIdx] >= perCell) continue;
      let close = false;
      for (let j = 0; j < kept.length; j++) {
        const dx = kept[j].x - pt.x, dy = kept[j].y - pt.y;
        if (dx * dx + dy * dy < nmsR2) { close = true; break; }
      }
      if (close) continue;
      cellCounts[cellIdx]++;
      kept.push(pt);
    }
    const out = [];
    for (let i = 0; i < kept.length; i++) {
      const { x, y } = kept[i];
      let m10 = 0, m01 = 0;
      for (let dy = -6; dy <= 6; dy++) {
        const row = (y + dy) * w;
        const maxDx = Math.floor(Math.sqrt(36 - dy * dy));
        for (let dx = -maxDx; dx <= maxDx; dx++) {
          const val = gray[row + x + dx];
          m10 += dx * val; m01 += dy * val;
        }
      }
      const angle = Math.atan2(m01, m10);
      const ca = Math.cos(angle), sa = Math.sin(angle);
      const d = new Uint32Array(8);
      for (let b = 0; b < ORB_NBITS; b++) {
        const ox1 = BRIEF_PAIRS[b * 4], oy1 = BRIEF_PAIRS[b * 4 + 1];
        const ox2 = BRIEF_PAIRS[b * 4 + 2], oy2 = BRIEF_PAIRS[b * 4 + 3];
        const px1 = Math.round(x + ox1 * ca - oy1 * sa);
        const py1 = Math.round(y + ox1 * sa + oy1 * ca);
        const px2 = Math.round(x + ox2 * ca - oy2 * sa);
        const py2 = Math.round(y + ox2 * sa + oy2 * ca);
        const p1 = py1 * w + px1, p2 = py2 * w + px2;
        const s1 = gray[p1 - w - 1] + gray[p1 - w] + gray[p1 - w + 1] + gray[p1 - 1] + gray[p1] + gray[p1 + 1] + gray[p1 + w - 1] + gray[p1 + w] + gray[p1 + w + 1];
        const s2 = gray[p2 - w - 1] + gray[p2 - w] + gray[p2 - w + 1] + gray[p2 - 1] + gray[p2] + gray[p2 + 1] + gray[p2 + w - 1] + gray[p2 + w] + gray[p2 + w + 1];
        if (s1 < s2) d[b >>> 5] |= (1 << (b & 31));
      }
      out.push({ x: x / w, y: y / h, ang: angle, d });
    }
    return out;
  }

  function extractOrbMultiScale(srcCanvas, levels) {
    const all = [];
    for (let i = 0; i < levels.length; i++) {
      const lv = levels[i];
      const { w, h, gray } = canvasToGraySmooth(srcCanvas, lv.dim);
      const pts = detectOrbLevel(gray, w, h, lv.pts, lv.grid || 4, lv.margin || 15);
      for (let j = 0; j < pts.length; j++) all.push(pts[j]);
    }
    return all;
  }

  function geometricVerify(matches) {
    if (matches.length < 2) return { inliers: matches.length, gScore: matches.length * 0.4 };
    const n = matches.length;
    let bestInliers = 1, bestScore = 0;
    const limit = Math.min(n, 56);
    for (let i = 0; i < limit; i++) {
      const a = matches[i];
      const dthA = wrapAngle(a.qang - a.cang);
      for (let j = i + 1; j < limit; j++) {
        const b = matches[j];
        const dthB = wrapAngle(b.qang - b.cang);
        if (Math.abs(wrapAngle(dthA - dthB)) > 0.50) continue;
        const dcx = b.cx - a.cx, dcy = b.cy - a.cy;
        const dqx = b.qx - a.qx, dqy = b.qy - a.qy;
        const lc = Math.hypot(dcx, dcy), lq = Math.hypot(dqx, dqy);
        if (lc < 0.04 || lq < 0.03) continue;
        const scale = lq / lc;
        if (scale < 0.18 || scale > 3.0) continue;
        const rot = wrapAngle(Math.atan2(dqy, dqx) - Math.atan2(dcy, dcx));
        if (Math.abs(wrapAngle(rot - dthA)) > 0.50) continue;

        const cosR = Math.cos(rot) * scale, sinR = Math.sin(rot) * scale;
        const tx = a.qx - (a.cx * cosR - a.cy * sinR);
        const ty = a.qy - (a.cx * sinR + a.cy * cosR);
        const tol = Math.max(0.042, 0.062 * scale);
        const tol2 = tol * tol;
        let inl = 0, wScore = 0;
        for (let k = 0; k < n; k++) {
          const m = matches[k];
          const px = m.cx * cosR - m.cy * sinR + tx;
          const py = m.cx * sinR + m.cy * cosR + ty;
          const ex = px - m.qx, ey = py - m.qy;
          if (ex * ex + ey * ey <= tol2) {
            if (Math.abs(wrapAngle(wrapAngle(m.qang - m.cang) - rot)) <= 0.55) {
              inl++;
              wScore += (92 - m.dist) / 92;
            }
          }
        }
        if (inl > bestInliers || (inl === bestInliers && wScore > bestScore)) {
          bestInliers = inl; bestScore = wScore;
        }
      }
    }
    return { inliers: bestInliers, gScore: bestScore };
  }

  let orbDbPromise = null;
  let orbDbPrefixLoaded = null;

  function loadOrbDatabase(prefix) {
    const pfx = prefix || defaultPrefix();
    if (orbDbPromise && orbDbPrefixLoaded === pfx) return orbDbPromise;
    orbDbPrefixLoaded = pfx;
    orbDbPromise = fetch(pfx + 'assets/card-orb.bin?v=1')
      .then(r => { if (!r.ok) throw new Error('ORB HTTP ' + r.status); return r.arrayBuffer(); })
      .then(buf => {
        const dv = new DataView(buf);
        const magic = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
        if (magic !== 'MOR2') throw new Error('Bad ORB magic');
        const numCards = dv.getUint16(4, true);
        const totalPts = dv.getUint32(8, true);
        const cardIds = new Array(numCards);
        for (let i = 0; i < numCards; i++) {
          let s = '';
          for (let k = 0; k < 4; k++) s += String.fromCharCode(dv.getUint8(12 + i * 4 + k));
          cardIds[i] = s.trim();
        }
        const headerBytes = 12 + numCards * 4;
        const cardIdx = new Uint16Array(totalPts);
        const px = new Float32Array(totalPts);
        const py = new Float32Array(totalPts);
        const pang = new Float32Array(totalPts);
        const desc = new Uint32Array(totalPts * 8);
        let off = headerBytes;
        for (let i = 0; i < totalPts; i++, off += 40) {
          cardIdx[i] = dv.getUint16(off, true);
          px[i] = dv.getUint8(off + 2) / 255;
          py[i] = dv.getUint8(off + 3) / 255;
          pang[i] = (dv.getUint8(off + 4) / 255) * (2 * Math.PI) - Math.PI;
          const o8 = i * 8;
          for (let k = 0; k < 8; k++) desc[o8 + k] = dv.getUint32(off + 8 + k * 4, true);
        }
        return { numCards, totalPts, cardIds, cardIdx, px, py, pang, desc };
      });
    return orbDbPromise;
  }

  function rankCanvasOrb(canvas, orbDb, levels) {
    const qPts = extractOrbMultiScale(canvas, levels);
    const { numCards, totalPts, cardIds, cardIdx, px, py, pang, desc } = orbDb;
    const perCard = Array.from({ length: numCards }, () => []);
    const aspect = canvas.width / Math.max(1, canvas.height);
    const sx = aspect >= 1 ? aspect : 1;
    const sy = aspect < 1 ? 1 / aspect : 1;

    for (let qi = 0; qi < qPts.length; qi++) {
      const q = qPts[qi];
      const q0 = q.d[0], q1 = q.d[1], q2 = q.d[2], q3 = q.d[3];
      const q4 = q.d[4], q5 = q.d[5], q6 = q.d[6], q7 = q.d[7];
      let bestDist = 999, bestIdx = -1, bestCard = -1, secDist = 999;

      for (let bi = 0, o = 0; bi < totalPts; bi++, o += 8) {
        const d = popcnt32(q0 ^ desc[o]) + popcnt32(q1 ^ desc[o + 1]) + popcnt32(q2 ^ desc[o + 2]) + popcnt32(q3 ^ desc[o + 3])
                + popcnt32(q4 ^ desc[o + 4]) + popcnt32(q5 ^ desc[o + 5]) + popcnt32(q6 ^ desc[o + 6]) + popcnt32(q7 ^ desc[o + 7]);
        if (d < bestDist) {
          const ci = cardIdx[bi];
          if (ci !== bestCard) secDist = bestDist;
          bestDist = d; bestIdx = bi; bestCard = ci;
        } else if (d < secDist && cardIdx[bi] !== bestCard) {
          secDist = d;
        }
      }
      if (bestDist <= 88 && bestDist <= secDist * 0.90) {
        perCard[bestCard].push({
          qx: q.x * sx, qy: q.y * sy, qang: q.ang,
          cx: px[bestIdx], cy: py[bestIdx], cang: pang[bestIdx],
          dist: bestDist
        });
      }
    }

    const prelim = perCard.map((arr, ci) => ({ ci, count: arr.length }))
      .filter(x => x.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 14);

    return prelim.map(x => {
      const arr = perCard[x.ci].sort((a, b) => a.dist - b.dist);
      const gv = geometricVerify(arr);
      // Convert geometric inliers to calibrated 0..0.99 confidence score
      const conf = gv.inliers >= 12 ? Math.min(0.99, 0.93 + (gv.inliers - 12) * 0.008)
                 : gv.inliers >= 7  ? 0.80 + (gv.inliers - 7) * 0.025
                 : gv.inliers >= 4  ? 0.62 + (gv.inliers - 4) * 0.055
                 : Math.min(0.49, 0.20 + gv.gScore * 0.14);
      return { id: cardIds[x.ci], inliers: gv.inliers, gScore: gv.gScore, raw: x.count, score: conf, method: 'orb' };
    }).sort((a, b) => (b.inliers - a.inliers) || (b.gScore - a.gScore));
  }

  // --- Engine 2 (Fallback for heavily blurred / featureless shots): 8x8 YCbCr+Edge+Hist ---
  function extractCardVec(srcCanvas, cropFrac = 0.84) {
    const c = document.createElement('canvas');
    c.width = 16; c.height = 16;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    const sw = srcCanvas.width, sh = srcCanvas.height;
    const side = Math.max(8, Math.min(sw, sh) * cropFrac);
    const sx = (sw - side) / 2, sy = (sh - side) / 2;
    ctx.drawImage(srcCanvas, sx, sy, side, side, 0, 0, 16, 16);
    const d = ctx.getImageData(0, 0, 16, 16).data;

    const Y = new Float32Array(64), Cb = new Float32Array(64), Cr = new Float32Array(64);
    const hist = new Float32Array(24);

    for (let gy = 0; gy < 8; gy++) {
      for (let gx = 0; gx < 8; gx++) {
        let ySum = 0, cbSum = 0, crSum = 0;
        for (let dy = 0; dy < 2; dy++) {
          for (let dx = 0; dx < 2; dx++) {
            const i = ((gy * 2 + dy) * 16 + (gx * 2 + dx)) * 4;
            const r = d[i], g = d[i + 1], b = d[i + 2];
            ySum += 0.299 * r + 0.587 * g + 0.114 * b;
            cbSum += -0.1687 * r - 0.3313 * g + 0.5 * b;
            crSum += 0.5 * r - 0.4187 * g - 0.0813 * b;

            const rf = r / 255, gf = g / 255, bf = b / 255;
            const mx = Math.max(rf, gf, bf), mn = Math.min(rf, gf, bf), dl = mx - mn;
            const sat = mx > 0.001 ? dl / mx : 0;
            if (dl > 0.06 && sat > 0.12) {
              let hue = mx === rf ? ((gf - bf) / dl) % 6 : (mx === gf ? (bf - rf) / dl + 2 : (rf - gf) / dl + 4);
              hue = ((hue * 60) + 360) % 360;
              hist[Math.min(15, Math.floor(hue / 22.5))] += sat;
            }
            hist[16 + Math.min(3, Math.floor(mx * 4))] += 0.25;
            hist[20 + Math.min(3, Math.floor(sat * 4))] += 0.25;
          }
        }
        const idx = gy * 8 + gx;
        Y[idx] = ySum * 0.25;
        Cb[idx] = cbSum * 0.25;
        Cr[idx] = crSum * 0.25;
      }
    }

    const E = new Float32Array(64);
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const idx = y * 8 + x;
        const gx = (x < 7 ? Y[idx + 1] : Y[idx]) - (x > 0 ? Y[idx - 1] : Y[idx]);
        const gy = (y < 7 ? Y[idx + 8] : Y[idx]) - (y > 0 ? Y[idx - 8] : Y[idx]);
        E[idx] = Math.hypot(gx, gy);
      }
    }

    function normQuant(arr) {
      let mean = 0;
      for (let i = 0; i < arr.length; i++) mean += arr[i];
      mean /= arr.length;
      let varSum = 0;
      for (let i = 0; i < arr.length; i++) { const v = arr[i] - mean; varSum += v * v; }
      const std = Math.sqrt(varSum / arr.length) || 1;
      const out = new Int8Array(arr.length);
      for (let i = 0; i < arr.length; i++) {
        out[i] = Math.max(-127, Math.min(127, Math.round(((arr[i] - mean) / std) * 42)));
      }
      return out;
    }

    let hNorm = 0;
    for (let i = 0; i < hist.length; i++) hNorm += hist[i] * hist[i];
    hNorm = Math.sqrt(hNorm) || 1;
    const H = new Int8Array(24);
    for (let i = 0; i < 24; i++) H[i] = Math.round((hist[i] / hNorm) * 127);

    return { y: normQuant(Y), cb: normQuant(Cb), cr: normQuant(Cr), e: normQuant(E), h: H };
  }

  function rot90(arr8) {
    const out = new Int8Array(64);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) out[x * 8 + (7 - y)] = arr8[y * 8 + x];
    return out;
  }

  function simVec(a, b) {
    let dot = 0, na = 0, nb = 0;
    for (let i = 0; i < a.length; i++) {
      const av = a[i], bv = b[i];
      dot += av * bv; na += av * av; nb += bv * bv;
    }
    return dot / (Math.sqrt(na * nb) || 1);
  }

  function buildRotatedQuery(vec) {
    const rots = [{ y: vec.y, cb: vec.cb, cr: vec.cr, e: vec.e }];
    for (let r = 1; r < 4; r++) {
      const prev = rots[r - 1];
      rots.push({ y: rot90(prev.y), cb: rot90(prev.cb), cr: rot90(prev.cr), e: rot90(prev.e) });
    }
    return { rots, h: vec.h };
  }

  function scoreCard(rotQuery, card) {
    let bestSpatial = -1;
    for (let r = 0; r < 4; r++) {
      const q = rotQuery.rots[r];
      const s = 0.34 * simVec(q.y, card.y)
              + 0.24 * simVec(q.cb, card.cb)
              + 0.24 * simVec(q.cr, card.cr)
              + 0.18 * simVec(q.e, card.e);
      if (s > bestSpatial) bestSpatial = s;
    }
    const sHist = simVec(rotQuery.h, card.h);
    return 0.78 * bestSpatial + 0.22 * sHist;
  }

  let dbPromise = null;
  let dbPrefixLoaded = null;

  function decodeBase64Int8(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Int8Array(bytes.buffer);
  }

  function loadDatabase(prefix) {
    const pfx = prefix || defaultPrefix();
    if (dbPromise && dbPrefixLoaded === pfx) return dbPromise;
    dbPrefixLoaded = pfx;
    dbPromise = fetch(pfx + 'assets/card-fingerprints.json?v=2')
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(data => {
        return (data.cards || []).map(item => {
          const buf = decodeBase64Int8(item.v);
          return {
            id: item.id,
            y: buf.subarray(0, 64),
            cb: buf.subarray(64, 128),
            cr: buf.subarray(128, 192),
            e: buf.subarray(192, 256),
            h: buf.subarray(256, 280)
          };
        });
      });
    return dbPromise;
  }

  function rankCanvasAgainstDb(canvas, db, cropScales) {
    const scales = cropScales && cropScales.length ? cropScales : [0.84];
    const bestById = new Map();
    for (const frac of scales) {
      const q = buildRotatedQuery(extractCardVec(canvas, frac));
      for (let i = 0; i < db.length; i++) {
        const card = db[i];
        const sc = scoreCard(q, card);
        const prev = bestById.get(card.id);
        if (prev === undefined || sc > prev) bestById.set(card.id, sc);
      }
    }
    const ranked = Array.from(bestById, ([id, score]) => ({ id, score }));
    ranked.sort((a, b) => b.score - a.score);
    return ranked;
  }

  function loadAllDatabases(prefix) {
    const pfx = prefix || defaultPrefix();
    return Promise.all([
      loadOrbDatabase(pfx).catch(() => null),
      loadDatabase(pfx).catch(() => null)
    ]).then(([orbDb, colorDb]) => {
      if (!orbDb && !colorDb) throw new Error('No card DB available');
      return { orbDb, colorDb };
    });
  }

  async function matchHybridCanvas(orbCanvas, colorCanvas, prefix, opts = {}) {
    const { orbDb, colorDb } = await loadAllDatabases(prefix);
    const levels = opts.levels || [
      { dim: 256, pts: 90, grid: 4, margin: 15 },
      { dim: 176, pts: 55, grid: 3, margin: 15 },
      { dim: 116, pts: 25, grid: 2, margin: 15 }
    ];
    let orbRanked = orbDb ? rankCanvasOrb(orbCanvas, orbDb, levels) : [];
    const topOrb = orbRanked[0];

    // If ORB found a strong geometric lock (inliers >= 4), trust ORB directly and fill remaining slots with color fallback if needed
    if (topOrb && topOrb.inliers >= 4) {
      if (orbRanked.length < 3 && colorDb) {
        const col = rankCanvasAgainstDb(colorCanvas || orbCanvas, colorDb, opts.scales || [0.72, 0.84, 0.96]);
        for (const c of col) {
          if (orbRanked.length >= 5) break;
          if (!orbRanked.some(o => o.id === c.id)) orbRanked.push({ ...c, inliers: 0, method: 'color' });
        }
      }
      return orbRanked;
    }

    // Fallback for extremely blurry / featureless captures: blend weak ORB hints + color/edge matcher
    if (colorDb) {
      const col = rankCanvasAgainstDb(colorCanvas || orbCanvas, colorDb, opts.scales || [0.56, 0.70, 0.84, 0.96]);
      const orbMap = new Map(orbRanked.map(x => [x.id, x]));
      const blended = col.map(c => {
        const o = orbMap.get(c.id);
        const boost = o ? Math.min(0.18, o.inliers * 0.045 + o.gScore * 0.02) : 0;
        return { id: c.id, score: Math.min(0.70, c.score * 0.82 + boost), inliers: o ? o.inliers : 0, method: 'hybrid' };
      }).sort((a, b) => b.score - a.score);
      return blended;
    }
    return orbRanked;
  }

  // --- Card Info & Clear Rules Formatting ---
  function getTiles() {
    const base = window.MUTALESYE_DATA?.tiles || [];
    const extra = window.MUTALESYE_DATA?.transformers || [];
    return extra.length ? [...base, ...extra] : base;
  }
  function getTileById(id) {
    return getTiles().find(t => t.id === id) || null;
  }
  function getCardTitle(card) {
    if (!card) return '';
    return window.MutalesyeCardsI18n ? window.MutalesyeCardsI18n.cardTitle(card) : card.title;
  }
  function getCardCategory(card) {
    if (card?.expansion === 'transformers') {
      return getLang() === 'ru' ? ('Трансформеры · ' + (card.family || 'Дополнение')) : ('Transformers · ' + (card.kind || 'Expansion'));
    }
    const cats = tr('cat');
    const k = card.kind || 'neutral';
    if (['fortress', 'sanctuary', 'shelter'].includes(k)) return cats.safe;
    if (['direction', 'knight', 'slide', 'flight', 'launch', 'cave', 'portal', 'home'].includes(k)) return cats.path;
    if (['skip', 'delay', 'trap', 'confusion', 'retreat', 'lair'].includes(k)) return cats.delay;
    if (['reveal', 'lookout', 'rotate', 'swap', 'corruption', 'quake'].includes(k)) return cats.scout;
    if (['treasure', 'special_treasure', 'source'].includes(k)) return cats.loot;
    if (k === 'ally') return cats.ally;
    return cats.neutral;
  }

  function isHerbSource(card) {
    if (window.ForestGame && typeof window.ForestGame.isHerbBag === 'function') {
      return window.ForestGame.isHerbBag(card.id);
    }
    return card.kind === 'source' && Number(card.marking?.value || 0) >= 1 && !/цветочн|источник/i.test(card.title || '');
  }

  function getClearRule(card) {
    if (card?.expansion === 'transformers') return card.effect || '';
    const lang = getLang();
    if (lang !== 'ru') {
      const lore = window.MutalesyeCardsI18n?.cardLore(card, card.effect) || card.effect || '';
      return lore;
    }
    if (window.ForestGame && typeof window.ForestGame.rule === 'function') {
      return window.ForestGame.rule(card);
    }
    const k = card.kind, v = card.marking?.value || 1;
    if (k === 'treasure') return `На поляне спрятаны кристаллы (${v}). Герой со свободными руками может взять 1 кристалл и отнести его в свой лагерь, чтобы получить +1 очко.`;
    if (k === 'special_treasure') return 'Здесь лежит Сердце Леса! Отнесите его в свой лагерь — это редкая находка, приносящая решающие очки отряду.';
    if (k === 'source') return isHerbSource(card)
      ? `Здесь лежит запас трав / свиток (${v}). Заберите находку и принесите в лагерь, чтобы пополнить запас свитков спасения.`
      : 'Источник сразу даёт вашему отряду 1 свиток спасения в запас лагеря.';
    if (k === 'trap') return 'Опасная ловушка! Вошедший герой задерживается здесь, пока не отдохнёт в следующий ход или не применит свиток. Свинка пытается обойти ловушку!';
    if (['skip', 'delay', 'confusion'].includes(k)) return 'Трудная поляна: герой задерживается на месте. В следующий ход нужно «Отдохнуть» или применить личный свиток спасения. Срабатывает 1 раз.';
    if (['retreat', 'lair'].includes(k)) return 'Опасная встреча! Герой пугается и сразу отступает на клетку, откуда пришёл. Ход завершён. При повторном входе путь свободен.';
    if (['direction', 'knight', 'slide', 'flight', 'launch'].includes(k)) return 'Точка разгона! В следующий ход с этой поляны можно перепрыгнуть ровно через 1 клетку на любую открытую поляну (даже с грузом).';
    if (k === 'cave' || k === 'portal') return `Быстрый переход (${k === 'cave' ? 'пещера' : 'портал'}): начиная ход отсюда, герой может мгновенно перенестись в другую открытую парную клетку на карте.`;
    if (k === 'home') return 'Волшебный перенос домой! Вошедший герой мгновенно возвращается в свой лагерь вместе с грузом — кристалл сразу засчитывается!';
    if (['fortress', 'sanctuary', 'shelter'].includes(k)) return 'Безопасное убежище: на этой клетке запрещены бой и выстрелы Лучника. Герои разных отрядов могут стоять здесь мирно.';
    if (['reveal', 'lookout', 'rotate', 'swap', 'corruption', 'quake'].includes(k)) return `Точка разведки: при первом входе автоматически открывается ${k === 'lookout' ? 'до 2' : '1'} закрытая соседняя карточка без риска попасть в ловушку.`;
    if (k === 'ally') return 'На поляне ждёт новый союзник! Он сразу присоединяется к отряду, который первым открыл эту карточку.';
    if (k === 'shout') return 'Весёлая поляна с воронами! Открыв её, крикните всей компанией «Кар!» на удачу. Обычная безопасная клетка.';
    return card.effect || 'Спокойная открытая поляна без особых эффектов.';
  }

  function getPhysicalD6Note(card) {
    const lang = getLang();
    if (card?.expansion === 'transformers') {
      return lang === 'ru'
        ? `Дополнение «10 Трансформеров» (${card.id}, №${card.print_number} в печатной коробке). ${card.trigger || 'Срабатывает один раз.'} Можно замешивать сверх 117 карт или заменять вместо поляны № ${card.replaces_base_number}.`
        : `Transformers Expansion (${card.id}, printed tile #${card.print_number}). Triggers once on reveal/entry; replaces base tile #${card.replaces_base_number} or adds to larger boards.`;
    }
    const k = card.kind;
    if (lang === 'ru') {
      if (k === 'trap') return 'Свинка бросает d6: выпало 1–3 — обошла ловушку без задержки; 4–6 — попала в ловушку. Любой герой может снять задержку свитком (d6: 1–3 — ход сохраняется, 4–6 — эффект сработал, ход завершён).';
      if (['skip', 'delay', 'confusion'].includes(k)) return 'Чтобы освободиться сразу, примените Свиток и бросьте d6: 1–3 — герой свободен и продолжает ход; 4–6 — освободился, но ход завершается. Без свитка — пропуск/отдых в следующий ход.';
      if (k === 'source') return 'В физической коробке нет отдельного компонента «мешочек» — эта карточка даёт Свиток! При применении свитка бросайте d6 (1–3 — ход сохраняется, 4–6 — свиток сработал, ход завершён).';
      if (k === 'treasure' || k === 'special_treasure') return 'Герой может нести максимум 1 кристалл или 1 свиток. Можно оставить находку на поляне и пойти налегке. Очки засчитываются только после доставки в лагерь!';
      if (k === 'ally') return 'Выставьте фигурку нового союзника на эту карточку — он ходит уже со следующего вашего хода!';
      if (k === 'home') return 'Переставьте фигурку сразу в свой лагерь. Если герой нёс кристалл — сразу добавьте его к победным очкам!';
      if (k === 'cave' || k === 'portal') return 'Как только на столе открыты минимум 2 такие карточки, герой может за 1 ход перешагнуть между ними напрямую (можно с кристаллом!).';
      return 'Напоминание d6: Инженер при разведке соседней карточки бросает d6 (1–3 — открывает, 4–6 — остаётся закрытой). Лучник при выстреле через клетку тоже бросает d6 (1–3 — цель отступает в лагерь).';
    }
    if (k === 'trap') return 'Piglet rolls d6: 1–3 dodges the trap freely; 4–6 gets trapped. Using a Scroll rolls d6: 1–3 keep your turn, 4–6 escape & end turn.';
    if (['skip', 'delay', 'confusion'].includes(k)) return 'Play a Scroll and roll d6: 1–3 break free and keep acting; 4–6 break free and end turn. Otherwise rest on your next turn.';
    if (k === 'source') return 'In the tabletop edition this grants a Scroll (no separate bag token). When using a Scroll, roll d6: 1–3 keep action, 4–6 end turn.';
    return 'Tabletop d6 reminder: 1–3 succeeds / keeps remaining action; 4–6 fails / ends turn after scroll effect.';
  }

  // --- CSS Injection ---
  function ensureStyles() {
    if (document.getElementById('mutalesye-card-scanner-style')) return;
    const style = document.createElement('style');
    style.id = 'mutalesye-card-scanner-style';
    style.textContent = `
      .mcs-backdrop {
        position: fixed; inset: 0; z-index: 9999;
        display: flex; align-items: center; justify-content: center;
        padding: max(12px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));
        background: rgba(6, 17, 15, 0.84);
        backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
        font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
        color: #f4f8f0;
      }
      .mcs-backdrop[hidden], .mcs-res-pane[hidden], .mcs-cam-pane[hidden], .mcs-btn[hidden], .mcs-placeholder[hidden], .mcs-status[hidden] { display: none !important; }
      .mcs-res-pane { display: flex; flex-direction: column; gap: 14px; }
      .mcs-dialog {
        width: min(680px, 100%); max-height: min(92dvh, 860px);
        display: flex; flex-direction: column; overflow: hidden;
        border-radius: 22px;
        background: linear-gradient(155deg, rgba(22, 52, 46, 0.96), rgba(10, 26, 23, 0.98));
        border: 1px solid rgba(255, 236, 184, 0.34);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 24px 64px rgba(0, 0, 0, 0.65);
      }
      .mcs-head {
        display: flex; align-items: center; justify-content: space-between; gap: 12px;
        padding: 15px 18px;
        background: rgba(8, 22, 19, 0.65);
        border-bottom: 1px solid rgba(255, 236, 184, 0.22);
      }
      .mcs-head-t { min-width: 0; }
      .mcs-head h2 { margin: 0; font: 700 1.18rem/1.2 Georgia, serif; color: #fff4d2; }
      .mcs-head p { margin: 3px 0 0; font-size: 0.82rem; color: #cbe3d7; }
      .mcs-close {
        flex: none; min-width: 38px; min-height: 38px; padding: 6px 12px;
        border-radius: 10px; border: 1px solid rgba(255, 236, 184, 0.32);
        background: rgba(255, 255, 255, 0.08); color: #fff4d2;
        font: 700 0.86rem system-ui, sans-serif; cursor: pointer;
      }
      .mcs-close:hover { background: rgba(255, 255, 255, 0.16); }
      .mcs-body {
        padding: 16px 18px 18px; overflow-y: auto; flex: 1;
        display: flex; flex-direction: column; gap: 14px;
      }
      .mcs-viewfinder {
        position: relative; width: 100%; aspect-ratio: 4 / 3; max-height: 360px;
        border-radius: 16px; overflow: hidden;
        background: radial-gradient(circle at center, #183630 0%, #091714 100%);
        border: 1px solid rgba(255, 236, 184, 0.28);
        display: flex; align-items: center; justify-content: center;
      }
      .mcs-video {
        width: 100%; height: 100%; object-fit: cover; display: block;
      }
      .mcs-video[hidden] { display: none; }
      .mcs-reticle {
        position: absolute; pointer-events: none;
        width: min(68%, 240px); aspect-ratio: 1 / 1;
        border-radius: 18px;
        box-shadow: 0 0 0 999px rgba(6, 16, 14, 0.44);
        border: 2.5px solid rgba(255, 224, 138, 0.92);
      }
      .mcs-reticle::before, .mcs-reticle::after {
        content: ""; position: absolute; inset: -4px; border-radius: 20px;
        border: 2px dashed rgba(123, 232, 196, 0.45);
      }
      .mcs-reticle.is-locked {
        border-color: #7be8c4;
        box-shadow: 0 0 0 999px rgba(6, 16, 14, 0.48), 0 0 26px rgba(123, 232, 196, 0.65);
      }
      .mcs-scanline {
        display: none;
        position: absolute; left: 8%; right: 8%; height: 2px; top: 14%;
        background: linear-gradient(90deg, transparent, #ffe394, #7be8c4, transparent);
        box-shadow: 0 0 10px #ffe394;
        animation: mcsScan 2.2s ease-in-out infinite;
      }
      .mcs-viewfinder.is-live .mcs-scanline { display: block; }
      @keyframes mcsScan {
        0%, 100% { top: 12%; opacity: 0.45; }
        50% { top: 86%; opacity: 1; }
      }
      .mcs-placeholder {
        position: relative; z-index: 2; text-align: center; padding: 14px; max-width: 220px;
        display: flex; flex-direction: column; align-items: center; gap: 12px;
      }
      .mcs-placeholder .mcs-btn { flex: 0 0 auto; width: auto; min-height: 46px; padding: 11px 20px; }
      .mcs-placeholder-ico { font-size: 2.3rem; line-height: 1; }
      .mcs-status {
        position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 3;
        padding: 7px 12px; border-radius: 10px; text-align: center;
        background: rgba(8, 22, 19, 0.84); border: 1px solid rgba(255, 236, 184, 0.28);
        font-size: 0.82rem; font-weight: 600; color: #ffe9ad;
      }
      .mcs-actions {
        display: flex; flex-wrap: wrap; gap: 10px;
      }
      .mcs-btn {
        flex: 1 1 160px; min-height: 46px; padding: 10px 16px;
        border-radius: 12px; border: 1px solid rgba(255, 236, 184, 0.36);
        background: rgba(255, 255, 255, 0.09); color: #fff6dc;
        font: 700 0.92rem/1.2 system-ui, sans-serif; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        text-decoration: none;
      }
      .mcs-btn:hover { background: rgba(255, 255, 255, 0.16); }
      .mcs-btn.gold {
        background: linear-gradient(135deg, #ffe394, #e69d45);
        color: #1b281c; border-color: #fff4c8;
      }
      .mcs-btn.gold:hover { filter: brightness(1.05); }
      .mcs-btn.teal {
        background: linear-gradient(135deg, rgba(84, 210, 174, 0.26), rgba(34, 108, 92, 0.44));
        border-color: rgba(123, 232, 196, 0.52); color: #e9fff7;
      }
      .mcs-search-wrap { display: flex; flex-direction: column; gap: 8px; }
      .mcs-search {
        width: 100%; min-height: 44px; padding: 10px 14px; border-radius: 12px;
        border: 1px solid rgba(255, 236, 184, 0.30);
        background: rgba(7, 19, 17, 0.72); color: #fff6dc;
        font: 500 0.94rem system-ui, sans-serif;
      }
      .mcs-search::placeholder { color: #9fc0b2; }
      .mcs-search-list {
        display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
        gap: 8px; max-height: 220px; overflow-y: auto;
      }
      .mcs-mini-card {
        display: flex; align-items: center; gap: 9px; padding: 7px 9px;
        border-radius: 11px; border: 1px solid rgba(255, 236, 184, 0.22);
        background: rgba(255, 255, 255, 0.06); color: #f4f8f0;
        cursor: pointer; text-align: left;
      }
      .mcs-mini-card:hover, .mcs-mini-card.is-active {
        border-color: #ffe394; background: rgba(255, 227, 148, 0.16);
      }
      .mcs-mini-card img {
        width: 44px; height: 44px; border-radius: 8px; object-fit: cover; flex: none;
        border: 1px solid rgba(255, 236, 184, 0.25);
      }
      .mcs-mini-meta { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
      .mcs-mini-meta small { font-size: 0.72rem; color: #ffe394; font-weight: 700; }
      .mcs-mini-meta strong {
        font-size: 0.8rem; line-height: 1.2; color: #fff6dc;
        display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
      }

      /* Result View */
      .mcs-res-top {
        display: grid; grid-template-columns: 168px minmax(0, 1fr); gap: 16px; align-items: start;
      }
      @media (max-width: 540px) {
        .mcs-res-top { grid-template-columns: 1fr; }
        .mcs-res-art { max-width: 210px; margin: 0 auto; }
      }
      .mcs-res-art {
        width: 100%; aspect-ratio: 1 / 1; border-radius: 16px; object-fit: cover;
        border: 2px solid rgba(255, 227, 148, 0.55);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
      }
      .mcs-badges { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }
      .mcs-badge {
        display: inline-flex; align-items: center; gap: 4px;
        padding: 4px 10px; border-radius: 999px; font-size: 0.74rem; font-weight: 700;
        background: rgba(255, 232, 168, 0.16); border: 1px solid rgba(255, 232, 168, 0.36); color: #ffe8a6;
      }
      .mcs-badge.conf {
        background: rgba(102, 224, 184, 0.18); border-color: rgba(123, 232, 196, 0.45); color: #a8ffdf;
      }
      .mcs-res-title { margin: 0 0 8px; font: 700 1.42rem/1.18 Georgia, serif; color: #fff6dc; }
      .mcs-res-rule { margin: 0; font-size: 0.96rem; line-height: 1.48; color: #eef7f1; }
      .mcs-d6-box {
        padding: 12px 14px; border-radius: 14px;
        background: rgba(255, 224, 138, 0.11);
        border: 1px solid rgba(255, 224, 138, 0.38);
      }
      .mcs-d6-box strong { display: block; margin-bottom: 4px; font-size: 0.86rem; color: #ffe494; }
      .mcs-d6-box p { margin: 0; font-size: 0.88rem; line-height: 1.42; color: #f6f2e2; }
      .mcs-details {
        border-radius: 12px; padding: 10px 13px;
        background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 236, 184, 0.20);
        font-size: 0.86rem; color: #cde2d7;
      }
      .mcs-details summary { cursor: pointer; font-weight: 650; color: #ffe9ad; }
      .mcs-details p { margin: 8px 0 0; line-height: 1.42; }
      .mcs-top3-wrap { display: flex; flex-direction: column; gap: 8px; }
      .mcs-top3-label { font-size: 0.8rem; color: #b7d3c6; font-weight: 600; }
      .mcs-top3-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
      @media (max-width: 540px) { .mcs-top3-grid { grid-template-columns: 1fr; } }
    `;
    document.head.appendChild(style);
  }

  // --- Modal State & Controller ---
  let backdrop = null;
  let stream = null;
  let scanTimer = null;
  let isScanningTick = false;
  let torchEnabled = false;
  let activePrefix = './';
  let activeMode = 'physical';
  let lastCandidateId = null;
  let lastCandidateStreak = 0;
  let currentMatches = [];
  let currentCardId = null;
  let speaking = false;
  let usedLiveCamera = false;

  const orbWorkCanvas = document.createElement('canvas');
  const workCanvas = document.createElement('canvas');
  workCanvas.width = 256; workCanvas.height = 256;

  // Compute exact source video rectangle matching the visible golden reticle under object-fit: cover
  function drawReticleCropFromVideo(video, targetCanvas, targetSize, expandFrac = 1.0) {
    const vw = video.videoWidth, vh = video.videoHeight;
    const vf = backdrop?.querySelector('.mcs-viewfinder');
    const ret = backdrop?.querySelector('#mcsReticle');
    let sx, sy, sw, sh;

    if (vf && ret) {
      const vfR = vf.getBoundingClientRect();
      const retR = ret.getBoundingClientRect();
      if (vfR.width > 10 && vfR.height > 10 && retR.width > 10 && retR.height > 10) {
        const scale = Math.max(vfR.width / vw, vfR.height / vh);
        const dispW = vw * scale, dispH = vh * scale;
        const offX = (dispW - vfR.width) / 2;
        const offY = (dispH - vfR.height) / 2;

        const rx = (retR.left - vfR.left + offX) / scale;
        const ry = (retR.top - vfR.top + offY) / scale;
        const rw = retR.width / scale;
        const rh = retR.height / scale;

        const cx = rx + rw / 2, cy = ry + rh / 2;
        const side = Math.min(vw, vh, Math.max(rw, rh) * expandFrac);
        sx = Math.max(0, Math.min(vw - side, cx - side / 2));
        sy = Math.max(0, Math.min(vh - side, cy - side / 2));
        sw = side; sh = side;
      }
    }
    if (!sw || !sh) {
      const side = Math.min(vw, vh) * Math.min(1, 0.78 * expandFrac);
      sx = (vw - side) / 2; sy = (vh - side) / 2; sw = side; sh = side;
    }
    targetCanvas.width = targetSize;
    targetCanvas.height = targetSize;
    const ctx = targetCanvas.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, targetSize, targetSize);
  }

  function stopSpeech() {
    speaking = false;
    try { window.speechSynthesis?.cancel(); } catch {}
    const btn = backdrop?.querySelector('#mcsSpeakBtn');
    if (btn) btn.textContent = tr('speak');
  }

  function stopCamera() {
    if (scanTimer) { clearInterval(scanTimer); scanTimer = null; }
    isScanningTick = false;
    torchEnabled = false;
    lastCandidateId = null;
    lastCandidateStreak = 0;
    if (stream) {
      try { stream.getTracks().forEach(t => t.stop()); } catch {}
      stream = null;
    }
    const video = backdrop?.querySelector('#mcsVideo');
    if (video) { video.srcObject = null; video.hidden = true; }
    const torchBtn = backdrop?.querySelector('#mcsTorchBtn');
    if (torchBtn) { torchBtn.hidden = true; torchBtn.textContent = tr('torchBtn'); }
    backdrop?.querySelector('.mcs-viewfinder')?.classList.remove('is-live');
  }

  function closeModal() {
    stopCamera();
    stopSpeech();
    if (backdrop) backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function setStatus(text) {
    const el = backdrop?.querySelector('#mcsStatus');
    if (el) { el.textContent = text; el.hidden = !text; }
  }

  function showCameraView(autoStart) {
    stopSpeech();
    const camPane = backdrop.querySelector('#mcsCamPane');
    const resPane = backdrop.querySelector('#mcsResPane');
    camPane.hidden = false;
    resPane.hidden = true;
    backdrop.querySelector('#mcsReticle').classList.remove('is-locked');
    backdrop.querySelector('#mcsPlaceholder').hidden = false;
    backdrop.querySelector('#mcsSnapBtn').hidden = true;
    setStatus(tr('hintFrame'));
    if (autoStart) startCamera();
  }

  async function startCamera() {
    stopCamera();
    const ph = backdrop.querySelector('#mcsPlaceholder');
    const video = backdrop.querySelector('#mcsVideo');
    const snapBtn = backdrop.querySelector('#mcsSnapBtn');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatus(location.protocol === 'https:' || location.hostname === 'localhost' ? tr('camDenied') : tr('camHttps'));
      return;
    }
    setStatus(tr('camStarting'));
    try {
      await loadAllDatabases(activePrefix);
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false
      });
      const track = stream.getVideoTracks()[0];
      if (track && typeof track.getCapabilities === 'function') {
        try {
          const caps = track.getCapabilities();
          if (caps.focusMode && caps.focusMode.includes('continuous')) {
            track.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(() => {});
          }
          const torchBtn = backdrop.querySelector('#mcsTorchBtn');
          if (caps.torch && torchBtn) {
            torchBtn.hidden = false;
            torchBtn.textContent = tr('torchBtn');
          }
        } catch {}
      }
      video.srcObject = stream;
      video.hidden = false;
      ph.hidden = true;
      snapBtn.hidden = false;
      usedLiveCamera = true;
      backdrop.querySelector('.mcs-viewfinder')?.classList.add('is-live');
      await video.play();
      setStatus(tr('hintFrame'));

      scanTimer = setInterval(() => liveScanTick(), 460);
    } catch (err) {
      setStatus(tr('camDenied'));
    }
  }

  async function toggleTorch() {
    const track = stream?.getVideoTracks?.()[0];
    if (!track || typeof track.applyConstraints !== 'function') return;
    torchEnabled = !torchEnabled;
    try {
      await track.applyConstraints({ advanced: [{ torch: torchEnabled }] });
      const btn = backdrop?.querySelector('#mcsTorchBtn');
      if (btn) btn.textContent = torchEnabled ? tr('torchOn') : tr('torchBtn');
    } catch {
      torchEnabled = false;
    }
  }

  async function liveScanTick() {
    if (isScanningTick) return;
    const video = backdrop?.querySelector('#mcsVideo');
    if (!video || video.hidden || video.readyState < 2 || !video.videoWidth) return;
    isScanningTick = true;
    try {
      const orbDb = await loadOrbDatabase(activePrefix).catch(() => null);
      if (!orbDb) return;

      // Capture generous 1.32x square around the visible golden reticle so card edges are never clipped
      drawReticleCropFromVideo(video, orbWorkCanvas, 320, 1.32);
      const ranked = rankCanvasOrb(orbWorkCanvas, orbDb, [
        { dim: 240, pts: 85, grid: 4, margin: 15 },
        { dim: 160, pts: 45, grid: 3, margin: 15 }
      ]);
      const best = ranked[0], second = ranked[1];
      const secInl = second ? second.inliers : 0;
      const tile = best ? getTileById(best.id) : null;

      // Zero false-positive auto-lock: require true 2D geometric consensus
      if (best && tile && best.inliers >= 5 && (best.inliers - secInl) >= 3) {
        if (lastCandidateId === best.id) lastCandidateStreak++;
        else { lastCandidateId = best.id; lastCandidateStreak = 1; }

        setStatus(tr('autoLock').replace('{title}', '№ ' + tile.id + ' · ' + getCardTitle(tile)));
        backdrop.querySelector('#mcsReticle').classList.add('is-locked');

        const instantLock = best.inliers >= 9 && best.inliers >= Math.max(4, secInl * 2.2);
        if (instantLock || lastCandidateStreak >= 2) {
          try { navigator.vibrate?.(25); } catch {}
          stopCamera();
          showResult(ranked.slice(0, 3));
        }
      } else {
        lastCandidateId = null;
        lastCandidateStreak = 0;
        backdrop.querySelector('#mcsReticle').classList.remove('is-locked');
        setStatus(tr('hintFrame'));
      }
    } finally {
      isScanningTick = false;
    }
  }

  async function captureNow() {
    const video = backdrop?.querySelector('#mcsVideo');
    if (!video || video.hidden || !video.videoWidth) return;
    setStatus(tr('scanning'));
    try {
      // Generous 1.36x crop for ORB keypoints + exact 1.0x reticle crop for color fallback
      drawReticleCropFromVideo(video, orbWorkCanvas, 384, 1.36);
      drawReticleCropFromVideo(video, workCanvas, 256, 1.0);
      const ranked = await matchHybridCanvas(orbWorkCanvas, workCanvas, activePrefix, {
        levels: [
          { dim: 280, pts: 100, grid: 4, margin: 15 },
          { dim: 184, pts: 60, grid: 3, margin: 15 },
          { dim: 118, pts: 28, grid: 2, margin: 15 }
        ],
        scales: [0.74, 0.86, 0.96]
      });
      try { navigator.vibrate?.(20); } catch {}
      stopCamera();
      showResult(ranked.slice(0, 3));
    } catch (err) {
      setStatus(tr('dbError'));
    }
  }

  async function handlePhotoFile(file) {
    if (!file) return;
    stopCamera();
    setStatus(tr('scanning'));
    try {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.src = url;
      await img.decode();
      URL.revokeObjectURL(url);

      const c = document.createElement('canvas');
      const maxDim = 560;
      const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
      c.width = Math.max(32, Math.round(img.naturalWidth * scale));
      c.height = Math.max(32, Math.round(img.naturalHeight * scale));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);

      // Deep 3-scale ORB finds the card anywhere in the photo (even held in hand / tilted / off-center!)
      const ranked = await matchHybridCanvas(c, c, activePrefix, {
        levels: [
          { dim: 480, pts: 120, grid: 5, margin: 15 },
          { dim: 320, pts: 75, grid: 4, margin: 15 },
          { dim: 200, pts: 45, grid: 3, margin: 15 }
        ],
        scales: [0.46, 0.60, 0.74, 0.88]
      });
      try { navigator.vibrate?.(20); } catch {}
      showResult(ranked.slice(0, 3));
    } catch (err) {
      setStatus(tr('dbError'));
    }
  }

  function showResult(topMatches, selectedId) {
    currentMatches = topMatches || [];
    const chosenId = selectedId || currentMatches[0]?.id;
    const tile = getTileById(chosenId);
    if (!tile) return;
    currentCardId = tile.id;
    stopSpeech();

    const camPane = backdrop.querySelector('#mcsCamPane');
    const resPane = backdrop.querySelector('#mcsResPane');
    camPane.hidden = true;
    resPane.hidden = false;

    const matchObj = currentMatches.find(m => m.id === tile.id);
    const score = matchObj ? matchObj.score : null;
    const pct = score !== null ? Math.max(52, Math.min(99, Math.round(score * 100))) : null;
    const confLabel = score === null ? '' : (score >= 0.72 ? tr('matchedExact') : (score >= 0.50 ? tr('matchedHigh') : tr('matchedCheck')));

    const art = backdrop.querySelector('#mcsResArt');
    art.src = activePrefix + tile.image;
    art.alt = getCardTitle(tile);

    backdrop.querySelector('#mcsResNum').textContent = '№ ' + tile.id + ' · ' + getCardCategory(tile);
    const confEl = backdrop.querySelector('#mcsResConf');
    if (pct !== null) {
      confEl.textContent = `✓ ${confLabel} (${pct}%)`;
      confEl.hidden = false;
    } else {
      confEl.hidden = true;
    }

    backdrop.querySelector('#mcsResTitle').textContent = getCardTitle(tile);
    backdrop.querySelector('#mcsResRule').textContent = getClearRule(tile);
    backdrop.querySelector('#mcsD6Title').textContent = tr('d6Title');
    backdrop.querySelector('#mcsD6Body').textContent = getPhysicalD6Note(tile);
    backdrop.querySelector('#mcsPrintSum').textContent = tr('printTitle');
    backdrop.querySelector('#mcsPrintBody').textContent = tile.effect || '';

    const atlasBtn = backdrop.querySelector('#mcsAtlasBtn');
    const atlasHref = (activeMode === 'rules') ? ('#card-' + tile.id) : (activePrefix + 'rules.html#card-' + tile.id);
    atlasBtn.href = atlasHref;
    atlasBtn.onclick = () => {
      if (activeMode === 'rules') closeModal();
    };

    const top3Wrap = backdrop.querySelector('#mcsTop3Wrap');
    const top3Grid = backdrop.querySelector('#mcsTop3Grid');
    top3Grid.replaceChildren();
    if (currentMatches.length > 1) {
      top3Wrap.hidden = false;
      currentMatches.forEach((m, idx) => {
        const t = getTileById(m.id);
        if (!t) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mcs-mini-card' + (t.id === tile.id ? ' is-active' : '');
        const im = document.createElement('img');
        im.src = activePrefix + t.image;
        im.alt = getCardTitle(t);
        const meta = document.createElement('span');
        meta.className = 'mcs-mini-meta';
        const sm = document.createElement('small');
        sm.textContent = `#${idx + 1} · № ${t.id} (${Math.max(40, Math.min(99, Math.round(m.score * 100)))}%)`;
        const st = document.createElement('strong');
        st.textContent = getCardTitle(t);
        meta.append(sm, st);
        btn.append(im, meta);
        btn.addEventListener('click', () => showResult(currentMatches, t.id));
        top3Grid.appendChild(btn);
      });
    } else {
      top3Wrap.hidden = true;
    }
  }

  function toggleSpeak() {
    if (speaking) { stopSpeech(); return; }
    const tile = getTileById(currentCardId);
    if (!tile || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const text = `${getCardTitle(tile)}. ${getClearRule(tile)}`;
      const u = new SpeechSynthesisUtterance(text);
      u.lang = getLocale();
      u.rate = 0.98;
      u.onend = () => stopSpeech();
      u.onerror = () => stopSpeech();
      speaking = true;
      backdrop.querySelector('#mcsSpeakBtn').textContent = tr('stopSpeak');
      window.speechSynthesis.speak(u);
    } catch {}
  }

  function renderSearch(query) {
    const list = backdrop.querySelector('#mcsSearchList');
    const q = (query || '').trim().toLowerCase().replace(/ё/g, 'е').replace(/^[№#]\s*/, '');
    list.replaceChildren();
    if (!q) { list.hidden = true; return; }
    list.hidden = false;
    const isNum = /^\d{1,3}$/.test(q);
    const matches = getTiles().filter(t => {
      if (isNum) return Number(t.id) === Number(q) || t.id.includes(q) || t.print_number === Number(q);
      const hay = (t.id + ' ' + (t.family || '') + ' ' + t.title + ' ' + getCardTitle(t) + ' ' + (t.effect || '') + ' ' + getCardCategory(t)).toLowerCase().replace(/ё/g, 'е');
      return hay.includes(q);
    }).slice(0, 12);

    if (!matches.length) {
      const p = document.createElement('div');
      p.style.cssText = 'grid-column:1/-1;font-size:0.84rem;color:#b7d3c6;padding:6px 2px;';
      p.textContent = tr('noSearch');
      list.appendChild(p);
      return;
    }
    matches.forEach(t => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mcs-mini-card';
      const im = document.createElement('img');
      im.src = activePrefix + t.image;
      im.alt = getCardTitle(t);
      const meta = document.createElement('span');
      meta.className = 'mcs-mini-meta';
      const sm = document.createElement('small'); sm.textContent = '№ ' + t.id;
      const st = document.createElement('strong'); st.textContent = getCardTitle(t);
      meta.append(sm, st);
      btn.append(im, meta);
      btn.addEventListener('click', () => {
        stopCamera();
        showResult([{ id: t.id, score: 1 }], t.id);
      });
      list.appendChild(btn);
    });
  }

  function applyTexts() {
    if (!backdrop) return;
    backdrop.querySelector('#mcsTitle').textContent = '📷 ' + tr('title');
    backdrop.querySelector('#mcsSub').textContent = tr('sub');
    backdrop.querySelector('#mcsCloseBtn').textContent = '✕ ' + tr('close');
    backdrop.querySelector('#mcsStartCamBtn').textContent = tr('startCam');
    backdrop.querySelector('#mcsSnapBtn').textContent = tr('snapBtn');
    const tb = backdrop.querySelector('#mcsTorchBtn');
    if (tb) tb.textContent = torchEnabled ? tr('torchOn') : tr('torchBtn');
    backdrop.querySelector('#mcsPhotoLabel').textContent = tr('photoBtn');
    backdrop.querySelector('#mcsSearchInput').placeholder = tr('searchPh');
    backdrop.querySelector('#mcsSpeakBtn').textContent = speaking ? tr('stopSpeak') : tr('speak');
    backdrop.querySelector('#mcsScanNextBtn').textContent = tr('scanNext');
    backdrop.querySelector('#mcsAtlasBtn').textContent = tr('openAtlas');
    backdrop.querySelector('#mcsTop3Label').textContent = tr('top3Title');
    if (currentCardId && !backdrop.querySelector('#mcsResPane').hidden) {
      showResult(currentMatches, currentCardId);
    }
  }

  function buildModal() {
    if (backdrop) return;
    ensureStyles();
    backdrop = document.createElement('div');
    backdrop.className = 'mcs-backdrop';
    backdrop.id = 'cardScannerModal';
    backdrop.hidden = true;
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'mcsTitle');

    backdrop.innerHTML = `
      <div class="mcs-dialog">
        <header class="mcs-head">
          <div class="mcs-head-t">
            <h2 id="mcsTitle"></h2>
            <p id="mcsSub"></p>
          </div>
          <button type="button" class="mcs-close" id="mcsCloseBtn"></button>
        </header>
        <div class="mcs-body">
          <div id="mcsCamPane" class="mcs-cam-pane">
            <div class="mcs-viewfinder">
              <video id="mcsVideo" class="mcs-video" playsinline muted hidden></video>
              <div id="mcsReticle" class="mcs-reticle"><div class="mcs-scanline"></div></div>
              <div id="mcsPlaceholder" class="mcs-placeholder">
                <div class="mcs-placeholder-ico">🃏📷</div>
                <button type="button" class="mcs-btn gold" id="mcsStartCamBtn"></button>
              </div>
              <div id="mcsStatus" class="mcs-status"></div>
            </div>
            <div class="mcs-actions" style="margin-top:12px;">
              <button type="button" class="mcs-btn gold" id="mcsSnapBtn" hidden></button>
              <button type="button" class="mcs-btn" id="mcsTorchBtn" hidden style="flex:0 1 auto;"></button>
              <label class="mcs-btn teal" for="mcsFileInput" id="mcsPhotoLabel" style="margin:0;"></label>
              <input id="mcsFileInput" type="file" accept="image/*" hidden>
            </div>
            <div class="mcs-search-wrap" style="margin-top:12px;">
              <input id="mcsSearchInput" class="mcs-search" type="search" autocomplete="off">
              <div id="mcsSearchList" class="mcs-search-list" hidden></div>
            </div>
          </div>

          <div id="mcsResPane" class="mcs-res-pane" hidden>
            <div class="mcs-res-top">
              <img id="mcsResArt" class="mcs-res-art" src="" alt="">
              <div>
                <div class="mcs-badges">
                  <span id="mcsResNum" class="mcs-badge"></span>
                  <span id="mcsResConf" class="mcs-badge conf"></span>
                </div>
                <h3 id="mcsResTitle" class="mcs-res-title"></h3>
                <p id="mcsResRule" class="mcs-res-rule"></p>
              </div>
            </div>
            <div class="mcs-d6-box">
              <strong id="mcsD6Title"></strong>
              <p id="mcsD6Body"></p>
            </div>
            <details class="mcs-details">
              <summary id="mcsPrintSum"></summary>
              <p id="mcsPrintBody"></p>
            </details>
            <div class="mcs-actions">
              <button type="button" class="mcs-btn teal" id="mcsSpeakBtn"></button>
              <button type="button" class="mcs-btn gold" id="mcsScanNextBtn"></button>
              <a class="mcs-btn" id="mcsAtlasBtn" href="#"></a>
            </div>
            <div id="mcsTop3Wrap" class="mcs-top3-wrap" hidden>
              <div id="mcsTop3Label" class="mcs-top3-label"></div>
              <div id="mcsTop3Grid" class="mcs-top3-grid"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
    backdrop.querySelector('#mcsCloseBtn').addEventListener('click', closeModal);
    backdrop.querySelector('#mcsStartCamBtn').addEventListener('click', startCamera);
    backdrop.querySelector('#mcsSnapBtn').addEventListener('click', captureNow);
    backdrop.querySelector('#mcsTorchBtn').addEventListener('click', toggleTorch);
    backdrop.querySelector('#mcsFileInput').addEventListener('change', e => {
      const f = e.target.files?.[0];
      e.target.value = '';
      if (f) handlePhotoFile(f);
    });
    backdrop.querySelector('#mcsSearchInput').addEventListener('input', e => renderSearch(e.target.value));
    backdrop.querySelector('#mcsSpeakBtn').addEventListener('click', toggleSpeak);
    backdrop.querySelector('#mcsScanNextBtn').addEventListener('click', () => showCameraView(usedLiveCamera));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && backdrop && !backdrop.hidden) closeModal();
    });

    document.body.appendChild(backdrop);
    applyTexts();
  }

  async function open(opts = {}) {
    activePrefix = opts.assetPrefix || defaultPrefix();
    activeMode = opts.mode || (/rules\.html/i.test(location.pathname) ? 'rules' : 'physical');
    buildModal();
    applyTexts();
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    showCameraView(false);
    // Warm up ORB + color fingerprint DBs immediately
    loadAllDatabases(activePrefix).catch(() => setStatus(tr('dbError')));
    if (opts.autoStartCamera) startCamera();
  }

  // Public API (also supports automated E2E testing with matchCanvas)
  window.MutalesyeCardScanner = {
    open,
    close: closeModal,
    async matchCanvas(canvas, opts = {}) {
      const pfx = opts.assetPrefix || activePrefix || defaultPrefix();
      const ranked = await matchHybridCanvas(canvas, canvas, pfx, opts);
      if (opts.show && backdrop && !backdrop.hidden) {
        stopCamera();
        showResult(ranked.slice(0, 3));
      }
      return ranked.slice(0, opts.topK || 5);
    },
    showCardById(id) {
      if (!backdrop || backdrop.hidden) open();
      stopCamera();
      showResult([{ id, score: 1 }], id);
    }
  };

  window.addEventListener('mutalesye:langchange', applyTexts);
})();
