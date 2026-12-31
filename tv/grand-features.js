/* Mutalesye v3.0.0 Grand Forest Suite (8 Languages, 100% Offline):
   - Pillar 1: Forest Oracle Tactical Advisor (BFS move recommendation + canvas beacon)
   - Pillar 3: Hall of Fame & Persistent Career Statistics (last 8 matches + records)
   - Pillar 4: Accessibility & Reading Comfort Suite (colorblind emblems, high-contrast, reduced motion, font scale)
   - Pillar 5: Live Expedition Progress & Crystal Tracker HUD (clickable crystal camera jump + Heart status)
   - Pillar 7: Cross-Device Profile Backup Export/Import (checksummed MUTA3-... code + JSON file, safe merge)
   - Pillar 8: Keyboard & Gamepad Quick Cheat-Sheet Overlay (?) */
(() => {
  'use strict';

  const KEY_STATS = 'mutalesye.v3.stats';
  const KEY_PREFS = 'mutalesye.v3.prefs';
  const KEY_SKINS = 'mutalesye.skins.v1';
  const KEY_PROG  = 'mutalesye.v2.progression';
  const EMBLEMS   = ['●', '▲', '■', '◆', '★', '✚', '⬟', '⬢'];

  const I18N = {
    ru: {
      oracleBtn: '💡 Совет', oracleTitle: '💡 Лесной Оракул',
      oracleHome: '{hero} несёт добычу — шагните к лагерю (до дома {d} ш.)!',
      oracleShoot: 'Лучник может выстрелить по сопернику на открытой поляне!',
      oracleScroll: '{hero} в ловушке — примените личный свиток спасения!',
      oracleLoot: '{hero} может шагнуть за добычей на «{tile}»!',
      oracleExplore: '{hero} отлично подойдёт для разведки закрытой поляны рядом!',
      oracleMove: 'Хороший ход для героя {hero} — продвигайтесь вглубь леса.',
      oracleNone: 'Сейчас доступен только отдых или передача хода.',
      modeHeart3: '💖 Сердце Леса = +3', modeLuckyEng: '⚙️ Удача Инженера 2×',
      tabAwards: '🏅 Награды', tabHof: '📊 Зал славы', tabA11y: '⚙️ Вид и профиль',
      hofTitle: 'Личная статистика и Зал славы',
      stMatches: 'Партий', stWins: 'Побед', stWinRate: 'Процент побед', stCrystals: 'Кристаллов',
      stHearts: 'Сердец Леса', stTiles: 'Полян открыто', stBest: 'Рекорд за партию', stFast: 'Самая быстрая победа',
      hofRecent: 'Последние партии', hofEmpty: 'Завершите первую партию — она появится в Зале славы!',
      a11yTitle: 'Доступность и комфорт чтения',
      a11yCb: '🔷 Символы отрядов (для дальтоников)',
      a11yHc: '🌓 Повышенный контраст рамок и текста',
      a11yRm: '🧘 Уменьшить анимации и тряску',
      a11yFont: '🔠 Размер шрифта', fontNorm: 'Обычный', fontLg: 'Крупный', fontTv: 'ТВ-Гигант',
      backupTitle: 'Перенос прогресса между устройствами',
      backupDesc: 'Перенесите монеты, скины, 18 наград, коллекцию карточек и Зал славы на телефон, ПК или телевизор.',
      backupCopy: '📋 Скопировать код профиля', backupCopied: '✅ Код скопирован!',
      backupJson: '💾 Скачать JSON-файл', backupImportBtn: '📥 Загрузить код',
      backupPlaceholder: 'Вставьте код MUTA3-…',
      backupOk: '✅ Профиль объединён без потерь!', backupErr: '❌ Неверный код профиля.',
      hudTiles: 'Лес', hudHeartHidden: '💖 ?', hudHeartOpen: '💖 !', hudHeartCarried: '💖 🏃', hudHeartDone: '💖 ✓',
      hudJumpTip: 'Показать ближайший открытый кристалл (C)',
      keysBtn: '⌨️ Горячие клавиши', keysTitle: 'Шпаргалка управления',
      keysList: [
        ['1 – 6', 'Выбрать героя отряда'],
        ['Space', 'Камера к активному герою'],
        ['H', '💡 Совет Лесного Оракула'],
        ['C', '💎 Камера к открытому кристаллу'],
        ['F', '🗺️ Всё поле / К герою'],
        ['R / L', 'Мини-карта / Журнал ходов'],
        ['M', 'Меню партии'],
        ['Enter', 'Передать ход (после действия)'],
        ['?', 'Эта шпаргалка управления']
      ],
      close: 'Закрыть'
    },
    en: {
      oracleBtn: '💡 Hint', oracleTitle: '💡 Forest Oracle',
      oracleHome: '{hero} is carrying loot — step toward camp ({d} steps away)!',
      oracleShoot: 'Archer can shoot an unprotected rival right now!',
      oracleScroll: '{hero} is trapped — use a Rescue Scroll immediately!',
      oracleLoot: '{hero} can step onto «{tile}» to grab treasure!',
      oracleExplore: '{hero} is a great pick to explore an adjacent hidden clearing!',
      oracleMove: 'Solid move for {hero} — push deeper into the forest.',
      oracleNone: 'Only resting or passing is available right now.',
      modeHeart3: '💖 Forest Heart = +3', modeLuckyEng: '⚙️ Lucky Engineer 2×',
      tabAwards: '🏅 Awards', tabHof: '📊 Hall of Fame', tabA11y: '⚙️ Display & Backup',
      hofTitle: 'Career Stats & Hall of Fame',
      stMatches: 'Matches', stWins: 'Wins', stWinRate: 'Win Rate', stCrystals: 'Crystals',
      stHearts: 'Forest Hearts', stTiles: 'Tiles Opened', stBest: 'Best Score', stFast: 'Fastest Win',
      hofRecent: 'Recent Matches', hofEmpty: 'Finish your first match to enter the Hall of Fame!',
      a11yTitle: 'Accessibility & Reading Comfort',
      a11yCb: '🔷 Squad Symbols (Colorblind-Safe)',
      a11yHc: '🌓 High-Contrast Borders & Text',
      a11yRm: '🧘 Reduce Motion & Camera Shake',
      a11yFont: '🔠 Text Scale', fontNorm: 'Normal', fontLg: 'Large', fontTv: 'TV Giant',
      backupTitle: 'Cross-Device Profile Transfer',
      backupDesc: 'Move your coins, skins, 18 awards, 117-card collection & Hall of Fame between Phone, PC & TV.',
      backupCopy: '📋 Copy Profile Code', backupCopied: '✅ Code Copied!',
      backupJson: '💾 Download JSON Backup', backupImportBtn: '📥 Import Code',
      backupPlaceholder: 'Paste MUTA3-… code here',
      backupOk: '✅ Profile merged safely!', backupErr: '❌ Invalid profile code.',
      hudTiles: 'Map', hudHeartHidden: '💖 ?', hudHeartOpen: '💖 !', hudHeartCarried: '💖 🏃', hudHeartDone: '💖 ✓',
      hudJumpTip: 'Jump camera to nearest open crystal (C)',
      keysBtn: '⌨️ Shortcuts', keysTitle: 'Controls Cheat-Sheet',
      keysList: [
        ['1 – 6', 'Select squad hero'],
        ['Space', 'Center camera on active hero'],
        ['H', '💡 Forest Oracle tactical hint'],
        ['C', '💎 Jump camera to open crystal'],
        ['F', '🗺️ Toggle Overview / Follow'],
        ['R / L', 'Mini-Radar / Recent Moves Log'],
        ['M', 'Open Party Menu'],
        ['Enter', 'End turn after action'],
        ['?', 'Toggle this cheat-sheet']
      ],
      close: 'Close'
    },
    es: {
      oracleBtn: '💡 Consejo', oracleTitle: '💡 Oráculo del Bosque',
      oracleHome: '{hero} lleva botín: ¡avanza al campamento ({d} pasos)!',
      oracleShoot: '¡El Arquero puede disparar a un rival ahora!',
      oracleScroll: '{hero} está atrapado: ¡usa un Pergamino!',
      oracleLoot: '¡{hero} puede recoger tesoro en «{tile}»!',
      oracleExplore: '¡{hero} es ideal para explorar una loseta oculta!',
      oracleMove: 'Buen movimiento para {hero}.', oracleNone: 'Solo queda descansar o pasar.',
      modeHeart3: '💖 Corazón = +3', modeLuckyEng: '⚙️ Ingeniero Suerte 2×',
      tabAwards: '🏅 Logros', tabHof: '📊 Salón de Fama', tabA11y: '⚙️ Vista y Perfil',
      hofTitle: 'Estadísticas y Salón de la Fama', stMatches: 'Partidas', stWins: 'Victorias', stWinRate: '% Victorias',
      stCrystals: 'Cristales', stHearts: 'Corazones', stTiles: 'Losetas', stBest: 'Récord', stFast: 'Victoria rápida',
      hofRecent: 'Últimas partidas', hofEmpty: '¡Termina tu primera partida para entrar al Salón!',
      a11yTitle: 'Accesibilidad y Lectura', a11yCb: '🔷 Símbolos de equipo (daltónicos)', a11yHc: '🌓 Alto contraste',
      a11yRm: '🧘 Reducir movimiento', a11yFont: '🔠 Tamaño de fuente', fontNorm: 'Normal', fontLg: 'Grande', fontTv: 'TV',
      backupTitle: 'Transferir perfil', backupDesc: 'Copia monedas, aspectos, logros y colección a otro dispositivo.',
      backupCopy: '📋 Copiar código', backupCopied: '✅ ¡Copiado!', backupJson: '💾 Descargar JSON',
      backupImportBtn: '📥 Importar', backupPlaceholder: 'Pega código MUTA3-…',
      backupOk: '✅ ¡Perfil fusionado!', backupErr: '❌ Código inválido.',
      hudTiles: 'Mapa', hudHeartHidden: '💖 ?', hudHeartOpen: '💖 !', hudHeartCarried: '💖 🏃', hudHeartDone: '💖 ✓',
      hudJumpTip: 'Ir al cristal abierto (C)', keysBtn: '⌨️ Atajos', keysTitle: 'Atajos de teclado',
      keysList: [['1–6','Elegir héroe'],['Space','Centrar héroe'],['H','💡 Consejo'],['C','💎 Cristal'],['F','Mapa/Héroe'],['R/L','Radar/Log'],['M','Menú'],['Enter','Fin turno'],['?','Ayuda']],
      close: 'Cerrar'
    },
    de: {
      oracleBtn: '💡 Tipp', oracleTitle: '💡 Waldorakel',
      oracleHome: '{hero} trägt Beute – ab ins Lager ({d} Schritte)!',
      oracleShoot: 'Bogenschütze kann jetzt einen Gegner treffen!',
      oracleScroll: '{hero} sitzt fest – Schriftrolle nutzen!',
      oracleLoot: '{hero} kann Schatz auf «{tile}» holen!',
      oracleExplore: '{hero} eignet sich perfekt zum Erkunden!',
      oracleMove: 'Guter Zug für {hero}.', oracleNone: 'Nur Ausruhen oder Passen möglich.',
      modeHeart3: '💖 Waldherz = +3', modeLuckyEng: '⚙️ Glücks-Ingenieur 2×',
      tabAwards: '🏅 Erfolge', tabHof: '📊 Ruhmeshalle', tabA11y: '⚙️ Ansicht & Profil',
      hofTitle: 'Statistik & Ruhmeshalle', stMatches: 'Partien', stWins: 'Siege', stWinRate: 'Siegquote',
      stCrystals: 'Kristalle', stHearts: 'Waldherzen', stTiles: 'Felder', stBest: 'Rekord', stFast: 'Schnellster Sieg',
      hofRecent: 'Letzte Partien', hofEmpty: 'Beende deine erste Partie für die Ruhmeshalle!',
      a11yTitle: 'Barrierefreiheit', a11yCb: '🔷 Teamsymbole (Farbenblind)', a11yHc: '🌓 Hoher Kontrast',
      a11yRm: '🧘 Weniger Bewegung', a11yFont: '🔠 Schriftgröße', fontNorm: 'Normal', fontLg: 'Groß', fontTv: 'TV',
      backupTitle: 'Profil übertragen', backupDesc: 'Münzen, Skins, Erfolge & Sammlung sichern.',
      backupCopy: '📋 Code kopieren', backupCopied: '✅ Kopiert!', backupJson: '💾 JSON laden',
      backupImportBtn: '📥 Laden', backupPlaceholder: 'MUTA3-… Code einfügen',
      backupOk: '✅ Profil zusammengeführt!', backupErr: '❌ Ungültiger Code.',
      hudTiles: 'Karte', hudHeartHidden: '💖 ?', hudHeartOpen: '💖 !', hudHeartCarried: '💖 🏃', hudHeartDone: '💖 ✓',
      hudJumpTip: 'Zum offenen Kristall (C)', keysBtn: '⌨️ Tasten', keysTitle: 'Tastenkürzel',
      keysList: [['1–6','Held wählen'],['Space','Held zentrieren'],['H','💡 Tipp'],['C','💎 Kristall'],['F','Übersicht'],['R/L','Radar/Log'],['M','Menü'],['Enter','Zug beenden'],['?','Hilfe']],
      close: 'Schließen'
    },
    fr: {
      oracleBtn: '💡 Conseil', oracleTitle: '💡 Oracle de la Forêt',
      oracleHome: '{hero} porte un butin — cap vers le camp ({d} pas) !',
      oracleShoot: 'L’Archer peut tirer sur un rival !',
      oracleScroll: '{hero} est bloqué — utilisez un Parchemin !',
      oracleLoot: '{hero} peut prendre le trésor sur «{tile}» !',
      oracleExplore: '{hero} est parfait pour explorer une case cachée !',
      oracleMove: 'Bon coup pour {hero}.', oracleNone: 'Repos ou passer le tour.',
      modeHeart3: '💖 Cœur = +3', modeLuckyEng: '⚙️ Ingénieur Chance 2×',
      tabAwards: '🏅 Succès', tabHof: '📊 Panthéon', tabA11y: '⚙️ Affichage & Profil',
      hofTitle: 'Statistiques & Panthéon', stMatches: 'Parties', stWins: 'Victoires', stWinRate: '% Victoires',
      stCrystals: 'Cristaux', stHearts: 'Cœurs', stTiles: 'Tuiles', stBest: 'Record', stFast: 'Victoire rapide',
      hofRecent: 'Parties récentes', hofEmpty: 'Terminez une partie pour apparaître ici !',
      a11yTitle: 'Accessibilité', a11yCb: '🔷 Symboles d’équipe', a11yHc: '🌓 Contraste élevé',
      a11yRm: '🧘 Réduire animations', a11yFont: '🔠 Taille texte', fontNorm: 'Normal', fontLg: 'Grand', fontTv: 'TV',
      backupTitle: 'Transfert de profil', backupDesc: 'Transférez pièces, skins, succès et collection.',
      backupCopy: '📋 Copier le code', backupCopied: '✅ Copié !', backupJson: '💾 Fichier JSON',
      backupImportBtn: '📥 Importer', backupPlaceholder: 'Collez le code MUTA3-…',
      backupOk: '✅ Profil fusionné !', backupErr: '❌ Code invalide.',
      hudTiles: 'Carte', hudHeartHidden: '💖 ?', hudHeartOpen: '💖 !', hudHeartCarried: '💖 🏃', hudHeartDone: '💖 ✓',
      hudJumpTip: 'Voir le cristal ouvert (C)', keysBtn: '⌨️ Raccourcis', keysTitle: 'Raccourcis clavier',
      keysList: [['1–6','Choisir héros'],['Space','Centrer héros'],['H','💡 Oracle'],['C','💎 Cristal'],['F','Vue globale'],['R/L','Radar/Journal'],['M','Menu'],['Enter','Fin tour'],['?','Aide']],
      close: 'Fermer'
    },
    pt: {
      oracleBtn: '💡 Dica', oracleTitle: '💡 Oráculo da Floresta',
      oracleHome: '{hero} carrega tesouro — volte ao acampamento ({d} passos)!',
      oracleShoot: 'Arqueiro pode atirar em um rival agora!',
      oracleScroll: '{hero} está preso — use um Pergaminho!',
      oracleLoot: '{hero} pode pegar o tesouro em «{tile}»!',
      oracleExplore: '{hero} é ótimo para abrir uma clareira fechada!',
      oracleMove: 'Boa jogada para {hero}.', oracleNone: 'Apenas descansar ou passar.',
      modeHeart3: '💖 Coração = +3', modeLuckyEng: '⚙️ Engenheiro Sorte 2×',
      tabAwards: '🏅 Conquistas', tabHof: '📊 Hall da Fama', tabA11y: '⚙️ Visual & Perfil',
      hofTitle: 'Estatísticas e Hall da Fama', stMatches: 'Partidas', stWins: 'Vitórias', stWinRate: '% Vitórias',
      stCrystals: 'Cristais', stHearts: 'Corações', stTiles: 'Peças', stBest: 'Recorde', stFast: 'Mais rápida',
      hofRecent: 'Partidas recentes', hofEmpty: 'Conclua sua primeira partida!',
      a11yTitle: 'Acessibilidade', a11yCb: '🔷 Símbolos de equipe', a11yHc: '🌓 Alto contraste',
      a11yRm: '🧘 Reduzir animações', a11yFont: '🔠 Fonte', fontNorm: 'Normal', fontLg: 'Grande', fontTv: 'TV',
      backupTitle: 'Backup de perfil', backupDesc: 'Leve moedas, skins, conquistas e coleção para outro aparelho.',
      backupCopy: '📋 Copiar código', backupCopied: '✅ Copiado!', backupJson: '💾 Baixar JSON',
      backupImportBtn: '📥 Importar', backupPlaceholder: 'Cole código MUTA3-…',
      backupOk: '✅ Perfil unido!', backupErr: '❌ Código inválido.',
      hudTiles: 'Mapa', hudHeartHidden: '💖 ?', hudHeartOpen: '💖 !', hudHeartCarried: '💖 🏃', hudHeartDone: '💖 ✓',
      hudJumpTip: 'Ir ao cristal aberto (C)', keysBtn: '⌨️ Atalhos', keysTitle: 'Atalhos de teclado',
      keysList: [['1–6','Escolher herói'],['Space','Focar herói'],['H','💡 Dica'],['C','💎 Cristal'],['F','Mapa/Herói'],['R/L','Radar/Log'],['M','Menu'],['Enter','Passar vez'],['?','Ajuda']],
      close: 'Fechar'
    },
    zh: {
      oracleBtn: '💡 提示', oracleTitle: '💡 森林先知',
      oracleHome: '{hero} 正携带宝物——返回营地（还差 {d} 步）！',
      oracleShoot: '弓箭手现在可以直接射击对手！',
      oracleScroll: '{hero} 被困住了——使用救援卷轴脱困！',
      oracleLoot: '{hero} 可以前往「{tile}」拾取宝物！',
      oracleExplore: '派 {hero} 探索相邻的未知森林地块！',
      oracleMove: '{hero} 向前推进是不错的选择。', oracleNone: '当前仅可休息或结束回合。',
      modeHeart3: '💖 森林之心 = +3', modeLuckyEng: '⚙️ 幸运工程师 2×',
      tabAwards: '🏅 成就', tabHof: '📊 名人堂', tabA11y: '⚙️ 显示与备份',
      hofTitle: '生涯数据与名人堂', stMatches: '总场次', stWins: '胜场', stWinRate: '胜率',
      stCrystals: '运回水晶', stHearts: '森林之心', stTiles: '翻开地块', stBest: '单局最高', stFast: '最快胜利',
      hofRecent: '近期战绩', hofEmpty: '完成第一场对局即可进入名人堂！',
      a11yTitle: '无障碍与阅读舒适', a11yCb: '🔷 色盲友好队伍符号', a11yHc: '🌓 高对比度边框与文字',
      a11yRm: '🧘 减少动画与震动', a11yFont: '🔠 字体大小', fontNorm: '标准', fontLg: '大号', fontTv: '电视超大',
      backupTitle: '跨设备存档转移', backupDesc: '将金币、皮肤、18项成就、117张图鉴和名人堂同步到手机/电脑/电视。',
      backupCopy: '📋 复制存档码', backupCopied: '✅ 已复制！', backupJson: '💾 下载 JSON',
      backupImportBtn: '📥 导入存档码', backupPlaceholder: '粘贴 MUTA3-… 存档码',
      backupOk: '✅ 存档已安全合并！', backupErr: '❌ 存档码无效。',
      hudTiles: '探索', hudHeartHidden: '💖 ?', hudHeartOpen: '💖 !', hudHeartCarried: '💖 🏃', hudHeartDone: '💖 ✓',
      hudJumpTip: '定位最近的已翻开水晶 (C)', keysBtn: '⌨️ 快捷键', keysTitle: '快捷键与操作指南',
      keysList: [['1–6','选择英雄'],['Space','聚焦当前英雄'],['H','💡 森林先知建议'],['C','💎 查看开放水晶'],['F','全图/跟随'],['R/L','雷达/日志'],['M','对局菜单'],['Enter','结束回合'],['?','快捷键列表']],
      close: '关闭'
    },
    ja: {
      oracleBtn: '💡 ヒント', oracleTitle: '💡 森の託宣',
      oracleHome: '{hero} が宝を運んでいます——キャンプへ（残り {d} 歩）！',
      oracleShoot: '弓使いがライバルを狙撃できます！',
      oracleScroll: '{hero} が足止め中——巻物で脱出しましょう！',
      oracleLoot: '{hero} で「{tile}」の宝を拾えます！',
      oracleExplore: '{hero} で隣の未開マスを探索するのがおすすめ！',
      oracleMove: '{hero} を森の奥へ進めましょう。', oracleNone: '休憩またはターン終了のみ可能です。',
      modeHeart3: '💖 森の心 = +3', modeLuckyEng: '⚙️ 幸運な技術者 2×',
      tabAwards: '🏅 実績', tabHof: '📊 殿堂入り', tabA11y: '⚙️ 表示と移行',
      hofTitle: '通算戦績と殿堂', stMatches: '試合数', stWins: '勝利', stWinRate: '勝率',
      stCrystals: '運んだ水晶', stHearts: '森の心', stTiles: '解放マス', stBest: '最高記録', stFast: '最速勝利',
      hofRecent: '最近の対局', hofEmpty: '最初の対局を終えると記録されます！',
      a11yTitle: 'アクセシビリティ', a11yCb: '🔷 色覚サポート記号', a11yHc: '🌓 ハイコントラスト',
      a11yRm: '🧘 アニメーション軽減', a11yFont: '🔠 文字サイズ', fontNorm: '標準', fontLg: '大', fontTv: 'TV特大',
      backupTitle: 'データ引き継ぎ', backupDesc: 'コイン・スキン・実績18種・図鑑・殿堂を別端末へ移行できます。',
      backupCopy: '📋 コードをコピー', backupCopied: '✅ コピー完了！', backupJson: '💾 JSON保存',
      backupImportBtn: '📥 読み込む', backupPlaceholder: 'MUTA3-… コードを貼付',
      backupOk: '✅ データを統合しました！', backupErr: '❌ コードが無効です。',
      hudTiles: '探索', hudHeartHidden: '💖 ?', hudHeartOpen: '💖 !', hudHeartCarried: '💖 🏃', hudHeartDone: '💖 ✓',
      hudJumpTip: '見つけた水晶へカメラ移動 (C)', keysBtn: '⌨️ 操作一覧', keysTitle: 'ショートカット一覧',
      keysList: [['1–6','英雄選択'],['Space','英雄にフォーカス'],['H','💡 ヒント'],['C','💎 水晶へ移動'],['F','全体/追従'],['R/L','レーダー/履歴'],['M','メニュー'],['Enter','ターン終了'],['?','この一覧']],
      close: '閉じる'
    }
  };

  function lang() { return window.MutalesyeI18n?.lang || 'ru'; }
  function gt(key, params) {
    const d = I18N[lang()] || I18N.ru;
    let s = d[key] || I18N.en[key] || I18N.ru[key] || key;
    if (params && typeof s === 'string') {
      s = s.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? String(params[k]) : '{' + k + '}'));
    }
    return s;
  }

  // ==================== PERSISTENT STATS & ACCESSIBILITY PREFS ====================
  function loadStats() {
    const def = { matches: 0, wins: 0, crystals: 0, hearts: 0, tilesOpened: 0, bestScore: 0, fastestWin: null, history: [] };
    try {
      const r = JSON.parse(localStorage.getItem(KEY_STATS) || 'null');
      if (r && typeof r === 'object') return Object.assign(def, r, { history: Array.isArray(r.history) ? r.history.slice(0, 8) : [] });
    } catch {}
    return def;
  }
  function saveStats() {
    try { localStorage.setItem(KEY_STATS, JSON.stringify(stats)); } catch {}
  }

  function loadPrefs() {
    const def = { cbMode: false, hiContrast: false, reduceMotion: false, fontScale: 'normal' };
    try {
      const r = JSON.parse(localStorage.getItem(KEY_PREFS) || 'null');
      if (r && typeof r === 'object') return Object.assign(def, r);
    } catch {}
    return def;
  }
  function savePrefs() {
    try { localStorage.setItem(KEY_PREFS, JSON.stringify(prefs)); } catch {}
  }

  let stats = loadStats();
  let prefs = loadPrefs();
  let boundBoard = null;
  let crystalCycleIdx = 0;

  function emblem(playerIndex) {
    return EMBLEMS[((Number(playerIndex) || 0) % EMBLEMS.length + EMBLEMS.length) % EMBLEMS.length];
  }

  function ensureStyles() {
    if (document.getElementById('mutalesye-grand-css')) return;
    const style = document.createElement('style');
    style.id = 'mutalesye-grand-css';
    style.textContent = `
      /* Live Expedition Progress & Crystal Tracker HUD Pill (sits cleanly in top header gap) */
      .gf-hud-pill {
        position: fixed;
        top: max(12px, env(safe-area-inset-top));
        left: 224px;
        z-index: 16;
        display: inline-flex; align-items: center; gap: 7px; flex-wrap: nowrap;
        padding: 5px 11px; border-radius: 999px;
        background: rgba(11, 28, 24, 0.82);
        backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 232, 174, 0.28);
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.36);
        color: #e4f4ec; font: 650 0.77rem/1.2 system-ui, sans-serif;
        max-width: min(380px, calc(100vw - 440px));
        overflow: hidden; white-space: nowrap;
      }
      .gf-hud-pill[hidden] { display: none !important; }
      .gf-hud-btn {
        background: rgba(255, 227, 148, 0.14); border: 1px solid rgba(255, 227, 148, 0.36);
        color: #fff3cc; border-radius: 999px; padding: 2px 8px; cursor: pointer;
        font: 700 0.75rem/1.2 system-ui, sans-serif;
      }
      .gf-hud-btn:hover { background: rgba(255, 227, 148, 0.26); }
      .gf-hud-mods { color: #ffe394; letter-spacing: 1px; font-size: 0.76rem; }
      @media (max-width: 960px) {
        .gf-hud-pill {
          top: max(54px, calc(env(safe-area-inset-top) + 48px));
          left: 50%; transform: translateX(-50%);
          max-width: calc(100vw - 24px); padding: 4px 9px; font-size: 0.72rem;
        }
      }
      @media (max-height: 440px) {
        .gf-hud-pill { display: none !important; }
      }

      /* Oracle Floating Hint Banner (sits cleanly above bottom orders bar, never collides with top toasts) */
      .gf-oracle-toast {
        position: fixed; left: 50%; bottom: max(76px, calc(env(safe-area-inset-bottom) + 68px));
        transform: translateX(-50%) translateY(14px); opacity: 0; pointer-events: none;
        z-index: 42; max-width: min(460px, calc(100vw - 28px));
        display: flex; align-items: center; gap: 10px;
        padding: 10px 14px; border-radius: 16px;
        background: linear-gradient(135deg, rgba(16, 42, 35, 0.96), rgba(32, 48, 28, 0.96));
        border: 1.5px solid rgba(255, 227, 148, 0.72);
        box-shadow: 0 16px 38px rgba(0, 0, 0, 0.56);
        color: #fff6dc; transition: opacity 240ms ease, transform 240ms ease;
      }
      .gf-oracle-toast.is-show { opacity: 1; transform: translateX(-50%) translateY(0); pointer-events: auto; }
      .gf-oracle-copy { display: grid; gap: 2px; min-width: 0; }
      .gf-oracle-copy small { font-size: 0.70rem; color: #ffe394; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; }
      .gf-oracle-copy span { font-size: 0.85rem; line-height: 1.32; color: #edf9f2; }
      .gf-oracle-x {
        background: rgba(255,255,255,0.1); border: 1px solid rgba(255,232,174,0.3);
        color: #fff; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; flex: none;
      }

      /* Journal Tabs, Hall of Fame & Backup UI */
      .gf-tabs { display: flex; gap: 6px; padding: 10px 18px 0; flex-wrap: wrap; }
      .gf-tab {
        flex: 1 1 130px; padding: 8px 12px; border-radius: 11px; cursor: pointer;
        background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 232, 174, 0.22);
        color: #cde3d7; font: 700 0.82rem/1.2 system-ui, sans-serif;
      }
      .gf-tab.is-active {
        background: linear-gradient(135deg, rgba(245, 206, 114, 0.26), rgba(64, 168, 128, 0.26));
        border-color: rgba(255, 227, 148, 0.65); color: #fff8e2;
      }
      .gf-stat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(124px, 1fr)); gap: 8px; }
      .gf-stat {
        padding: 10px; border-radius: 12px; text-align: center;
        background: rgba(255,255,255,0.04); border: 1px solid rgba(255,232,174,0.18);
      }
      .gf-stat strong { display: block; font-size: 1.18rem; color: #ffe394; }
      .gf-stat span { font-size: 0.74rem; color: #c4ddd0; }
      .gf-hof-list { display: grid; gap: 6px; }
      .gf-hof-row {
        display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;
        padding: 8px 11px; border-radius: 10px;
        background: rgba(255,255,255,0.04); border: 1px solid rgba(255,232,174,0.14);
        font-size: 0.81rem; color: #dff2e8;
      }
      .gf-a11y-list { display: grid; gap: 8px; }
      .gf-toggle {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 9px 12px; border-radius: 11px; cursor: pointer;
        background: rgba(255,255,255,0.05); border: 1px solid rgba(255,232,174,0.20);
        color: #eef9f2; font: 600 0.84rem/1.25 system-ui, sans-serif;
      }
      .gf-toggle input { width: 18px; height: 18px; accent-color: #f5c962; }
      .gf-font-row { display: flex; gap: 6px; flex-wrap: wrap; }
      .gf-font-btn {
        flex: 1 1 90px; padding: 7px 10px; border-radius: 9px; cursor: pointer;
        background: rgba(255,255,255,0.05); border: 1px solid rgba(255,232,174,0.22);
        color: #d6ebe0; font: 700 0.8rem/1.2 system-ui, sans-serif;
      }
      .gf-font-btn.is-active { background: rgba(245, 206, 114, 0.25); border-color: #ffe394; color: #fff8e2; }
      .gf-backup-row { display: flex; gap: 8px; flex-wrap: wrap; }
      .gf-backup-row button { flex: 1 1 150px; }
      .gf-backup-input {
        width: 100%; box-sizing: border-box; padding: 8px 11px; border-radius: 10px;
        background: rgba(6, 18, 16, 0.85); border: 1px solid rgba(255, 232, 174, 0.28);
        color: #fff6dc; font: 600 0.8rem/1.3 monospace;
      }

      /* Keyboard Shortcuts Modal */
      .gf-keys-grid { display: grid; gap: 6px; }
      .gf-key-row {
        display: flex; align-items: center; justify-content: space-between; gap: 12px;
        padding: 7px 11px; border-radius: 10px;
        background: rgba(255,255,255,0.04); border: 1px solid rgba(255,232,174,0.16);
      }
      .gf-kbd {
        padding: 3px 9px; border-radius: 7px;
        background: rgba(255, 227, 148, 0.16); border: 1px solid rgba(255, 227, 148, 0.45);
        color: #fff3cc; font: 800 0.8rem/1.2 monospace; white-space: nowrap;
      }

      /* Accessibility Body Modifiers */
      body.a11y-hc .hud, body.a11y-hc .panel, body.a11y-hc .roster-token, body.a11y-hc .team-score-chip {
        border-color: rgba(255, 236, 168, 0.82) !important;
        box-shadow: 0 0 0 1px rgba(255, 236, 168, 0.45) !important;
      }
      body.a11y-hc dialog, body.a11y-hc .pr-shell {
        background: #081512 !important;
        border: 2px solid #ffe494 !important;
      }
      body.a11y-rm *, body.a11y-rm *::before, body.a11y-rm *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
      }
      body.a11y-font-lg { font-size: 112%; }
      body.a11y-font-tv { font-size: 124%; }
      .cb-emblem {
        display: none; font-size: 0.78em; margin-right: 3px; font-weight: 900;
        text-shadow: 0 1px 2px rgba(0,0,0,0.75);
      }
      body.a11y-cb .cb-emblem { display: inline; }
    `;
    document.head.appendChild(style);
  }

  function applyPrefs(board) {
    if (board) boundBoard = board;
    ensureStyles();
    document.body.classList.toggle('a11y-cb', !!prefs.cbMode);
    document.body.classList.toggle('a11y-hc', !!prefs.hiContrast);
    document.body.classList.toggle('a11y-rm', !!prefs.reduceMotion);
    document.body.classList.toggle('a11y-font-lg', prefs.fontScale === 'large');
    document.body.classList.toggle('a11y-font-tv', prefs.fontScale === 'tv');
    if (boundBoard && typeof boundBoard.setReducedMotion === 'function') {
      boundBoard.setReducedMotion(!!prefs.reduceMotion);
    }
  }

  function setPref(key, val) {
    prefs[key] = val;
    savePrefs();
    applyPrefs();
  }

  // ==================== PILLAR 1: FOREST ORACLE TACTICAL ADVISOR ====================
  function bfsToGoal(state, goalIdx) {
    const dist = new Int16Array(state.tiles.length).fill(999);
    dist[goalIdx] = 0;
    const q = [goalIdx];
    const byXY = new Map();
    const portals = [], caves = [];
    for (const t of state.tiles) {
      byXY.set(t.x + ',' + t.y, t.index);
      if (t.revealed && t.kind === 'portal') portals.push(t.index);
      if (t.revealed && t.kind === 'cave') caves.push(t.index);
    }
    for (let h = 0; h < q.length; h++) {
      const cur = q[h], d = dist[cur], t = state.tiles[cur];
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          if (!dx && !dy) continue;
          const n = byXY.get((t.x + dx) + ',' + (t.y + dy));
          if (n === undefined || dist[n] <= d + 1) continue;
          if (state.tiles[n].revealed || state.tiles[n].camp !== null) {
            dist[n] = d + 1; q.push(n);
          }
        }
      }
      if (t.revealed && t.kind === 'portal') portals.forEach(p => { if (dist[p] > d + 1) { dist[p] = d + 1; q.push(p); } });
      if (t.revealed && t.kind === 'cave') caves.forEach(c => { if (dist[c] > d + 1) { dist[c] = d + 1; q.push(c); } });
    }
    return dist;
  }

  function computeAdvice(state, heroLabelFn, cardTitleFn) {
    const game = window.ForestGame;
    if (!state || !game || state.finished) return null;
    const p = state.players[state.active];
    if (!p) return null;
    const hLbl = h => (heroLabelFn ? heroLabelFn(h) : (game.roleNames[h.role] || h.name));
    const distHome = bfsToGoal(state, p.home);

    // 1. Hero carrying Heart or Crystal → step closer to camp!
    let bestCarry = null;
    p.heroes.forEach((h, i) => {
      if (!h.cargo || h.delay) return;
      const ms = game.moves(state, i);
      for (const m of ms) {
        const d = state.tiles[m].kind === 'home' ? 0 : distHome[m];
        const prio = (h.cargo === 3 ? 200 : (h.cargo === 'herb' ? 70 : 120)) - d * 10;
        if (!bestCarry || prio > bestCarry.prio) {
          bestCarry = { prio, heroIndex: i, target: m, d: Math.max(1, d), text: gt('oracleHome', { hero: hLbl(h), d: Math.max(1, d) }) };
        }
      }
    });
    if (bestCarry) return bestCarry;

    // 2. Trapped hero with personal Rescue Scroll
    for (let i = 0; i < p.heroes.length; i++) {
      const h = p.heroes[i];
      if (h.delay && h.scroll) {
        return { heroIndex: i, target: h.pos, text: gt('oracleScroll', { hero: hLbl(h) }) };
      }
    }

    // 3. Archer shot available
    if (!state.peaceful) {
      for (let i = 0; i < p.heroes.length; i++) {
        const sh = game.shots(state, i);
        if (sh.length) {
          return { heroIndex: i, target: sh[0], isShot: true, text: gt('oracleShoot') };
        }
      }
    }

    // 4. Direct step onto revealed Heart / Crystal / Herb
    let bestLoot = null;
    p.heroes.forEach((h, i) => {
      if (h.delay || h.cargo || h.role === 'hermit') return;
      for (const m of game.moves(state, i)) {
        const t = state.tiles[m];
        if (!t.revealed) continue;
        const val = t.special ? (state.heartBonus3 ? 300 : 180) : (t.crystals > 0 ? 110 : (t.herbs > 0 ? 45 : 0));
        if (val > 0 && (!bestLoot || val > bestLoot.val)) {
          const title = cardTitleFn ? cardTitleFn(t) : (t.kind || 'tile');
          bestLoot = { val, heroIndex: i, target: m, text: gt('oracleLoot', { hero: hLbl(h), tile: title }) };
        }
      }
    });
    if (bestLoot) return bestLoot;

    // 5. Explore hidden tile (prefer Engineer -> Piglet -> others)
    const roleOrder = { engineer: 30, pig: 25, archer: 15, raven: 12, woodsman: 10, hermit: 8 };
    let bestExp = null;
    p.heroes.forEach((h, i) => {
      if (h.delay || h.cargo) return;
      for (const m of game.moves(state, i)) {
        const t = state.tiles[m];
        if (!t.revealed && t.camp === null) {
          const score = (roleOrder[h.role] || 10) + (state.luckyEngineer && h.role === 'engineer' ? 15 : 0);
          if (!bestExp || score > bestExp.score) {
            bestExp = { score, heroIndex: i, target: m, text: gt('oracleExplore', { hero: hLbl(h) }) };
          }
        }
      }
    });
    if (bestExp) return bestExp;

    // 6. Any legal move
    for (let i = 0; i < p.heroes.length; i++) {
      const ms = game.moves(state, i);
      if (ms.length) return { heroIndex: i, target: ms[0], text: gt('oracleMove', { hero: hLbl(p.heroes[i]) }) };
    }
    return { heroIndex: 0, target: p.home, text: gt('oracleNone') };
  }

  let oracleTimer = null;
  function showOracle(state, { toGrid, board, selectHero, heroLabelFn, cardTitleFn }) {
    ensureStyles();
    const adv = computeAdvice(state, heroLabelFn, cardTitleFn);
    if (!adv) return null;
    window.MutalesyeProgress?.unlock?.('oracle_seeker');
    if (typeof selectHero === 'function' && adv.heroIndex != null) selectHero(adv.heroIndex);
    const tile = state.tiles[adv.target];
    if (tile && toGrid && board) {
      const gIdx = toGrid(tile);
      board.highlightHint?.(gIdx);
      board.panToCell?.(gIdx, true);
    }
    let el = document.getElementById('oracleToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'oracleToast';
      el.className = 'gf-oracle-toast';
      document.body.appendChild(el);
    }
    el.innerHTML = `<div class="gf-oracle-copy"><small>${gt('oracleTitle')}</small><span>${adv.text}</span></div><button type="button" class="gf-oracle-x" aria-label="${gt('close')}">✕</button>`;
    el.querySelector('.gf-oracle-x').onclick = () => el.classList.remove('is-show');
    el.classList.add('is-show');
    window.ForestAudio?.ui?.('ok');
    clearTimeout(oracleTimer);
    oracleTimer = setTimeout(() => el.classList.remove('is-show'), 5200);
    return adv;
  }

  // ==================== PILLAR 3: HALL OF FAME RECORDING ====================
  function recordMatch(state, { humanWon, humanSeat = 0 }) {
    if (!state || state._hofRecorded) return;
    state._hofRecorded = true;
    const me = state.players[humanSeat] || state.players[0];
    const openCnt = state.tiles.filter(t => t.camp === null && t.revealed).length;
    stats.matches += 1;
    if (humanWon) {
      stats.wins += 1;
      if (stats.fastestWin === null || state.round < stats.fastestWin) stats.fastestWin = state.round;
    }
    stats.crystals += (me?.score || 0);
    stats.tilesOpened += openCnt;
    if ((me?.score || 0) > stats.bestScore) stats.bestScore = me.score;
    const winners = (state.winners || []).map(i => state.players[i]?.name || '?').join(', ');
    const bestSc = Math.max(...state.players.map(p => p.score));
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2,'0')}.${String(now.getMonth()+1).padStart(2,'0')}.${now.getFullYear()}`;
    const tags = [
      state.dailyDate ? '📅' : '',
      state.peaceful ? '🕊️' : '',
      state.maxRounds ? '⚡' : '',
      state.heartBonus3 ? '💖×3' : ''
    ].filter(Boolean).join('');
    stats.history.unshift({ date: dateStr, winners, score: bestSc, round: state.round, size: state.size, won: !!humanWon, tags });
    stats.history = stats.history.slice(0, 8);
    saveStats();
    if (stats.matches >= 5) window.MutalesyeProgress?.unlock?.('veteran_5');
    if (state.peaceful) window.MutalesyeProgress?.unlock?.('peace_keeper');
    if (state.maxRounds) window.MutalesyeProgress?.unlock?.('blitz_runner');
  }

  function recordHeartDelivered(isTriple) {
    stats.hearts += 1;
    saveStats();
    if (isTriple) window.MutalesyeProgress?.unlock?.('heart_triple');
  }

  // ==================== PILLAR 5: LIVE EXPEDITION HUD PILL ====================
  function syncHud(state, { toGrid, board }) {
    ensureStyles();
    const table = document.getElementById('table');
    let pill = document.getElementById('expeditionPill');
    if (!state || !table || table.hidden) {
      if (pill) pill.hidden = true;
      return;
    }
    if (!pill) {
      pill = document.createElement('div');
      pill.id = 'expeditionPill';
      pill.className = 'gf-hud-pill';
      table.appendChild(pill);
    }
    pill.hidden = false;
    const open = state.tiles.filter(t => t.camp === null && t.revealed).length;
    const pct = Math.round((open / Math.max(1, state.size)) * 100);
    const openCrystals = state.tiles.reduce((acc, t) => acc + (t.revealed ? (t.crystals || 0) : 0), 0);
    const carriedCrystals = state.players.reduce((acc, p) => acc + p.heroes.filter(h => h.cargo === 1 || h.cargo === 3).length, 0);
    const heartTile = state.tiles.find(t => t.special);
    const heartCarried = state.players.some(p => p.heroes.some(h => h.cargo === 3));
    const heartHidden = state.tiles.some(t => !t.revealed && t.kind === 'special_treasure');
    const heartTxt = heartCarried ? gt('hudHeartCarried')
      : (heartTile ? gt('hudHeartOpen') : (heartHidden ? gt('hudHeartHidden') : gt('hudHeartDone')));
    const mods = [
      state.peaceful ? '🕊️' : '',
      state.maxRounds ? '⚡10' : '',
      state.heartBonus3 ? '💖×3' : '',
      state.luckyEngineer ? '⚙️2×' : ''
    ].filter(Boolean).join(' ');

    pill.innerHTML = `
      <span>🗺️ ${open}/${state.size} (${pct}%)</span>
      <button type="button" class="gf-hud-btn" id="gfJumpCrystalBtn" title="${gt('hudJumpTip')}">💎 ${openCrystals + carriedCrystals} · ${heartTxt}</button>
      ${mods ? `<span class="gf-hud-mods">${mods}</span>` : ''}
    `;
    pill.querySelector('#gfJumpCrystalBtn').onclick = () => cycleCrystalCamera(state, { toGrid, board });
  }

  function cycleCrystalCamera(state, { toGrid, board }) {
    if (!state || !toGrid || !board) return false;
    const targets = [];
    for (const p of state.players) {
      for (const h of p.heroes) if (h.cargo === 3 || h.cargo === 1) targets.push(state.tiles[h.pos]);
    }
    for (const t of state.tiles) {
      if (t.revealed && (t.special || t.crystals > 0)) targets.push(t);
    }
    if (!targets.length) return false;
    const pick = targets[crystalCycleIdx % targets.length];
    crystalCycleIdx++;
    const gIdx = toGrid(pick);
    board.highlightHint?.(gIdx);
    board.panToCell?.(gIdx, true);
    window.ForestAudio?.ui?.('ok');
    return true;
  }

  // ==================== PILLAR 7: PROFILE BACKUP (EXPORT / IMPORT MERGE) ====================
  function checksum(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    return (h >>> 0).toString(36).padStart(6, '0').slice(0, 6);
  }

  function exportPayload() {
    let skins = null, prog = null;
    try { skins = JSON.parse(localStorage.getItem(KEY_SKINS) || 'null'); } catch {}
    try { prog = JSON.parse(localStorage.getItem(KEY_PROG) || 'null'); } catch {}
    return { v: 3, skins, prog, stats, prefs };
  }

  function exportCode() {
    const json = JSON.stringify(exportPayload());
    const b64 = btoa(unescape(encodeURIComponent(json)));
    return `MUTA3-${checksum(b64)}-${b64}`;
  }

  function importCode(raw) {
    const s = String(raw || '').trim();
    if (!s.startsWith('MUTA3-')) return { ok: false };
    const parts = s.split('-');
    if (parts.length < 3) return { ok: false };
    const sum = parts[1];
    const b64 = parts.slice(2).join('-');
    if (checksum(b64) !== sum) return { ok: false };
    try {
      const json = decodeURIComponent(escape(atob(b64)));
      const data = JSON.parse(json);
      if (!data || data.v !== 3) return { ok: false };
      // Safe non-destructive merge of Skins/Coins
      if (data.skins && typeof data.skins === 'object') {
        let cur = {};
        try { cur = JSON.parse(localStorage.getItem(KEY_SKINS) || '{}') || {}; } catch {}
        const merged = {
          ...cur,
          coins: Math.max(Number(cur.coins) || 0, Number(data.skins.coins) || 0),
          gamesPlayed: Math.max(Number(cur.gamesPlayed) || 0, Number(data.skins.gamesPlayed) || 0),
          owned: Array.from(new Set([...(cur.owned || []), ...(data.skins.owned || [])])),
          redeemed: Array.from(new Set([...(cur.redeemed || []), ...(data.skins.redeemed || [])])),
          equipped: { ...(data.skins.equipped || {}), ...(cur.equipped || {}) }
        };
        localStorage.setItem(KEY_SKINS, JSON.stringify(merged));
      }
      // Safe merge of Progression (achievements + 117-card collection + dailyBest)
      if (data.prog && typeof data.prog === 'object') {
        window.MutalesyeProgress?.mergeExternal?.(data.prog);
      }
      // Safe merge of Hall of Fame stats
      if (data.stats && typeof data.stats === 'object') {
        stats.matches = Math.max(stats.matches, Number(data.stats.matches) || 0);
        stats.wins = Math.max(stats.wins, Number(data.stats.wins) || 0);
        stats.crystals = Math.max(stats.crystals, Number(data.stats.crystals) || 0);
        stats.hearts = Math.max(stats.hearts, Number(data.stats.hearts) || 0);
        stats.tilesOpened = Math.max(stats.tilesOpened, Number(data.stats.tilesOpened) || 0);
        stats.bestScore = Math.max(stats.bestScore, Number(data.stats.bestScore) || 0);
        if (data.stats.fastestWin != null && (stats.fastestWin === null || data.stats.fastestWin < stats.fastestWin)) {
          stats.fastestWin = data.stats.fastestWin;
        }
        if (Array.isArray(data.stats.history) && data.stats.history.length && !stats.history.length) {
          stats.history = data.stats.history.slice(0, 8);
        }
        saveStats();
      }
      if (data.prefs && typeof data.prefs === 'object') {
        prefs = Object.assign(prefs, data.prefs);
        savePrefs();
        applyPrefs();
      }
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }

  function downloadBackupJson() {
    const blob = new Blob([JSON.stringify(exportPayload(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `mutalesye-profile-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  // ==================== JOURNAL EXTRA TABS (HALL OF FAME + ACCESSIBILITY & BACKUP) ====================
  function renderTab(tabId, container) {
    ensureStyles();
    if (tabId === 'hof') {
      const wr = stats.matches ? Math.round((stats.wins / stats.matches) * 100) + '%' : '—';
      const rows = stats.history.length
        ? stats.history.map(h => `<div class="gf-hof-row"><span>${h.won ? '🏆' : '🌲'} <strong>${h.winners}</strong> · 💎 ${h.score} ${h.tags || ''}</span><small style="color:#b7d4c6;">${h.date} · #${h.round} (${h.size})</small></div>`).join('')
        : `<div style="font-size:0.82rem;color:#b7d4c6;">${gt('hofEmpty')}</div>`;
      container.innerHTML = `
        <section class="pr-card">
          <strong>📊 ${gt('hofTitle')}</strong>
          <div class="gf-stat-grid">
            <div class="gf-stat"><strong>${stats.matches}</strong><span>${gt('stMatches')}</span></div>
            <div class="gf-stat"><strong>${stats.wins}</strong><span>${gt('stWins')}</span></div>
            <div class="gf-stat"><strong>${wr}</strong><span>${gt('stWinRate')}</span></div>
            <div class="gf-stat"><strong>💎 ${stats.crystals}</strong><span>${gt('stCrystals')}</span></div>
            <div class="gf-stat"><strong>💖 ${stats.hearts}</strong><span>${gt('stHearts')}</span></div>
            <div class="gf-stat"><strong>🗺️ ${stats.tilesOpened}</strong><span>${gt('stTiles')}</span></div>
            <div class="gf-stat"><strong>🏅 ${stats.bestScore}</strong><span>${gt('stBest')}</span></div>
            <div class="gf-stat"><strong>⚡ ${stats.fastestWin ?? '—'}</strong><span>${gt('stFast')}</span></div>
          </div>
        </section>
        <section class="pr-card">
          <strong>📜 ${gt('hofRecent')}</strong>
          <div class="gf-hof-list">${rows}</div>
        </section>
      `;
      return;
    }
    if (tabId === 'a11y') {
      container.innerHTML = `
        <section class="pr-card">
          <strong>👁️ ${gt('a11yTitle')}</strong>
          <div class="gf-a11y-list">
            <label class="gf-toggle"><span>${gt('a11yCb')}</span><input type="checkbox" id="gfCbMode" ${prefs.cbMode ? 'checked' : ''}></label>
            <label class="gf-toggle"><span>${gt('a11yHc')}</span><input type="checkbox" id="gfHiContrast" ${prefs.hiContrast ? 'checked' : ''}></label>
            <label class="gf-toggle"><span>${gt('a11yRm')}</span><input type="checkbox" id="gfReduceMotion" ${prefs.reduceMotion ? 'checked' : ''}></label>
            <div style="display:grid;gap:6px;">
              <span style="font-size:0.82rem;color:#d6ebe0;font-weight:700;">${gt('a11yFont')}</span>
              <div class="gf-font-row">
                <button type="button" class="gf-font-btn${prefs.fontScale === 'normal' ? ' is-active' : ''}" data-fs="normal">${gt('fontNorm')}</button>
                <button type="button" class="gf-font-btn${prefs.fontScale === 'large' ? ' is-active' : ''}" data-fs="large">${gt('fontLg')}</button>
                <button type="button" class="gf-font-btn${prefs.fontScale === 'tv' ? ' is-active' : ''}" data-fs="tv">${gt('fontTv')}</button>
              </div>
            </div>
          </div>
        </section>
        <section class="pr-card">
          <strong>📤 ${gt('backupTitle')}</strong>
          <div style="font-size:0.8rem;color:#c2dcd0;">${gt('backupDesc')}</div>
          <div class="gf-backup-row">
            <button type="button" class="pr-daily-btn" id="gfCopyCodeBtn">${gt('backupCopy')}</button>
            <button type="button" class="gf-font-btn" id="gfDlJsonBtn">${gt('backupJson')}</button>
          </div>
          <input type="text" class="gf-backup-input" id="gfImportInp" placeholder="${gt('backupPlaceholder')}">
          <div class="gf-backup-row" style="align-items:center;">
            <button type="button" class="gf-font-btn" id="gfImportBtn">${gt('backupImportBtn')}</button>
            <span id="gfImportMsg" style="font-size:0.8rem;color:#ffe394;"></span>
          </div>
        </section>
      `;
      container.querySelector('#gfCbMode').onchange = e => setPref('cbMode', e.target.checked);
      container.querySelector('#gfHiContrast').onchange = e => setPref('hiContrast', e.target.checked);
      container.querySelector('#gfReduceMotion').onchange = e => setPref('reduceMotion', e.target.checked);
      container.querySelectorAll('[data-fs]').forEach(btn => {
        btn.onclick = () => {
          setPref('fontScale', btn.dataset.fs);
          container.querySelectorAll('[data-fs]').forEach(b => b.classList.toggle('is-active', b === btn));
        };
      });
      const copyBtn = container.querySelector('#gfCopyCodeBtn');
      copyBtn.onclick = async () => {
        const code = exportCode();
        try { await navigator.clipboard.writeText(code); } catch {}
        container.querySelector('#gfImportInp').value = code;
        copyBtn.textContent = gt('backupCopied');
        setTimeout(() => { copyBtn.textContent = gt('backupCopy'); }, 2000);
      };
      container.querySelector('#gfDlJsonBtn').onclick = downloadBackupJson;
      container.querySelector('#gfImportBtn').onclick = () => {
        const res = importCode(container.querySelector('#gfImportInp').value);
        container.querySelector('#gfImportMsg').textContent = res.ok ? gt('backupOk') : gt('backupErr');
      };
    }
  }

  // ==================== PILLAR 8: KEYBOARD SHORTCUTS CHEAT-SHEET ====================
  let keysModal = null;
  function openShortcutsModal() {
    ensureStyles();
    if (!keysModal) {
      keysModal = document.createElement('div');
      keysModal.id = 'shortcutsModal';
      keysModal.className = 'pr-overlay';
      keysModal.hidden = true;
      keysModal.setAttribute('role', 'dialog');
      keysModal.setAttribute('aria-modal', 'true');
      keysModal.addEventListener('click', e => { if (e.target === keysModal) keysModal.hidden = true; });
      document.body.appendChild(keysModal);
    }
    const list = gt('keysList');
    const rows = Array.isArray(list) ? list.map(([k, desc]) =>
      `<div class="gf-key-row"><span style="font-size:0.84rem;color:#e4f5ec;">${desc}</span><kbd class="gf-kbd">${k}</kbd></div>`
    ).join('') : '';
    keysModal.innerHTML = `
      <div class="pr-shell" style="max-width:480px;">
        <header class="pr-head">
          <div><small>⌨️ DESKTOP · TV · GAMEPAD</small><h2>${gt('keysTitle')}</h2></div>
          <button type="button" class="pr-close" id="gfKeysClose" aria-label="${gt('close')}">✕</button>
        </header>
        <div class="pr-body"><div class="gf-keys-grid">${rows}</div></div>
      </div>
    `;
    keysModal.querySelector('#gfKeysClose').onclick = () => { keysModal.hidden = true; };
    keysModal.hidden = false;
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && keysModal && !keysModal.hidden) keysModal.hidden = true;
  });

  // Apply saved accessibility preferences on boot
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => applyPrefs(), { once: true });
  else applyPrefs();

  window.MutalesyeGrand = {
    t: gt,
    emblem,
    getPrefs: () => ({ ...prefs }),
    setPref,
    applyPrefs,
    getStats: () => ({ ...stats, history: [...stats.history] }),
    recordMatch,
    recordHeartDelivered,
    computeAdvice,
    showOracle,
    syncHud,
    cycleCrystalCamera,
    exportCode,
    importCode,
    downloadBackupJson,
    renderTab,
    openShortcutsModal
  };
})();
