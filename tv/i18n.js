/* Full 8-Language Localization Engine for Муталесье (RU, EN, ES, DE, FR, PT, ZH, JA) */
(() => {
  'use strict';

  const STORAGE_KEY = 'mutalesye.lang';

  const DICT = {
    ru: {
      code: 'ru', locale: 'ru-RU', label: 'RU', name: 'Русский',
      brand: 'Игровой стол', atlas: 'Атлас', rules: 'Правила', diceBtn: 'Кубик d6', fullScreen: 'Во весь экран', exitFullScreen: 'Выйти из полного экрана',
      eyebrow: 'Настольное приключение', title: 'Муталесье',
      tagline: 'Ведите отряд в чащу, открывайте тропы и поляны. Побеждает отряд, который принесёт в свой лагерь больше всего кристаллов.',
      localInfo: '2–8 игроков · Один экран',
      continueTitle: 'Продолжить игру', allSaves: 'Все сохранения', newGame: 'Новая партия',
      sessionName: 'Название партии', players: 'Игроки', forestSize: 'Размер леса', tiles: 'тайлов',
      startBtn: 'Начать игру', playerNames: 'Имена игроков', saves: 'Сохранения', forestAtlas: 'Атлас леса',
      menu: 'Меню', moreTip: '🎲 Ещё совет', close: 'Закрыть', back: 'Назад', save: 'Сохранить', delete: 'Удалить', open: 'Открыть', ok: 'Понятно',
      squadN: 'Отряд {n}', playerN: 'Игрок {n}', roundN: 'Круг {n}', finalRound: 'Последний круг',
      finishedLabel: 'Завершена', turnOf: 'Ходит {name}', openedNow: 'Открыта сейчас',
      playersCount: '{n} игр.', campOf: 'Лагерь · {name}', closedTile: 'Закрытый тайл', openTile: 'Открытый тайл',
      newDiscovery: 'Новое открытие', atlasCounter: 'Атлас леса · {n} / {total}', detailedRules: 'Подробные правила ↗',
      prev: 'Предыдущий', next: 'Следующий', toBoard: 'К полю', nextPlayer: 'Следующий игрок', chooseLoot: 'Выбрать груз',
      winnersBtn: 'Итоги партии', normalMove: 'К обычному ходу', useScroll: 'Применить свиток', rest: 'Отдохнуть',
      inspect: 'Осмотр', showCamp: 'Показать лагерь',
      herbBag: 'Мешочек с травами', forestHeart: 'Сердце Леса', crystalsN: '{n} крист.', crystal1: '1 кристалл', crystal2: '2 кристалла', scrollWord: 'Свиток', none: 'нет',
      stDelayed: '🕳️ Задержан', stHerb: '🌿 Мешочек', stCrystal: '💎 Несёт кристалл', stCamp: '🏕️ В лагере', stForest: '🌲 В лесу',
      srDelayed: 'Задержка', srCargo: 'Несёт груз', srCamp: 'В лагере', srForest: 'В лесу',
      skillTriggeredTitle: '{role} · Способность сработала!',
      deliveredTitle: 'Добыча доставлена в лагерь!',
      delayedBannerTitle: '{hero} задержан: «{card}»',
      delayedBannerSub: 'Нужен личный свиток спасения или отдых в следующий ход.',
      hintFinished: 'Партия завершена.',
      hintInspect: 'Выберите открытую поляну для осмотра.',
      hintShoot: 'Выберите цель для выстрела.',
      hintDelayed: 'Герой задержан. Можно отдохнуть или выбрать другого.',
      hintCargo: 'Несите добычу по открытым полянам к флагу своего лагеря.',
      hintDefault: 'Золотые метки показывают доступные ходы.',
      hintClosedInspect: 'Здесь пока лежит закрытый тайл. Герой без груза может открыть его своим ходом.',
      hintPickHighlighted: 'Выберите одну из подсвеченных клеток рядом с героем.',
      hintNoStorage: ' Сохранение в браузере недоступно.',
      unsavedConfirm: 'Не удалось сохранить текущую партию на устройстве. Покинуть её и потерять последние изменения?',
      saveUnavailable: 'Это сохранение уже недоступно.',
      recPoint: 'Снимок хода', recLegacy: 'Партия до обновления', recLive: 'Автосохранение',
      findMatch: 'Найти партию', findPlaceholder: 'Название, игрок или дата',
      noMatches: 'Партии не найдены. Попробуйте другое имя или дату.',
      noSavesYet: 'Здесь появятся ваши партии и сохранённые ходы.',
      delConfirmTitle: 'Удалить сохранение?', delBlocked: 'Браузер не разрешил удалить сохранение.',
      saveMoveTitle: 'Сохранить этот ход', saveNameLabel: 'Название сохранения',
      saveCopyNote: 'Дата и время добавятся к записи. Последующие ходы продолжат партию отдельно от этой копии.',
      saveCopyBtn: 'Сохранить копию', saveCopyDone: 'Ход сохранён.', saveCopyErr: 'Браузер не сохранил копию. Проверьте свободное место.',
      fullScreenTitle: 'Полный экран', fullScreenHint: 'Разверните окно браузера на телевизоре и нажмите F11.',
      partyMenuTitle: 'Меню партии', partyMenuMeta: '{name} · Круг {round} · Открыто {open} из {total} тайлов.',
      audioToggle: 'Звук и музыка природы: {state}', on: 'Вкл', off: 'Выкл',
      mySaves: 'Мои сохранения', rulesAndControls: 'Правила и управление ↗', cardCatalog: 'Каталог карточек ↗',
      toMainMenu: 'В главное меню', backToForest: 'Вернуться в лес',
      scoresTitle: 'Счёт отрядов', scoresLead: 'Побеждает отряд, доставивший в лагерь больше всего кристаллов.',
      scoresLegacy: 'Эта партия начата по прежним правилам. Цель — {target} очк.',
      campStats: 'Кристаллов в лагере: {score}. Свитков спасения: {scrolls}.',
      tvHubTitle: 'Выбор героя и меню', tvHubActions: '⚡ Действия героя (выстрел / свиток / отдых / осмотр)',
      tvHubCamera: '🗺️ Вся карта / Приблизить к герою', tvHubMenu: '⚙️ Меню партии и звук', tvHubBack: 'Вернуться на карту',
      victory: 'Победа!', draw: 'Ничья!', passTitle: 'Пропустить ход?', passDesc: 'Ход перейдёт к следующему отряду.', passBtn: 'Пропустить',
      takeLootTitle: 'Взять находку?', takeLootDesc: '{hero} может взять один предмет. Со свободными руками можно открывать новые поляны.',
      takeCrystal: 'Взять кристалл', takeHerb: 'Взять мешочек', takeHeart: 'Взять Сердце Леса', leaveLoot: 'Оставить на поляне',
      heroActionsTitle: 'Действия героя', heroCargoLine: 'Груз: {cargo} · Личный свиток: {scroll} / 1 · В запасе лагеря: {campScrolls}',
      actEquipScroll: 'Взять свиток в лагере', actUseScroll: 'Использовать свиток', actShoot: 'Выстрелить',
      actDrop: 'Оставить груз', actTake: 'Взять находку', actPass: 'Пропустить ход', actInspect: 'Осмотреть местность',
      boardAria: 'Карта леса. Перетащите карту или используйте стрелки. Enter выбирает клетку.',
      boardCanMove: 'Можно пойти.',
      roles: { pig: 'Свинка', archer: 'Лучник', engineer: 'Инженер', woodsman: 'Лесовичок', raven: 'Ворон-проводник', hermit: 'Лесной отшельник' },
      skillNames: { pig: 'Проход ловушек', archer: 'Выстрел', engineer: 'Разведка', raven: 'Перелёт', woodsman: 'Переноска', hermit: 'Мирная защита' },
      skillBadges: { pig: '🛡️ Ловушки', archer: '🏹 Выстрел!', engineer: '⚙️ Разведка', raven: '🪶 Перелёт', woodsman: '🌿 Груз', hermit: '✨ Щит' },
      heroRules: {
        pig: 'Проходит яму, верёвочную ловушку и колодец с лебёдкой без задержки. На других трудных клетках отдыхает по общим правилам.',
        archer: 'Без груза вне лагеря может вместо шага выстрелить ровно через одну клетку по прямой или диагонали. Соперники на открытой незащищённой цели отступают.',
        engineer: 'При самостоятельном открытии новой клетки с шансом 1 к 3 сразу открывает ещё одну случайную закрытую соседнюю клетку.',
        raven: 'Без груза может перелететь через одну клетку на открытую поляну, если между ними есть лесная клетка.',
        woodsman: 'Носит один предмет за рейс (кристалл или мешочек) и сам не атакует соперников.',
        hermit: 'Защищает всех героев на своей клетке от выстрелов и боя. Сам не атакует и не носит груз.'
      },
      eng: {
        start: 'Выберите героя и соседнюю клетку.',
        pushedBack: 'Соперники отступили в свои лагеря.',
        archerShot: 'Лучник выстрелил через клетку.',
        archerSkill: 'Выстрел заставил соперников отступить с клетки',
        herbsFound: 'На поляне мешочки с травами.',
        scrollsAdded: 'Свитки спасения в запасе отряда: {n}.',
        allyJoined: 'В отряде новый союзник: {role}.',
        scouted: 'Разведаны соседние клетки: {n}.',
        woodsmanTake: 'Лесовичок взял {load} для доставки в лагерь',
        tookHerb: 'Герой несёт мешочек с травами. В лагере он даст один свиток спасения.',
        tookHeart: 'Герой несёт Сердце Леса до своего лагеря.',
        tookCrystal: 'Кристалл у героя. Вернитесь в свой лагерь.',
        leftLoot: 'Находки остались на поляне. У героя свободны руки.',
        deliveredHerb: 'Мешочек доставлен. Запас лагеря пополнен на один свиток спасения.',
        deliveredCrystal: 'Добыча в лагере: +{n}.',
        finalRoundEvent: 'Последний круг! У всех останется поровну ходов.',
        tookScroll: '{hero} берёт один свиток спасения в дорогу.',
        ravenSkill: 'Ворон перелетел через одну клетку на поляну',
        hermitProtected: 'Отшельник защитил поляну. Отряды встретились без боя',
        inCamp: '{hero} в лагере.',
        openedNew: 'Открыта новая клетка.',
        pigSkill: 'Свинка без задержки прошла ловушку',
        needsRest: 'Герою нужна передышка на одно действие.',
        retreated: 'Герой отступил на прежнюю клетку. Путь теперь свободен.',
        returnedHome: 'Лес вернул героя домой.',
        lootPrompt: 'Возьмите один предмет или оставьте находки на поляне.',
        engineerSkill: 'Разведана соседняя клетка',
        hermitGuard: 'Отшельник встал на защиту поляны',
        moved: '{hero} перемещается по лесу.',
        scrollCleared: 'Свиток снимает задержку. {hero} может ходить.',
        rested: '{hero} отдохнул и снова готов к следующему ходу.',
        dropped: 'Груз оставлен на клетке. Герой может исследовать лес.',
        turnNext: 'Ход отряда «{name}».'
      },
      bullets: {
        pigAvoidedT: 'Свинка обошла ловушку!', pigAvoidedD: 'Сработала особая способность — задержки нет, можно спокойно играть дальше.',
        pitT: 'Ваш герой ({hero}) попал в яму!', trapT: 'Ваш герой ({hero}) попал в ловушку!',
        trapD: 'Фигурка задержана и не сможет пойти дальше, пока не освободится.',
        scrollFreeT: 'Освободиться сразу (свиток)', scrollFreeD: 'Если у героя есть личный свиток спасения — нажмите «Применить свиток», и он сможет ходить сразу.',
        restFreeT: 'Выбраться без свитка', restFreeD: 'В следующий ход нажмите «Отдохнуть» или пока походите другим героем отряда.',
        delayT: 'Ваш герой ({hero}) задержан на поляне!', delayD: 'Преграда не даёт идти дальше — герою нужно передохнуть или снять задержку.',
        retreatT: 'Преграда отбросила героя назад!', retreatD: '{hero} отступил на предыдущую клетку.',
        pathFreeT: 'Путь теперь свободен', pathFreeD: 'В следующий раз по этой поляне можно пройти без боя и задержек.',
        treasureT: 'Найдены кристаллы ({v} шт.)!', treasureD: 'Можно забрать 1 кристалл в руки или оставить весь запас на поляне.',
        deliverT: 'Доставка в лагерь', deliverD: 'Очко начисляется, когда герой принесёт кристалл по открытым полянам домой.',
        cargoLimitT: 'Ограничение с грузом', cargoLimitD: 'С грузом в руках герой не открывает новые клетки — ходит только по открытым.',
        heartT: 'Найдено Сердце Леса!', heartD: 'Уникальный артефакт. Его можно взять в руки или оставить на поляне.',
        heartDeliverD: 'Принесите Сердце Леса в свой лагерь, чтобы добавить кристалл в счёт отряда.',
        herbsT: 'Найдены мешочки с травами ({v} шт.)!', herbsD: 'Возьмите один мешочек или оставьте запас на поляне.',
        herbsCampT: 'Свиток спасения для лагеря', herbsCampD: 'Доставленный в лагерь мешочек добавляет +1 свиток спасения.',
        scrollsT: 'Свитки спасения (+{v}) добавлены в лагерь!', scrollsD: 'Герои автоматически берут свиток при выходе из лагеря.',
        scrollUseT: 'Как применить', scrollUseD: 'Свиток мгновенно освобождает героя из ямы, болота или ловушки.',
        allyT: 'Новый союзник: {role}!', allyD: 'Союзник сразу присоединился к вашему отряду на этой поляне.',
        allySkillT: 'Способность союзника',
        homeT: 'Мгновенный возврат в лагерь!', homeD: 'Лес перенёс героя прямо домой.',
        homeLootT: 'Добыча зачислена', homeLootD: 'Если герой нёс кристалл или мешочек, они автоматически сданы в лагерь.',
        portalT: 'Тайный переход!', portalD: 'В следующий ход можно перенестись на любую другую открытую клетку такого же типа.',
        jumpT: 'Дальний рывок!', jumpD: 'Отсюда в следующий ход можно пройти сразу на 2 клетки по прямой или диагонали на открытый тайл.',
        scoutT: 'Разведка чащи!', scoutD: 'Лес автоматически открыл соседние поляны (до {v} шт.) со всеми находками и союзниками.',
        safeT: 'Безопасная стоянка', safeD: 'На этой клетке отряды не могут атаковать друг друга и стрелять.',
        shoutT: 'Крикните «Кар!»', shoutD: 'Весёлая встреча с воронами. Герой спокойно остаётся на поляне.',
        neutralT: 'Спокойная лесная поляна', neutralD: 'Преград нет — в следующий ход можно безопасно продолжить путь.',
        rangerTipT: 'Совет бывалого следопыта'
      },
      atlasJokes: {
        trap: 'Правило №1: первой в подозрительную яму всегда отправляйте Свинку — у неё встроенный иммунитет и отсутствие страха.',
        delay: 'Если герой застрял в болоте — не паникуйте. Скажите, что он просто медитирует и копит мудрость.',
        retreat: 'Зверь на поляне кусается только один раз — потом ему становится неловко, и он уходит.',
        treasure: 'Кристалл в руках делает героя богатым, но медленным — и удивительно привлекательным для чужого Лучника.',
        special_treasure: 'Сердце Леса светится так ярко, что его видно даже из лагеря соперников. Бегите зигзагами!',
        source: 'Травы и свитки — как зонтик: пока несёшь с собой, ямы почему-то не попадаются.',
        ally: 'Новый союзник ест за троих, зато работает бесплатно и никогда не просит прибавку.',
        home: 'Лесной телепорт в лагерь — единственный бесплатный трансфер в этой чаще.',
        portal: 'Портал переносит быстро, но страховка на потерянные шапки не распространяется.',
        shout: 'Кто крикнет «Кар!» тише всех — тот сам виноват, если вороны на него обидятся.',
        neutral: 'Подозрительно спокойная поляна. Наслаждайтесь — за следующим поворотом наверняка яма!'
      },
      atlasTips: [
        '🐷 Золотое правило разведки: в любую подозрительную яму первой пускайте Свинку — она всё равно не расстроится.',
        '🏹 Лучник с пустыми руками опасен. Лучник с пустыми руками и прицелом на соперника с кристаллом — бесценен.',
        '⚙️ Инженер открывает вторую клетку с шансом 1 к 3. Остальные 2 раза он просто делает очень умный вид.',
        '💎 Нашёл кристалл — не хвастайся на всю комнату, пока не донёс его до лагеря!',
        '🕳️ Попал в яму? Скажи соперникам, что это не ловушка, а твоя личная стратегическая засада.',
        '🐦 Увидел карточку с воронами — кричи «Кар!» громче всех. Соседи удивятся, зато по правилам.',
        '🌿 Мешочек с травами выглядит скромно, но один свиток спасения экономит целый ход и килограмм нервов.',
        '🪶 Ворон-проводник умеет перелетать через клетку, но отказывается носить чемоданы с кристаллами.',
        '🧙 Лесной отшельник — главный дипломат: рядом с ним даже самые грозные отряды вежливо пьют чай.',
        '🍄 Лесовичок никогда не дерётся — он за мир, труд и переноску чужих забытых кристаллов.',
        '🏕️ Не жадничай на открытой поляне: иногда оставить кристалл и разведать дальше умнее, чем тащить один камень.',
        '🐗 Лесной кабан грозный только при первом знакомстве — второй раз он уже делает вид, что вас не замечает.',
        '✨ Сердце Леса сияет красиво, но бежать с ним домой лучше быстро и не оглядываясь.',
        '🗺️ Чем больше лес (300 тайлов), тем выше шанс, что чайник успеет закипеть дважды, пока вы дойдёте до центра.'
      ],
      dice: {
        modalTitle: '🎲 Бросок кубика d6 (настольные правила)',
        clickTitle: 'Нажмите на кубик, чтобы бросить',
        rollBtn: '🎲 Бросить кубик d6',
        idle: 'Нажмите на кубик или кнопку — 1–3 зелёные (успех), 4–6 красные (не сработало / конец хода).',
        rolling: 'Кубик катится...',
        history: 'Последние броски:',
        modes: {
          any: { label: '🎲 Свободный бросок', ok: 'Выпало {r} — Удача (1–3)! Способность сработала / ход сохранён.', fail: 'Выпало {r} — 4–6: способность не сработала / после свитка ход завершается.' },
          engineer: { label: '⚙️ Инженер', ok: 'Выпало {r} (1–3) — Инженер открывает 1 соседнюю закрытую карточку!', fail: 'Выпало {r} (4–6) — Не сработало, карточка остаётся закрытой.' },
          pig: { label: '🐷 Свинка', ok: 'Выпало {r} (1–3) — Свинка ловко прошла ловушку без задержки!', fail: 'Выпало {r} (4–6) — Ловушка сработала, Свинка задерживается.' },
          archer: { label: '🏹 Лучник', ok: 'Выпало {r} (1–3) — Точный выстрел! Соперник отступает в лагерь, груз падает.', fail: 'Выпало {r} (4–6) — Промах! Соперник остался на месте.' },
          scroll: { label: '📜 Свиток', ok: 'Выпало {r} (1–3) — Эффект свитка сработал, оставшееся действие сохраняется!', fail: 'Выпало {r} (4–6) — Эффект сработал, но герой завершает ход. Свиток сброшен.' }
        }
      },
      tv: {
        rulesHeader: 'Муталесье · Правила и Атлас',
        rulesBack: '◀ Вернуться в игру',
        exitTitle: 'Выйти из Муталесья?',
        exitDesc: 'Текущие партии автоматически сохраняются на устройстве.',
        exitStay: 'Остаться', exitLeave: 'Выйти',
        hNavScroll: 'Навигация / прокрутка', hOpen: 'Открыть', hBackGame: 'Вернуться в игру',
        hChooseBtn: 'Выбор кнопки', hConfirm: 'Подтвердить', hCloseWin: 'Закрыть окно',
        hChoose: 'Выбор', hPress: 'Нажать', hExit: 'Выход',
        hCursor: 'Курсор по лесу', hOkCell: 'OK на клетку', hMoveInspect: 'Ход / Осмотр',
        hOkHero: 'OK на своего героя', hHeroMenu: 'Сменить героя и Меню', hLeftPanel: 'Панель слева',
        hHeroBtn: 'Выбор героя / кнопки', hApply: 'Применить', hBackMap: 'Вернуться на карту', hBackKey: '◀ Назад'
      }
    },

    en: {
      code: 'en', locale: 'en-US', label: 'EN', name: 'English',
      brand: 'Game Table', atlas: 'Atlas', rules: 'Rules', diceBtn: 'd6 Die', fullScreen: 'Fullscreen', exitFullScreen: 'Exit Fullscreen',
      eyebrow: 'Tabletop Adventure', title: 'Mutalesye',
      tagline: 'Lead your squad into the enchanted forest, uncover trails and clearings. The squad that brings the most crystals back to camp wins.',
      localInfo: '2–8 players · Shared screen',
      continueTitle: 'Continue Game', allSaves: 'All Saves', newGame: 'New Match',
      sessionName: 'Match Name', players: 'Players', forestSize: 'Forest Size', tiles: 'tiles',
      startBtn: 'Start Game', playerNames: 'Player Names', saves: 'Saves', forestAtlas: 'Forest Atlas',
      menu: 'Menu', moreTip: '🎲 Another Tip', close: 'Close', back: 'Back', save: 'Save', delete: 'Delete', open: 'Open', ok: 'Got it',
      squadN: 'Squad {n}', playerN: 'Player {n}', roundN: 'Round {n}', finalRound: 'Final Round',
      finishedLabel: 'Finished', turnOf: '{name}’s turn', openedNow: 'Open now',
      playersCount: '{n} players', campOf: 'Camp · {name}', closedTile: 'Hidden Tile', openTile: 'Revealed Tile',
      newDiscovery: 'New Discovery', atlasCounter: 'Forest Atlas · {n} / {total}', detailedRules: 'Detailed Rules ↗',
      prev: 'Previous', next: 'Next', toBoard: 'To Board', nextPlayer: 'Next Player', chooseLoot: 'Choose Loot',
      winnersBtn: 'Match Results', normalMove: 'Back to Move', useScroll: 'Use Scroll', rest: 'Rest',
      inspect: 'Inspect', showCamp: 'Show Camp',
      herbBag: 'Herb Pouch', forestHeart: 'Heart of the Forest', crystalsN: '{n} cryst.', crystal1: '1 crystal', crystal2: '2 crystals', scrollWord: 'Scroll', none: 'none',
      stDelayed: '🕳️ Delayed', stHerb: '🌿 Herb Pouch', stCrystal: '💎 Carrying Crystal', stCamp: '🏕️ In Camp', stForest: '🌲 In Forest',
      srDelayed: 'Delayed', srCargo: 'Carrying loot', srCamp: 'In camp', srForest: 'In forest',
      skillTriggeredTitle: '{role} · Ability Triggered!',
      deliveredTitle: 'Loot Delivered to Camp!',
      delayedBannerTitle: '{hero} delayed: “{card}”',
      delayedBannerSub: 'Use a personal rescue scroll or rest on the next turn.',
      hintFinished: 'Match finished.',
      hintInspect: 'Select a revealed clearing to inspect.',
      hintShoot: 'Choose a target tile to shoot.',
      hintDelayed: 'Hero is delayed. Rest, use a scroll, or pick another hero.',
      hintCargo: 'Carry loot across revealed clearings back to your camp flag.',
      hintDefault: 'Golden markers show available moves.',
      hintClosedInspect: 'This tile is still hidden. An unburdened hero can reveal it by stepping in.',
      hintPickHighlighted: 'Select one of the highlighted tiles next to your hero.',
      hintNoStorage: ' Browser storage is unavailable.',
      unsavedConfirm: 'Could not save this match on your device. Leave and lose recent progress?',
      saveUnavailable: 'This save is no longer available.',
      recPoint: 'Turn Snapshot', recLegacy: 'Pre-update Match', recLive: 'Autosave',
      findMatch: 'Find Match', findPlaceholder: 'Name, player, or date',
      noMatches: 'No matches found. Try another name or date.',
      noSavesYet: 'Your matches and saved turns will appear here.',
      delConfirmTitle: 'Delete save?', delBlocked: 'Browser refused to delete this save.',
      saveMoveTitle: 'Save This Turn', saveNameLabel: 'Save Name',
      saveCopyNote: 'Date and time will be added. Future turns continue separately from this snapshot.',
      saveCopyBtn: 'Save Snapshot', saveCopyDone: 'Turn saved.', saveCopyErr: 'Could not save snapshot. Check free storage.',
      fullScreenTitle: 'Fullscreen', fullScreenHint: 'Maximize your browser window on TV or press F11.',
      partyMenuTitle: 'Match Menu', partyMenuMeta: '{name} · Round {round} · {open} of {total} tiles revealed.',
      audioToggle: 'Nature Music & SFX: {state}', on: 'On', off: 'Off',
      mySaves: 'My Saves', rulesAndControls: 'Rules & Controls ↗', cardCatalog: 'Card Catalog ↗',
      toMainMenu: 'Main Menu', backToForest: 'Back to Forest',
      scoresTitle: 'Squad Scores', scoresLead: 'The squad that delivers the most crystals to camp wins.',
      scoresLegacy: 'Legacy match rules. Target: {target} pts.',
      campStats: 'Crystals in camp: {score}. Rescue scrolls: {scrolls}.',
      tvHubTitle: 'Hero & Quick Menu', tvHubActions: '⚡ Hero Actions (shoot / scroll / rest / inspect)',
      tvHubCamera: '🗺️ Full Map / Focus Hero', tvHubMenu: '⚙️ Match Menu & Audio', tvHubBack: 'Back to Map',
      victory: 'Victory!', draw: 'Draw!', passTitle: 'Skip Turn?', passDesc: 'The turn will pass to the next squad.', passBtn: 'Skip Turn',
      takeLootTitle: 'Pick Up Loot?', takeLootDesc: '{hero} can carry one item. With empty hands, heroes can uncover hidden clearings.',
      takeCrystal: 'Take Crystal', takeHerb: 'Take Herb Pouch', takeHeart: 'Take Forest Heart', leaveLoot: 'Leave on Clearing',
      heroActionsTitle: 'Hero Actions', heroCargoLine: 'Cargo: {cargo} · Personal Scroll: {scroll} / 1 · Camp Scrolls: {campScrolls}',
      actEquipScroll: 'Take Scroll from Camp', actUseScroll: 'Use Rescue Scroll', actShoot: 'Shoot Arrow',
      actDrop: 'Drop Cargo', actTake: 'Pick Up Loot', actPass: 'Skip Turn', actInspect: 'Inspect Terrain',
      boardAria: 'Forest map. Drag or use arrow keys. Press Enter to choose a tile.',
      boardCanMove: 'Reachable.',
      roles: { pig: 'Piglet', archer: 'Archer', engineer: 'Engineer', woodsman: 'Woodsman', raven: 'Guide Raven', hermit: 'Forest Hermit' },
      skillNames: { pig: 'Trap Runner', archer: 'Ranged Shot', engineer: 'Scouting', raven: 'Winged Leap', woodsman: 'Porter', hermit: 'Peace Aura' },
      skillBadges: { pig: '🛡️ Traps', archer: '🏹 Shoot!', engineer: '⚙️ Scout', raven: '🪶 Fly', woodsman: '🌿 Carry', hermit: '✨ Shield' },
      heroRules: {
        pig: 'Passes pits, rope traps, and winch wells without delay. Rests normally on other hazards.',
        archer: 'Unburdened outside camp, may shoot across 1 tile in a straight or diagonal line instead of moving, sending rivals back to camp.',
        engineer: 'When uncovering a new tile, has a 1-in-3 chance to automatically reveal one extra adjacent hidden tile.',
        raven: 'Without cargo, can fly across 1 tile onto an open clearing.',
        woodsman: 'Carries one item per trip (crystal or herb pouch) and does not initiate melee combat.',
        hermit: 'Protects everyone on their tile from shots and combat. Cannot attack or carry cargo.'
      },
      eng: {
        start: 'Pick a hero and an adjacent tile.',
        pushedBack: 'Rivals retreated to their camps.',
        archerShot: 'Archer fired across a tile.',
        archerSkill: 'Shot forced rivals off the tile',
        herbsFound: 'Herb pouches discovered on the clearing.',
        scrollsAdded: 'Squad rescue scrolls: {n}.',
        allyJoined: 'New ally joined your squad: {role}.',
        scouted: 'Adjacent tiles revealed: {n}.',
        woodsmanTake: 'Woodsman picked up {load} to deliver home',
        tookHerb: 'Hero carries a herb pouch. Deliver it to camp for +1 rescue scroll.',
        tookHeart: 'Hero carries the Heart of the Forest toward camp.',
        tookCrystal: 'Hero carries a crystal. Return safely to camp.',
        leftLoot: 'Loot left on the clearing. Hands remain free.',
        deliveredHerb: 'Herb pouch delivered! Camp gained +1 rescue scroll.',
        deliveredCrystal: 'Crystal delivered to camp: +{n}.',
        finalRoundEvent: 'Final round! Every squad gets an equal last turn.',
        tookScroll: '{hero} takes a rescue scroll for the journey.',
        ravenSkill: 'Raven flew across a tile to the clearing',
        hermitProtected: 'Hermit protected the clearing. Squads met peacefully',
        inCamp: '{hero} is in camp.',
        openedNew: 'New tile uncovered.',
        pigSkill: 'Piglet passed the trap without delay',
        needsRest: 'Hero is delayed and needs one turn to recover.',
        retreated: 'Hero retreated to the previous tile. The path is now clear.',
        returnedHome: 'The forest whisked the hero back to camp.',
        lootPrompt: 'Pick up one item or leave the finds on the clearing.',
        engineerSkill: 'Scouted an adjacent tile',
        hermitGuard: 'Hermit now shields this clearing',
        moved: '{hero} moves through the forest.',
        scrollCleared: 'Scroll cleared the delay! {hero} may move right away.',
        rested: '{hero} rested and is ready for the next turn.',
        dropped: 'Cargo dropped on the clearing. Hero can explore freely.',
        turnNext: 'Turn: {name}.'
      },
      bullets: {
        pigAvoidedT: 'Piglet dodged the trap!', pigAvoidedD: 'Special ability triggered — no delay, keep exploring freely.',
        pitT: 'Your hero ({hero}) fell into a pit!', trapT: 'Your hero ({hero}) hit a trap!',
        trapD: 'The figure is delayed and cannot move until freed.',
        scrollFreeT: 'Break free now (Scroll)', scrollFreeD: 'If the hero holds a personal rescue scroll, press “Use Scroll” to act immediately.',
        restFreeT: 'Escape without a scroll', restFreeD: 'Press “Rest” on your next turn, or move another hero in your squad.',
        delayT: 'Your hero ({hero}) is delayed!', delayD: 'This obstacle slows the hero down — rest or spend a scroll.',
        retreatT: 'Obstacle pushed your hero back!', retreatD: '{hero} stepped back to the previous clearing.',
        pathFreeT: 'Path is now clear', pathFreeD: 'Next time any hero can cross here without combat or delay.',
        treasureT: 'Crystals found ({v})!', treasureD: 'Pick up 1 crystal or leave the stash on the clearing.',
        deliverT: 'Deliver to camp', deliverD: 'Points count only when a hero brings the crystal home across open tiles.',
        cargoLimitT: 'Cargo rule', cargoLimitD: 'While carrying cargo, heroes only walk on revealed tiles.',
        heartT: 'Heart of the Forest found!', heartD: 'Unique relic! Carry it home or leave it on the clearing.',
        heartDeliverD: 'Bring the Heart of the Forest to camp to add a crystal to your squad score.',
        herbsT: 'Herb pouches found ({v})!', herbsD: 'Pick up one pouch or leave the rest on the clearing.',
        herbsCampT: 'Camp rescue scroll', herbsCampD: 'Delivering a herb pouch to camp grants +1 rescue scroll.',
        scrollsT: 'Rescue scrolls (+{v}) added to camp!', scrollsD: 'Heroes automatically take a scroll when leaving camp.',
        scrollUseT: 'How to use', scrollUseD: 'A scroll instantly frees a hero from pits, bogs, or traps.',
        allyT: 'New Ally: {role}!', allyD: 'This companion joined your squad right on this clearing.',
        allySkillT: 'Ally Ability',
        homeT: 'Instant Return to Camp!', homeD: 'The forest magically carried the hero straight home.',
        homeLootT: 'Loot banked', homeLootD: 'Any crystal or herb pouch carried is automatically delivered.',
        portalT: 'Secret Passage!', portalD: 'Next turn you can teleport to any other revealed tile of the same type.',
        jumpT: 'Long Leap!', jumpD: 'Next turn you may leap 2 tiles straight or diagonally onto an open tile.',
        scoutT: 'Forest Scouting!', scoutD: 'The forest revealed up to {v} adjacent hidden tiles with all loot and allies.',
        safeT: 'Safe Haven', safeD: 'Squads cannot attack or shoot at each other on this tile.',
        shoutT: 'Shout “Caw!”', shoutD: 'Playful encounter with crows. Hero stays safely on the clearing.',
        neutralT: 'Peaceful Clearing', neutralD: 'No hazards — safe ground for your next move.',
        rangerTipT: 'Veteran Scout’s Tip'
      },
      atlasJokes: {
        trap: 'Rule #1: Always send Piglet into suspicious pits first—built-in immunity and zero fear.',
        delay: 'Stuck in a bog? Don’t panic. Just tell rivals your hero is meditating.',
        retreat: 'Forest beasts only bite once—after that they get shy and leave the trail clear.',
        treasure: 'A crystal makes you rich, slow, and irresistibly shiny to enemy Archers.',
        special_treasure: 'The Heart of the Forest glows so bright rivals spot it from camp. Run in zigzags!',
        source: 'Scrolls are like umbrellas: carry one and you’ll mysteriously stop stepping in pits.',
        ally: 'A new ally eats for three, works for free, and never asks for a raise.',
        home: 'Magical return to camp—the only free shuttle service in this forest.',
        portal: 'Portals are fast, though lost hats are not covered by woodland insurance.',
        shout: 'Whoever shouts “Caw!” quietest risks offending the local crow council.',
        neutral: 'Suspiciously peaceful clearing. Enjoy it—a pit is surely around the corner!'
      },
      atlasTips: [
        '🐷 Golden rule of scouting: always send Piglet into suspicious traps first—she never minds.',
        '🏹 An empty-handed Archer is dangerous. An Archer aiming at a crystal carrier is priceless.',
        '⚙️ Engineer reveals an extra tile 1 in 3 times. The other 2 times he just looks very wise.',
        '💎 Found a crystal? Don’t celebrate out loud until you reach your camp flag!',
        '🕳️ Fell into a pit? Tell everyone it’s not a trap, it’s your tactical ambush.',
        '🐦 Uncovered Crows? Shout “Caw!” loudest at the table—neighbors will wonder, rules demand it.',
        '🌿 Herb pouches look humble, yet one rescue scroll saves a whole turn and your nerves.',
        '🪶 Guide Raven leaps across clearings effortlessly—just don’t ask him to haul luggage.',
        '🧙 Forest Hermit is the ultimate diplomat: even fierce rivals sip tea peacefully beside him.',
        '🍄 Woodsman never fights—he’s all about peace, hard work, and hauling forgotten crystals.',
        '🏕️ Don’t be greedy: leaving a crystal behind to scout deeper is often smarter.',
        '🐗 The Wild Boar only charges on the first meeting—next time he pretends not to see you.',
        '✨ Heart of the Forest shines bright, so sprint home without looking back!',
        '🗺️ On a 300-tile forest, the kettle can boil twice before you reach the center.'
      ],
      dice: {
        modalTitle: '🎲 Roll d6 Die (Tabletop Rules)',
        clickTitle: 'Click the die to roll',
        rollBtn: '🎲 Roll d6 Die',
        idle: 'Tap the die or button — 1–3 green (success), 4–6 red (fail / turn ends after scroll).',
        rolling: 'Rolling the die...',
        history: 'Recent rolls:',
        modes: {
          any: { label: '🎲 Free Roll', ok: 'Rolled {r} — Success (1–3)! Ability triggers / turn continues.', fail: 'Rolled {r} — 4–6: ability failed / turn ends after scroll.' },
          engineer: { label: '⚙️ Engineer', ok: 'Rolled {r} (1–3) — Engineer reveals 1 adjacent hidden card!', fail: 'Rolled {r} (4–6) — No luck, the card stays hidden.' },
          pig: { label: '🐷 Piglet', ok: 'Rolled {r} (1–3) — Piglet dodges the trap with no delay!', fail: 'Rolled {r} (4–6) — Trap triggered, Piglet is delayed.' },
          archer: { label: '🏹 Archer', ok: 'Rolled {r} (1–3) — Direct hit! Rival retreats to camp and drops cargo.', fail: 'Rolled {r} (4–6) — Miss! Rival stays put.' },
          scroll: { label: '📜 Scroll', ok: 'Rolled {r} (1–3) — Scroll triggers and your remaining action is kept!', fail: 'Rolled {r} (4–6) — Scroll triggers, but your turn ends. Scroll discarded.' }
        }
      },
      tv: {
        rulesHeader: 'Mutalesye · Rules & Atlas', rulesBack: '◀ Back to Game',
        exitTitle: 'Exit Mutalesye?', exitDesc: 'Your active matches are saved automatically on this device.',
        exitStay: 'Stay', exitLeave: 'Exit',
        hNavScroll: 'Navigate / Scroll', hOpen: 'Open', hBackGame: 'Back to Game',
        hChooseBtn: 'Select Button', hConfirm: 'Confirm', hCloseWin: 'Close Window',
        hChoose: 'Select', hPress: 'Press', hExit: 'Exit',
        hCursor: 'Move Cursor', hOkCell: 'OK on Tile', hMoveInspect: 'Move / Inspect',
        hOkHero: 'OK on Hero', hHeroMenu: 'Switch Hero & Menu', hLeftPanel: 'Hero Rail',
        hHeroBtn: 'Select Hero / Action', hApply: 'Apply', hBackMap: 'Back to Map', hBackKey: '◀ Back'
      }
    },

    es: {
      code: 'es', locale: 'es-ES', label: 'ES', name: 'Español',
      brand: 'Mesa de Juego', atlas: 'Atlas', rules: 'Reglas', diceBtn: 'Dado d6', fullScreen: 'Pantalla completa', exitFullScreen: 'Salir de pantalla completa',
      eyebrow: 'Aventura de Mesa', title: 'Mutalesye',
      tagline: 'Guía a tu escuadrón por el bosque místico, descubre senderos y claros. Gana quien lleve más cristales a su campamento.',
      localInfo: '2–8 jugadores · Pantalla compartida',
      continueTitle: 'Continuar partida', allSaves: 'Todas las partidas', newGame: 'Nueva partida',
      sessionName: 'Nombre de la partida', players: 'Jugadores', forestSize: 'Tamaño del bosque', tiles: 'losetas',
      startBtn: 'Comenzar', playerNames: 'Nombres', saves: 'Guardados', forestAtlas: 'Atlas del bosque',
      menu: 'Menú', moreTip: '🎲 Otro consejo', close: 'Cerrar', back: 'Atrás', save: 'Guardar', delete: 'Eliminar', open: 'Abrir', ok: 'Entendido',
      squadN: 'Escuadrón {n}', playerN: 'Jugador {n}', roundN: 'Ronda {n}', finalRound: 'Última ronda',
      finishedLabel: 'Terminada', turnOf: 'Turno de {name}', openedNow: 'Abierta ahora',
      playersCount: '{n} jug.', campOf: 'Campamento · {name}', closedTile: 'Loseta oculta', openTile: 'Loseta descubierta',
      newDiscovery: 'Nuevo descubrimiento', atlasCounter: 'Atlas del bosque · {n} / {total}', detailedRules: 'Reglas detalladas ↗',
      prev: 'Anterior', next: 'Siguiente', toBoard: 'Al tablero', nextPlayer: 'Siguiente jugador', chooseLoot: 'Elegir botín',
      winnersBtn: 'Resultados', normalMove: 'Volver al movimiento', useScroll: 'Usar pergamino', rest: 'Descansar',
      inspect: 'Inspeccionar', showCamp: 'Ver campamento',
      herbBag: 'Bolsita de hierbas', forestHeart: 'Corazón del Bosque', crystalsN: '{n} crist.', crystal1: '1 cristal', crystal2: '2 cristales', scrollWord: 'Pergamino', none: 'ninguno',
      stDelayed: '🕳️ Retrasado', stHerb: '🌿 Bolsita', stCrystal: '💎 Lleva cristal', stCamp: '🏕️ En campamento', stForest: '🌲 En el bosque',
      srDelayed: 'Retrasado', srCargo: 'Lleva carga', srCamp: 'En campamento', srForest: 'En el bosque',
      skillTriggeredTitle: '{role} · ¡Habilidad activada!',
      deliveredTitle: '¡Botín entregado al campamento!',
      delayedBannerTitle: '{hero} retrasado: «{card}»',
      delayedBannerSub: 'Usa un pergamino de rescate o descansa en el próximo turno.',
      hintFinished: 'Partida finalizada.',
      hintInspect: 'Elige un claro descubierto para inspeccionar.',
      hintShoot: 'Elige un objetivo para disparar.',
      hintDelayed: 'El héroe está retrasado. Descansa, usa pergamino o elige otro héroe.',
      hintCargo: 'Lleva el botín por claros abiertos hasta la bandera de tu campamento.',
      hintDefault: 'Las marcas doradas indican los movimientos disponibles.',
      hintClosedInspect: 'Esta loseta sigue oculta. Un héroe sin carga puede descubrirla.',
      hintPickHighlighted: 'Elige una de las casillas resaltadas junto al héroe.',
      hintNoStorage: ' Guardado no disponible en este navegador.',
      unsavedConfirm: 'No se pudo guardar la partida. ¿Salir y perder los últimos cambios?',
      saveUnavailable: 'Esta partida guardada ya no está disponible.',
      recPoint: 'Copia de turno', recLegacy: 'Partida anterior', recLive: 'Autoguardado',
      findMatch: 'Buscar partida', findPlaceholder: 'Nombre, jugador o fecha',
      noMatches: 'No se encontraron partidas.',
      noSavesYet: 'Aquí aparecerán tus partidas y turnos guardados.',
      delConfirmTitle: '¿Eliminar partida?', delBlocked: 'El navegador no permitió eliminar la partida.',
      saveMoveTitle: 'Guardar este turno', saveNameLabel: 'Nombre del guardado',
      saveCopyNote: 'Se añadirá fecha y hora. Los turnos siguientes continuarán aparte de esta copia.',
      saveCopyBtn: 'Guardar copia', saveCopyDone: 'Turno guardado.', saveCopyErr: 'No se pudo guardar la copia.',
      fullScreenTitle: 'Pantalla completa', fullScreenHint: 'Maximiza la ventana del navegador o pulsa F11.',
      partyMenuTitle: 'Menú de partida', partyMenuMeta: '{name} · Ronda {round} · {open} de {total} losetas abiertas.',
      audioToggle: 'Música y sonidos: {state}', on: 'Sí', off: 'No',
      mySaves: 'Mis guardados', rulesAndControls: 'Reglas y controles ↗', cardCatalog: 'Catálogo de cartas ↗',
      toMainMenu: 'Menú principal', backToForest: 'Volver al bosque',
      scoresTitle: 'Puntuación', scoresLead: 'Gana el escuadrón con más cristales en su campamento.',
      scoresLegacy: 'Reglas clásicas. Meta: {target} pts.',
      campStats: 'Cristales en campamento: {score}. Pergaminos: {scrolls}.',
      tvHubTitle: 'Héroes y Menú', tvHubActions: '⚡ Acciones del héroe (disparo / pergamino / descanso)',
      tvHubCamera: '🗺️ Mapa completo / Enfocar héroe', tvHubMenu: '⚙️ Menú y sonido', tvHubBack: 'Volver al mapa',
      victory: '¡Victoria!', draw: '¡Empate!', passTitle: '¿Pasar turno?', passDesc: 'El turno pasará al siguiente escuadrón.', passBtn: 'Pasar',
      takeLootTitle: '¿Recoger hallazgo?', takeLootDesc: '{hero} puede llevar un objeto. Con manos libres puedes explorar nuevas casillas.',
      takeCrystal: 'Tomar cristal', takeHerb: 'Tomar bolsita', takeHeart: 'Tomar Corazón', leaveLoot: 'Dejar en el claro',
      heroActionsTitle: 'Acciones del héroe', heroCargoLine: 'Carga: {cargo} · Pergamino propio: {scroll} / 1 · En campamento: {campScrolls}',
      actEquipScroll: 'Tomar pergamino del campamento', actUseScroll: 'Usar pergamino', actShoot: 'Disparar',
      actDrop: 'Soltar carga', actTake: 'Recoger botín', actPass: 'Pasar turno', actInspect: 'Inspeccionar',
      boardAria: 'Mapa del bosque. Arrastra o usa flechas. Enter selecciona.',
      boardCanMove: 'Disponible.',
      roles: { pig: 'Cerdito', archer: 'Arquero', engineer: 'Ingeniero', woodsman: 'Duende del Bosque', raven: 'Cuervo Guía', hermit: 'Ermitaño' },
      skillNames: { pig: 'Evasión de trampas', archer: 'Disparo', engineer: 'Exploración', raven: 'Vuelo', woodsman: 'Portador', hermit: 'Escudo de paz' },
      skillBadges: { pig: '🛡️ Trampas', archer: '🏹 ¡Disparo!', engineer: '⚙️ Explorar', raven: '🪶 Volar', woodsman: '🌿 Carga', hermit: '✨ Escudo' },
      heroRules: {
        pig: 'Cruza fosos, trampas de cuerda y pozos con torno sin retraso.',
        archer: 'Sin carga y fuera del campamento puede disparar a 2 casillas en línea recta o diagonal.',
        engineer: 'Al descubrir una casilla nueva tiene 1 entre 3 de abrir otra vecina oculta.',
        raven: 'Sin carga puede volar sobre una casilla hasta un claro abierto.',
        woodsman: 'Transporta un objeto por viaje y no ataca cuerpo a cuerpo.',
        hermit: 'Protege a todos en su casilla de disparos y combate. No lleva carga.'
      },
      eng: {
        start: 'Elige un héroe y una casilla vecina.', pushedBack: 'Los rivales volvieron a sus campamentos.',
        archerShot: 'El Arquero disparó a distancia.', archerSkill: 'El disparo hizo retroceder a los rivales',
        herbsFound: 'Bolsitas de hierbas halladas.', scrollsAdded: 'Pergaminos en reserva: {n}.',
        allyJoined: 'Nuevo aliado en tu escuadrón: {role}.', scouted: 'Casillas vecinas reveladas: {n}.',
        woodsmanTake: 'El Duende recogió {load}', tookHerb: 'Lleva bolsita de hierbas (+1 pergamino al llegar al campamento).',
        tookHeart: 'Lleva el Corazón del Bosque hacia el campamento.', tookCrystal: 'Cristal recogido. Vuelve a tu campamento.',
        leftLoot: 'Botín dejado en el claro.', deliveredHerb: '¡Bolsita entregada! +1 pergamino en campamento.',
        deliveredCrystal: 'Cristal entregado: +{n}.', finalRoundEvent: '¡Última ronda para todos!',
        tookScroll: '{hero} toma un pergamino de rescate.', ravenSkill: 'El Cuervo voló sobre una casilla',
        hermitProtected: 'El Ermitaño protegió el claro sin combate', inCamp: '{hero} está en el campamento.',
        openedNew: 'Nueva casilla abierta.', pigSkill: 'El Cerdito esquivó la trampa sin retraso',
        needsRest: 'El héroe necesita un turno para recuperarse.', retreated: 'El héroe retrocedió. Ahora el paso está libre.',
        returnedHome: 'El bosque devolvió al héroe al campamento.', lootPrompt: 'Recoge un objeto o déjalo en el claro.',
        engineerSkill: 'Casilla vecina explorada', hermitGuard: 'El Ermitaño protege este claro',
        moved: '{hero} avanza por el bosque.', scrollCleared: 'El pergamino quitó el retraso. {hero} puede moverse.',
        rested: '{hero} descansó y está listo.', dropped: 'Carga dejada en el suelo.', turnNext: 'Turno de «{name}».'
      },
      bullets: {
        pigAvoidedT: '¡El Cerdito esquivó la trampa!', pigAvoidedD: 'Habilidad activada: sin retraso.',
        pitT: '¡{hero} cayó en un foso!', trapT: '¡{hero} cayó en una trampa!', trapD: 'La figura queda retenida hasta liberarse.',
        scrollFreeT: 'Liberarse ahora (Pergamino)', scrollFreeD: 'Pulsa «Usar pergamino» para seguir jugando sin perder el turno.',
        restFreeT: 'Salir sin pergamino', restFreeD: 'Pulsa «Descansar» en el próximo turno o mueve otro héroe.',
        delayT: '¡{hero} quedó retrasado!', delayD: 'El obstáculo detiene al héroe: descansa o usa pergamino.',
        retreatT: '¡El obstáculo te hizo retroceder!', retreatD: '{hero} volvió a la casilla anterior.',
        pathFreeT: 'Camino despejado', pathFreeD: 'La próxima vez podrás cruzar sin peligro.',
        treasureT: '¡Cristales encontrados ({v})!', treasureD: 'Toma 1 cristal o deja el resto en el claro.',
        deliverT: 'Entrega al campamento', deliverD: 'Suma puntos al llevar el cristal a tu campamento por claros abiertos.',
        cargoLimitT: 'Regla de carga', cargoLimitD: 'Con carga solo puedes caminar por losetas abiertas.',
        heartT: '¡Corazón del Bosque hallado!', heartD: 'Reliquia única. Llévalo a casa o déjalo en el claro.',
        heartDeliverD: 'Llévalo a tu campamento para sumar un cristal.',
        herbsT: '¡Bolsitas de hierbas ({v})!', herbsD: 'Toma una bolsita o deja el resto.',
        herbsCampT: 'Pergamino para el campamento', herbsCampD: 'Entregar una bolsita suma +1 pergamino de rescate.',
        scrollsT: '¡Pergaminos (+{v}) al campamento!', scrollsD: 'Los héroes toman uno al salir del campamento.',
        scrollUseT: 'Cómo usarlo', scrollUseD: 'Libera al instante de fosos, pantanos o trampas.',
        allyT: '¡Nuevo aliado: {role}!', allyD: 'Se unió de inmediato a tu escuadrón.', allySkillT: 'Habilidad del aliado',
        homeT: '¡Regreso instantáneo!', homeD: 'El bosque te transportó directo a tu campamento.',
        homeLootT: 'Botín guardado', homeLootD: 'Cualquier carga se entrega automáticamente.',
        portalT: '¡Pasaje secreto!', portalD: 'En el próximo turno puedes saltar a otra casilla abierta igual.',
        jumpT: '¡Salto largo!', jumpD: 'Permite avanzar 2 casillas en línea recta o diagonal a un claro abierto.',
        scoutT: '¡Exploración del bosque!', scoutD: 'Revela automáticamente hasta {v} casillas vecinas ocultas.',
        safeT: 'Refugio seguro', safeD: 'Aquí nadie puede atacar ni disparar.',
        shoutT: '¡Grita «¡Crá!»!', shoutD: 'Encuentro divertido con cuervos. Sin peligro.',
        neutralT: 'Claro tranquilo', neutralD: 'Sin obstáculos — sigue tu camino con calma.',
        rangerTipT: 'Consejo del explorador'
      },
      atlasJokes: {
        trap: 'Regla n.º 1: envía siempre primero al Cerdito a los fosos sospechosos.',
        delay: '¿Atascado en el pantano? Di que tu héroe está meditando.',
        retreat: 'Las bestias solo muerden una vez; luego les da vergüenza y se van.',
        treasure: 'Un cristal te hace rico, lento y muy atractivo para el Arquero rival.',
        special_treasure: 'El Corazón del Bosque brilla tanto que lo ven desde el otro campamento. ¡Corre en zigzag!',
        source: 'Los pergaminos son como un paraguas: si llevas uno, no aparecen fosos.',
        ally: 'El nuevo aliado come por tres, pero trabaja gratis.',
        home: 'Teletransporte al campamento: el único taxi gratis del bosque.',
        portal: 'El portal es rápido, pero no cubre sombreros perdidos.',
        shout: 'Quien grite «¡Crá!» más bajo enfada al consejo de cuervos.',
        neutral: 'Claro sospechosamente tranquilo… ¡seguro que el foso está al lado!'
      },
      atlasTips: [
        '🐷 Regla de oro: manda siempre primero al Cerdito a las trampas.',
        '🏹 Un Arquero sin carga mirando a un rival con cristal vale oro.',
        '⚙️ El Ingeniero abre una segunda loseta 1 de cada 3 veces; las otras 2 finge pensar.',
        '💎 ¡No presumas del cristal hasta llevarlo al campamento!',
        '🕳️ ¿Caíste en un foso? Di que es una emboscada táctica.',
        '🐦 ¿Salieron cuervos? ¡Grita «¡Crá!» bien fuerte por las reglas!',
        '🌿 Una bolsita de hierbas ahorra un turno entero y muchos nervios.',
        '🪶 El Cuervo Guía vuela sobre losetas, pero se niega a cargar maletas.',
        '🧙 El Ermitaño es diplomático: a su lado hasta los rivales toman té.',
        '🍄 El Duende nunca pelea: prefiere recoger cristales olvidados.',
        '🏕️ A veces dejar un cristal y explorar más lejos es la jugada maestra.',
        '🐗 El Jabalí solo asusta la primera vez.',
        '✨ El Corazón del Bosque brilla mucho: ¡corre sin mirar atrás!',
        '🗺️ En un bosque de 300 losetas da tiempo a preparar café dos veces.'
      ],
      dice: {
        modalTitle: '🎲 Tirar dado d6 (versión física)', clickTitle: 'Toca el dado para tirar', rollBtn: '🎲 Tirar dado d6',
        idle: 'Toca el dado o el botón: 1–3 verde (éxito), 4–6 rojo (fallo / fin de turno tras pergamino).',
        rolling: 'Rodando el dado...', history: 'Últimas tiradas:',
        modes: {
          any: { label: '🎲 Tirada libre', ok: 'Salió {r} — ¡Éxito (1–3)! Habilidad activada / turno conservado.', fail: 'Salió {r} — 4–6: no funcionó / tras pergamino termina el turno.' },
          engineer: { label: '⚙️ Ingeniero', ok: 'Salió {r} (1–3) — ¡El Ingeniero abre 1 carta oculta vecina!', fail: 'Salió {r} (4–6) — No funcionó, la carta sigue oculta.' },
          pig: { label: '🐷 Cerdito', ok: 'Salió {r} (1–3) — ¡El Cerdito supera la trampa sin retraso!', fail: 'Salió {r} (4–6) — La trampa frena al Cerdito.' },
          archer: { label: '🏹 Arquero', ok: 'Salió {r} (1–3) — ¡Impacto! El rival vuelve al campamento y suelta su carga.', fail: 'Salió {r} (4–6) — ¡Fallo! El rival sigue en su sitio.' },
          scroll: { label: '📜 Pergamino', ok: 'Salió {r} (1–3) — ¡Efecto activo y conservas tu acción restante!', fail: 'Salió {r} (4–6) — Efecto activo, pero termina tu turno. Pergamino descartado.' }
        }
      },
      tv: {
        rulesHeader: 'Mutalesye · Reglas y Atlas', rulesBack: '◀ Volver al juego',
        exitTitle: '¿Salir de Mutalesye?', exitDesc: 'Las partidas se guardan automáticamente.',
        exitStay: 'Quedarse', exitLeave: 'Salir',
        hNavScroll: 'Navegar / Desplazar', hOpen: 'Abrir', hBackGame: 'Volver al juego',
        hChooseBtn: 'Elegir botón', hConfirm: 'Confirmar', hCloseWin: 'Cerrar',
        hChoose: 'Elegir', hPress: 'Pulsar', hExit: 'Salir',
        hCursor: 'Mover cursor', hOkCell: 'OK en casilla', hMoveInspect: 'Mover / Ver',
        hOkHero: 'OK en héroe', hHeroMenu: 'Cambiar héroe y Menú', hLeftPanel: 'Panel izquierdo',
        hHeroBtn: 'Elegir héroe / botón', hApply: 'Aplicar', hBackMap: 'Volver al mapa', hBackKey: '◀ Atrás'
      }
    },

    de: {
      code: 'de', locale: 'de-DE', label: 'DE', name: 'Deutsch',
      brand: 'Spieltisch', atlas: 'Atlas', rules: 'Regeln', diceBtn: 'W6-Würfel', fullScreen: 'Vollbild', exitFullScreen: 'Vollbild beenden',
      eyebrow: 'Brettspiel-Abenteuer', title: 'Mutalesye',
      tagline: 'Führe deinen Trupp in den Zauberwald, entdecke Pfade und Lichtungen. Es gewinnt der Trupp mit den meisten Kristallen im Lager.',
      localInfo: '2–8 Spieler · Ein Bildschirm',
      continueTitle: 'Weiterspielen', allSaves: 'Alle Spielstände', newGame: 'Neue Partie',
      sessionName: 'Partiename', players: 'Spieler', forestSize: 'Waldgröße', tiles: 'Felder',
      startBtn: 'Spiel starten', playerNames: 'Spielernamen', saves: 'Spielstände', forestAtlas: 'Waldatlas',
      menu: 'Menü', moreTip: '🎲 Noch ein Tipp', close: 'Schließen', back: 'Zurück', save: 'Speichern', delete: 'Löschen', open: 'Öffnen', ok: 'Verstanden',
      squadN: 'Trupp {n}', playerN: 'Spieler {n}', roundN: 'Runde {n}', finalRound: 'Letzte Runde',
      finishedLabel: 'Beendet', turnOf: '{name} ist dran', openedNow: 'Aktiv',
      playersCount: '{n} Sp.', campOf: 'Lager · {name}', closedTile: 'Verdecktes Feld', openTile: 'Offenes Feld',
      newDiscovery: 'Neue Entdeckung', atlasCounter: 'Waldatlas · {n} / {total}', detailedRules: 'Detailregeln ↗',
      prev: 'Zurück', next: 'Weiter', toBoard: 'Zum Feld', nextPlayer: 'Nächster Spieler', chooseLoot: 'Beute wählen',
      winnersBtn: 'Ergebnis', normalMove: 'Zum Zug', useScroll: 'Schriftrolle nutzen', rest: 'Ausruhen',
      inspect: 'Prüfen', showCamp: 'Lager zeigen',
      herbBag: 'Kräuterbeutel', forestHeart: 'Herz des Waldes', crystalsN: '{n} Krist.', crystal1: '1 Kristall', crystal2: '2 Kristalle', scrollWord: 'Rolle', none: 'keine',
      stDelayed: '🕳️ Verzögert', stHerb: '🌿 Beutel', stCrystal: '💎 Trägt Kristall', stCamp: '🏕️ Im Lager', stForest: '🌲 Im Wald',
      srDelayed: 'Verzögert', srCargo: 'Trägt Beute', srCamp: 'Im Lager', srForest: 'Im Wald',
      skillTriggeredTitle: '{role} · Fähigkeit ausgelöst!',
      deliveredTitle: 'Beute ins Lager gebracht!',
      delayedBannerTitle: '{hero} aufgehalten: „{card}“',
      delayedBannerSub: 'Nutze eine Rettungsrolle oder ruhe im nächsten Zug aus.',
      hintFinished: 'Partie beendet.', hintInspect: 'Wähle eine offene Lichtung zum Prüfen.',
      hintShoot: 'Wähle ein Ziel für den Schuss.', hintDelayed: 'Held pausiert. Ausruhen, Rolle nutzen oder anderen Helden wählen.',
      hintCargo: 'Bringe die Beute über offene Felder zu deiner Lagerflagge.', hintDefault: 'Goldene Marken zeigen mögliche Züge.',
      hintClosedInspect: 'Verdecktes Feld. Ein Held ohne Gepäck kann es aufdecken.', hintPickHighlighted: 'Wähle ein markiertes Feld neben dem Helden.',
      hintNoStorage: ' Speichern im Browser nicht verfügbar.',
      unsavedConfirm: 'Partie konnte nicht gespeichert werden. Trotzdem verlassen?', saveUnavailable: 'Spielstand nicht mehr verfügbar.',
      recPoint: 'Schnappschuss', recLegacy: 'Alte Partie', recLive: 'Autosave',
      findMatch: 'Partie suchen', findPlaceholder: 'Name, Spieler oder Datum',
      noMatches: 'Keine Partien gefunden.', noSavesYet: 'Hier erscheinen deine gespeicherten Partien.',
      delConfirmTitle: 'Spielstand löschen?', delBlocked: 'Löschen vom Browser blockiert.',
      saveMoveTitle: 'Zug speichern', saveNameLabel: 'Name des Spielstands',
      saveCopyNote: 'Datum und Uhrzeit werden ergänzt. Spätere Züge laufen getrennt weiter.',
      saveCopyBtn: 'Kopie speichern', saveCopyDone: 'Zug gespeichert.', saveCopyErr: 'Speichern fehlgeschlagen.',
      fullScreenTitle: 'Vollbild', fullScreenHint: 'Fenster maximieren oder F11 drücken.',
      partyMenuTitle: 'Spielmenü', partyMenuMeta: '{name} · Runde {round} · {open} von {total} Feldern offen.',
      audioToggle: 'Naturmusik & Effekte: {state}', on: 'An', off: 'Aus',
      mySaves: 'Meine Spielstände', rulesAndControls: 'Regeln & Steuerung ↗', cardCatalog: 'Kartenkatalog ↗',
      toMainMenu: 'Hauptmenü', backToForest: 'Zurück in den Wald',
      scoresTitle: 'Punktestand', scoresLead: 'Es gewinnt der Trupp mit den meisten Kristallen im Lager.',
      scoresLegacy: 'Klassik-Regeln. Ziel: {target} Pkt.', campStats: 'Kristalle im Lager: {score}. Schriftrollen: {scrolls}.',
      tvHubTitle: 'Helden & Menü', tvHubActions: '⚡ Heldenaktionen (Schuss / Rolle / Rast)',
      tvHubCamera: '🗺️ Ganze Karte / Zum Helden', tvHubMenu: '⚙️ Spielmenü & Ton', tvHubBack: 'Zur Karte',
      victory: 'Sieg!', draw: 'Unentschieden!', passTitle: 'Zug passen?', passDesc: 'Der nächste Trupp ist am Zug.', passBtn: 'Passen',
      takeLootTitle: 'Fund aufnehmen?', takeLootDesc: '{hero} kann 1 Gegenstand tragen. Mit freien Händen deckst du neue Felder auf.',
      takeCrystal: 'Kristall nehmen', takeHerb: 'Beutel nehmen', takeHeart: 'Waldherz nehmen', leaveLoot: 'Liegen lassen',
      heroActionsTitle: 'Heldenaktionen', heroCargoLine: 'Gepäck: {cargo} · Eigene Rolle: {scroll} / 1 · Im Lager: {campScrolls}',
      actEquipScroll: 'Rolle im Lager nehmen', actUseScroll: 'Schriftrolle nutzen', actShoot: 'Schießen',
      actDrop: 'Gepäck ablegen', actTake: 'Fund aufnehmen', actPass: 'Zug passen', actInspect: 'Gelände prüfen',
      boardAria: 'Waldkarte. Ziehen oder Pfeiltasten nutzen. Enter bestätigt.', boardCanMove: 'Erreichbar.',
      roles: { pig: 'Schweinchen', archer: 'Bogenschütze', engineer: 'Ingenieur', woodsman: 'Waldschrat', raven: 'Führerrabe', hermit: 'Walderemit' },
      skillNames: { pig: 'Fallenläufer', archer: 'Fernschuss', engineer: 'Erkundung', raven: 'Flugsprung', woodsman: 'Träger', hermit: 'Friedensschutz' },
      skillBadges: { pig: '🛡️ Fallen', archer: '🏹 Schuss!', engineer: '⚙️ Spähen', raven: '🪶 Flug', woodsman: '🌿 Beute', hermit: '✨ Schild' },
      heroRules: {
        pig: 'Passiert Gruben, Seilfallen und Windenbrunnen ohne Verzögerung.',
        archer: 'Ohne Gepäck außerhalb des Lagers schießt er über 1 Feld hinweg und vertreibt Rivalen.',
        engineer: 'Deckt beim Erkunden mit 1:3-Chance sofort ein weiteres verdecktes Nachbarfeld auf.',
        raven: 'Fliegt ohne Gepäck über 1 Feld auf eine offene Lichtung.',
        woodsman: 'Trägt 1 Gegenstand pro Weg und greift im Nahkampf nicht an.',
        hermit: 'Schützt alle auf seinem Feld vor Kampf und Schüssen. Trägt keine Beute.'
      },
      eng: {
        start: 'Wähle einen Helden und ein Nachbarfeld.', pushedBack: 'Rivalen zogen sich in ihre Lager zurück.',
        archerShot: 'Bogenschütze schoss über ein Feld.', archerSkill: 'Schuss vertrieb Rivalen vom Feld',
        herbsFound: 'Kräuterbeutel entdeckt.', scrollsAdded: 'Rettungsrollen im Lager: {n}.',
        allyJoined: 'Neuer Verbündeter: {role}.', scouted: 'Nachbarfelder aufgedeckt: {n}.',
        woodsmanTake: 'Waldschrat nahm {load} auf', tookHerb: 'Held trägt Kräuterbeutel (+1 Rolle im Lager).',
        tookHeart: 'Held trägt das Herz des Waldes zum Lager.', tookCrystal: 'Kristall aufgenommen. Zurück ins Lager!',
        leftLoot: 'Funde liegen gelassen.', deliveredHerb: 'Beutel geliefert! +1 Rettungsrolle.',
        deliveredCrystal: 'Beute im Lager: +{n}.', finalRoundEvent: 'Letzte Runde für alle!',
        tookScroll: '{hero} nimmt eine Rettungsrolle mit.', ravenSkill: 'Rabe flog über ein Feld',
        hermitProtected: 'Eremit schützte die Lichtung', inCamp: '{hero} ist im Lager.',
        openedNew: 'Neues Feld aufgedeckt.', pigSkill: 'Schweinchen umging die Falle',
        needsRest: 'Held muss einen Zug aussetzen.', retreated: 'Held wich zurück. Weg ist nun frei.',
        returnedHome: 'Der Wald brachte den Helden heim.', lootPrompt: 'Nimm 1 Gegenstand oder lass ihn liegen.',
        engineerSkill: 'Nachbarfeld ausgespäht', hermitGuard: 'Eremit beschützt dieses Feld',
        moved: '{hero} zieht weiter.', scrollCleared: 'Rolle hebt Pause auf! {hero} kann ziehen.',
        rested: '{hero} ruhte aus und ist bereit.', dropped: 'Gepäck abgelegt.', turnNext: 'Am Zug: {name}.'
      },
      bullets: {
        pigAvoidedT: 'Schweinchen umging die Falle!', pigAvoidedD: 'Sonderfähigkeit aktiv — keine Verzögerung.',
        pitT: '{hero} fiel in eine Grube!', trapT: '{hero} tappte in eine Falle!', trapD: 'Der Held ist aufgehalten, bis er sich befreit.',
        scrollFreeT: 'Sofort befreien (Rolle)', scrollFreeD: 'Mit persönlicher Schriftrolle sofort weiterziehen.',
        restFreeT: 'Ohne Rolle befreien', restFreeD: 'Im nächsten Zug „Ausruhen“ wählen oder anderen Helden ziehen.',
        delayT: '{hero} wurde aufgehalten!', delayD: 'Hindernis bremst den Helden — ruhen oder Rolle nutzen.',
        retreatT: 'Hindernis drängt Helden zurück!', retreatD: '{hero} wich auf das vorige Feld zurück.',
        pathFreeT: 'Weg ist jetzt frei', pathFreeD: 'Ab sofort frei passierbar.',
        treasureT: 'Kristalle gefunden ({v})!', treasureD: 'Nimm 1 Kristall oder lass den Vorrat liegen.',
        deliverT: 'Ins Lager bringen', deliverD: 'Punkte zählen erst bei Rückkehr ins Lager.',
        cargoLimitT: 'Gepäckregel', cargoLimitD: 'Mit Beute nur über offene Felder gehen.',
        heartT: 'Herz des Waldes gefunden!', heartD: 'Einzigartiges Artefakt!', heartDeliverD: 'Bring es ins Lager für einen Kristallpunkt.',
        herbsT: 'Kräuterbeutel gefunden ({v})!', herbsD: 'Einen Beutel mitnehmen oder liegen lassen.',
        herbsCampT: 'Rettungsrolle fürs Lager', herbsCampD: 'Jeder gelieferte Beutel gibt +1 Schriftrolle.',
        scrollsT: 'Schriftrollen (+{v}) fürs Lager!', scrollsD: 'Helden nehmen automatisch eine Rolle beim Aufbruch.',
        scrollUseT: 'Anwendung', scrollUseD: 'Befreit sofort aus Gruben, Sümpfen und Fallen.',
        allyT: 'Neuer Gefährte: {role}!', allyD: 'Schließt sich sofort deinem Trupp an.', allySkillT: 'Fähigkeit',
        homeT: 'Sofort zurück ins Lager!', homeD: 'Der Wald trägt den Helden heim.',
        homeLootT: 'Beute gesichert', homeLootD: 'Getragene Beute wird automatisch gezählt.',
        portalT: 'Geheimgang!', portalD: 'Im nächsten Zug zu einem anderen offenen Ausgang springen.',
        jumpT: 'Weitsprung!', jumpD: 'Im nächsten Zug 2 Felder gerade oder diagonal auf ein offenes Feld.',
        scoutT: 'Walderkundung!', scoutD: 'Deckt automatisch bis zu {v} verdeckte Nachbarfelder auf.',
        safeT: 'Sicherer Schutz', safeD: 'Hier sind Kampf und Schüsse verboten.',
        shoutT: 'Ruf „Krah!“', shoutD: 'Lustige Begegnung mit Krähen — keine Gefahr.',
        neutralT: 'Ruhige Lichtung', neutralD: 'Keine Hindernisse — sicherer Weg.',
        rangerTipT: 'Waldläufer-Tipp'
      },
      atlasJokes: {
        trap: 'Regel Nr. 1: Immer das Schweinchen zuerst in verdächtige Gruben schicken!',
        delay: 'Im Sumpf stecken geblieben? Sag einfach, dein Held meditiert.',
        retreat: 'Waldbestien beißen nur einmal — danach sind sie schüchtern.',
        treasure: 'Ein Kristall macht reich, langsam und sehr verlockend für fremde Schützen.',
        special_treasure: 'Das Waldherz leuchtet kilometerweit — lauf im Zickzack!',
        source: 'Schriftrollen sind wie Regenschirme: hast du eine dabei, kommt keine Grube.',
        ally: 'Isst für drei, arbeitet gratis.', home: 'Der einzige kostenlose Heim-Shuttle im Wald.',
        portal: 'Schnell unterwegs, aber keine Haftung für verlorene Hüte.',
        shout: 'Wer am leisesten „Krah!“ ruft, verärgert die Krähen.',
        neutral: 'Verdächtig ruhig hier — gleich um die Ecke wartet bestimmt eine Grube!'
      },
      atlasTips: [
        '🐷 Goldene Regel: Schick in verdächtige Fallen immer zuerst das Schweinchen.',
        '🏹 Ein freier Bogenschütze mit Blick auf einen Kristallträger ist unbezahlbar.',
        '⚙️ Der Ingenieur späht 1 von 3 Mal ein Extra-Feld — sonst guckt er sehr klug.',
        '💎 Erst jubeln, wenn der Kristall wirklich im Lager liegt!',
        '🕳️ In die Grube gefallen? Nenn es einfach taktischen Hinterhalt.',
        '🐦 Krähen entdeckt? Laut „Krah!“ rufen — das steht in den Regeln!',
        '🌿 Ein Kräuterbeutel spart einen ganzen Zug und viele Nerven.',
        '🪶 Der Führerrabe fliegt weit, trägt aber keine Koffer.',
        '🧙 Neben dem Eremiten trinken selbst Rivalen friedlich Tee.',
        '🍄 Der Waldschrat kämpft nie — er sammelt lieber vergessene Schätze.',
        '🏕️ Manchmal lohnt es sich, erst weiter zu erkunden statt sofort zu tragen.',
        '🐗 Das Wildschwein erschreckt dich nur beim ersten Mal.',
        '✨ Das Herz des Waldes strahlt hell — lauf schnell nach Hause!',
        '🗺️ Bei 300 Feldern kocht der Tee zweimal, bis ihr die Mitte erreicht.'
      ],
      dice: {
        modalTitle: '🎲 W6-Würfel (Brettspiel-Regeln)', clickTitle: 'Auf den Würfel tippen', rollBtn: '🎲 W6 würfeln',
        idle: 'Würfel oder Button drücken — 1–3 grün (Erfolg), 4–6 rot (Fehlschlag / Zugende nach Rolle).',
        rolling: 'Würfel rollt...', history: 'Letzte Würfe:',
        modes: {
          any: { label: '🎲 Freier Wurf', ok: 'Gewürfelt: {r} — Erfolg (1–3)! Fähigkeit aktiv / Zug bleibt.', fail: 'Gewürfelt: {r} — 4–6: fehlgeschlagen / Zug endet nach Rolle.' },
          engineer: { label: '⚙️ Ingenieur', ok: 'Gewürfelt: {r} (1–3) — Ingenieur deckt 1 verdecktes Nachbarfeld auf!', fail: 'Gewürfelt: {r} (4–6) — Kein Erfolg, Feld bleibt verdeckt.' },
          pig: { label: '🐷 Schweinchen', ok: 'Gewürfelt: {r} (1–3) — Schweinchen passiert die Falle ohne Pause!', fail: 'Gewürfelt: {r} (4–6) — Falle schnappt zu, Verzögerung.' },
          archer: { label: '🏹 Bogenschütze', ok: 'Gewürfelt: {r} (1–3) — Treffer! Rivale flieht ins Lager, Beute fällt.', fail: 'Gewürfelt: {r} (4–6) — Daneben! Rivale bleibt stehen.' },
          scroll: { label: '📜 Schriftrolle', ok: 'Gewürfelt: {r} (1–3) — Effekt aktiv, restliche Aktion bleibt erhalten!', fail: 'Gewürfelt: {r} (4–6) — Effekt aktiv, aber der Zug endet. Rolle weg.' }
        }
      },
      tv: {
        rulesHeader: 'Mutalesye · Regeln & Atlas', rulesBack: '◀ Zurück zum Spiel',
        exitTitle: 'Mutalesye beenden?', exitDesc: 'Laufende Partien werden automatisch gespeichert.',
        exitStay: 'Bleiben', exitLeave: 'Beenden',
        hNavScroll: 'Navigieren / Scrollen', hOpen: 'Öffnen', hBackGame: 'Zurück',
        hChooseBtn: 'Auswählen', hConfirm: 'Bestätigen', hCloseWin: 'Schließen',
        hChoose: 'Wählen', hPress: 'Drücken', hExit: 'Beenden',
        hCursor: 'Cursor bewegen', hOkCell: 'OK auf Feld', hMoveInspect: 'Ziehen / Prüfen',
        hOkHero: 'OK auf Held', hHeroMenu: 'Held & Menü', hLeftPanel: 'Heldenleiste',
        hHeroBtn: 'Held / Aktion wählen', hApply: 'Anwenden', hBackMap: 'Zur Karte', hBackKey: '◀ Zurück'
      }
    },

    fr: {
      code: 'fr', locale: 'fr-FR', label: 'FR', name: 'Français',
      brand: 'Table de Jeu', atlas: 'Atlas', rules: 'Règles', diceBtn: 'Dé d6', fullScreen: 'Plein écran', exitFullScreen: 'Quitter plein écran',
      eyebrow: 'Aventure de Plateau', title: 'Mutalesye',
      tagline: 'Menez votre équipe dans la forêt mystique, révélez sentiers et clairières. L’équipe qui rapporte le plus de cristaux au camp gagne.',
      localInfo: '2–8 joueurs · Écran partagé',
      continueTitle: 'Continuer', allSaves: 'Toutes les sauvegardes', newGame: 'Nouvelle partie',
      sessionName: 'Nom de la partie', players: 'Joueurs', forestSize: 'Taille de la forêt', tiles: 'tuiles',
      startBtn: 'Lancer la partie', playerNames: 'Noms des joueurs', saves: 'Sauvegardes', forestAtlas: 'Atlas de la forêt',
      menu: 'Menu', moreTip: '🎲 Autre conseil', close: 'Fermer', back: 'Retour', save: 'Enregistrer', delete: 'Supprimer', open: 'Ouvrir', ok: 'Compris',
      squadN: 'Équipe {n}', playerN: 'Joueur {n}', roundN: 'Tour {n}', finalRound: 'Dernier tour',
      finishedLabel: 'Terminée', turnOf: 'Tour de {name}', openedNow: 'Ouverte',
      playersCount: '{n} jou.', campOf: 'Camp · {name}', closedTile: 'Tuile cachée', openTile: 'Tuile révélée',
      newDiscovery: 'Nouvelle découverte', atlasCounter: 'Atlas · {n} / {total}', detailedRules: 'Règles détaillées ↗',
      prev: 'Précédent', next: 'Suivant', toBoard: 'Au plateau', nextPlayer: 'Joueur suivant', chooseLoot: 'Choisir butin',
      winnersBtn: 'Résultats', normalMove: 'Retour au déplacement', useScroll: 'Utiliser parchemin', rest: 'Se reposer',
      inspect: 'Inspecter', showCamp: 'Voir le camp',
      herbBag: 'Bourse d’herbes', forestHeart: 'Cœur de la Forêt', crystalsN: '{n} crist.', crystal1: '1 cristal', crystal2: '2 cristaux', scrollWord: 'Parchemin', none: 'aucun',
      stDelayed: '🕳️ Retardé', stHerb: '🌿 Bourse', stCrystal: '💎 Porte cristal', stCamp: '🏕️ Au camp', stForest: '🌲 En forêt',
      srDelayed: 'Retardé', srCargo: 'Porte un butin', srCamp: 'Au camp', srForest: 'En forêt',
      skillTriggeredTitle: '{role} · Capacité déclenchée !', deliveredTitle: 'Butin livré au camp !',
      delayedBannerTitle: '{hero} retardé : « {card} »', delayedBannerSub: 'Utilisez un parchemin ou reposez-vous au tour suivant.',
      hintFinished: 'Partie terminée.', hintInspect: 'Choisissez une clairière ouverte à inspecter.',
      hintShoot: 'Choisissez une cible pour tirer.', hintDelayed: 'Héros retardé. Reposez-vous, utilisez un parchemin ou changez de héros.',
      hintCargo: 'Rapportez le butin par les clairières ouvertes jusqu’à votre camp.', hintDefault: 'Les repères dorés indiquent les coups possibles.',
      hintClosedInspect: 'Tuile cachée. Un héros sans charge peut la révéler.', hintPickHighlighted: 'Choisissez une case surlignée.',
      hintNoStorage: ' Sauvegarde indisponible.', unsavedConfirm: 'Sauvegarde impossible. Quitter et perdre la progression ?',
      saveUnavailable: 'Sauvegarde introuvable.', recPoint: 'Capture', recLegacy: 'Ancienne partie', recLive: 'Auto-sauvegarde',
      findMatch: 'Chercher', findPlaceholder: 'Nom, joueur ou date', noMatches: 'Aucune partie trouvée.', noSavesYet: 'Vos parties apparaîtront ici.',
      delConfirmTitle: 'Supprimer ?', delBlocked: 'Suppression refusée.', saveMoveTitle: 'Sauvegarder ce tour', saveNameLabel: 'Nom',
      saveCopyNote: 'Date et heure ajoutées. La partie continue séparément.', saveCopyBtn: 'Enregistrer', saveCopyDone: 'Tour sauvegardé.', saveCopyErr: 'Erreur de sauvegarde.',
      fullScreenTitle: 'Plein écran', fullScreenHint: 'Agrandissez la fenêtre ou appuyez sur F11.',
      partyMenuTitle: 'Menu de partie', partyMenuMeta: '{name} · Tour {round} · {open} / {total} tuiles révélées.',
      audioToggle: 'Musique & sons : {state}', on: 'Oui', off: 'Non',
      mySaves: 'Mes sauvegardes', rulesAndControls: 'Règles & contrôles ↗', cardCatalog: 'Catalogue ↗',
      toMainMenu: 'Menu principal', backToForest: 'Retour en forêt',
      scoresTitle: 'Scores', scoresLead: 'L’équipe qui rapporte le plus de cristaux au camp gagne.',
      scoresLegacy: 'Anciennes règles. Objectif : {target} pts.', campStats: 'Cristaux au camp : {score}. Parchemins : {scrolls}.',
      tvHubTitle: 'Héros & Menu', tvHubActions: '⚡ Actions du héros', tvHubCamera: '🗺️ Carte entière / Héros', tvHubMenu: '⚙️ Menu & son', tvHubBack: 'Retour carte',
      victory: 'Victoire !', draw: 'Égalité !', passTitle: 'Passer le tour ?', passDesc: 'Le tour passe à l’équipe suivante.', passBtn: 'Passer',
      takeLootTitle: 'Prendre le butin ?', takeLootDesc: '{hero} peut porter 1 objet. Les mains libres permettent d’explorer.',
      takeCrystal: 'Prendre cristal', takeHerb: 'Prendre bourse', takeHeart: 'Prendre le Cœur', leaveLoot: 'Laisser sur place',
      heroActionsTitle: 'Actions du héros', heroCargoLine: 'Charge : {cargo} · Parchemin : {scroll} / 1 · Au camp : {campScrolls}',
      actEquipScroll: 'Prendre un parchemin', actUseScroll: 'Utiliser parchemin', actShoot: 'Tirer',
      actDrop: 'Déposer charge', actTake: 'Prendre butin', actPass: 'Passer', actInspect: 'Inspecter',
      boardAria: 'Carte de la forêt. Glissez ou utilisez les flèches.', boardCanMove: 'Accessible.',
      roles: { pig: 'Porcelet', archer: 'Archer', engineer: 'Ingénieur', woodsman: 'Lutin des Bois', raven: 'Corbeau Guide', hermit: 'Ermite' },
      skillNames: { pig: 'Passe-pièges', archer: 'Tir à distance', engineer: 'Éclaireur', raven: 'Envol', woodsman: 'Porteur', hermit: 'Aura de paix' },
      skillBadges: { pig: '🛡️ Pièges', archer: '🏹 Tir !', engineer: '⚙️ Éclaireur', raven: '🪶 Vol', woodsman: '🌿 Butin', hermit: '✨ Bouclier' },
      heroRules: {
        pig: 'Traverse fosses, pièges à corde et puits à treuil sans délai.',
        archer: 'Sans charge hors du camp, tire par-dessus 1 case en ligne ou diagonale.',
        engineer: 'En révélant une tuile, a 1 chance sur 3 d’en ouvrir une voisine.',
        raven: 'Sans charge, vole par-dessus 1 case vers une clairière ouverte.',
        woodsman: 'Transporte 1 objet par voyage et n’attaque pas au corps à corps.',
        hermit: 'Protège sa case contre tirs et combats. Ne porte pas de charge.'
      },
      eng: {
        start: 'Choisissez un héros et une case voisine.', pushedBack: 'Rivaux renvoyés à leur camp.',
        archerShot: 'L’Archer a tiré.', archerSkill: 'Le tir a repoussé les rivaux',
        herbsFound: 'Bourses d’herbes trouvées.', scrollsAdded: 'Parchemins au camp : {n}.',
        allyJoined: 'Nouvel allié : {role}.', scouted: 'Tuiles voisines révélées : {n}.',
        woodsmanTake: 'Le Lutin a pris {load}', tookHerb: 'Porte une bourse (+1 parchemin au camp).',
        tookHeart: 'Porte le Cœur de la Forêt vers le camp.', tookCrystal: 'Cristal pris. Retournez au camp.',
        leftLoot: 'Butin laissé sur place.', deliveredHerb: 'Bourse livrée ! +1 parchemin.',
        deliveredCrystal: 'Butin au camp : +{n}.', finalRoundEvent: 'Dernier tour !',
        tookScroll: '{hero} emporte un parchemin.', ravenSkill: 'Le Corbeau a survolé une case',
        hermitProtected: 'L’Ermite protège la clairière', inCamp: '{hero} est au camp.',
        openedNew: 'Nouvelle tuile révélée.', pigSkill: 'Le Porcelet a évité le piège',
        needsRest: 'Le héros doit se reposer 1 tour.', retreated: 'Héros repoussé. La voie est libre.',
        returnedHome: 'La forêt a ramené le héros au camp.', lootPrompt: 'Prenez 1 objet ou laissez-le.',
        engineerSkill: 'Tuile voisine explorée', hermitGuard: 'L’Ermite protège cette case',
        moved: '{hero} avance.', scrollCleared: 'Parchemin utilisé ! {hero} peut jouer.',
        rested: '{hero} s’est reposé.', dropped: 'Charge déposée.', turnNext: 'Tour de « {name} ».'
      },
      bullets: {
        pigAvoidedT: 'Le Porcelet évite le piège !', pigAvoidedD: 'Capacité activée — aucun retard.',
        pitT: '{hero} est tombé dans une fosse !', trapT: '{hero} est pris au piège !', trapD: 'La figurine est bloquée jusqu’à libération.',
        scrollFreeT: 'Se libérer (Parchemin)', scrollFreeD: 'Cliquez sur « Utiliser parchemin » pour jouer de suite.',
        restFreeT: 'Sans parchemin', restFreeD: 'Cliquez sur « Se reposer » au prochain tour ou jouez un autre héros.',
        delayT: '{hero} est retardé !', delayD: 'Un obstacle retient votre héros.',
        retreatT: 'Repoussé en arrière !', retreatD: '{hero} recule sur la case précédente.',
        pathFreeT: 'Voie libre', pathFreeD: 'Passage désormais sûr.',
        treasureT: 'Cristaux trouvés ({v}) !', treasureD: 'Prenez 1 cristal ou laissez la réserve.',
        deliverT: 'Livraison au camp', deliverD: 'Les points comptent une fois le cristal ramené au camp.',
        cargoLimitT: 'Règle de charge', cargoLimitD: 'Avec charge, déplacez-vous uniquement sur tuiles ouvertes.',
        heartT: 'Cœur de la Forêt trouvé !', heartD: 'Relique unique !', heartDeliverD: 'Rapportez-le au camp pour +1 cristal.',
        herbsT: 'Bourses d’herbes ({v}) !', herbsD: 'Prenez une bourse ou laissez le reste.',
        herbsCampT: 'Parchemin pour le camp', herbsCampD: 'Donne +1 parchemin de secours au camp.',
        scrollsT: 'Parchemins (+{v}) au camp !', scrollsD: 'Pris automatiquement en quittant le camp.',
        scrollUseT: 'Utilisation', scrollUseD: 'Libère instantanément des fosses et pièges.',
        allyT: 'Nouvel allié : {role} !', allyD: 'Rejoint aussitôt votre équipe.', allySkillT: 'Capacité',
        homeT: 'Retour express au camp !', homeD: 'La forêt vous ramène chez vous.',
        homeLootT: 'Butin livré', homeLootD: 'Votre charge est automatiquement validée.',
        portalT: 'Passage secret !', portalD: 'Téléportez-vous vers une autre tuile identique ouverte.',
        jumpT: 'Grand bond !', jumpD: 'Sautez de 2 cases en ligne ou diagonale sur tuile ouverte.',
        scoutT: 'Éclaireur !', scoutD: 'Révèle automatiquement jusqu’à {v} tuiles voisines.',
        safeT: 'Refuge sûr', safeD: 'Aucun combat ni tir ici.',
        shoutT: 'Criez « Croâ ! »', shoutD: 'Rencontre joyeuse avec les corneilles.',
        neutralT: 'Clairière paisible', neutralD: 'Aucun obstacle — continuez en paix.',
        rangerTipT: 'Conseil d’éclaireur'
      },
      atlasJokes: {
        trap: 'Règle n°1 : envoyez toujours le Porcelet en premier dans les fosses.',
        delay: 'Coincé dans le marais ? Dites que votre héros médite.',
        retreat: 'La bête ne mord qu’une fois, ensuite elle a honte.',
        treasure: 'Un cristal vous rend riche, lent et très tentant pour l’Archer adverse.',
        special_treasure: 'Le Cœur brille tellement qu’il faut courir en zigzag !',
        source: 'Les parchemins sont comme un parapluie : quand on en a un, il ne pleut pas.',
        ally: 'Mange pour trois, travaille gratuitement.', home: 'La seule navette gratuite de la forêt.',
        portal: 'Rapide, mais chapeaux perdus non remboursés.',
        shout: 'Ne vexez pas le conseil des corneilles : criez fort !',
        neutral: 'Trop calme pour être honnête… une fosse guette sûrement au virage !'
      },
      atlasTips: [
        '🐷 Règle d’or : envoyez toujours le Porcelet tester les pièges.',
        '🏹 Un Archer mains libres visant un porteur de cristal vaut de l’or.',
        '⚙️ L’Ingénieur révèle 1 fois sur 3 une case bonus… sinon il réfléchit très fort.',
        '💎 Ne criez pas victoire avant d’avoir ramené le cristal au camp !',
        '🕳️ Dans une fosse ? Dites que c’est une embuscade stratégique.',
        '🐦 Des corneilles ? Criez « Croâ ! » bien fort selon les règles.',
        '🌿 Une bourse d’herbes économise un tour entier.',
        '🪶 Le Corbeau survole les cases mais refuse de porter les valises.',
        '🧙 Près de l’Ermite, même les rivaux boivent le thé en paix.',
        '🍄 Le Lutin ne se bat jamais — il ramasse les cristaux oubliés.',
        '🏕️ Parfois, laisser un cristal pour explorer plus loin paie mieux.',
        '🐗 Le Sanglier ne charge qu’à la première rencontre.',
        '✨ Le Cœur de la Forêt brille : filez vite au camp !',
        '🗺️ Sur 300 tuiles, l’eau du thé bout deux fois avant le centre.'
      ],
      dice: {
        modalTitle: '🎲 Lancer le dé d6 (règles plateau)', clickTitle: 'Cliquez sur le dé', rollBtn: '🎲 Lancer le dé d6',
        idle: 'Cliquez sur le dé ou le bouton — 1–3 vert (succès), 4–6 rouge (échec / fin du tour).',
        rolling: 'Le dé roule...', history: 'Derniers lancers :',
        modes: {
          any: { label: '🎲 Lancer libre', ok: 'Résultat {r} — Succès (1–3) ! Capacité activée / tour conservé.', fail: 'Résultat {r} — 4–6 : échec / fin de tour après parchemin.' },
          engineer: { label: '⚙️ Ingénieur', ok: 'Résultat {r} (1–3) — L’Ingénieur révèle 1 carte voisine !', fail: 'Résultat {r} (4–6) — Échec, la carte reste cachée.' },
          pig: { label: '🐷 Porcelet', ok: 'Résultat {r} (1–3) — Le Porcelet évite le piège sans délai !', fail: 'Résultat {r} (4–6) — Piège déclenché, retard.' },
          archer: { label: '🏹 Archer', ok: 'Résultat {r} (1–3) — Touché ! Le rival rentre au camp et lâche son butin.', fail: 'Résultat {r} (4–6) — Manqué ! Le rival reste en place.' },
          scroll: { label: '📜 Parchemin', ok: 'Résultat {r} (1–3) — Effet actif et action restante conservée !', fail: 'Résultat {r} (4–6) — Effet actif, mais votre tour se termine.' }
        }
      },
      tv: {
        rulesHeader: 'Mutalesye · Règles & Atlas', rulesBack: '◀ Retour au jeu',
        exitTitle: 'Quitter Mutalesye ?', exitDesc: 'Vos parties sont sauvegardées automatiquement.',
        exitStay: 'Rester', exitLeave: 'Quitter',
        hNavScroll: 'Naviguer / Défiler', hOpen: 'Ouvrir', hBackGame: 'Retour',
        hChooseBtn: 'Choisir', hConfirm: 'Valider', hCloseWin: 'Fermer',
        hChoose: 'Choisir', hPress: 'Appuyer', hExit: 'Quitter',
        hCursor: 'Curseur', hOkCell: 'OK sur case', hMoveInspect: 'Jouer / Voir',
        hOkHero: 'OK sur héros', hHeroMenu: 'Héros & Menu', hLeftPanel: 'Panneau héros',
        hHeroBtn: 'Choisir héros / bouton', hApply: 'Appliquer', hBackMap: 'Retour carte', hBackKey: '◀ Retour'
      }
    },

    pt: {
      code: 'pt', locale: 'pt-BR', label: 'PT', name: 'Português',
      brand: 'Mesa de Jogo', atlas: 'Atlas', rules: 'Regras', diceBtn: 'Dado d6', fullScreen: 'Tela cheia', exitFullScreen: 'Sair da tela cheia',
      eyebrow: 'Aventura de Tabuleiro', title: 'Mutalesye',
      tagline: 'Guie sua equipe pela floresta mágica, revele trilhas e clareiras. Vence quem levar mais cristais ao acampamento.',
      localInfo: '2–8 jogadores · Mesma tela',
      continueTitle: 'Continuar jogo', allSaves: 'Todos os jogos', newGame: 'Nova partida',
      sessionName: 'Nome da partida', players: 'Jogadores', forestSize: 'Tamanho da floresta', tiles: 'peças',
      startBtn: 'Iniciar jogo', playerNames: 'Nomes', saves: 'Salvos', forestAtlas: 'Atlas da floresta',
      menu: 'Menu', moreTip: '🎲 Outra dica', close: 'Fechar', back: 'Voltar', save: 'Salvar', delete: 'Excluir', open: 'Abrir', ok: 'Entendi',
      squadN: 'Equipe {n}', playerN: 'Jogador {n}', roundN: 'Rodada {n}', finalRound: 'Rodada final',
      finishedLabel: 'Finalizada', turnOf: 'Vez de {name}', openedNow: 'Aberta agora',
      playersCount: '{n} jog.', campOf: 'Acampamento · {name}', closedTile: 'Peça oculta', openTile: 'Peça aberta',
      newDiscovery: 'Nova descoberta', atlasCounter: 'Atlas · {n} / {total}', detailedRules: 'Regras detalhadas ↗',
      prev: 'Anterior', next: 'Próximo', toBoard: 'Ao mapa', nextPlayer: 'Próximo jogador', chooseLoot: 'Escolher item',
      winnersBtn: 'Resultados', normalMove: 'Voltar ao passo', useScroll: 'Usar pergaminho', rest: 'Descansar',
      inspect: 'Inspecionar', showCamp: 'Ver acampamento',
      herbBag: 'Bolsa de ervas', forestHeart: 'Coração da Floresta', crystalsN: '{n} crist.', crystal1: '1 cristal', crystal2: '2 cristais', scrollWord: 'Pergaminho', none: 'nenhum',
      stDelayed: '🕳️ Atrasado', stHerb: '🌿 Bolsa', stCrystal: '💎 Leva cristal', stCamp: '🏕️ No acampamento', stForest: '🌲 Na floresta',
      srDelayed: 'Atrasado', srCargo: 'Carregando', srCamp: 'No acampamento', srForest: 'Na floresta',
      skillTriggeredTitle: '{role} · Habilidade ativada!', deliveredTitle: 'Carga entregue ao acampamento!',
      delayedBannerTitle: '{hero} atrasado: “{card}”', delayedBannerSub: 'Use um pergaminho de resgate ou descanse no próximo turno.',
      hintFinished: 'Partida encerrada.', hintInspect: 'Escolha uma clareira aberta para ver.',
      hintShoot: 'Escolha um alvo para atirar.', hintDelayed: 'Herói atrasado. Descanse, use pergaminho ou troque de herói.',
      hintCargo: 'Leve a carga pelas clareiras abertas até a bandeira do acampamento.', hintDefault: 'Marcas douradas mostram movimentos válidos.',
      hintClosedInspect: 'Peça oculta. Um herói sem carga pode abri-la.', hintPickHighlighted: 'Escolha uma casa destacada.',
      hintNoStorage: ' Salvamento indisponível.', unsavedConfirm: 'Não foi possível salvar. Sair e perder alterações?',
      saveUnavailable: 'Jogo salvo indisponível.', recPoint: 'Cópia', recLegacy: 'Partida antiga', recLive: 'Auto-salvamento',
      findMatch: 'Buscar', findPlaceholder: 'Nome, jogador ou data', noMatches: 'Nenhuma partida encontrada.', noSavesYet: 'Suas partidas aparecerão aqui.',
      delConfirmTitle: 'Excluir jogo salvo?', delBlocked: 'Não foi possível excluir.', saveMoveTitle: 'Salvar este turno', saveNameLabel: 'Nome',
      saveCopyNote: 'Data e hora serão incluídas.', saveCopyBtn: 'Salvar cópia', saveCopyDone: 'Turno salvo.', saveCopyErr: 'Erro ao salvar.',
      fullScreenTitle: 'Tela cheia', fullScreenHint: 'Maximize o navegador ou pressione F11.',
      partyMenuTitle: 'Menu da partida', partyMenuMeta: '{name} · Rodada {round} · {open} de {total} peças abertas.',
      audioToggle: 'Música e sons: {state}', on: 'Ligado', off: 'Desligado',
      mySaves: 'Meus salvos', rulesAndControls: 'Regras e controles ↗', cardCatalog: 'Catálogo de cartas ↗',
      toMainMenu: 'Menu principal', backToForest: 'Voltar à floresta',
      scoresTitle: 'Placar', scoresLead: 'Vence a equipe com mais cristais entregues no acampamento.',
      scoresLegacy: 'Regras antigas. Meta: {target} pts.', campStats: 'Cristais: {score}. Pergaminhos: {scrolls}.',
      tvHubTitle: 'Heróis e Menu', tvHubActions: '⚡ Ações do herói', tvHubCamera: '🗺️ Mapa inteiro / Herói', tvHubMenu: '⚙️ Menu e som', tvHubBack: 'Voltar ao mapa',
      victory: 'Vitória!', draw: 'Empate!', passTitle: 'Passar turno?', passDesc: 'A vez passa para a próxima equipe.', passBtn: 'Passar',
      takeLootTitle: 'Pegar item?', takeLootDesc: '{hero} pode carregar 1 item. Com mãos livres você abre novas peças.',
      takeCrystal: 'Pegar cristal', takeHerb: 'Pegar bolsa', takeHeart: 'Pegar Coração', leaveLoot: 'Deixar no chão',
      heroActionsTitle: 'Ações do herói', heroCargoLine: 'Carga: {cargo} · Pergaminho: {scroll} / 1 · Acampamento: {campScrolls}',
      actEquipScroll: 'Pegar pergaminho', actUseScroll: 'Usar pergaminho', actShoot: 'Atirar',
      actDrop: 'Soltar carga', actTake: 'Pegar item', actPass: 'Passar turno', actInspect: 'Inspecionar',
      boardAria: 'Mapa da floresta. Arraste ou use as setas.', boardCanMove: 'Acessível.',
      roles: { pig: 'Porquinho', archer: 'Arqueiro', engineer: 'Engenheiro', woodsman: 'Duende', raven: 'Corvo Guia', hermit: 'Ermitão' },
      skillNames: { pig: 'Passa-armadilhas', archer: 'Tiro à distância', engineer: 'Exploração', raven: 'Voo', woodsman: 'Carregador', hermit: 'Escudo de paz' },
      skillBadges: { pig: '🛡️ Armadilhas', archer: '🏹 Tiro!', engineer: '⚙️ Explorar', raven: '🪶 Voar', woodsman: '🌿 Carga', hermit: '✨ Escudo' },
      heroRules: {
        pig: 'Passa por fossos, armadilhas de corda e poços sem atraso.',
        archer: 'Sem carga fora do acampamento, pode atirar a 2 casas em linha ou diagonal.',
        engineer: 'Ao abrir uma peça nova, tem 1 em 3 de revelar outra peça vizinha.',
        raven: 'Sem carga, voa por cima de 1 casa até uma clareira aberta.',
        woodsman: 'Carrega 1 item por viagem e não inicia combate.',
        hermit: 'Protege todos em sua casa contra tiros e ataques. Não carrega itens.'
      },
      eng: {
        start: 'Escolha um herói e uma casa vizinha.', pushedBack: 'Rivais recuaram para seus acampamentos.',
        archerShot: 'O Arqueiro disparou.', archerSkill: 'O tiro afastou os rivais',
        herbsFound: 'Bolsas de ervas encontradas.', scrollsAdded: 'Pergaminhos no acampamento: {n}.',
        allyJoined: 'Novo aliado: {role}.', scouted: 'Casas vizinhas reveladas: {n}.',
        woodsmanTake: 'Duende pegou {load}', tookHerb: 'Carrega bolsa de ervas (+1 pergaminho ao entregar).',
        tookHeart: 'Carrega o Coração da Floresta.', tookCrystal: 'Cristal pego. Volte ao acampamento.',
        leftLoot: 'Itens deixados na clareira.', deliveredHerb: 'Bolsa entregue! +1 pergaminho.',
        deliveredCrystal: 'Cristal entregue: +{n}.', finalRoundEvent: 'Rodada final!',
        tookScroll: '{hero} leva um pergaminho.', ravenSkill: 'Corvo voou sobre uma casa',
        hermitProtected: 'Ermitão protegeu a clareira', inCamp: '{hero} está no acampamento.',
        openedNew: 'Nova peça aberta.', pigSkill: 'Porquinho passou sem atraso',
        needsRest: 'Herói precisa descansar 1 turno.', retreated: 'Herói recuou. Caminho livre agora.',
        returnedHome: 'A floresta devolveu o herói ao acampamento.', lootPrompt: 'Pegue 1 item ou deixe no chão.',
        engineerSkill: 'Casa vizinha revelada', hermitGuard: 'Ermitão protege esta casa',
        moved: '{hero} avança pela mata.', scrollCleared: 'Pergaminho removeu o atraso!',
        rested: '{hero} descansou e está pronto.', dropped: 'Carga deixada na casa.', turnNext: 'Vez de “{name}”.'
      },
      bullets: {
        pigAvoidedT: 'Porquinho desviou da armadilha!', pigAvoidedD: 'Habilidade ativada — sem atraso.',
        pitT: '{hero} caiu no fosso!', trapT: '{hero} caiu na armadilha!', trapD: 'A figura fica presa até se soltar.',
        scrollFreeT: 'Soltar agora (Pergaminho)', scrollFreeD: 'Use seu pergaminho para jogar imediatamente.',
        restFreeT: 'Sair sem pergaminho', restFreeD: 'Clique em “Descansar” no próximo turno ou mova outro herói.',
        delayT: '{hero} ficou atrasado!', delayD: 'Obstáculo atrasa o herói.',
        retreatT: 'Empurrado para trás!', retreatD: '{hero} voltou à casa anterior.',
        pathFreeT: 'Caminho livre', pathFreeD: 'Na próxima vez passe sem perigo.',
        treasureT: 'Cristais achados ({v})!', treasureD: 'Pegue 1 cristal ou deixe na clareira.',
        deliverT: 'Entrega no acampamento', deliverD: 'Vale pontos ao chegar em casa por peças abertas.',
        cargoLimitT: 'Regra de carga', cargoLimitD: 'Com carga, ande só por clareiras abertas.',
        heartT: 'Coração da Floresta!', heartD: 'Relíquia única!', heartDeliverD: 'Leve ao acampamento para +1 cristal.',
        herbsT: 'Bolsas de ervas ({v})!', herbsD: 'Pegue uma ou deixe o restante.',
        herbsCampT: 'Pergaminho de resgate', herbsCampD: 'Entregar dá +1 pergaminho ao acampamento.',
        scrollsT: 'Pergaminhos (+{v}) no acampamento!', scrollsD: 'Pegos ao sair do acampamento.',
        scrollUseT: 'Como usar', scrollUseD: 'Liberta na hora de fossos e armadilhas.',
        allyT: 'Novo aliado: {role}!', allyD: 'Juntou-se à sua equipe agora.', allySkillT: 'Habilidade',
        homeT: 'Retorno imediato!', homeD: 'A floresta levou o herói direto para casa.',
        homeLootT: 'Carga entregue', homeLootD: 'Sua carga foi entregue automaticamente.',
        portalT: 'Passagem secreta!', portalD: 'Teleporte para outra peça aberta do mesmo tipo.',
        jumpT: 'Salto longo!', jumpD: 'Salte 2 casas em linha ou diagonal para peça aberta.',
        scoutT: 'Exploração!', scoutD: 'Revela automaticamente até {v} casas ocultas vizinhas.',
        safeT: 'Abrigo seguro', safeD: 'Sem combates nem disparos aqui.',
        shoutT: 'Grite “Crá!”', shoutD: 'Encontro divertido com corvos.',
        neutralT: 'Clareira tranquila', neutralD: 'Sem obstáculos — siga tranquilo.',
        rangerTipT: 'Dica do explorador'
      },
      atlasJokes: {
        trap: 'Regra nº 1: mande o Porquinho primeiro em fossos suspeitos!',
        delay: 'Preso no pântano? Diga que está meditando.',
        retreat: 'A fera só morde uma vez e depois vai embora.',
        treasure: 'Um cristal deixa você rico, lento e alvo perfeito para o Arqueiro.',
        special_treasure: 'O Coração brilha demais — corra em zigue-zague!',
        source: 'Pergaminhos são como guarda-chuva: levando um, nada dá errado.',
        ally: 'Come por três, trabalha de graça.', home: 'O único transporte grátis da mata.',
        portal: 'Rápido, mas sem seguro para chapéus perdidos.',
        shout: 'Grite “Crá!” bem alto para agradar os corvos.',
        neutral: 'Calmo demais… com certeza há um fosso logo à frente!'
      },
      atlasTips: [
        '🐷 Regra de ouro: mande o Porquinho testar armadilhas primeiro.',
        '🏹 Arqueiro livre mirando um rival com cristal vale ouro.',
        '⚙️ Engenheiro revela peça extra 1 em 3 vezes.',
        '💎 Só comemore o cristal quando chegar ao acampamento!',
        '🕳️ Caiu no fosso? Chame de emboscada estratégica.',
        '🐦 Corvos na carta? Grite “Crá!” bem alto!',
        '🌿 Uma bolsa de ervas economiza um turno inteiro.',
        '🪶 O Corvo voa longe, mas recusa carregar malas.',
        '🧙 Perto do Ermitão até rivais tomam chá em paz.',
        '🍄 O Duende nunca briga — só carrega cristais esquecidos.',
        '🏕️ Às vezes explorar mais vale mais que voltar cedo.',
        '🐗 O Javali só assusta na primeira vez.',
        '✨ Corra rápido com o Coração da Floresta!',
        '🗺️ Em 300 peças dá tempo de passar dois cafés.'
      ],
      dice: {
        modalTitle: '🎲 Rolar dado d6 (versão física)', clickTitle: 'Toque no dado para rolar', rollBtn: '🎲 Rolar dado d6',
        idle: 'Toque no dado ou botão — 1–3 verde (sucesso), 4–6 vermelho (falha / fim de turno).',
        rolling: 'Rolando...', history: 'Últimas rolagens:',
        modes: {
          any: { label: '🎲 Livre', ok: 'Tirou {r} — Sucesso (1–3)! Habilidade ativa / turno mantido.', fail: 'Tirou {r} — 4–6: falhou / turno termina após pergaminho.' },
          engineer: { label: '⚙️ Engenheiro', ok: 'Tirou {r} (1–3) — Engenheiro abre 1 carta oculta vizinha!', fail: 'Tirou {r} (4–6) — Não ativou, carta segue oculta.' },
          pig: { label: '🐷 Porquinho', ok: 'Tirou {r} (1–3) — Porquinho passa sem atraso!', fail: 'Tirou {r} (4–6) — Armadilha ativou, atraso.' },
          archer: { label: '🏹 Arqueiro', ok: 'Tirou {r} (1–3) — Acertou! Rival volta ao acampamento e larga carga.', fail: 'Tirou {r} (4–6) — Errou! Rival permanece.' },
          scroll: { label: '📜 Pergaminho', ok: 'Tirou {r} (1–3) — Efeito ativo e você mantém a ação restante!', fail: 'Tirou {r} (4–6) — Efeito ativo, mas seu turno termina.' }
        }
      },
      tv: {
        rulesHeader: 'Mutalesye · Regras e Atlas', rulesBack: '◀ Voltar ao jogo',
        exitTitle: 'Sair do Mutalesye?', exitDesc: 'Partidas são salvas automaticamente.',
        exitStay: 'Ficar', exitLeave: 'Sair',
        hNavScroll: 'Navegar / Rolar', hOpen: 'Abrir', hBackGame: 'Voltar',
        hChooseBtn: 'Escolher', hConfirm: 'Confirmar', hCloseWin: 'Fechar',
        hChoose: 'Escolher', hPress: 'Pressionar', hExit: 'Sair',
        hCursor: 'Cursor', hOkCell: 'OK na casa', hMoveInspect: 'Mover / Ver',
        hOkHero: 'OK no herói', hHeroMenu: 'Heróis e Menu', hLeftPanel: 'Painel esquerdo',
        hHeroBtn: 'Escolher herói / botão', hApply: 'Aplicar', hBackMap: 'Voltar ao mapa', hBackKey: '◀ Voltar'
      }
    },

    zh: {
      code: 'zh', locale: 'zh-CN', label: '中文', name: '简体中文',
      brand: '游戏桌面', atlas: '图鉴', rules: '规则', diceBtn: 'd6 骰子', fullScreen: '全屏', exitFullScreen: '退出全屏',
      eyebrow: '奇幻森林桌游', title: '穆塔莱西耶',
      tagline: '带领小队深入神秘森林，探索小径与林间空地。将最多水晶带回营地的小队获胜。',
      localInfo: '2–8人同屏 · 轮流游玩',
      continueTitle: '继续游戏', allSaves: '全部存档', newGame: '新对局',
      sessionName: '对局名称', players: '玩家人数', forestSize: '森林规模', tiles: '地块',
      startBtn: '开始游戏', playerNames: '玩家名称', saves: '存档', forestAtlas: '森林图鉴',
      menu: '菜单', moreTip: '🎲 换一条提示', close: '关闭', back: '返回', save: '保存', delete: '删除', open: '打开', ok: '知道了',
      squadN: '小队 {n}', playerN: '玩家 {n}', roundN: '第 {n} 回合', finalRound: '最终回合',
      finishedLabel: '已结束', turnOf: '{name} 的回合', openedNow: '当前进行中',
      playersCount: '{n}人', campOf: '营地 · {name}', closedTile: '未探索地块', openTile: '已探索地块',
      newDiscovery: '新发现', atlasCounter: '森林图鉴 · {n} / {total}', detailedRules: '详细规则 ↗',
      prev: '上一张', next: '下一张', toBoard: '返回地图', nextPlayer: '下一位玩家', chooseLoot: '选择物品',
      winnersBtn: '查看战果', normalMove: '返回移动', useScroll: '使用卷轴', rest: '休整',
      inspect: '查看地块', showCamp: '定位营地',
      herbBag: '草药包', forestHeart: '森林之心', crystalsN: '{n} 水晶', crystal1: '1 颗水晶', crystal2: '2 颗水晶', scrollWord: '卷轴', none: '无',
      stDelayed: '🕳️ 受阻', stHerb: '🌿 草药包', stCrystal: '💎 携带水晶', stCamp: '🏕️ 在营地', stForest: '🌲 在森林',
      srDelayed: '受阻', srCargo: '携物', srCamp: '在营地', srForest: '在森林',
      skillTriggeredTitle: '{role} · 能力触发！', deliveredTitle: '战利品已送回营地！',
      delayedBannerTitle: '{hero} 受阻：「{card}」', delayedBannerSub: '使用个人救援卷轴或下一回合休整脱困。',
      hintFinished: '对局已结束。', hintInspect: '点击已开启的地块查看详情。',
      hintShoot: '选择射击目标。', hintDelayed: '英雄受阻：可休整、用卷轴或切换其他英雄。',
      hintCargo: '沿已开启的林间空地将战利品带回营地旗帜处。', hintDefault: '金色标记表示可前往的格子。',
      hintClosedInspect: '该地块尚未翻开，空手英雄走入即可探索。', hintPickHighlighted: '请选择英雄旁高亮的格子。',
      hintNoStorage: ' 浏览器暂不支持本地存档。', unsavedConfirm: '无法保存当前进度，确定离开吗？',
      saveUnavailable: '该存档已不可用。', recPoint: '手动快照', recLegacy: '旧版存档', recLive: '自动存档',
      findMatch: '搜索存档', findPlaceholder: '名称、玩家或日期', noMatches: '未找到匹配对局。', noSavesYet: '你的对局和存档将显示在这里。',
      delConfirmTitle: '删除此存档？', delBlocked: '浏览器阻止了删除操作。', saveMoveTitle: '保存当前回合', saveNameLabel: '存档名称',
      saveCopyNote: '将自动附加时间，后续回合不影响此备份。', saveCopyBtn: '保存快照', saveCopyDone: '已保存快照。', saveCopyErr: '保存失败，请检查空间。',
      fullScreenTitle: '全屏模式', fullScreenHint: '最大化浏览器窗口或按 F11。',
      partyMenuTitle: '对局菜单', partyMenuMeta: '{name} · 第 {round} 回合 · 已探索 {open}/{total} 地块。',
      audioToggle: '自然音乐与音效：{state}', on: '开', off: '关',
      mySaves: '我的存档', rulesAndControls: '规则与操作 ↗', cardCatalog: '117张卡牌图鉴 ↗',
      toMainMenu: '返回主菜单', backToForest: '回到森林',
      scoresTitle: '小队积分榜', scoresLead: '带回营地水晶最多的小队获胜。',
      scoresLegacy: '旧规则目标：{target} 分。', campStats: '营地水晶：{score} · 救援卷轴：{scrolls}。',
      tvHubTitle: '英雄与快捷菜单', tvHubActions: '⚡ 英雄行动（射击/卷轴/休整/查看）', tvHubCamera: '🗺️ 全图 / 聚焦英雄', tvHubMenu: '⚙️ 对局菜单与声音', tvHubBack: '返回地图',
      victory: '胜利！', draw: '平局！', passTitle: '跳过本回合？', passDesc: '回合将移交给下一支小队。', passBtn: '跳过',
      takeLootTitle: '拾取发现的物品？', takeLootDesc: '{hero} 最多携带1件物品；空手时才能翻开未探索地块。',
      takeCrystal: '拾取水晶', takeHerb: '拾取草药包', takeHeart: '拾取森林之心', leaveLoot: '留在原地',
      heroActionsTitle: '英雄行动', heroCargoLine: '携物：{cargo} · 随身卷轴：{scroll}/1 · 营地库存：{campScrolls}',
      actEquipScroll: '从营地领取卷轴', actUseScroll: '使用救援卷轴', actShoot: '远程射击',
      actDrop: '放下物品', actTake: '拾取物品', actPass: '跳过回合', actInspect: '查看地形',
      boardAria: '森林地图。拖动或使用方向键移动，回车键确认。', boardCanMove: '可前往。',
      roles: { pig: '小猪', archer: '弓箭手', engineer: '工程师', woodsman: '林间精灵', raven: '向导渡鸦', hermit: '森林隐士' },
      skillNames: { pig: '陷阱克星', archer: '隔格射击', engineer: '额外侦察', raven: '飞跃', woodsman: '搬运专家', hermit: '和平庇护' },
      skillBadges: { pig: '🛡️ 免疫陷阱', archer: '🏹 可射击!', engineer: '⚙️ 侦察', raven: '🪶 飞跃', woodsman: '🌿 搬运', hermit: '✨ 庇护' },
      heroRules: {
        pig: '无阻碍通过陷阱、绳索坑与绞盘井；其他障碍按常规休整。',
        archer: '在营地外空手时，可代替移动向直线或斜线隔一格的未受保护目标射击。',
        engineer: '翻开新地块时有 1/3 概率顺带自动翻开 1 格相邻未探索地块。',
        raven: '空手时可越过 1 格飞往已开启的空地。',
        woodsman: '每次携带 1 件物品，不会主动发起近战。',
        hermit: '保护同格所有角色免受射击与战斗，自身不攻击也不携物。'
      },
      eng: {
        start: '选择英雄并点击相邻地块。', pushedBack: '对手被迫退回各自营地。',
        archerShot: '弓箭手隔格射出一箭。', archerSkill: '精准射击击退了对手',
        herbsFound: '发现了草药包。', scrollsAdded: '营地救援卷轴库存：{n}。',
        allyJoined: '新伙伴加入小队：{role}。', scouted: '已侦察相邻地块：{n}。',
        woodsmanTake: '林间精灵拾起了 {load}', tookHerb: '携带草药包，带回营地可换取 1 张救援卷轴。',
        tookHeart: '携带森林之心，快送回营地！', tookCrystal: '拾取水晶，请带回营地计分。',
        leftLoot: '物品留在空地，英雄保持空手。', deliveredHerb: '草药包已送达，营地卷轴 +1！',
        deliveredCrystal: '水晶已送回营地：+{n}。', finalRoundEvent: '最终回合开始！',
        tookScroll: '{hero} 随身带走 1 张救援卷轴。', ravenSkill: '渡鸦飞跃一格到达空地',
        hermitProtected: '隐士庇护了空地，双方和平相遇', inCamp: '{hero} 回到营地。',
        openedNew: '翻开新地块。', pigSkill: '小猪灵巧避开了陷阱',
        needsRest: '英雄受阻，需休整一回合。', retreated: '英雄退回原格，此路现已畅通。',
        returnedHome: '森林魔法将英雄直接送回营地。', lootPrompt: '拾取1件物品或留在原地。',
        engineerSkill: '额外侦察到相邻地块', hermitGuard: '隐士正在庇护此地',
        moved: '{hero} 在林中前行。', scrollCleared: '卷轴解除受阻！{hero} 可立即行动。',
        rested: '{hero} 已休整完毕。', dropped: '物品已放下，可继续探索。', turnNext: '轮到「{name}」行动。'
      },
      bullets: {
        pigAvoidedT: '小猪轻松穿过陷阱！', pigAvoidedD: '触发专属能力，无延迟继续行动。',
        pitT: '{hero} 掉进了陷阱坑！', trapT: '{hero} 触发了陷阱！', trapD: '角色暂时受阻，解除前无法移动。',
        scrollFreeT: '用卷轴立即脱困', scrollFreeD: '点击「使用卷轴」立即解除受阻并继续行动。',
        restFreeT: '无卷轴脱困', restFreeD: '下回合点击「休整」，或先操作小队其他英雄。',
        delayT: '{hero} 被困在林地！', delayD: '障碍拖住了脚步，需要休整或使用卷轴。',
        retreatT: '障碍将英雄击退！', retreatD: '{hero} 退回上一格。',
        pathFreeT: '道路已畅通', pathFreeD: '此后可自由通过，不再触发阻碍。',
        treasureT: '发现水晶（{v} 颗）！', treasureD: '可带走 1 颗或暂留空地。',
        deliverT: '带回营地计分', deliverD: '只有把水晶沿已开地块送回营地才计入总分。',
        cargoLimitT: '负重限制', cargoLimitD: '携带物品时无法翻开未知地块，仅能走已开路线。',
        heartT: '发现森林之心！', heartD: '珍稀宝物，可带回或暂留。', heartDeliverD: '带回营地为小队增加水晶积分。',
        herbsT: '发现草药包（{v} 个）！', herbsD: '可拿走 1 个或留给队友。',
        herbsCampT: '换取救援卷轴', herbsCampD: '送回营地可增加 +1 救援卷轴。',
        scrollsT: '营地获得 +{v} 救援卷轴！', scrollsD: '英雄离开营地时自动携带。',
        scrollUseT: '使用方式', scrollUseD: '瞬间解除陷阱、泥沼或迷雾受阻。',
        allyT: '新盟友：{role}！', allyD: '立即在该空地加入你的小队。', allySkillT: '盟友能力',
        homeT: '瞬间返回营地！', homeD: '森林魔法直接将英雄送回家。',
        homeLootT: '战利品自动入库', homeLootD: '携带的水晶或草药包自动计入营地。',
        portalT: '秘密通道！', portalD: '下回合可传送至任意其他同类已开启地块。',
        jumpT: '远距飞跃！', jumpD: '下回合可沿直线或斜线跨 2 格跳至已开空地。',
        scoutT: '林海侦察！', scoutD: '自动翻开最多 {v} 格相邻隐藏地块。',
        safeT: '安全庇护所', safeD: '此处禁止战斗与远程射击。',
        shoutT: '喊一声“嘎！”', shoutD: '遇见乌鸦群的趣味彩蛋，安全无恙。',
        neutralT: '宁静林地', neutralD: '无任何障碍，可安心继续探索。',
        rangerTipT: '老练探险家贴士'
      },
      atlasJokes: {
        trap: '第一铁律：可疑的坑永远让小猪先走！', delay: '陷进沼泽？别慌，就说英雄正在冥想。',
        retreat: '野兽只咬第一次，第二次它自己都觉得不好意思。',
        treasure: '拿着水晶既富有又缓慢——在敌方弓箭手眼里闪闪发光。',
        special_treasure: '森林之心亮到全图都能看见，跑 Z 字形回营吧！',
        source: '卷轴就像雨伞：带在身上时偏偏遇不到陷阱。',
        ally: '吃三份饭，干免费活，从不要求涨薪。', home: '森林里唯一的免费专车。',
        portal: '传送很快，但弄丢帽子不包赔。', shout: '喊“嘎！”声音最小的会被乌鸦记仇哦。',
        neutral: '安静得有点可疑——下一个转角多半有陷阱！'
      },
      atlasTips: [
        '🐷 探路黄金法则：可疑陷阱一律先派小猪上。',
        '🏹 空手弓箭手瞄准搬运水晶的对手，堪称无价之宝。',
        '⚙️ 工程师有 1/3 概率额外探路，其余两次全靠装深沉。',
        '💎 没把水晶送回营地前，千万别提前庆祝！',
        '🕳️ 掉坑里了？告诉对手这是你的战略埋伏。',
        '🐦 翻出乌鸦卡记得大喊一声“嘎！”',
        '🌿 草药包虽小，一张卷轴能省下整整一回合。',
        '🪶 向导渡鸦会飞跃，但拒绝帮人搬行李。',
        '🧙 隐士旁边连死对头都只能客客气气喝茶。',
        '🍄 林间精灵从不打架，专心捡走别人忘拿的水晶。',
        '🏕️ 有时先把水晶留在原地继续探路更聪明。',
        '🐗 野猪只在初次见面时发脾气。',
        '✨ 拿到森林之心别回头，全速冲回营地！',
        '🗺️ 300格大森林够你烧开两壶水再走到中心。'
      ],
      dice: {
        modalTitle: '🎲 掷 d6 骰子（实体桌游规则）', clickTitle: '点击骰子掷出', rollBtn: '🎲 掷 d6 骰子',
        idle: '点击骰子或按钮 — 1–3 绿色（成功），4–6 红色（失败 / 卷轴后结束回合）。',
        rolling: '骰子滚动中...', history: '最近记录：',
        modes: {
          any: { label: '🎲 自由掷骰', ok: '掷出 {r} — 成功 (1–3)！能力生效 / 保留行动。', fail: '掷出 {r} — 4–6：未生效 / 使用卷轴后回合结束。' },
          engineer: { label: '⚙️ 工程师', ok: '掷出 {r} (1–3) — 工程师翻开 1 张相邻隐藏卡牌！', fail: '掷出 {r} (4–6) — 未触发，卡牌保持隐藏。' },
          pig: { label: '🐷 小猪', ok: '掷出 {r} (1–3) — 小猪灵巧通过陷阱，不受阻！', fail: '掷出 {r} (4–6) — 触发陷阱，小猪受阻。' },
          archer: { label: '🏹 弓箭手', ok: '掷出 {r} (1–3) — 命中！对手退回营地并掉落物品。', fail: '掷出 {r} (4–6) — 射偏！对手留在原地。' },
          scroll: { label: '📜 卷轴', ok: '掷出 {r} (1–3) — 卷轴生效且保留剩余行动！', fail: '掷出 {r} (4–6) — 卷轴生效但本回合结束，卷轴弃置。' }
        }
      },
      tv: {
        rulesHeader: '穆塔莱西耶 · 规则与图鉴', rulesBack: '◀ 返回游戏',
        exitTitle: '退出穆塔莱西耶？', exitDesc: '当前对局会自动保存在本设备。',
        exitStay: '留下', exitLeave: '退出',
        hNavScroll: '导航 / 滚动', hOpen: '打开', hBackGame: '返回游戏',
        hChooseBtn: '选择按钮', hConfirm: '确认', hCloseWin: '关闭窗口',
        hChoose: '选择', hPress: '确认', hExit: '退出',
        hCursor: '移动光标', hOkCell: '在格子按 OK', hMoveInspect: '移动 / 查看',
        hOkHero: '在英雄按 OK', hHeroMenu: '切换英雄与菜单', hLeftPanel: '英雄栏',
        hHeroBtn: '选择英雄 / 按钮', hApply: '确认', hBackMap: '返回地图', hBackKey: '◀ 返回'
      }
    },

    ja: {
      code: 'ja', locale: 'ja-JP', label: '日本語', name: '日本語',
      brand: 'ゲームテーブル', atlas: '図鑑', rules: 'ルール', diceBtn: 'd6 サイコロ', fullScreen: '全画面', exitFullScreen: '全画面終了',
      eyebrow: 'ボードゲーム冒険', title: 'ムタレシエ',
      tagline: '部隊を率いて神秘の森を探検し、水晶をキャンプへ持ち帰ろう。最も多くの水晶を集めた部隊が勝利します。',
      localInfo: '2〜8人 · 同じ画面で対戦',
      continueTitle: '続きから遊ぶ', allSaves: 'すべてのセーブ', newGame: '新しい対局',
      sessionName: '対局名', players: 'プレイヤー数', forestSize: '森の広さ', tiles: 'タイル',
      startBtn: 'ゲーム開始', playerNames: 'プレイヤー名', saves: 'セーブ', forestAtlas: '森の図鑑',
      menu: 'メニュー', moreTip: '🎲 別のヒント', close: '閉じる', back: '戻る', save: '保存', delete: '削除', open: '開く', ok: '了解',
      squadN: '部隊 {n}', playerN: 'プレイヤー {n}', roundN: 'ラウンド {n}', finalRound: '最終ラウンド',
      finishedLabel: '終了', turnOf: '{name} の番', openedNow: 'プレイ中',
      playersCount: '{n}人', campOf: 'キャンプ · {name}', closedTile: '未開のタイル', openTile: '開かれたタイル',
      newDiscovery: '新しい発見', atlasCounter: '森の図鑑 · {n} / {total}', detailedRules: '詳しいルール ↗',
      prev: '前へ', next: '次へ', toBoard: 'マップへ', nextPlayer: '次のプレイヤー', chooseLoot: '拾う物を選ぶ',
      winnersBtn: '結果を見る', normalMove: '通常移動に戻る', useScroll: '巻物を使う', rest: '休む',
      inspect: '調べる', showCamp: 'キャンプ表示',
      herbBag: '薬草袋', forestHeart: '森の心臓', crystalsN: '水晶 {n}', crystal1: '水晶1個', crystal2: '水晶2個', scrollWord: '巻物', none: 'なし',
      stDelayed: '🕳️ 足止め中', stHerb: '🌿 薬草袋', stCrystal: '💎 水晶所持', stCamp: '🏕️ キャンプ', stForest: '🌲 森の中',
      srDelayed: '足止め中', srCargo: '荷物所持', srCamp: 'キャンプ', srForest: '森の中',
      skillTriggeredTitle: '{role} · 特技発動！', deliveredTitle: 'キャンプへ届けました！',
      delayedBannerTitle: '{hero} 足止め：「{card}」', delayedBannerSub: '救出の巻物を使うか、次の番に休んで脱出できます。',
      hintFinished: '対局終了です。', hintInspect: '開かれた空き地を選んで詳細を確認。',
      hintShoot: '狙うマスを選んでください。', hintDelayed: '足止め中です。休むか巻物を使うか、別の英雄を選んでください。',
      hintCargo: '荷物を持ったまま開かれた道を通ってキャンプへ戻りましょう。', hintDefault: '金色の印が移動できるマスです。',
      hintClosedInspect: '未開のタイルです。手ぶらの英雄が入ると開きます。', hintPickHighlighted: 'ハイライトされたマスを選んでください。',
      hintNoStorage: ' ブラウザ保存が利用できません。', unsavedConfirm: '保存できませんでした。このまま終了しますか？',
      saveUnavailable: 'このセーブは利用できません。', recPoint: '手動保存', recLegacy: '旧セーブ', recLive: '自動保存',
      findMatch: '検索', findPlaceholder: '名前・プレイヤー・日付', noMatches: '該当する対局がありません。', noSavesYet: '対局履歴がここに表示されます。',
      delConfirmTitle: 'セーブを削除？', delBlocked: '削除できませんでした。', saveMoveTitle: 'この局面を保存', saveNameLabel: '保存名',
      saveCopyNote: '日時が自動で付きます。', saveCopyBtn: 'コピーを保存', saveCopyDone: '保存しました。', saveCopyErr: '保存に失敗しました。',
      fullScreenTitle: '全画面', fullScreenHint: 'ブラウザを最大化するか F11 を押してください。',
      partyMenuTitle: '対局メニュー', partyMenuMeta: '{name} · ラウンド {round} · 開放 {open}/{total}。',
      audioToggle: '森の音楽と効果音：{state}', on: 'オン', off: 'オフ',
      mySaves: 'セーブ一覧', rulesAndControls: 'ルールと操作 ↗', cardCatalog: '117枚カード図鑑 ↗',
      toMainMenu: 'メインメニューへ', backToForest: '森へ戻る',
      scoresTitle: '部隊スコア', scoresLead: 'キャンプへ最も多くの水晶を届けた部隊の勝利。',
      scoresLegacy: '旧ルール目標：{target} 点。', campStats: 'キャンプの水晶：{score} · 巻物：{scrolls}。',
      tvHubTitle: '英雄とメニュー', tvHubActions: '⚡ 英雄アクション', tvHubCamera: '🗺️ 全体表示 / 英雄へ', tvHubMenu: '⚙️ メニューと音', tvHubBack: 'マップへ戻る',
      victory: '勝利！', draw: '引き分け！', passTitle: 'ターンをパス？', passDesc: '次の部隊に手番が移ります。', passBtn: 'パス',
      takeLootTitle: 'アイテムを拾う？', takeLootDesc: '{hero} は1つだけ運べます。手ぶらなら新しいマスを開けます。',
      takeCrystal: '水晶を拾う', takeHerb: '薬草袋を拾う', takeHeart: '森の心臓を拾う', leaveLoot: 'ここに残す',
      heroActionsTitle: '英雄アクション', heroCargoLine: '荷物：{cargo} · 所持巻物：{scroll}/1 · キャンプ在庫：{campScrolls}',
      actEquipScroll: 'キャンプで巻物を取る', actUseScroll: '巻物を使う', actShoot: '弓で撃つ',
      actDrop: '荷物を置く', actTake: 'アイテムを拾う', actPass: 'パス', actInspect: '調べる',
      boardAria: '森のマップ。ドラッグまたは矢印キーで移動。Enterで決定。', boardCanMove: '移動可能。',
      roles: { pig: '子ブタ', archer: '弓使い', engineer: '技師', woodsman: '森小人', raven: '案内カラス', hermit: '森の隠者' },
      skillNames: { pig: '罠すり抜け', archer: '遠距離射撃', engineer: '追加偵察', raven: '飛び越え', woodsman: '運び屋', hermit: '平和の守り' },
      skillBadges: { pig: '🛡️ 罠回避', archer: '🏹 射撃可!', engineer: '⚙️ 偵察', raven: '🪶 飛行', woodsman: '🌿 運搬', hermit: '✨ 結界' },
      heroRules: {
        pig: '落とし穴・ロープ罠・巻き上げ井戸を足止めなしで通過できます。',
        archer: 'キャンプ外で手ぶらのとき、移動の代わりに1マス越しへ射撃できます。',
        engineer: '新しいマスを開くと1/3の確率で隣の未開マスも1つ自動で開きます。',
        raven: '手ぶらのとき、1マス飛び越えて開いた空き地へ移動できます。',
        woodsman: '1回に1つ荷物を運びます。近接攻撃はしません。',
        hermit: '同じマスの全員を戦闘と射撃から守ります。荷物は運べません。'
      },
      eng: {
        start: '英雄と隣のマスを選んでください。', pushedBack: 'ライバルはキャンプへ撤退しました。',
        archerShot: '弓使いが1マス越しに射撃！', archerSkill: '射撃で相手を追い返した',
        herbsFound: '薬草袋を発見！', scrollsAdded: 'キャンプの巻物：{n}。',
        allyJoined: '新しい仲間が合流：{role}。', scouted: '隣接マスを偵察：{n}。',
        woodsmanTake: '森小人が {load} を持った', tookHerb: '薬草袋を所持。キャンプで巻物+1になります。',
        tookHeart: '森の心臓を所持！キャンプへ急ごう。', tookCrystal: '水晶を拾った！キャンプへ持ち帰ろう。',
        leftLoot: 'アイテムを残しました。', deliveredHerb: '薬草袋を納品！巻物 +1。',
        deliveredCrystal: '水晶を納品：+{n}。', finalRoundEvent: '最終ラウンド開始！',
        tookScroll: '{hero} は救出の巻物を1本持った。', ravenSkill: 'カラスが1マス飛び越えた',
        hermitProtected: '隠者が空き地を守り、争いは起きなかった', inCamp: '{hero} はキャンプにいます。',
        openedNew: '新しいマスを開きました。', pigSkill: '子ブタは罠を軽々抜けた',
        needsRest: '足止めされました。1ターン休みが必要です。', retreated: '前のマスへ後退。道は開かれました。',
        returnedHome: '森の力でキャンプへ帰還！', lootPrompt: 'アイテムを拾うか残すか選んでください。',
        engineerSkill: '隣のマスを追加偵察', hermitGuard: '隠者がこのマスを保護',
        moved: '{hero} が進みました。', scrollCleared: '巻物で解除！{hero} はすぐ動けます。',
        rested: '{hero} は休んで回復しました。', dropped: '荷物を置きました。', turnNext: '「{name}」のターン。'
      },
      bullets: {
        pigAvoidedT: '子ブタが罠を回避！', pigAvoidedD: '特技発動 — 足止めなしで進めます。',
        pitT: '{hero} が落とし穴に落ちた！', trapT: '{hero} が罠にかかった！', trapD: '脱出するまで進めません。',
        scrollFreeT: '巻物ですぐ脱出', scrollFreeD: '「巻物を使う」を押せばその場ですぐ行動できます。',
        restFreeT: '巻物なしで脱出', restFreeD: '次の番に「休む」を選ぶか、別の英雄を動かしましょう。',
        delayT: '{hero} が足止めされた！', delayD: '障害物に阻まれています。休むか巻物を使いましょう。',
        retreatT: '押し返された！', retreatD: '{hero} は前のマスへ戻りました。',
        pathFreeT: '道が開けた', pathFreeD: '次からは安全に通れます。',
        treasureT: '水晶を発見（{v}個）！', treasureD: '1個拾うか、残しておくことができます。',
        deliverT: 'キャンプへ運ぶ', deliverD: '開かれた道を通ってキャンプへ届けると得点になります。',
        cargoLimitT: '荷物のルール', cargoLimitD: '荷物を持っている間は未開マスを開けません。',
        heartT: '森の心臓を発見！', heartD: '特別な秘宝！', heartDeliverD: 'キャンプへ届けると水晶ポイントが加算されます。',
        herbsT: '薬草袋を発見（{v}個）！', herbsD: '1個拾うか残しておけます。',
        herbsCampT: 'キャンプの救出巻物', herbsCampD: '届けると巻物が +1 増えます。',
        scrollsT: '巻物（+{v}）をキャンプに追加！', scrollsD: '出発時に自動で1本持ちます。',
        scrollUseT: '使い方', scrollUseD: '落とし穴や沼の足止めを即座に解除します。',
        allyT: '新しい仲間：{role}！', allyD: 'この空き地で部隊に加わりました。', allySkillT: '仲間の特技',
        homeT: 'キャンプへ瞬間帰還！', homeD: '森の力で一気に戻りました。',
        homeLootT: '自動納品', homeLootD: '持っていた水晶や薬草袋も自動で納品されます。',
        portalT: '秘密の通路！', portalD: '次の番、同じ種類の別マスへワープできます。',
        jumpT: '大ジャンプ！', jumpD: '次の番、直線または斜め2マス先の開いたマスへ跳べます。',
        scoutT: '森の偵察！', scoutD: '周囲の未開マスを自動で最大 {v} 枚開きます。',
        safeT: '安全な休憩所', safeD: 'ここでは攻撃も射撃もできません。',
        shoutT: '「カー！」と叫ぼう', shoutD: 'カラスとの楽しい出会い。危険はありません。',
        neutralT: '穏やかな空き地', neutralD: '障害なし — 安心して次へ進めます。',
        rangerTipT: 'ベテラン探検家のヒント'
      },
      atlasJokes: {
        trap: '鉄則1：怪しい穴にはまず子ブタを送り込もう！', delay: '沼にはまった？「瞑想中だ」と言い張ろう。',
        retreat: '森の獣は一度驚かすと照れて引っ込みます。',
        treasure: '水晶を持つと金持ちだが遅くなり、弓使いの絶好の的に。',
        special_treasure: '森の心臓は眩しすぎるのでジグザグに逃げよう！',
        source: '巻物は傘と同じ。持っていると不思議と穴に落ちない。',
        ally: '3人分食べるけど無給で働いてくれる頼もしい仲間。', home: '森で唯一の無料送迎便。',
        portal: '速いけれど、落とした帽子は補償対象外。', shout: '声が一番小さいとカラスに怒られるかも？',
        neutral: '不審なほど穏やか…次の角にきっと落とし穴が！'
      },
      atlasTips: [
        '🐷 偵察の黄金則：怪しい罠はまず子ブタに任せよう。',
        '🏹 手ぶらの弓使いが水晶持ちを狙う瞬間は最高です。',
        '⚙️ 技師は3回に1回追加偵察。残り2回は知的な顔をします。',
        '💎 水晶はキャンプに届くまで油断禁物！',
        '🕳️ 穴に落ちても「戦略的待ち伏せ」と言い張ろう。',
        '🐦 カラスが出たらテーブルで元気に「カー！」と叫ぼう。',
        '🌿 薬草袋1つで大事な1ターンを救えます。',
        '🪶 案内カラスは飛べるけど荷物は運んでくれません。',
        '🧙 隠者のそばではライバル同士も仲良くお茶会。',
        '🍄 森小人は戦わず、忘れられた水晶をコツコツ運びます。',
        '🏕️ 欲張らず先に偵察するのも立派な作戦。',
        '🐗 イノシシが怒るのは初対面だけ。',
        '✨ 森の心臓を手に入れたら振り返らずダッシュ！',
        '🗺️ 300枚の森なら中央に着くまでにやかんが2回沸きます。'
      ],
      dice: {
        modalTitle: '🎲 d6 サイコロ（アナログ版ルール）', clickTitle: 'クリックして振る', rollBtn: '🎲 d6 を振る',
        idle: 'サイコロまたはボタンを押す — 1〜3 緑（成功）、4〜6 赤（失敗 / 巻物後は手番終了）。',
        rolling: 'サイコロ回転中...', history: '最近の出目：',
        modes: {
          any: { label: '🎲 フリー', ok: '出目 {r} — 成功 (1〜3)！特技発動 / 行動継続。', fail: '出目 {r} — 4〜6：不発 / 巻物使用後は手番終了。' },
          engineer: { label: '⚙️ 技師', ok: '出目 {r} (1〜3) — 技師が隣の未開カードを1枚オープン！', fail: '出目 {r} (4〜6) — 不発、カードは閉じたまま。' },
          pig: { label: '🐷 子ブタ', ok: '出目 {r} (1〜3) — 子ブタが罠を足止めなしで通過！', fail: '出目 {r} (4〜6) — 罠が発動し足止め。' },
          archer: { label: '🏹 弓使い', ok: '出目 {r} (1〜3) — 命中！相手はキャンプへ戻り荷物を落とす。', fail: '出目 {r} (4〜6) — 外れ！相手はその場に残る。' },
          scroll: { label: '📜 巻物', ok: '出目 {r} (1〜3) — 巻物発動＆残り行動も維持！', fail: '出目 {r} (4〜6) — 巻物発動だが手番終了。巻物は破棄。' }
        }
      },
      tv: {
        rulesHeader: 'ムタレシエ · ルールと図鑑', rulesBack: '◀ ゲームへ戻る',
        exitTitle: 'ムタレシエを終了しますか？', exitDesc: '進行中の対局は自動保存されます。',
        exitStay: '続ける', exitLeave: '終了',
        hNavScroll: '移動 / スクロール', hOpen: '開く', hBackGame: 'ゲームへ戻る',
        hChooseBtn: 'ボタン選択', hConfirm: '決定', hCloseWin: '閉じる',
        hChoose: '選択', hPress: '決定', hExit: '終了',
        hCursor: 'カーソル移動', hOkCell: 'マスでOK', hMoveInspect: '移動 / 調べる',
        hOkHero: '英雄でOK', hHeroMenu: '英雄切替・メニュー', hLeftPanel: '左パネル',
        hHeroBtn: '英雄・ボタン選択', hApply: '決定', hBackMap: 'マップへ戻る', hBackKey: '◀ 戻る'
      }
    }
  };

  function detectInitialLang() {
    try {
      const urlLang = new URLSearchParams(window.location.search).get('lang');
      if (urlLang && DICT[urlLang]) {
        localStorage.setItem(STORAGE_KEY, urlLang);
        return urlLang;
      }
    } catch {}
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && DICT[saved]) return saved;
    } catch {}
    const nav = (navigator.language || 'ru').toLowerCase();
    if (nav.startsWith('ru') || nav.startsWith('uk') || nav.startsWith('be') || nav.startsWith('kk')) return 'ru';
    if (nav.startsWith('es')) return 'es';
    if (nav.startsWith('de')) return 'de';
    if (nav.startsWith('fr')) return 'fr';
    if (nav.startsWith('pt')) return 'pt';
    if (nav.startsWith('zh')) return 'zh';
    if (nav.startsWith('ja')) return 'ja';
    if (nav.startsWith('en')) return 'en';
    return 'ru';
  }

  let current = detectInitialLang();

  function getPath(obj, path) {
    if (!obj || !path) return undefined;
    if (path in obj) return obj[path];
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function t(key, params) {
    let val = getPath(DICT[current], key);
    if (val === undefined) val = getPath(DICT.ru, key);
    if (val === undefined) return key;
    if (typeof val === 'string' && params) {
      return val.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? String(params[k]) : '{' + k + '}'));
    }
    return val;
  }

  function setLabelLead(el, text) {
    if (!el) return;
    for (const node of el.childNodes) {
      if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
        node.textContent = text;
        return;
      }
    }
  }

  function applyDom() {
    const d = DICT[current] || DICT.ru;
    document.documentElement.lang = d.code;
    if (document.getElementById('lobby')) {
      document.title = d.title + ' · ' + d.brand;
    }

    const brandSpan = document.querySelector('.mast .brand span:last-child');
    if (brandSpan) brandSpan.textContent = d.brand;

    const navLinks = document.querySelectorAll('.mast nav a.navbtn');
    if (navLinks[0]) navLinks[0].innerHTML = `<span aria-hidden="true">▦</span> ${d.atlas}`;
    if (navLinks[1]) navLinks[1].innerHTML = `<span aria-hidden="true">?</span> ${d.rules}`;

    const diceBtn = document.getElementById('navDiceBtn');
    if (diceBtn) diceBtn.textContent = '🎲 ' + d.diceBtn;

    const fullBtn = document.getElementById('fullBtn');
    if (fullBtn) {
      fullBtn.title = d.fullScreen;
      fullBtn.setAttribute('aria-label', d.fullScreen);
    }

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

    const localInfo = document.querySelector('.local-info');
    if (localInfo) {
      const parts = d.localInfo.split('·').map(s => s.trim());
      localInfo.innerHTML = `<span aria-hidden="true">♟</span> ${parts[0] || d.localInfo}${parts[1] ? ` <i></i> ${parts[1]}` : ''}`;
    }

    setLabelLead(document.querySelector('label[for="sessionName"]'), d.sessionName);
    setLabelLead(document.querySelector('#mapSize')?.closest('label'), d.forestSize);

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

    // Update ForestGame roleNames & skillNames live
    if (window.ForestGame) {
      if (window.ForestGame.roleNames && d.roles) Object.assign(window.ForestGame.roleNames, d.roles);
      if (window.ForestGame.skillNames && d.skillNames) Object.assign(window.ForestGame.skillNames, d.skillNames);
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
    window.dispatchEvent(new CustomEvent('mutalesye:langchange', { detail: { lang: current } }));
  }

  window.MutalesyeI18n = {
    get lang() { return current; },
    get locale() { return DICT[current]?.locale || 'ru-RU'; },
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
