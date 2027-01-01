/* 8-Language Rules Chapters for Electronic & Physical d6 Editions (used by rules-guide.js & /physical/) */
(() => {
  'use strict';

  const UI = {
    ru: {
      modalTitle: 'Правила игры «Муталесье»', atlasBtn: '▦ Каталог 127 карточек', closeBtn: '✕ Закрыть',
      tabElectronic: '💻 Электронная версия (2:40)', tabPhysical: '📖 Физическая версия d6 (2:52)', tabDice: '🎲 Бросить кубик d6',
      eyebrowElec: '📖 Электронная версия · Правила и озвучка', eyebrowPhys: '🎲 Настольная (физическая) версия · Правила с кубиком d6',
      eyebrowDice: '🎲 Интерактивный 3D-кубик d6 · Инженер, Свинка, Лучник, Свиток',
      playAll: '▶ Слушать целиком', pause: '⏸ Пауза', listen: '🔊 Слушать',
      nowPlaying: '🔊 Сейчас звучит: ', pickChapter: 'Выберите главу ниже или включите полную озвучку',
      audioLangNote: '',
      physBrand: '✦ Муталесье · Настольная версия', physToElec: '💻 Электронная версия',
      physH1: 'Правила и озвучка настольного «Муталесья»',
      physSub: 'Официальный аудио-гид для напечатанной настольной игры (2–8 игроков). Отдельные мешочки не используются — их заменяют свитки, а способности героев и применение свитков проверяются кубиком d6 (1–3 успех, 4–6 нет).',
      physAboutEyebrow: '✨ Игра о героях, исследовании и кристаллах', physAboutH2: 'О настольном «Муталесье»',
      physAboutP1: 'Муталесье — это приключенческая игра для 2–8 игроков. Лес постоянно меняется: за закрытой карточкой может оказаться безопасная тропа, опасность, древний свиток, кристалл или особое место.',
      physAboutListTitle: 'В Муталесье важно не только собирать ресурсы, но и принимать решения:',
      physAboutList: [
        'идти коротким и опасным путём или исследовать лес постепенно;',
        'взять найденный кристалл или оставить его на потом;',
        'использовать способность сейчас или сохранить её для более важного момента;',
        'вернуться в лагерь или продолжить путешествие в неизвестность.'
      ],
      physAboutOutro: 'Но главное в Муталесье — не только победа. Это история о героях, которые уходят в лес, открывают его тайны и каждый раз выбирают, насколько далеко готовы зайти.'
    },
    en: {
      modalTitle: 'Mutalesye Game Rules', atlasBtn: '▦ 127-Card Catalog', closeBtn: '✕ Close',
      tabElectronic: '💻 Digital Edition (2:40)', tabPhysical: '📖 Physical d6 Edition (2:52)', tabDice: '🎲 Roll d6 Die',
      eyebrowElec: '📖 Digital Edition · Rules & Audio Guide', eyebrowPhys: '🎲 Physical Tabletop Edition · d6 Dice Rules',
      eyebrowDice: '🎲 Interactive 3D d6 Die · Engineer, Piglet, Archer, Scroll',
      playAll: '▶ Listen All', pause: '⏸ Pause', listen: '🔊 Listen',
      nowPlaying: '🔊 Playing: ', pickChapter: 'Select a chapter below or play the full audio guide (RU narration)',
      audioLangNote: 'Audio voiceover is currently recorded in Russian; all written rules below are in English.',
      physBrand: '✦ Mutalesye · Tabletop Edition', physToElec: '💻 Digital Version',
      physH1: 'Mutalesye Tabletop Rules & d6 Companion',
      physSub: 'Official companion guide for the printed board game (2–8 players). Scrolls replace separate herb pouches, and hero abilities & scrolls are resolved with a d6 die (1–3 success, 4–6 fail).',
      physAboutEyebrow: '✨ A game of heroes, exploration, and crystals', physAboutH2: 'About Tabletop Mutalesye',
      physAboutP1: 'Mutalesye is an adventure board game for 2–8 players. Every hidden card can reveal a safe path, hazard, ancient scroll, crystal, or secret landmark.',
      physAboutListTitle: 'Victory takes more than collecting crystals—every turn is a decision:',
      physAboutList: [
        'take a risky shortcut or explore the forest cautiously;',
        'carry a crystal home now or leave it for later;',
        'trigger an ability now or save your momentum;',
        'return to camp safely or push deeper into the unknown.'
      ],
      physAboutOutro: 'Above all, Mutalesye is a story about heroes venturing into the woods, uncovering secrets, and deciding how far they dare to go.'
    },
    es: {
      modalTitle: 'Reglas de Mutalesye', atlasBtn: '▦ Catálogo de 127 cartas', closeBtn: '✕ Cerrar',
      tabElectronic: '💻 Versión digital (2:40)', tabPhysical: '📖 Versión física d6 (2:52)', tabDice: '🎲 Tirar dado d6',
      eyebrowElec: '📖 Versión digital · Reglas y audioguía', eyebrowPhys: '🎲 Edición física de mesa · Reglas con dado d6',
      eyebrowDice: '🎲 Dado 3D d6 interactivo · Ingeniero, Cerdito, Arquero, Pergamino',
      playAll: '▶ Escuchar todo', pause: '⏸ Pausa', listen: '🔊 Escuchar',
      nowPlaying: '🔊 Reproduciendo: ', pickChapter: 'Elige un capítulo o reproduce la audioguía completa (narración en ruso)',
      audioLangNote: 'La locución de audio está en ruso; todas las reglas escritas están en español.',
      physBrand: '✦ Mutalesye · Edición de Mesa', physToElec: '💻 Versión Digital',
      physH1: 'Reglas y dado d6 de Mutalesye físico',
      physSub: 'Guía oficial para el juego de mesa impreso (2–8 jugadores). Los pergaminos sustituyen a las bolsitas y las habilidades se comprueban con dado d6 (1–3 éxito, 4–6 fallo).',
      physAboutEyebrow: '✨ Héroes, exploración y cristales', physAboutH2: 'Sobre Mutalesye de mesa',
      physAboutP1: 'Mutalesye es una aventura para 2–8 jugadores en un bosque cambiante lleno de senderos, peligros, pergaminos y cristales.',
      physAboutListTitle: 'Cada turno exige decisiones tácticas:',
      physAboutList: [
        'tomar un atajo peligroso o explorar poco a poco;',
        'llevar un cristal ahora o dejarlo para después;',
        'usar una habilidad o reservar el impulso;',
        'regresar al campamento o adentrarse más.'
      ],
      physAboutOutro: 'Más que ganar, Mutalesye es la historia de cuánto se atreven a adentrarse tus héroes en el bosque.'
    },
    de: {
      modalTitle: 'Mutalesye Spielregeln', atlasBtn: '▦ 127-Karten-Katalog', closeBtn: '✕ Schließen',
      tabElectronic: '💻 Digitale Version (2:40)', tabPhysical: '📖 Brettspiel W6 (2:52)', tabDice: '🎲 W6 würfeln',
      eyebrowElec: '📖 Digitale Version · Regeln & Audio', eyebrowPhys: '🎲 Physisches Brettspiel · W6-Regeln',
      eyebrowDice: '🎲 Interaktiver 3D-W6 · Ingenieur, Schweinchen, Schütze, Rolle',
      playAll: '▶ Alles anhören', pause: '⏸ Pause', listen: '🔊 Anhören',
      nowPlaying: '🔊 Läuft: ', pickChapter: 'Kapitel wählen oder Audio-Guide abspielen (russische Sprachausgabe)',
      audioLangNote: 'Die Sprachausgabe ist auf Russisch; alle schriftlichen Regeln sind auf Deutsch.',
      physBrand: '✦ Mutalesye · Brettspiel-Edition', physToElec: '💻 Digitale Version',
      physH1: 'Mutalesye Brettspielregeln & W6-Würfel',
      physSub: 'Offizieller Begleiter für das gedruckte Spiel (2–8 Spieler). Schriftrollen ersetzen Beutel; Fähigkeiten werden mit W6 geprüft (1–3 Erfolg, 4–6 Fehlschlag).',
      physAboutEyebrow: '✨ Helden, Erkundung und Kristalle', physAboutH2: 'Über das Brettspiel Mutalesye',
      physAboutP1: 'Mutalesye ist ein Abenteuer für 2–8 Spieler in einem lebendigen Wald voller Pfade, Gefahren, Schriftrollen und Kristalle.',
      physAboutListTitle: 'Jeder Zug verlangt kluge Entscheidungen:',
      physAboutList: [
        'riskante Abkürzung oder sicheres Erkunden;',
        'Kristall sofort tragen oder liegen lassen;',
        'Fähigkeit jetzt nutzen oder aufheben;',
        'ins Lager zurückkehren oder weiter vordringen.'
      ],
      physAboutOutro: 'In Mutalesye zählt nicht nur der Sieg, sondern der Mut, wie tief dein Trupp in den Wald zieht.'
    },
    fr: {
      modalTitle: 'Règles de Mutalesye', atlasBtn: '▦ Catalogue 127 cartes', closeBtn: '✕ Fermer',
      tabElectronic: '💻 Version numérique (2:40)', tabPhysical: '📖 Version plateau d6 (2:52)', tabDice: '🎲 Lancer le dé d6',
      eyebrowElec: '📖 Version numérique · Règles et audio', eyebrowPhys: '🎲 Jeu de plateau physique · Règles au dé d6',
      eyebrowDice: '🎲 Dé 3D d6 interactif · Ingénieur, Porcelet, Archer, Parchemin',
      playAll: '▶ Tout écouter', pause: '⏸ Pause', listen: '🔊 Écouter',
      nowPlaying: '🔊 Lecture : ', pickChapter: 'Choisissez un chapitre ou lancez le guide audio (voix en russe)',
      audioLangNote: 'La narration audio est en russe ; toutes les règles écrites sont en français.',
      physBrand: '✦ Mutalesye · Édition Plateau', physToElec: '💻 Version Numérique',
      physH1: 'Règles et dé d6 de Mutalesye (plateau)',
      physSub: 'Guide officiel du jeu imprimé (2–8 joueurs). Les parchemins remplacent les bourses et les capacités se testent au dé d6 (1–3 succès, 4–6 échec).',
      physAboutEyebrow: '✨ Héros, exploration et cristaux', physAboutH2: 'À propos de Mutalesye plateau',
      physAboutP1: 'Mutalesye est un jeu d’aventure pour 2–8 joueurs dans une forêt changeante remplie de pistes, pièges, parchemins et cristaux.',
      physAboutListTitle: 'Chaque tour demande de vrais choix :',
      physAboutList: [
        'prendre un raccourci risqué ou explorer prudemment ;',
        'emporter un cristal ou le laisser pour plus tard ;',
        'activer une capacité ou garder son élan ;',
        'rentrer au camp ou avancer vers l’inconnu.'
      ],
      physAboutOutro: 'Plus qu’une victoire, Mutalesye raconte jusqu’où vos héros oseront s’aventurer dans la forêt.'
    },
    pt: {
      modalTitle: 'Regras de Mutalesye', atlasBtn: '▦ Catálogo 127 cartas', closeBtn: '✕ Fechar',
      tabElectronic: '💻 Versão digital (2:40)', tabPhysical: '📖 Versão física d6 (2:52)', tabDice: '🎲 Rolar dado d6',
      eyebrowElec: '📖 Versão digital · Regras e áudio', eyebrowPhys: '🎲 Edição de tabuleiro física · Regras com d6',
      eyebrowDice: '🎲 Dado 3D d6 interativo · Engenheiro, Porquinho, Arqueiro, Pergaminho',
      playAll: '▶ Ouvir tudo', pause: '⏸ Pausa', listen: '🔊 Ouvir',
      nowPlaying: '🔊 Tocando: ', pickChapter: 'Escolha um capítulo ou ouça o guia completo (áudio em russo)',
      audioLangNote: 'A narração está em russo; todas as regras escritas estão em português.',
      physBrand: '✦ Mutalesye · Edição Física', physToElec: '💻 Versão Digital',
      physH1: 'Regras e dado d6 do Mutalesye físico',
      physSub: 'Guia oficial do jogo de tabuleiro impresso (2–8 jogadores). Pergaminhos substituem bolsas e habilidades usam o dado d6 (1–3 sucesso, 4–6 falha).',
      physAboutEyebrow: '✨ Heróis, exploração e cristais', physAboutH2: 'Sobre o Mutalesye físico',
      physAboutP1: 'Mutalesye é uma aventura para 2–8 jogadores em uma floresta viva com trilhas, armadilhas, pergaminhos e cristais.',
      physAboutListTitle: 'Cada rodada envolve decisões:',
      physAboutList: [
        'pegar um atalho arriscado ou explorar com calma;',
        'carregar o cristal agora ou deixá-lo para depois;',
        'usar uma habilidade agora ou guardar para a hora certa;',
        'voltar ao acampamento ou seguir no desconhecido.'
      ],
      physAboutOutro: 'Mais do que vencer, Mutalesye é sobre o quão fundo seus heróis ousam explorar.'
    },
    zh: {
      modalTitle: '穆塔莱西耶游戏规则', atlasBtn: '▦ 127张卡牌图鉴', closeBtn: '✕ 关闭',
      tabElectronic: '💻 电子版规则 (2:40)', tabPhysical: '📖 实体桌游 d6 规则 (2:52)', tabDice: '🎲 掷 d6 骰子',
      eyebrowElec: '📖 电子版 · 规则与语音讲解', eyebrowPhys: '🎲 实体桌游版 · d6 六面骰规则',
      eyebrowDice: '🎲 3D 交互骰子 d6 · 工程师、小猪、弓箭手、卷轴',
      playAll: '▶ 播放全部语音', pause: '⏸ 暂停', listen: '🔊 收听',
      nowPlaying: '🔊 正在播放：', pickChapter: '点击下方章节收听，或播放完整语音（俄语配音）',
      audioLangNote: '语音解说目前为俄语版；以下全部文字规则均已完整中文化。',
      physBrand: '✦ 穆塔莱西耶 · 实体桌游版', physToElec: '💻 电子版游戏',
      physH1: '实体桌游版规则与 d6 骰子助手',
      physSub: '专为实体打印桌游（2–8人）打造的官方指南：卷轴替代草药包，英雄技能与卷轴通过 d6 判定（1–3 成功，4–6 失败）。',
      physAboutEyebrow: '✨ 关于英雄、探索与水晶的故事', physAboutH2: '关于实体版《穆塔莱西耶》',
      physAboutP1: '《穆塔莱西耶》是一款适合 2–8 人的奇幻森林探索桌游。每张背面朝上的卡牌下都可能藏着小径、危险、卷轴、水晶或秘境。',
      physAboutListTitle: '每一回合都充满策略抉择：',
      physAboutList: [
        '走危险的捷径，还是稳步探索森林；',
        '立刻带走水晶，还是先留在空地继续侦察；',
        '现在发动技能，还是留待关键时刻；',
        '稳妥回营得分，还是继续深入未知。'
      ],
      physAboutOutro: '在《穆塔莱西耶》，重要的不仅是胜利，更是英雄们在未知森林中一次次权衡与冒险的故事。'
    },
    ja: {
      modalTitle: 'ムタレシエ ルールガイド', atlasBtn: '▦ 127枚カード図鑑', closeBtn: '✕ 閉じる',
      tabElectronic: '💻 デジタル版 (2:40)', tabPhysical: '📖 アナログ版 d6 (2:52)', tabDice: '🎲 d6 を振る',
      eyebrowElec: '📖 デジタル版 · ルールと音声ガイド', eyebrowPhys: '🎲 アナログ（ボードゲーム）版 · d6 ルール',
      eyebrowDice: '🎲 3D d6 サイコロ · 技師・子ブタ・弓使い・巻物',
      playAll: '▶ すべて再生', pause: '⏸ 一時停止', listen: '🔊 再生',
      nowPlaying: '🔊 再生中：', pickChapter: '章を選んで再生するか、全体ガイドを再生（ロシア語音声）',
      audioLangNote: '音声ガイドは現在ロシア語です。以下のルール全文は日本語で読めます。',
      physBrand: '✦ ムタレシエ · アナログ版', physToElec: '💻 デジタル版へ',
      physH1: 'アナログ版ルール＆d6 サイコロ',
      physSub: '印刷ボードゲーム（2〜8人）公式ガイド。薬草袋の代わりに巻物を使い、特技と巻物は d6 で判定します（1〜3 成功、4〜6 失敗）。',
      physAboutEyebrow: '✨ 英雄・探検・水晶の物語', physAboutH2: 'アナログ版ムタレシエについて',
      physAboutP1: 'ムタレシエは2〜8人で遊ぶ森の探検ボードゲーム。伏せられたカードの先に道・罠・巻物・水晶・秘境が待っています。',
      physAboutListTitle: '毎ターンが戦略の選択です：',
      physAboutList: [
        '危険な近道を行くか、慎重に探検するか；',
        '水晶をすぐ持ち帰るか、後回しにするか；',
        '特技を今使うか、ここぞの場面まで温存するか；',
        'キャンプへ戻るか、未知の奥地へ進むか。'
      ],
      physAboutOutro: '勝敗だけでなく、英雄たちが森の奥へどこまで踏み込むかを選ぶ冒険そのものが魅力です。'
    }
  };

  // [id, icon, start, end]
  const ELEC_META = [
    ['goal', '🌲', 0, 23], ['explore', '🧭', 23, 39], ['skills', '✨', 39, 62],
    ['engineer', '⚙️', 62, 72], ['cargo', '🎒', 72, 100], ['delivery', '🏕️', 100, 111],
    ['scrolls', '📜', 111, 123], ['hazards', '🕳️', 123, 134], ['saves', '💾', 134, 160]
  ];
  const PHYS_META = [
    ['p_goal', '🌲', 0, 21], ['p_explore', '🧭', 21, 48], ['p_engineer', '🎲', 48, 83],
    ['p_cargo', '📜', 83, 106], ['p_delivery', '🏕️', 106, 116], ['p_scroll_d6', '⚡', 116, 143],
    ['p_route', '🗺️', 143, 154], ['p_victory', '🏆', 154, 172]
  ];

  const CHAPTER_TEXT = {
    ru: {
      electronic: [
        ['1. Цель игры (2–8 игроков · 52 кристалла)', 'Единые правила Муталесья для настольной и электронной версий (127 карточек).', [
          'На 17 карточках леса спрятано ровно 52 кристалла (от 1 до 5 на карте).',
          'Побеждает отряд, который принёс в свой лагерь больше всего кристаллов.',
          'Лагерь можно выбирать на старте и сдвигать на 1 клетку по краю леса за ход (напр. если рядом попалась ловушка).'
        ]],
        ['2. Порталы (2 тройки) и переходы', '6 порталов разделены на две независимые группы по 3 карты.', [
          'Группа 1 «Колодцы»: № 016, № 066, № 108 — переход только между этими тремя.',
          'Группа 2 «Магические порталы»: № 013, № 015, № 018 — переход только между этими тремя.',
          'Порталы на базу (№ 092 Домовой вихрь и № 114 Круг грибов) переносят домой с кристаллом КАЖДЫЙ РАЗ.'
        ]],
        ['3. Герои и 3 доп. персонажа', 'У каждого отряда 3 стартовых героя; ещё 3 находятся в лесу.', [
          '🐷 Свинка — обходит Ямы (№ 064, 065, 109) по d6 на 1–3; ⚙️ Инженер — разведка соседа по d6 (1–3); 🏹 Лучник — выстрел через клетку (d6: 1–3).',
          '🪶 Ворон-проводник (№ 102) — перелетает через 1 клетку и активирует «Воронов» (№ 116: открыть 3 закрытых).',
          '🍄 Лесовичок (№ 103) — носильщик кристаллов (не атакует); 🧙 Лесной отшельник (№ 104) — защищает свою клетку от боя.'
        ]],
        ['4. Свитки автоматически на базу!', 'Отдельных мешочков нет — 5 карточек свитков (№ 097–101) сразу идут в лагерь.', [
          'При открытии карточки свитков они автоматически попадают в запас базы.',
          'При применении свитка в настольной версии бросайте d6: 1–3 — ход сохраняется, 4–6 — сработал, ход завершён.'
        ]],
        ['5. Кристаллы (17 карт = 52 шт.)', 'Герой может нести 1 кристалл (или оставить его на поляне).', [
          'По 1: № 076, 082 · По 2: № 078, 086, 088, 089, 090 · По 3: № 075, 077, 081.',
          'По 4 (все 4 рудника): № 079, 083, 084, 087 · По 5: № 080, 085, 105.'
        ]],
        ['6. Смертельные, Воскрешение и Ведьма-лес', 'Будьте осторожны в глубине леса!', [
          '☠️ Смертельные (№ 067, 070): герой погибает, кристалл остаётся. Воскрешение — на № 106 (Мандала) или № 074 (Алтарь).',
          '🧙‍♀️ Ведьма-лес (№ 113, T01, T02): теряешь 1 кристалл (из рук или лагеря) — он выбывает из игры!',
          '🐗 Отбрасывающие (№ 068, 069, 071, T06): герой отступает на прежнюю клетку.'
        ]],
        ['7. Ямы, Задержка, Фонтан и Дурман', 'Простые правила без лишних жетонов и шкал.', [
          '🕳️ Ямы (№ 065, 109 + № 064 с шансом d6 1–2): вытаскивает союзник с соседней клетки (или свиток).',
          '⏳ Задержка (10 карт: № 044–052, 115): нужен отдых 1 ход. ⛲ Фонтан (№ 096, T03, T08): как бочка рома в Jackal — пропускает след. ход сам, ходите другим героем.',
          '🍄 Дурман (№ 043, 112): как в Jackal — на 1 круг за ваш отряд ходит соперник слева!'
        ]],
        ['8. Безопасность, Крепость и Особая магия', 'Уникальные карты тактики и перестройки леса.', [
          '🛡️ Безопасность (№ 012, 054, 107, 111): нельзя драться. 🏰 Крепость (№ 014, 073, 117): враг не может зайти и атаковать.',
          '🪞 Зеркало (№ 091): посмотри 4 закрытых и переложи. 🐦 Вороны (№ 116): с Вороном открой 3 закрытых.',
          '⚡ Разлом (T10) меняет 2 открытых пустых; Механизм (094) — 2 закрытых; Часы (042) — +1 ход этим героем; Люк (110) — лаз домой без груза; Площадка (072) — шаг на 2 клетки.'
        ]],
        ['9. Сохранения, управление и сканер', 'Откройте Каталог 127 карточек или наведите камеру-сканер на любую карту стола.', [
          'Вся партия автосохраняется; на ПК работают мышь и клавиатура, на ТВ — пульт.'
        ]]
      ],
      physical: [
        ['1. Цель игры (2–8 игроков · 52 кристалла)', 'Единые правила для настольной игры (127 карточек + 4 лагеря + кубик d6).', [
          'На 17 карточках спрятано ровно 52 кристалла (по 1–5 шт.). Побеждает игрок с наибольшим числом кристаллов в лагере.',
          'Лагерь можно выбирать в начале игры и сдвигать на 1 клетку вдоль края леса за 1 ход (если рядом попалась ловушка).'
        ]],
        ['2. Порталы (2 тройки) и Портал на базу', '6 порталов сгруппированы по три — переход только внутри своей группы!', [
          'Группа 1 «Колодцы»: № 016 (Чёрный колодец), № 066 (Колодец с лебёдкой), № 108 (Колодец-портал).',
          'Группа 2 «Магические порталы»: № 013 (Рунический круг), № 015 (Фиолетовый портал), № 018 (Алый портал).',
          'Портал на базу (№ 092 Домовой вихрь и № 114 Круг грибов): перенос в лагерь с кристаллом работает КАЖДЫЙ РАЗ.'
        ]],
        ['3. Герои, кубик d6 и 3 доп. персонажа', 'Единое правило d6: 1–3 — успех, 4–6 — не сработало.', [
          '⚙️ Инженер — разведка 1 соседа по d6 (1–3 открывает, не тратит ход); 🐷 Свинка — обход Ямы по d6 (1–3); 🏹 Лучник — выстрел через клетку по d6 (1–3).',
          'Доп. персонажи: № 102 — 🪶 Ворон-проводник (перелёт + открывает 3 карты на «Воронах» № 116), № 103 — 🍄 Лесовичок, № 104 — 🧙 Лесной отшельник (защита клетки).'
        ]],
        ['4. Свитки автоматически идут на базу!', 'Карточки свитков (№ 097–101) не нужно нести — при находке свитки сразу уходят в лагерь.', [
          'Герой носит до 1 кристалла (или оставляет на поляне).',
          'Применение свитка (d6): 1–3 — эффект сработал, ход сохранён; 4–6 — эффект сработал, ход завершён.'
        ]],
        ['5. Смертельные, Воскрешение, Ведьма и Ямы', 'Опасности леса — без лишних жетонов «порчи» и «?».', [
          '☠️ Смертельные (№ 067, 070): герой погибает, груз остаётся. Воскрешение — на № 106 (Мандала Сердца) или № 074 (Алтарь).',
          '🧙‍♀️ Ведьма-лес (№ 113, T01, T02): теряешь 1 кристалл (из рук или лагеря) — кристалл выбывает из игры!',
          '🕳️ Ямы (№ 065, 109 + № 064 с шансом d6 1–2): вытаскивает союзник с соседней клетки. 🐗 Отбрасывающие (№ 068, 069, 071, T06): отход назад.'
        ]],
        ['6. Фонтан, Дурман, Задержка, Безопасность и Крепость', 'Понятная логика в духе Jackal.', [
          '⛲ Фонтан (№ 096, T03, T08): как бочка рома в Jackal — герой отдыхает сам 1 ход, ходите другим своим героем.',
          '🍄 Дурман (№ 043, 112): как в Jackal — на 1 круг ход смещается по часовой стрелке (за вас ходит сосед слева).',
          '⏳ Задержка (10 карт: № 044–052, 115): отдых 1 ход. 🛡️ Безопасность (№ 012, 054, 107, 111): без драк. 🏰 Крепость (№ 014, 073, 117): враг не может зайти.'
        ]],
        ['7. Скольжение, Зеркало, Вороны и 14 особых карт', 'Тактика, перестройка поля и сюрпризы.', [
          '💨 Скольжение (7 карт: № 041, 058–060, 062–063, 093): скользишь дальше, если следующая клетка открыта.',
          '🪞 Зеркало (091): посмотри 4 закрытых и переложи. 🐦 Вороны (116): с Вороном открой 3 закрытых. ⚡ Разлом (T10): обмен 2 открытых пустых; Механизм (094): обмен 2 закрытых.',
          '✨ Олень (040) — ход конём · Гримуар (017) — открой соседа · Колокол (T05) — призови союзника · Диск/Печать (T04/T09) — поверни стрелку · Арка (T07) — +1 шаг · Часы (042) — +1 ход этим героем · Площадка (072) — шаг на 2 клетки · Люк (110) — лаз домой без груза · Рогатка (095) — запуск на 3 клетки · Лабиринт (056) — d6.'
        ]],
        ['8. 52 кристалла и победа', 'В конце партии подсчитайте кристаллы в лагере.', [
          '17 карт кристаллов: по 1 (076, 082) · по 2 (078, 086, 088, 089, 090) · по 3 (075, 077, 081) · по 4 (рудники 079, 083, 084, 087) · по 5 (080, 085, 105).',
          'Побеждает игрок, доставивший в лагерь больше всего кристаллов!'
        ]]
      ]
    },
    en: {
      electronic: [
        ['1. Goal (2–8 Players)', 'Welcome to Mutalesye — a shared-screen adventure for 2–8 players.', [
          'Explore the hidden forest, uncover crystals, and carry them back to your camp.',
          'The squad with the most crystals delivered to camp wins.',
          'Forest size scales from 117 up to 300 tiles.'
        ]],
        ['2. Exploring the Forest', 'Stepping onto a hidden tile flips it face-up permanently.', [
          'Tiles reveal trails, hazards, crystals, herb pouches, scrolls, allies, or portals.',
          'Only an unburdened hero (empty hands) can uncover hidden tiles.'
        ]],
        ['3. Hero Abilities', 'Heroes glow with a magic aura when their skill is ready.', [
          '🐷 Piglet — passes pits, rope traps, and winch wells with no delay.',
          '🏹 Archer — unburdened outside camp, shoots across 1 tile to push rivals back to camp.',
          '🪶 Guide Raven — leaps across 1 tile onto an open clearing.',
          '🍄 Woodsman — carries 1 item safely; never initiates melee combat.',
          '🧙 Forest Hermit — shields everyone on their tile from attacks and shots.'
        ]],
        ['4. Engineer', 'Reveals an extra hidden neighboring tile automatically.', [
          'When uncovering a tile, has a 1-in-3 chance to scout 1 adjacent hidden tile for free.'
        ]],
        ['5. Items & Cargo', 'Each hero carries at most 1 cargo item.', [
          'Carry 1 crystal (or Forest Heart) OR 1 herb pouch — never both at once.',
          'Plus up to 1 personal rescue scroll separately.',
          'Choose “Leave on Clearing” anytime to keep exploring.'
        ]],
        ['6. Delivering Crystals', 'Crystals score only when brought home to your camp.', [
          'Carrying loot restricts movement to already-revealed clearings.',
          'Each crystal or Heart delivered adds +1 to your squad scoreboard.'
        ]],
        ['7. Herb Pouches & Scrolls', 'Delivering a herb pouch grants your camp +1 rescue scroll.', [
          'Heroes pick up a scroll when leaving camp.',
          'Use a scroll to escape pits, bogs, or traps immediately without losing your turn.'
        ]],
        ['8. Hazards & Obstacles', 'Every revealed card shows clear bullet points explaining what happened.', [
          'Traps & delays: escape immediately with a scroll or press “Rest” next turn.',
          'Beasts & lairs push the first explorer back, then the trail stays open.'
        ]],
        ['9. Saves & Controls', 'Progress auto-saves after every move; create named checkpoints in Menu.', [
          'PC: mouse or arrow keys + Enter. Smart TV: D-pad + OK (OK on your hero opens Quick Menu).'
        ]]
      ],
      physical: [
        ['1. Goal (2–8 Players)', 'Tabletop forest adventure for 2–8 players.', [
          'Components: forest cards, hero figures, crystals, scrolls, and a d6 die.',
          'Deliver the most crystals to your camp to win.'
        ]],
        ['2. Setup & Exploration', 'Lay out hidden forest cards and place squads in their camps.', [
          'Step onto a hidden card to flip it and resolve its trail, hazard, or treasure.'
        ]],
        ['3. Hero Abilities with d6 (1–3 Success)', 'Unified d6 rule: 1–3 succeeds, 4–6 fails.', [
          '⚙️ Engineer — try to flip 1 adjacent hidden card: 1–3 opens it, 4–6 stays hidden (bonus check).',
          '🐷 Piglet — in a trap, roll d6: 1–3 passes with no delay, 4–6 delayed.',
          '🏹 Archer — rival 2 tiles away: roll d6: 1–3 hits (rival retreats to camp, drops cargo), 4–6 miss.'
        ]],
        ['4. Scrolls Instead of Pouches', 'Physical edition uses yellow scrolls instead of separate herb pouches.', [
          'Carry 1 crystal OR 1 scroll at a time, or leave the find on the clearing.'
        ]],
        ['5. Delivering Crystals', 'Crystals score only after returning to your camp.', [
          'Crystals still in the forest or in hand do not count until delivered.'
        ]],
        ['6. Using a Scroll (d6)', 'Announce the scroll, apply its effect, then roll d6.', [
          '1–3: effect triggers and you keep your remaining action.',
          '4–6: effect triggers, but your turn ends immediately. Discard the scroll.'
        ]],
        ['7. Route & Tactics', 'Always plan your safe return path to camp.', [
          'Sometimes leaving a find behind to scout deeper wins the match.'
        ]],
        ['8. Scoring & Victory', 'Count all crystals delivered to camp at game end.', [
          'Highest crystal count wins!'
        ]]
      ]
    },
    es: {
      electronic: [
        ['1. Objetivo (2–8 jugadores)', 'Aventura en pantalla compartida para 2–8 jugadores.', [
          'Explora el bosque, encuentra cristales y llévalos a tu campamento.',
          'Gana el escuadrón con más cristales entregados (117 a 300 losetas).'
        ]],
        ['2. Exploración', 'Al pisar una loseta oculta se descubre para siempre.', [
          'Solo un héroe sin carga puede abrir casillas ocultas.'
        ]],
        ['3. Habilidades', 'Un aura brillante avisa cuando una habilidad está lista.', [
          '🐷 Cerdito: cruza fosos y trampas sin retraso.',
          '🏹 Arquero: dispara a 2 casillas sin carga para ahuyentar rivales.',
          '🪶 Cuervo Guía: vuela sobre 1 casilla · 🍄 Duende: portador pacífico · 🧙 Ermitaño: protege su casilla.'
        ]],
        ['4. Ingeniero', 'Abre una loseta oculta vecina adicional.', [
          '1 entre 3 de probabilidad automática al descubrir una nueva casilla.'
        ]],
        ['5. Carga y objetos', 'Máximo 1 carga por héroe.', [
          '1 cristal (o Corazón) O 1 bolsita de hierbas, más 1 pergamino personal.'
        ]],
        ['6. Entrega en campamento', 'Los puntos solo cuentan al llegar a casa.', [
          'Con carga solo caminas por claros ya descubiertos.'
        ]],
        ['7. Bolsitas y pergaminos', 'Entregar una bolsita da +1 pergamino de rescate al campamento.', [
          'El pergamino libera al instante de fosos y trampas.'
        ]],
        ['8. Peligros y obstáculos', 'Cada carta muestra viñetas claras.', [
          'Trampas: usa pergamino o pulsa «Descansar». Bestias: rechazan solo la primera vez.'
        ]],
        ['9. Guardados y controles', 'Autoguardado en cada turno y copias manuales desde Menú.', [
          'PC: ratón o flechas + Enter. Smart TV: cruceta + OK (OK en tu héroe abre el menú rápido).'
        ]]
      ],
      physical: [
        ['1. Objetivo (2–8 jugadores)', 'Aventura de mesa para 2–8 jugadores.', [
          'Componentes: cartas del bosque, héroes, cristales, pergaminos y dado d6.'
        ]],
        ['2. Exploración', 'Coloca las cartas boca abajo y descubre el bosque paso a paso.', [
          'Al entrar en una carta oculta, voltéala y aplica su efecto.'
        ]],
        ['3. Habilidades con d6 (1–3 éxito)', 'Regla única d6: 1–3 éxito, 4–6 fallo.', [
          '⚙️ Ingeniero: 1–3 abre 1 carta oculta vecina (no reemplaza el movimiento).',
          '🐷 Cerdito en trampa: 1–3 pasa sin retraso, 4–6 queda retrasado.',
          '🏹 Arquero a 2 casillas: 1–3 impacto (rival al campamento y suelta carga), 4–6 fallo.'
        ]],
        ['4. Pergaminos en lugar de bolsitas', 'Sin bolsitas separadas: los pergaminos cumplen esa función.', [
          'Lleva 1 cristal O 1 pergamino a la vez.'
        ]],
        ['5. Entrega de cristales', 'Solo puntúan los cristales llevados al campamento.', [
          'Un cristal en el bosque aún no suma puntos.'
        ]],
        ['6. Uso del pergamino (d6)', 'Aplica el efecto y tira d6:', [
          '1–3: conservas tu acción restante. 4–6: termina tu turno. Se descarta.'
        ]],
        ['7. Táctica', 'Planifica siempre el camino de vuelta al campamento.', [
          'A veces conviene dejar un hallazgo y seguir ligero.'
        ]],
        ['8. Victoria', 'Cuenta los cristales entregados al final.', [
          '¡Gana quien más cristales haya traído a casa!'
        ]]
      ]
    },
    de: {
      electronic: [
        ['1. Spielziel (2–8 Spieler)', 'Abenteuer an einem Bildschirm für 2–8 Spieler.', [
          'Entdecke den Wald und bringe die meisten Kristalle ins eigene Lager (117–300 Felder).'
        ]],
        ['2. Erkundung', 'Beim Betreten wird ein verdecktes Feld dauerhaft aufgedeckt.', [
          'Nur Helden ohne Gepäck können verdeckte Felder öffnen.'
        ]],
        ['3. Heldenfähigkeiten', 'Eine magische Aura zeigt bereite Fähigkeiten an.', [
          '🐷 Schweinchen: umgeht Gruben & Fallen · 🏹 Bogenschütze: Fernschuss über 1 Feld.',
          '🪶 Rabe: Flugsprung · 🍄 Waldschrat: friedlicher Träger · 🧙 Eremit: schützt sein Feld.'
        ]],
        ['4. Ingenieur', 'Deckt ein zusätzliches Nachbarfeld auf.', [
          '1:3-Chance beim Aufdecken einer neuen Lichtung.'
        ]],
        ['5. Gepäck', 'Maximal 1 Gegenstand gleichzeitig.', [
          '1 Kristall (oder Waldherz) ODER 1 Kräuterbeutel, plus 1 eigene Rettungsrolle.'
        ]],
        ['6. Lieferung', 'Kristalle zählen erst bei Rückkehr ins Lager.', [
          'Mit Gepäck sind nur offene Felder begehbar.'
        ]],
        ['7. Beutel & Schriftrollen', 'Gelieferte Beutel geben +1 Rettungsrolle fürs Lager.', [
          'Eine Rolle befreit sofort aus Gruben und Fallen.'
        ]],
        ['8. Gefahren', 'Klare Hinweise auf jeder Karte.', [
          'Fallen: Rolle nutzen oder „Ausruhen“. Bestien wehren nur beim ersten Besuch ab.'
        ]],
        ['9. Speichern & Steuerung', 'Automatisches Speichern nach jedem Zug.', [
          'PC: Maus / Pfeiltasten + Enter. Smart TV: Steuerkreuz + OK.'
        ]]
      ],
      physical: [
        ['1. Ziel (2–8 Spieler)', 'Brettspiel für 2–8 Spieler am Tisch.', [
          'Material: Waldkarten, Helden, Kristalle, Schriftrollen und ein W6.'
        ]],
        ['2. Aufbau & Erkundung', 'Karten verdeckt auslegen und Schritt für Schritt aufdecken.', [
          'Betretene Karten umdrehen und Effekt ausführen.'
        ]],
        ['3. Helden mit W6 (1–3 Erfolg)', 'Einheitliche W6-Regel: 1–3 Erfolg, 4–6 Fehlschlag.', [
          '⚙️ Ingenieur: 1–3 deckt 1 verdecktes Nachbarfeld auf.',
          '🐷 Schweinchen in Falle: 1–3 ohne Verzögerung, 4–6 aufgehalten.',
          '🏹 Bogenschütze (2 Felder): 1–3 Treffer (Rivale ins Lager, Beute fällt), 4–6 daneben.'
        ]],
        ['4. Schriftrollen statt Beutel', 'Keine separaten Beutel — Schriftrollen übernehmen ihre Rolle.', [
          '1 Kristall ODER 1 Schriftrolle gleichzeitig.'
        ]],
        ['5. Kristalle liefern', 'Nur gelieferte Kristalle im Lager geben Punkte.', [
          'Kristalle im Wald zählen noch nicht.'
        ]],
        ['6. Schriftrolle nutzen (W6)', 'Effekt ausführen, dann W6 würfeln:', [
          '1–3: Restaktion bleibt erhalten. 4–6: Zug endet sofort. Rolle ablegen.'
        ]],
        ['7. Taktik', 'Plane immer den sicheren Rückweg ins Lager.', [
          'Manchmal ist leichtes Weitererkunden klüger.'
        ]],
        ['8. Sieg', 'Am Ende alle gelieferten Kristalle zählen.', [
          'Die meisten Kristalle im Lager gewinnen!'
        ]]
      ]
    },
    fr: {
      electronic: [
        ['1. Objectif (2–8 joueurs)', 'Aventure sur écran partagé pour 2 à 8 joueurs.', [
          'Explorez la forêt et rapportez le plus de cristaux à votre camp (117 à 300 tuiles).'
        ]],
        ['2. Exploration', 'Marcher sur une tuile cachée la révèle définitivement.', [
          'Seul un héros les mains libres peut révéler des tuiles cachées.'
        ]],
        ['3. Capacités', 'Une aura magique signale les compétences prêtes.', [
          '🐷 Porcelet : évite fosses et pièges · 🏹 Archer : tir à 2 cases.',
          '🪶 Corbeau : vol · 🍄 Lutin : porteur pacifique · 🧙 Ermite : protège sa case.'
        ]],
        ['4. Ingénieur', 'Révèle une tuile voisine bonus.', [
          '1 chance sur 3 lors de chaque découverte.'
        ]],
        ['5. Charge', '1 objet transporté maximum.', [
          '1 cristal (ou Cœur) OU 1 bourse d’herbes, plus 1 parchemin personnel.'
        ]],
        ['6. Livraison', 'Les cristaux comptent uniquement une fois ramenés au camp.', [
          'Avec une charge, déplacez-vous seulement sur tuiles ouvertes.'
        ]],
        ['7. Bourses et parchemins', 'Une bourse livrée offre +1 parchemin de secours au camp.', [
          'Le parchemin libère immédiatement d’une fosse ou d’un piège.'
        ]],
        ['8. Dangers', 'Chaque carte affiche des consignes claires.', [
          'Pièges : parchemin ou « Se reposer ». Bêtes : repoussent une seule fois.'
        ]],
        ['9. Sauvegardes & contrôles', 'Sauvegarde automatique à chaque tour.', [
          'PC : souris ou flèches + Entrée. Smart TV : croix directionnelle + OK.'
        ]]
      ],
      physical: [
        ['1. Objectif (2–8 joueurs)', 'Jeu de plateau pour 2 à 8 joueurs.', [
          'Matériel : cartes forêt, héros, cristaux, parchemins et dé d6.'
        ]],
        ['2. Exploration', 'Disposez les cartes face cachée et révélez-les en marchant dessus.', [
          'Appliquez l’effet de chaque carte retournée.'
        ]],
        ['3. Capacités au dé d6 (1–3 succès)', 'Règle unique d6 : 1–3 succès, 4–6 échec.', [
          '⚙️ Ingénieur : 1–3 révèle 1 carte cachée voisine.',
          '🐷 Porcelet dans un piège : 1–3 passe sans délai, 4–6 retardé.',
          '🏹 Archer (à 2 cases) : 1–3 touché (rival au camp, butin lâché), 4–6 manqué.'
        ]],
        ['4. Parchemins au lieu de bourses', 'Pas de bourses séparées : les parchemins les remplacent.', [
          '1 cristal OU 1 parchemin à la fois.'
        ]],
        ['5. Livraison', 'Seuls les cristaux ramenés au camp rapportent des points.', [
          'Un cristal en forêt ne compte pas encore.'
        ]],
        ['6. Utiliser un parchemin (d6)', 'Activez l’effet puis lancez le d6 :', [
          '1–3 : vous gardez votre action restante. 4–6 : votre tour s’arrête. Défaussez le parchemin.'
        ]],
        ['7. Tactique', 'Prévoyez toujours le trajet retour vers votre camp.', [
          'Parfois laisser un objet permet d’explorer plus loin.'
        ]],
        ['8. Victoire', 'Comptez les cristaux livrés en fin de partie.', [
          'Le plus grand nombre de cristaux l’emporte !'
        ]]
      ]
    },
    pt: {
      electronic: [
        ['1. Objetivo (2–8 jogadores)', 'Aventura na mesma tela para 2–8 jogadores.', [
          'Explore a floresta e leve mais cristais ao acampamento (117 a 300 peças).'
        ]],
        ['2. Exploração', 'Pisar em uma peça oculta a revela permanentemente.', [
          'Apenas heróis de mãos livres revelam peças fechadas.'
        ]],
        ['3. Habilidades', 'Uma aura mágica avisa quando a habilidade está pronta.', [
          '🐷 Porquinho: passa por armadilhas · 🏹 Arqueiro: atira a 2 casas.',
          '🪶 Corvo: voa · 🍄 Duende: carregador pacífico · 🧙 Ermitão: protege sua casa.'
        ]],
        ['4. Engenheiro', 'Revela 1 casa oculta vizinha extra.', [
          'Chance automática de 1 em 3 ao descobrir uma nova peça.'
        ]],
        ['5. Carga', 'Máximo de 1 item por herói.', [
          '1 cristal (ou Coração) OU 1 bolsa de ervas, mais 1 pergaminho pessoal.'
        ]],
        ['6. Entrega', 'Cristais só pontuam ao chegar ao acampamento.', [
          'Carregando itens, ande apenas por peças já abertas.'
        ]],
        ['7. Bolsas e pergaminhos', 'Entregar uma bolsa dá +1 pergaminho ao acampamento.', [
          'O pergaminho liberta na hora de fossos e armadilhas.'
        ]],
        ['8. Perigos', 'Cada carta exibe instruções claras.', [
          'Armadilhas: use pergaminho ou descanse. Feras repelem só na primeira vez.'
        ]],
        ['9. Salvamento e controles', 'Auto-salvamento a cada jogada.', [
          'PC: mouse ou setas + Enter. Smart TV: setas + OK.'
        ]]
      ],
      physical: [
        ['1. Objetivo (2–8 jogadores)', 'Jogo de tabuleiro para 2–8 jogadores.', [
          'Componentes: cartas, heróis, cristais, pergaminhos e dado d6.'
        ]],
        ['2. Exploração', 'Espalhe as cartas viradas para baixo e abra ao entrar.', [
          'Execute o efeito revelado.'
        ]],
        ['3. Habilidades com d6 (1–3 sucesso)', 'Regra única d6: 1–3 sucesso, 4–6 falha.', [
          '⚙️ Engenheiro: 1–3 abre 1 carta oculta vizinha.',
          '🐷 Porquinho em armadilha: 1–3 passa sem atraso, 4–6 atrasado.',
          '🏹 Arqueiro (2 casas): 1–3 acerta (rival ao acampamento e solta carga), 4–6 erra.'
        ]],
        ['4. Pergaminhos no lugar de bolsas', 'Na caixa física, pergaminhos substituem as bolsas.', [
          'Carregue 1 cristal OU 1 pergaminho por vez.'
        ]],
        ['5. Entrega de cristais', 'Só contam cristais entregues no acampamento.', [
          'Cristais na floresta ainda não somam pontos.'
        ]],
        ['6. Usar pergaminho (d6)', 'Aplique o efeito e role d6:', [
          '1–3: mantém a ação restante. 4–6: turno termina. Descarte o pergaminho.'
        ]],
        ['7. Tática', 'Planeje o caminho de volta ao acampamento.', [
          'Às vezes seguir leve rende mais.'
        ]],
        ['8. Vitória', 'Conte todos os cristais no acampamento.', [
          'Vence quem entregou mais cristais!'
        ]]
      ]
    },
    zh: {
      electronic: [
        ['1. 游戏目标（2–8人）', '适合 2–8 人同屏游玩的奇幻森林探险。', [
          '探索未知森林、寻找水晶并带回营地，营地水晶最多的小队获胜（117–300 地块）。'
        ]],
        ['2. 探索森林', '首次踏入未翻开地块会永久翻开它。', [
          '只有空手英雄可以翻开未探索地块。'
        ]],
        ['3. 英雄能力', '能力就绪时英雄会散发魔法光环。', [
          '🐷 小猪无视陷阱 · 🏹 弓箭手空手隔格射击 · 🪶 渡鸦飞跃 · 🍄 林间精灵和平搬运 · 🧙 隐士和平庇护。'
        ]],
        ['4. 工程师', '翻开新地块时额外侦察。', [
          '1/3 概率自动翻开 1 格相邻未探索地块。'
        ]],
        ['5. 物品与携物', '每名英雄最多携带 1 件物品。', [
          '1 颗水晶（或森林之心）或 1 个草药包，另可随身携带 1 张救援卷轴。'
        ]],
        ['6. 送回营地', '水晶送回营地后才计入分数。', [
          '携物时只能在已翻开地块上移动。'
        ]],
        ['7. 草药包与卷轴', '送回草药包为营地增加 +1 救援卷轴。', [
          '卷轴可瞬间解除陷阱与受阻状态。'
        ]],
        ['8. 危险与事件', '每张卡牌均有清晰提示。', [
          '陷阱可用卷轴立即脱困或下回合休整；野兽仅初次驱退英雄。'
        ]],
        ['9. 存档与操作', '每步自动存档，可在菜单创建命名快照。', [
          '电脑：鼠标或方向键 + 回车。电视：方向键 + OK（按自己英雄打开快捷菜单）。'
        ]]
      ],
      physical: [
        ['1. 游戏目标（2–8人）', '2–8 人实体桌游冒险。', [
          '配件：森林卡、英雄棋子、水晶、卷轴与六面骰 d6。'
        ]],
        ['2. 布置与探索', '背面铺开森林卡，走入后翻开并结算。', [
          '卡面可能带来小径、水晶、卷轴或危险事件。'
        ]],
        ['3. 英雄技能 d6 判定（1–3 成功）', '统一规则：1–3 成功，4–6 失败。', [
          '⚙️ 工程师：1–3 翻开 1 张相邻隐藏卡（不消耗普通移动）。',
          '🐷 小猪遇陷阱：1–3 无延迟通过，4–6 受阻。',
          '🏹 弓箭手隔格射击：1–3 命中（对手退回营地并掉落物品），4–6 射偏。'
        ]],
        ['4. 卷轴替代草药包', '实体版不单设草药包，统一使用卷轴。', [
          '英雄同时只能带 1 颗水晶或 1 张卷轴。'
        ]],
        ['5. 运回营地计分', '只有运回营地的水晶才算得分。', [
          '留在森林或手中的水晶暂不计分。'
        ]],
        ['6. 使用卷轴（d6）', '发动效果后掷 d6：', [
          '1–3：保留剩余行动。4–6：本回合立即结束。用后弃置卷轴。'
        ]],
        ['7. 路线策略', '提前规划安全回营路线。', [
          '有时轻装探路比立刻搬运更划算。'
        ]],
        ['8. 计分与获胜', '结束时统计营地水晶总数。', [
          '带回水晶最多的玩家获胜！'
        ]]
      ]
    },
    ja: {
      electronic: [
        ['1. 目的（2〜8人）', '同じ画面で遊ぶ2〜8人用の森の冒険ボードゲーム。', [
          '森を探検して水晶を見つけ、キャンプへ最も多く届けた部隊が勝利（117〜300タイル）。'
        ]],
        ['2. 森の探検', '未開のマスに入るとカードがめくられます。', [
          '手ぶらの英雄だけが未開マスを開けます。'
        ]],
        ['3. 英雄の特技', '特技が使えるときは魔法オーラで光ります。', [
          '🐷 子ブタ：罠回避 · 🏹 弓使い：1マス越し射撃 · 🪶 カラス：飛行 · 🍄 森小人：運搬 · 🧙 隠者：平和結界。'
        ]],
        ['4. 技師', '隣の未開マスを追加で偵察。', [
          '新しいマスを開くと1/3の確率で隣も1枚自動で開きます。'
        ]],
        ['5. 荷物ルール', '持てる荷物は1つまで。', [
          '水晶（または森の心臓）か薬草袋のどちらか1つ＋個人用の救出巻物1本。'
        ]],
        ['6. キャンプ納品', '水晶はキャンプへ持ち帰って初めて得点になります。', [
          '荷物を持っている間は開いたマスだけ移動可能。'
        ]],
        ['7. 薬草袋と巻物', '薬草袋を届けるとキャンプに巻物が +1 されます。', [
          '巻物で落とし穴や罠の足止めを即座に解除できます。'
        ]],
        ['8. 罠と障害', 'カードごとに分かりやすい箇条書きで案内します。', [
          '罠は巻物で即解除、または次の番に「休む」。獣は初回のみ後退させます。'
        ]],
        ['9. セーブと操作', '毎ターン自動保存。メニューから手動保存も可能。', [
          'PC：マウス/矢印＋Enter。TV：十字キー＋OK（自分の英雄でOKを押すとメニュー）。'
        ]]
      ],
      physical: [
        ['1. 目的（2〜8人）', '2〜8人用のアナログボードゲーム。', [
          '内容物：森カード、英雄コマ、水晶、巻物、6面サイコロ（d6）。'
        ]],
        ['2. セットアップと探検', '伏せたカードを踏んで表にし、効果を解決します。', [
          '道・罠・水晶・巻物などが次々と現れます。'
        ]],
        ['3. 特技の d6 判定（1〜3 成功）', '統一ルール：1〜3 成功、4〜6 失敗。', [
          '⚙️ 技師：1〜3 で隣の伏せカードを1枚オープン（通常移動とは別）。',
          '🐷 子ブタ（罠）：1〜3 で足止め回避、4〜6 で足止め。',
          '🏹 弓使い（2マス先）：1〜3 で命中（相手はキャンプへ戻り荷物を落とす）、4〜6 で外れ。'
        ]],
        ['4. 袋の代わりに巻物', 'アナログ版では薬草袋の代わりに巻物を使用します。', [
          '水晶1個か巻物1本のどちらかのみ所持可能。'
        ]],
        ['5. キャンプ納品', 'キャンプへ持ち帰った水晶のみ得点になります。', [
          '森にある水晶や道中の水晶はまだ得点になりません。'
        ]],
        ['6. 巻物の使用（d6）', '効果を発動し、d6 を振ります：', [
          '1〜3：残り行動を維持。4〜6：ターン終了。巻物は捨て札に。'
        ]],
        ['7. ルート戦略', '常に帰路を意識して動きましょう。', [
          'あえて拾わずに奥を探検する判断も有効です。'
        ]],
        ['8. 勝利条件', '終了時にキャンプの水晶を数えます。', [
          '最も多くの水晶を届けたプレイヤーの勝利！'
        ]]
      ]
    }
  };

  function getLang() {
    return window.MutalesyeI18n?.lang || 'ru';
  }

  function ui() {
    const l = getLang();
    return UI[l] || UI.ru;
  }

  function getChapters(edition) {
    const l = getLang();
    const meta = edition === 'physical' ? PHYS_META : ELEC_META;
    const rows = (CHAPTER_TEXT[l] && CHAPTER_TEXT[l][edition]) || CHAPTER_TEXT.ru[edition];
    return meta.map(([id, icon, start, end], idx) => {
      const row = rows[idx] || CHAPTER_TEXT.ru[edition][idx];
      return { id, icon, start, end, title: row[0], summary: row[1], bullets: row[2] };
    });
  }

  window.MutalesyeRulesI18n = { ui, getChapters };
})();
