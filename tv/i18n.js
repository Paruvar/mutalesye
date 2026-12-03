/* Multi-language i18n foundation for Муталесье (RU, EN, ES, DE, FR, ZH) */
(() => {
  'use strict';

  const STORAGE_KEY = 'mutalesye.lang';

  const DICT = {
    ru: {
      code: 'ru', label: 'RU', name: 'Русский',
      brand: 'Игровой стол',
      atlas: 'Атлас',
      rules: 'Правила',
      eyebrow: 'Настольное приключение',
      title: 'Муталесье',
      tagline: 'Ведите отряд в чащу, открывайте тропы и поляны. Побеждает отряд, который принесёт в свой лагерь больше всего кристаллов.',
      localInfo: '2–8 игроков · Один экран',
      continueTitle: 'Продолжить игру',
      allSaves: 'Все сохранения',
      newGame: 'Новая партия',
      sessionName: 'Название партии',
      players: 'Игроки',
      forestSize: 'Размер леса',
      tiles: 'тайлов',
      startBtn: 'Начать игру',
      playerNames: 'Имена игроков',
      saves: 'Сохранения',
      forestAtlas: 'Атлас леса',
      menu: 'Меню',
      moreTip: '🎲 Ещё совет',
      roles: { pig: 'Свинка', archer: 'Лучник', engineer: 'Инженер', woodsman: 'Лесовичок', raven: 'Ворон-проводник', hermit: 'Лесной отшельник' }
    },
    en: {
      code: 'en', label: 'EN', name: 'English',
      brand: 'Game Table',
      atlas: 'Atlas',
      rules: 'Rules',
      eyebrow: 'Tabletop Adventure',
      title: 'Mutalesye',
      tagline: 'Lead your squad into the enchanted forest, uncover trails and clearings. The squad that brings the most crystals back to camp wins.',
      localInfo: '2–8 players · Shared screen',
      continueTitle: 'Continue Game',
      allSaves: 'All Saves',
      newGame: 'New Match',
      sessionName: 'Match Name',
      players: 'Players',
      forestSize: 'Forest Size',
      tiles: 'tiles',
      startBtn: 'Start Game',
      playerNames: 'Player Names',
      saves: 'Saves',
      forestAtlas: 'Forest Atlas',
      menu: 'Menu',
      moreTip: '🎲 Another Tip',
      roles: { pig: 'Piglet', archer: 'Archer', engineer: 'Engineer', woodsman: 'Woodsman', raven: 'Guide Raven', hermit: 'Forest Hermit' }
    },
    es: {
      code: 'es', label: 'ES', name: 'Español',
      brand: 'Mesa de Juego',
      atlas: 'Atlas',
      rules: 'Reglas',
      eyebrow: 'Aventura de Mesa',
      title: 'Mutalesye',
      tagline: 'Guía a tu escuadrón por el bosque místico, descubre senderos y claros. Gana quien lleve más cristales a su campamento.',
      localInfo: '2–8 jugadores · Pantalla compartida',
      continueTitle: 'Continuar partida',
      allSaves: 'Todas las partidas',
      newGame: 'Nueva partida',
      sessionName: 'Nombre de la partida',
      players: 'Jugadores',
      forestSize: 'Tamaño del bosque',
      tiles: 'losetas',
      startBtn: 'Comenzar',
      playerNames: 'Nombres',
      saves: 'Guardados',
      forestAtlas: 'Atlas del bosque',
      menu: 'Menú',
      moreTip: '🎲 Otro consejo',
      roles: { pig: 'Cerdito', archer: 'Arquero', engineer: 'Ingeniero', woodsman: 'Duende del Bosque', raven: 'Cuervo Guía', hermit: 'Ermitaño' }
    },
    de: {
      code: 'de', label: 'DE', name: 'Deutsch',
      brand: 'Spieltisch',
      atlas: 'Atlas',
      rules: 'Regeln',
      eyebrow: 'Brettspiel-Abenteuer',
      title: 'Mutalesye',
      tagline: 'Führe deinen Trupp in den Zauberwald, entdecke Pfade und Lichtungen. Es gewinnt der Trupp mit den meisten Kristallen im Lager.',
      localInfo: '2–8 Spieler · Ein Bildschirm',
      continueTitle: 'Weiterspielen',
      allSaves: 'Alle Spielstände',
      newGame: 'Neue Partie',
      sessionName: 'Partiename',
      players: 'Spieler',
      forestSize: 'Waldgröße',
      tiles: 'Felder',
      startBtn: 'Spiel starten',
      playerNames: 'Spielernamen',
      saves: 'Spielstände',
      forestAtlas: 'Waldatlas',
      menu: 'Menü',
      moreTip: '🎲 Noch ein Tipp',
      roles: { pig: 'Schweinchen', archer: 'Bogenschütze', engineer: 'Ingenieur', woodsman: 'Waldschrat', raven: 'Führerrabe', hermit: 'Walderemit' }
    },
    fr: {
      code: 'fr', label: 'FR', name: 'Français',
      brand: 'Table de Jeu',
      atlas: 'Atlas',
      rules: 'Règles',
      eyebrow: 'Aventure de Plateau',
      title: 'Mutalesye',
      tagline: 'Menez votre équipe dans la forêt mystique, révélez sentiers et clairières. L’équipe qui rapporte le plus de cristaux au camp gagne.',
      localInfo: '2–8 joueurs · Écran partagé',
      continueTitle: 'Continuer',
      allSaves: 'Toutes les sauvegardes',
      newGame: 'Nouvelle partie',
      sessionName: 'Nom de la partie',
      players: 'Joueurs',
      forestSize: 'Taille de la forêt',
      tiles: 'tuiles',
      startBtn: 'Lancer la partie',
      playerNames: 'Noms des joueurs',
      saves: 'Sauvegardes',
      forestAtlas: 'Atlas de la forêt',
      menu: 'Menu',
      moreTip: '🎲 Autre conseil',
      roles: { pig: 'Porcelet', archer: 'Archer', engineer: 'Ingénieur', woodsman: 'Lutin des Bois', raven: 'Corbeau Guide', hermit: 'Ermite' }
    },
    zh: {
      code: 'zh', label: '中文', name: '简体中文',
      brand: '游戏桌面',
      atlas: '图鉴',
      rules: '规则',
      eyebrow: '奇幻森林桌游',
      title: '穆塔莱西耶',
      tagline: '带领小队深入神秘森林，探索小径与林间空地。将最多水晶带回营地的小队获胜。',
      localInfo: '2–8人同屏 · 轮流游玩',
      continueTitle: '继续游戏',
      allSaves: '全部存档',
      newGame: '新对局',
      sessionName: '对局名称',
      players: '玩家人数',
      forestSize: '森林规模',
      tiles: '地块',
      startBtn: '开始游戏',
      playerNames: '玩家名称',
      saves: '存档',
      forestAtlas: '森林图鉴',
      menu: '菜单',
      moreTip: '🎲 换一条提示',
      roles: { pig: '小猪', archer: '弓箭手', engineer: '工程师', woodsman: '林间精灵', raven: '向导渡鸦', hermit: '森林隐士' }
    }
  };

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && DICT[saved]) return saved;
    } catch {}
    const nav = (navigator.language || 'ru').toLowerCase();
    if (nav.startsWith('ru') || nav.startsWith('uk') || nav.startsWith('be') || nav.startsWith('kk')) return 'ru';
    if (nav.startsWith('es')) return 'es';
    if (nav.startsWith('de')) return 'de';
    if (nav.startsWith('fr')) return 'fr';
    if (nav.startsWith('zh')) return 'zh';
    if (nav.startsWith('en')) return 'en';
    return 'ru';
  }

  let current = detectInitialLang();

  function t(key) {
    return DICT[current]?.[key] ?? DICT.ru[key] ?? key;
  }

  function applyDom() {
    const d = DICT[current] || DICT.ru;
    document.documentElement.lang = d.code;
    document.title = d.title + ' · ' + d.brand;

    const brandSpan = document.querySelector('.mast .brand span:last-child');
    if (brandSpan) brandSpan.textContent = d.brand;

    const navLinks = document.querySelectorAll('.mast nav a.navbtn');
    if (navLinks[0]) navLinks[0].innerHTML = `<span aria-hidden="true">▦</span> ${d.atlas}`;
    if (navLinks[1]) navLinks[1].innerHTML = `<span aria-hidden="true">?</span> ${d.rules}`;

    const set = (sel, val) => { const el = document.querySelector(sel); if (el) el.textContent = val; };
    set('.intro .eyebrow', d.eyebrow);
    set('#gameName', d.title);
    set('.intro p', d.tagline);
    set('#recentTitle', d.continueTitle);
    set('#allSaves', d.allSaves);
    set('#setupTitle', d.newGame);
    set('#namesBtn', d.playerNames);
    set('#libraryBtn', d.saves);
    set('#albumTitle', d.forestAtlas);
    set('#mapMenu span', d.menu);
    set('.world-title > span', d.title);
    set('.atlas-tip-btn', d.moreTip);

    const startBtn = document.getElementById('startBtn');
    if (startBtn) startBtn.innerHTML = `<span class="play" aria-hidden="true"></span>${d.startBtn}`;

    const legend = document.querySelector('.settings fieldset legend');
    if (legend) legend.textContent = d.players;

    const mapSizeSelect = document.getElementById('mapSize');
    if (mapSizeSelect) {
      Array.from(mapSizeSelect.options).forEach(opt => {
        opt.textContent = opt.value + ' ' + d.tiles;
      });
    }

    const folio = document.querySelector('.album .folio');
    if (folio) folio.textContent = '117 ' + d.tiles;

    // Update ForestGame.roleNames dynamically if loaded
    if (window.ForestGame && window.ForestGame.roleNames && d.roles) {
      Object.assign(window.ForestGame.roleNames, d.roles);
    }

    const langSelect = document.getElementById('langSelect');
    if (langSelect) langSelect.value = current;
  }

  function injectSwitcher() {
    const nav = document.querySelector('.mast nav');
    if (!nav || document.getElementById('langSelect')) return;
    const sel = document.createElement('select');
    sel.id = 'langSelect';
    sel.className = 'navbtn lang-select';
    sel.setAttribute('aria-label', 'Language / Язык');
    Object.values(DICT).forEach(item => {
      const opt = document.createElement('option');
      opt.value = item.code;
      opt.textContent = '🌐 ' + item.label;
      sel.appendChild(opt);
    });
    sel.value = current;
    sel.addEventListener('change', () => setLang(sel.value));
    nav.prepend(sel);
  }

  function setLang(code) {
    if (!DICT[code]) return;
    current = code;
    try { localStorage.setItem(STORAGE_KEY, code); } catch {}
    applyDom();
  }

  window.MutalesyeI18n = {
    get lang() { return current; },
    languages: Object.keys(DICT),
    t,
    setLang,
    applyDom,
    dict: DICT
  };

  const boot = () => {
    injectSwitcher();
    applyDom();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
