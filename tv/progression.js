/* Mutalesye v2.0 Progression Engine:
   - 12 Family Achievements with Forest Coin (🪙) Rewards & Toast Banner
   - Personal 117-Card Discovery Collection (X / 117 + "First Discovery!" badge)
   - Daily Forest Challenge (shared YYYY-MM-DD seed + personal daily best record)
   - Optional Soft Turn Timer (Off / 30s / 60s) with golden bar & gentle final ticks
   100% offline localStorage, localized in all 8 languages. */
(() => {
  'use strict';

  const KEY_PROG = 'mutalesye.v2.progression';
  const KEY_TIMER = 'mutalesye.v2.turnTimerSec';

  const ACHIEVEMENTS = [
    { id: 'first_step',   icon: '👣', coins: 20,  ru: ['Первый шаг', 'Откройте свою первую лесную поляну'], en: ['First Footstep', 'Reveal your first hidden clearing'] },
    { id: 'first_win',    icon: '🏆', coins: 40,  ru: ['Первая победа', 'Выиграйте любую партию в Муталесье'], en: ['First Victory', 'Win any match of Mutalesye'] },
    { id: 'beat_tact',    icon: '🧠', coins: 60,  ru: ['Умнее машины', 'Обыграйте Бота-тактика в соло-партии'], en: ['Outsmart the Machine', 'Defeat the Tactician AI Bot'] },
    { id: 'forest_heart', icon: '💖', coins: 50,  ru: ['Хранитель Сердца', 'Доставьте Сердце Леса в свой лагерь'], en: ['Heart Keeper', 'Deliver the Heart of the Forest to camp'] },
    { id: 'sniper',       icon: '🏹', coins: 30,  ru: ['Снайпер чащи', 'Совершите точный выстрел Лучником'], en: ['Woodland Sniper', 'Land an Archer shot across a tile'] },
    { id: 'scroll_save',  icon: '📜', coins: 25,  ru: ['Мастер свитков', 'Освободитесь из ловушки свитком спасения'], en: ['Scroll Master', 'Escape a trap using a Rescue Scroll'] },
    { id: 'winter_walk',  icon: '❄️', coins: 30,  ru: ['Зимний поход', 'Сделайте ход в Зимнем режиме леса'], en: ['Winter Expedition', 'Play a turn in Winter forest mode'] },
    { id: 'rain_or_star', icon: '🌠', coins: 30,  ru: ['Дитя стихий', 'Исследуйте лес под дождём или звездопадом'], en: ['Child of Weather', 'Explore the forest during Rain or Starfall'] },
    { id: 'daily_champ',  icon: '📅', coins: 50,  ru: ['Покоритель дня', 'Пройдите ежедневное испытание «Лес дня»'], en: ['Daily Champion', 'Complete a Daily Forest challenge'] },
    { id: 'online_friend',icon: '🌐', coins: 40,  ru: ['Дружеская связь', 'Сыграйте онлайн-партию по ссылке или коду'], en: ['Forest Bond', 'Play an online match with a friend'] },
    { id: 'atlas_25',     icon: '📖', coins: 40,  ru: ['Юный следопыт', 'Соберите в коллекции 25 разных карточек'], en: ['Young Pathfinder', 'Discover 25 unique forest cards'] },
    { id: 'atlas_60',     icon: '👑', coins: 100, ru: ['Великий картограф', 'Соберите в коллекции 60 разных карточек'], en: ['Grand Cartographer', 'Discover 60 unique forest cards'] },
    { id: 'peace_keeper', icon: '🕊️', coins: 25,  ru: ['Хранитель мира', 'Завершите партию в режиме «Мирный лес»'], en: ['Peace Keeper', 'Finish a match in Peaceful Forest mode'] },
    { id: 'blitz_runner', icon: '⚡', coins: 35,  ru: ['Молния леса', 'Завершите быструю партию «Блиц 10 кругов»'], en: ['Forest Blitz', 'Complete a 10-round Blitz match'] },
    { id: 'oracle_seeker',icon: '💡', coins: 15,  ru: ['Советник чащи', 'Воспользуйтесь подсказкой Лесного Оракула'], en: ['Oracle Seeker', 'Ask the Forest Oracle for tactical advice'] },
    { id: 'heart_triple', icon: '💎', coins: 60,  ru: ['Легендарное Сердце', 'Доставьте Сердце Леса в режиме «×3»'], en: ['Triple Heart Legend', 'Deliver the Forest Heart in ×3 mode'] },
    { id: 'atlas_100',    icon: '🌟', coins: 150, ru: ['Магистр Атласа', 'Соберите в коллекции 100 разных карточек'], en: ['Atlas Master', 'Discover 100 unique forest cards'] },
    { id: 'veteran_5',    icon: '🏕️', coins: 65,  ru: ['Бывалый следопыт', 'Завершите 5 полных партий в Муталесье'], en: ['Seasoned Scout', 'Complete 5 matches of Mutalesye'] }
  ];

  const I18N = {
    ru: {
      btnRewards: 'Награды',
      modalTitle: 'Дневник исследователя',
      eyebrow: '🏅 Достижения · 📖 Коллекция 117 карточек · 📅 Лес дня',
      achUnlocked: '🏅 Достижение открыто!',
      newCardBadge: '✨ Впервые открыта!',
      collTitle: 'Коллекция открытых карточек',
      collCount: 'Открыто {n} из 117 карточек',
      achTitle: 'Достижения ({n} / {total})',
      dailyBtn: '📅 Лес дня',
      dailySub: 'Общая карта на {date} · 64 тайла против Бота-тактика',
      dailyDone: '✅ Сегодня пройдено! Рекорд: 💎 {score} (Круг {round})',
      dailyPlay: '▶ Играть «Лес дня»',
      timerLabel: '⏱️ Таймер хода',
      timerOff: 'Выкл',
      timer30: '30 сек',
      timer60: '60 сек',
      timerUp: '⏱️ Время хода истекло!',
      modesTitle: 'Особые режимы',
      modePeaceful: '🕊️ Мирный лес (без боя)',
      modeBlitz: '⚡ Блиц (10 кругов)',
      modeScroll: '📜 Старт со свитком',
      close: 'Закрыть'
    },
    en: {
      btnRewards: 'Awards',
      modalTitle: 'Explorer’s Journal',
      eyebrow: '🏅 Achievements · 📖 117-Card Collection · 📅 Daily Forest',
      achUnlocked: '🏅 Achievement Unlocked!',
      newCardBadge: '✨ First Discovery!',
      collTitle: 'Discovered Card Collection',
      collCount: '{n} of 117 unique cards discovered',
      achTitle: 'Achievements ({n} / {total})',
      dailyBtn: '📅 Daily Forest',
      dailySub: 'Shared map for {date} · 64 tiles vs Tactician Bot',
      dailyDone: '✅ Completed today! Best: 💎 {score} (Round {round})',
      dailyPlay: '▶ Play Daily Forest',
      timerLabel: '⏱️ Turn Timer',
      timerOff: 'Off',
      timer30: '30s',
      timer60: '60s',
      timerUp: '⏱️ Turn time is up!',
      modesTitle: 'Match Modifiers',
      modePeaceful: '🕊️ Peaceful Forest (no combat)',
      modeBlitz: '⚡ Blitz (10 rounds)',
      modeScroll: '📜 Start with Scroll',
      close: 'Close'
    },
    es: {
      btnRewards: 'Logros', modalTitle: 'Diario de Explorador', eyebrow: '🏅 Logros · 📖 Colección 117 · 📅 Bosque del Día',
      achUnlocked: '🏅 ¡Logro desbloqueado!', newCardBadge: '✨ ¡Nueva carta!',
      collTitle: 'Colección de cartas', collCount: '{n} de 117 cartas descubiertas', achTitle: 'Logros ({n} / {total})',
      dailyBtn: '📅 Bosque del Día', dailySub: 'Mapa compartido {date} · 64 losetas vs Bot táctico',
      dailyDone: '✅ ¡Completado hoy! Récord: 💎 {score} (Ronda {round})', dailyPlay: '▶ Jugar Bosque del Día',
      timerLabel: '⏱️ Temporizador', timerOff: 'No', timer30: '30 s', timer60: '60 s', timerUp: '⏱️ ¡Tiempo agotado!',
      modesTitle: 'Modos especiales', modePeaceful: '🕊️ Bosque Pacífico', modeBlitz: '⚡ Blitz (10 rondas)', modeScroll: '📜 Inicio con Pergamino', close: 'Cerrar'
    },
    de: {
      btnRewards: 'Erfolge', modalTitle: 'Entdecker-Tagebuch', eyebrow: '🏅 Erfolge · 📖 117-Karten · 📅 Wald des Tages',
      achUnlocked: '🏅 Erfolg freigeschaltet!', newCardBadge: '✨ Erstentdeckung!',
      collTitle: 'Entdeckte Karten', collCount: '{n} von 117 Karten entdeckt', achTitle: 'Erfolge ({n} / {total})',
      dailyBtn: '📅 Wald des Tages', dailySub: 'Tageskarte {date} · 64 Felder gegen Taktik-Bot',
      dailyDone: '✅ Heute geschafft! Rekord: 💎 {score} (Runde {round})', dailyPlay: '▶ Wald des Tages spielen',
      timerLabel: '⏱️ Zug-Timer', timerOff: 'Aus', timer30: '30s', timer60: '60s', timerUp: '⏱️ Zeit abgelaufen!',
      modesTitle: 'Spielmodi', modePeaceful: '🕊️ Friedlicher Wald', modeBlitz: '⚡ Blitz (10 Runden)', modeScroll: '📜 Start-Schriftrolle', close: 'Schließen'
    },
    fr: {
      btnRewards: 'Succès', modalTitle: 'Journal d’Explorateur', eyebrow: '🏅 Succès · 📖 Collection 117 · 📅 Forêt du Jour',
      achUnlocked: '🏅 Succès débloqué !', newCardBadge: '✨ Première découverte !',
      collTitle: 'Collection de cartes', collCount: '{n} sur 117 cartes découvertes', achTitle: 'Succès ({n} / {total})',
      dailyBtn: '📅 Forêt du Jour', dailySub: 'Carte du {date} · 64 tuiles vs Bot tacticien',
      dailyDone: '✅ Terminé aujourd’hui ! Record : 💎 {score} (Tour {round})', dailyPlay: '▶ Jouer Forêt du Jour',
      timerLabel: '⏱️ Chrono de tour', timerOff: 'Off', timer30: '30 s', timer60: '60 s', timerUp: '⏱️ Temps écoulé !',
      modesTitle: 'Modes spéciaux', modePeaceful: '🕊️ Forêt Paisible', modeBlitz: '⚡ Blitz (10 tours)', modeScroll: '📜 Parchemin au départ', close: 'Fermer'
    },
    pt: {
      btnRewards: 'Conquistas', modalTitle: 'Diário do Explorador', eyebrow: '🏅 Conquistas · 📖 Coleção 117 · 📅 Floresta do Dia',
      achUnlocked: '🏅 Conquista desbloqueada!', newCardBadge: '✨ Nova descoberta!',
      collTitle: 'Coleção de cartas', collCount: '{n} de 117 cartas descobertas', achTitle: 'Conquistas ({n} / {total})',
      dailyBtn: '📅 Floresta do Dia', dailySub: 'Mapa de {date} · 64 peças vs Bot tático',
      dailyDone: '✅ Concluído hoje! Recorde: 💎 {score} (Rodada {round})', dailyPlay: '▶ Jogar Floresta do Dia',
      timerLabel: '⏱️ Tempo de turno', timerOff: 'Off', timer30: '30s', timer60: '60s', timerUp: '⏱️ Tempo esgotado!',
      modesTitle: 'Modos especiais', modePeaceful: '🕊️ Floresta Pacífica', modeBlitz: '⚡ Blitz (10 rodadas)', modeScroll: '📜 Pergaminho inicial', close: 'Fechar'
    },
    zh: {
      btnRewards: '成就', modalTitle: '探险家日志', eyebrow: '🏅 成就勋章 · 📖 117张图鉴收集 · 📅 每日森林',
      achUnlocked: '🏅 解锁成就！', newCardBadge: '✨ 首次发现！',
      collTitle: '卡牌图鉴收集进度', collCount: '已发现 {n} / 117 张独特卡牌', achTitle: '成就列表 ({n} / {total})',
      dailyBtn: '📅 每日森林', dailySub: '{date} 全球同图挑战 · 64格 对战战术AI',
      dailyDone: '✅ 今日已通关！最佳：💎 {score}（第 {round} 回合）', dailyPlay: '▶ 挑战每日森林',
      timerLabel: '⏱️ 回合计时', timerOff: '关闭', timer30: '30秒', timer60: '60秒', timerUp: '⏱️ 回合时间到！',
      modesTitle: '特别规则模式', modePeaceful: '🕊️ 和平森林（无战斗）', modeBlitz: '⚡ 极速模式（10回合）', modeScroll: '📜 开局赠送卷轴', close: '关闭'
    },
    ja: {
      btnRewards: '実績', modalTitle: '探検家の日誌', eyebrow: '🏅 実績 · 📖 117枚コレクション · 📅 今日の森',
      achUnlocked: '🏅 実績解除！', newCardBadge: '✨ 初発見！',
      collTitle: '発見済みカード図鑑', collCount: '117枚中 {n} 枚を発見', achTitle: '実績 ({n} / {total})',
      dailyBtn: '📅 今日の森', dailySub: '{date} 共通マップ · 64マス vs 策士AI',
      dailyDone: '✅ 本日クリア済！記録：💎 {score}（ラウンド {round}）', dailyPlay: '▶ 今日の森に挑戦',
      timerLabel: '⏱️ ターンタイマー', timerOff: 'オフ', timer30: '30秒', timer60: '60秒', timerUp: '⏱️ 時間切れ！',
      modesTitle: '特別ルール', modePeaceful: '🕊️ 平和な森（戦闘なし）', modeBlitz: '⚡ ブリッツ（10ラウンド）', modeScroll: '📜 巻物スタート', close: '閉じる'
    }
  };

  function lang() { return window.MutalesyeI18n?.lang || 'ru'; }
  function pt(key, params) {
    const d = I18N[lang()] || I18N.ru;
    let s = d[key] || I18N.en[key] || I18N.ru[key] || key;
    if (params) s = s.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? String(params[k]) : '{' + k + '}'));
    return s;
  }

  function todayIso() {
    const d = new Date();
    const pad = n => (n < 10 ? '0' + n : String(n));
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function loadProg() {
    const base = { unlocked: [], discovered: [], dailyBest: {} };
    try {
      const raw = JSON.parse(localStorage.getItem(KEY_PROG) || 'null');
      if (raw && typeof raw === 'object') {
        if (Array.isArray(raw.unlocked)) base.unlocked = Array.from(new Set(raw.unlocked.map(String)));
        if (Array.isArray(raw.discovered)) base.discovered = Array.from(new Set(raw.discovered.map(String)));
        if (raw.dailyBest && typeof raw.dailyBest === 'object') base.dailyBest = raw.dailyBest;
      }
    } catch {}
    return base;
  }

  let prog = loadProg();
  let turnTimerSec = 0;
  try {
    const savedT = Number(localStorage.getItem(KEY_TIMER) || '0');
    if ([0, 30, 60].includes(savedT)) turnTimerSec = savedT;
  } catch {}

  function saveProg() {
    try { localStorage.setItem(KEY_PROG, JSON.stringify(prog)); } catch {}
    updateFolioCounter();
  }

  function updateFolioCounter() {
    const folio = document.querySelector('.album .folio');
    if (folio) {
      folio.textContent = `📖 ${prog.discovered.length} / 117`;
    }
    const navBtn = document.getElementById('progNavBtn');
    if (navBtn) {
      navBtn.textContent = `🏅 ${prog.unlocked.length}/${ACHIEVEMENTS.length}`;
      navBtn.title = pt('modalTitle');
    }
  }

  function ensureStyles() {
    if (document.getElementById('mutalesye-prog-css')) return;
    const style = document.createElement('style');
    style.id = 'mutalesye-prog-css';
    style.textContent = `
      .pr-toast {
        position: fixed; left: 50%; top: max(66px, calc(env(safe-area-inset-top) + 60px));
        transform: translate(-50%, -18px); opacity: 0; pointer-events: none; z-index: 9850;
        display: flex; align-items: center; gap: 11px;
        padding: 10px 16px; border-radius: 16px;
        background: linear-gradient(135deg, rgba(28, 62, 48, 0.97), rgba(16, 34, 28, 0.98));
        border: 1.5px solid #ffe394;
        box-shadow: 0 16px 42px rgba(0, 0, 0, 0.65), 0 0 26px rgba(255, 224, 138, 0.28);
        color: #fff6dc; transition: opacity 240ms ease, transform 240ms ease;
      }
      .pr-toast.is-show { opacity: 1; transform: translate(-50%, 0); }
      .pr-toast-ico { font-size: 1.7rem; line-height: 1; }
      .pr-toast-meta { display: flex; flex-direction: column; gap: 2px; }
      .pr-toast-meta small { font: 700 0.7rem/1.1 system-ui, sans-serif; color: #ffe394; text-transform: uppercase; letter-spacing: 0.08em; }
      .pr-toast-meta strong { font: 700 0.94rem/1.2 Georgia, serif; color: #fff8e2; }
      .pr-toast-meta span { font-size: 0.78rem; color: #bfe8d4; }

      .pr-overlay {
        position: fixed; inset: 0; z-index: 9680;
        background: rgba(6, 18, 16, 0.85);
        display: flex; align-items: center; justify-content: center;
        padding: max(10px, env(safe-area-inset-top)) 10px max(10px, env(safe-area-inset-bottom));
      }
      .pr-overlay[hidden] { display: none !important; }
      .pr-shell {
        width: min(740px, 100%); max-height: 92dvh;
        display: flex; flex-direction: column; overflow: hidden;
        border-radius: 20px;
        background: linear-gradient(155deg, #1b3830 0%, #112420 58%, #0d1c1b 100%);
        border: 1.5px solid rgba(255, 232, 174, 0.44);
        box-shadow: 0 28px 80px rgba(0, 0, 0, 0.75);
        color: #f4f8f0;
      }
      .pr-head {
        flex: none; padding: 14px 18px;
        background: rgba(8, 22, 19, 0.72);
        border-bottom: 1px solid rgba(255, 234, 178, 0.24);
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
      }
      .pr-head small { display: block; font: 700 0.7rem/1.2 system-ui, sans-serif; color: #ffe49c; letter-spacing: 0.08em; text-transform: uppercase; }
      .pr-head h2 { margin: 2px 0 0; font: 700 1.28rem/1.15 Georgia, serif; color: #fff6dc; }
      .pr-close {
        min-width: 36px; min-height: 36px; border-radius: 50%;
        background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 234, 178, 0.38);
        color: #fff4d2; font-size: 1rem; cursor: pointer;
      }
      .pr-body { padding: 14px 16px 18px; overflow-y: auto; display: grid; gap: 14px; }
      .pr-card {
        padding: 12px 14px; border-radius: 14px;
        background: rgba(255, 255, 255, 0.055); border: 1px solid rgba(255, 234, 178, 0.22);
        display: grid; gap: 8px;
      }
      .pr-bar { height: 10px; border-radius: 999px; background: rgba(0, 0, 0, 0.34); overflow: hidden; }
      .pr-bar-fill { height: 100%; background: linear-gradient(90deg, #7be8c4, #ffe394); border-radius: 999px; }
      .pr-ach-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 8px; }
      .pr-ach {
        display: flex; align-items: flex-start; gap: 9px; padding: 9px 10px; border-radius: 12px;
        background: rgba(8, 22, 19, 0.62); border: 1px solid rgba(255, 234, 178, 0.16);
        opacity: 0.62;
      }
      .pr-ach.is-done {
        opacity: 1;
        background: linear-gradient(135deg, rgba(64, 168, 128, 0.22), rgba(245, 206, 114, 0.14));
        border-color: rgba(255, 227, 148, 0.50);
      }
      .pr-ach-ico { font-size: 1.45rem; line-height: 1; flex: none; }
      .pr-ach-copy { min-width: 0; display: grid; gap: 2px; }
      .pr-ach-copy strong { font-size: 0.84rem; color: #fff6dc; }
      .pr-ach-copy span { font-size: 0.74rem; color: #c7ded2; line-height: 1.28; }
      .pr-ach-copy small { font-size: 0.72rem; color: #ffe394; font-weight: 700; }

      /* Turn timer slim progress bar */
      .pr-timer-wrap {
        position: fixed; left: 50%; bottom: max(68px, calc(env(safe-area-inset-bottom) + 60px));
        transform: translateX(-50%); z-index: 25;
        width: min(380px, calc(100vw - 32px));
        display: flex; align-items: center; gap: 8px;
        padding: 4px 10px; border-radius: 999px;
        background: rgba(10, 26, 22, 0.86); border: 1px solid rgba(255, 227, 148, 0.36);
        pointer-events: none;
      }
      .pr-timer-wrap[hidden] { display: none !important; }
      .pr-timer-wrap.is-low { border-color: #ff9c78; box-shadow: 0 0 18px rgba(255, 130, 90, 0.35); }
      .pr-timer-bar { flex: 1; height: 6px; border-radius: 999px; background: rgba(255, 255, 255, 0.14); overflow: hidden; }
      .pr-timer-fill { height: 100%; width: 100%; background: linear-gradient(90deg, #7be8c4, #ffe394); transition: width 250ms linear; }
      .pr-timer-wrap.is-low .pr-timer-fill { background: linear-gradient(90deg, #ff7b54, #ffd06b); }
      .pr-timer-txt { font: 700 0.78rem/1 monospace; color: #ffe6a2; min-width: 34px; text-align: right; }

      /* Lobby modifier chips & Daily button */
      .pr-mods-row { display: flex; flex-wrap: wrap; gap: 7px; margin: 8px 0 11px; }
      .pr-mod-chip {
        display: inline-flex; align-items: center; gap: 6px;
        padding: 6px 11px; border-radius: 999px; cursor: pointer;
        background: rgba(14, 34, 30, 0.74); border: 1px solid rgba(255, 232, 174, 0.26);
        color: #d7ebe0; font: 650 0.8rem/1.2 system-ui, sans-serif;
        user-select: none;
      }
      .pr-mod-chip input { accent-color: #f5c962; margin: 0; }
      .pr-mod-chip:has(input:checked) {
        background: linear-gradient(135deg, rgba(64, 168, 128, 0.30), rgba(245, 206, 114, 0.18));
        border-color: rgba(255, 227, 148, 0.62); color: #fff8e2;
      }
      .pr-daily-btn {
        background: linear-gradient(135deg, rgba(255, 224, 138, 0.24), rgba(102, 224, 184, 0.22)) !important;
        border: 1.5px solid rgba(255, 227, 148, 0.58) !important;
        color: #fff6dc !important; border-radius: 12px !important;
        padding: 9px 14px !important; font-weight: 700 !important;
      }
      .pr-new-badge {
        display: inline-block; padding: 3px 9px; border-radius: 999px; margin-left: 6px;
        background: linear-gradient(135deg, #ffe394, #e69d45); color: #1b281c;
        font: 800 0.72rem/1.2 system-ui, sans-serif; vertical-align: middle;
      }
    `;
    document.head.appendChild(style);
  }

  let toastTimer = null;
  function showAchToast(ach) {
    ensureStyles();
    let el = document.getElementById('progAchToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'progAchToast';
      el.className = 'pr-toast';
      document.body.appendChild(el);
    }
    const pair = (lang() === 'ru' ? ach.ru : ach.en) || ach.en;
    el.innerHTML = `<span class="pr-toast-ico">${ach.icon}</span><div class="pr-toast-meta"><small>${pt('achUnlocked')}</small><strong>${pair[0]}</strong><span>${pair[1]} · +${ach.coins} 🪙</span></div>`;
    el.classList.add('is-show');
    window.ForestAudio?.achievement?.();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 4200);
  }

  function unlock(id) {
    if (prog.unlocked.includes(id)) return false;
    const ach = ACHIEVEMENTS.find(a => a.id === id);
    if (!ach) return false;
    prog.unlocked.push(id);
    saveProg();
    // Grant real Forest Coins to Wardrobe!
    if (ach.coins > 0 && window.MutalesyeSkins?.grantCoins) {
      window.MutalesyeSkins.grantCoins(ach.coins);
    }
    showAchToast(ach);
    return true;
  }

  function recordCardDiscovered(cardId) {
    if (!cardId) return false;
    const id = String(cardId);
    const isNew = !prog.discovered.includes(id);
    if (isNew) {
      prog.discovered.push(id);
      saveProg();
      if (prog.discovered.length >= 1) unlock('first_step');
      if (prog.discovered.length >= 25) unlock('atlas_25');
      if (prog.discovered.length >= 60) unlock('atlas_60');
      if (prog.discovered.length >= 100) unlock('atlas_100');
    }
    return isNew;
  }

  function mergeExternal(ext) {
    if (!ext || typeof ext !== 'object') return;
    if (Array.isArray(ext.unlocked)) prog.unlocked = Array.from(new Set([...prog.unlocked, ...ext.unlocked.map(String)]));
    if (Array.isArray(ext.discovered)) prog.discovered = Array.from(new Set([...prog.discovered, ...ext.discovered.map(String)]));
    if (ext.dailyBest && typeof ext.dailyBest === 'object') {
      for (const [k, v] of Object.entries(ext.dailyBest)) {
        if (!prog.dailyBest[k] || (v && v.score > prog.dailyBest[k].score)) prog.dailyBest[k] = v;
      }
    }
    saveProg();
  }

  function recordDailyResult(dateKey, score, round, won) {
    if (!dateKey) return;
    const prev = prog.dailyBest[dateKey];
    if (!prev || score > prev.score || (score === prev.score && round < prev.round)) {
      prog.dailyBest[dateKey] = { score, round, won: !!won };
      saveProg();
    }
    if (won) unlock('daily_champ');
  }

  function getTodayBest() {
    return prog.dailyBest[todayIso()] || null;
  }

  // ==================== OPTIONAL TURN TIMER ====================
  let timerInterval = null;
  let timerLeft = 0;
  let timerBarEl = null;

  function setTurnTimerSec(sec) {
    turnTimerSec = [0, 30, 60].includes(Number(sec)) ? Number(sec) : 0;
    try { localStorage.setItem(KEY_TIMER, String(turnTimerSec)); } catch {}
    if (!turnTimerSec) stopTurnTimer();
    return turnTimerSec;
  }
  function cycleTurnTimer() {
    const order = [0, 30, 60];
    return setTurnTimerSec(order[(order.indexOf(turnTimerSec) + 1) % order.length]);
  }
  function getTurnTimerSec() { return turnTimerSec; }

  function stopTurnTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    if (timerBarEl) timerBarEl.hidden = true;
  }

  function startTurnTimer(onExpire) {
    stopTurnTimer();
    if (!turnTimerSec) return;
    ensureStyles();
    const table = document.getElementById('table');
    if (!table || table.hidden) return;
    if (!timerBarEl) {
      timerBarEl = document.createElement('div');
      timerBarEl.id = 'turnTimerBar';
      timerBarEl.className = 'pr-timer-wrap';
      timerBarEl.innerHTML = `<span style="font-size:0.85rem;">⏱️</span><div class="pr-timer-bar"><div class="pr-timer-fill" id="prTimerFill"></div></div><span class="pr-timer-txt" id="prTimerTxt"></span>`;
      table.appendChild(timerBarEl);
    }
    timerLeft = turnTimerSec;
    timerBarEl.hidden = false;
    timerBarEl.classList.remove('is-low');
    const fill = timerBarEl.querySelector('#prTimerFill');
    const txt = timerBarEl.querySelector('#prTimerTxt');
    const paint = () => {
      fill.style.width = Math.max(0, (timerLeft / turnTimerSec) * 100).toFixed(1) + '%';
      txt.textContent = timerLeft + 's';
      timerBarEl.classList.toggle('is-low', timerLeft <= 5);
    };
    paint();
    timerInterval = setInterval(() => {
      if (document.hidden || document.getElementById('dialog')?.open) return; // Pause while reading menus/cards
      timerLeft--;
      paint();
      if (timerLeft > 0 && timerLeft <= 5) window.ForestAudio?.timerTick?.();
      if (timerLeft <= 0) {
        stopTurnTimer();
        onExpire?.();
      }
    }, 1000);
  }

  // ==================== JOURNAL & ACHIEVEMENTS MODAL ====================
  let modal = null;
  let dailyStartCb = null;
  let activeTab = 'awards';

  function openModal(initialTab) {
    if (initialTab) activeTab = initialTab;
    ensureStyles();
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'progressionModal';
      modal.className = 'pr-overlay';
      modal.hidden = true;
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.addEventListener('click', e => { if (e.target === modal) modal.hidden = true; });
      document.body.appendChild(modal);
    }
    const today = todayIso();
    const best = prog.dailyBest[today];
    const pct = Math.round((prog.discovered.length / 117) * 100);
    const achHtml = ACHIEVEMENTS.map(a => {
      const done = prog.unlocked.includes(a.id);
      const pair = (lang() === 'ru' ? a.ru : a.en) || a.en;
      return `<div class="pr-ach${done ? ' is-done' : ''}">
        <span class="pr-ach-ico">${a.icon}</span>
        <div class="pr-ach-copy">
          <strong>${done ? '✓ ' : ''}${pair[0]}</strong>
          <span>${pair[1]}</span>
          <small>+${a.coins} 🪙</small>
        </div>
      </div>`;
    }).join('');
    const gf = window.MutalesyeGrand;
    const tabsHtml = gf ? `
      <div class="gf-tabs" role="tablist">
        <button type="button" class="gf-tab${activeTab === 'awards' ? ' is-active' : ''}" data-tab="awards">${gf.t('tabAwards')} (${prog.unlocked.length}/${ACHIEVEMENTS.length})</button>
        <button type="button" class="gf-tab${activeTab === 'hof' ? ' is-active' : ''}" data-tab="hof">${gf.t('tabHof')}</button>
        <button type="button" class="gf-tab${activeTab === 'a11y' ? ' is-active' : ''}" data-tab="a11y">${gf.t('tabA11y')}</button>
      </div>` : '';

    modal.innerHTML = `
      <div class="pr-shell">
        <header class="pr-head">
          <div>
            <small>${pt('eyebrow')}</small>
            <h2>${pt('modalTitle')}</h2>
          </div>
          <button type="button" class="pr-close" id="prCloseBtn" aria-label="${pt('close')}">✕</button>
        </header>
        ${tabsHtml}
        <div class="pr-body" id="prModalBody"></div>
      </div>
    `;
    modal.querySelector('#prCloseBtn').onclick = () => { modal.hidden = true; };
    const bodyEl = modal.querySelector('#prModalBody');
    if (activeTab === 'awards' || !gf) {
      bodyEl.innerHTML = `
          <section class="pr-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong>📅 ${pt('dailyBtn')} (${today})</strong>
              <button type="button" class="pr-daily-btn" id="prStartDailyBtn">${pt('dailyPlay')}</button>
            </div>
            <div style="font-size:0.82rem;color:#c9e2d6;">${best ? pt('dailyDone', best) : pt('dailySub', { date: today })}</div>
          </section>
          <section class="pr-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>📖 ${pt('collTitle')}</strong>
              <span style="font-size:0.82rem;color:#ffe394;font-weight:700;">${pct}%</span>
            </div>
            <div class="pr-bar"><div class="pr-bar-fill" style="width:${pct}%"></div></div>
            <div style="font-size:0.8rem;color:#c4ddd0;">${pt('collCount', { n: prog.discovered.length })}</div>
          </section>
          <section class="pr-card">
            <strong>🏅 ${pt('achTitle', { n: prog.unlocked.length, total: ACHIEVEMENTS.length })}</strong>
            <div class="pr-ach-grid">${achHtml}</div>
          </section>
      `;
      bodyEl.querySelector('#prStartDailyBtn').onclick = () => {
        modal.hidden = true;
        dailyStartCb?.(today);
      };
    } else {
      gf.renderTab(activeTab, bodyEl);
    }
    modal.querySelectorAll('.gf-tab').forEach(btn => {
      btn.onclick = () => openModal(btn.dataset.tab);
    });
    modal.hidden = false;
  }

  function closeModal() { if (modal) modal.hidden = true; }

  function mountNavAndLobby(onStartDaily) {
    dailyStartCb = onStartDaily;
    ensureStyles();
    const nav = document.querySelector('.mast nav');
    if (nav && !document.getElementById('progNavBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'progNavBtn';
      btn.className = 'navbtn';
      btn.onclick = openModal;
      const skinsBtn = document.getElementById('skinsNavBtn');
      if (skinsBtn && skinsBtn.nextSibling) nav.insertBefore(btn, skinsBtn.nextSibling);
      else nav.prepend(btn);
    }
    const startRow = document.querySelector('.start-row');
    if (startRow && !document.getElementById('dailyLobbyBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'dailyLobbyBtn';
      btn.className = 'textbtn pr-daily-btn';
      btn.textContent = pt('dailyBtn');
      btn.onclick = () => dailyStartCb?.(todayIso());
      startRow.appendChild(btn);
    }
    updateFolioCounter();
    setTimeout(updateFolioCounter, 120);
    window.addEventListener('DOMContentLoaded', () => setTimeout(updateFolioCounter, 40), { once: true });
  }

  window.addEventListener('mutalesye:langchange', () => {
    const db = document.getElementById('dailyLobbyBtn');
    if (db) db.textContent = pt('dailyBtn');
    updateFolioCounter();
    setTimeout(updateFolioCounter, 40);
    if (modal && !modal.hidden) openModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  window.MutalesyeProgress = {
    t: pt,
    achievements: ACHIEVEMENTS,
    getState: () => ({ unlocked: [...prog.unlocked], discovered: [...prog.discovered], dailyBest: { ...prog.dailyBest } }),
    todayIso,
    getTodayBest,
    unlock,
    recordCardDiscovered,
    recordDailyResult,
    mergeExternal,
    setTurnTimerSec,
    cycleTurnTimer,
    getTurnTimerSec,
    startTurnTimer,
    stopTurnTimer,
    openModal,
    closeModal,
    mountNavAndLobby
  };
})();
