(() => {
  'use strict';
  if (window.self !== window.top) document.documentElement.classList.add('in-app-frame');
  const tiles = [...MUTALESYE_DATA.tiles, ...(MUTALESYE_DATA.transformers || [])];
  const cName = c => window.MutalesyeCardsI18n ? window.MutalesyeCardsI18n.cardTitle(c) : c.title;
  const getSeason = () => (localStorage.getItem('mutalesye.season') || 'winter') === 'summer' ? 'summer' : 'winter';
  const seasonImg = url => {
    if (!url || getSeason() !== 'winter') return url;
    return String(url)
      .replace(/^assets\/tiles\/(\d{3}\.webp)$/, 'assets/tiles-winter/$1')
      .replace(/^assets\/camps\//, 'assets/camps-winter/')
      .replace(/^assets\/cover-hero\.jpg$/, 'assets/cover-hero-winter.jpg');
  };
  const { chapters, heroNotes } = FOREST_BOOK;
  const article = document.getElementById('article');
  const contents = document.querySelector('.contents');
  const groups = [
    ['Кристаллы (17 · 52 шт.)', ['treasure', 'special_treasure']],
    ['Порталы (2 тройки + на базу)', ['portal_wells', 'portal_magic', 'home']],
    ['Смертельные и Воскрешение', ['lethal', 'revive']],
    ['Отбрасывающие и Ведьма-лес', ['retreat', 'witch']],
    ['Ямы, Задержка, Фонтан, Дурман', ['trap', 'delay', 'fountain', 'confusion']],
    ['Безопасность и Крепость', ['shelter', 'fortress']],
    ['Свитки и Доп. персонажи', ['source', 'ally']],
    ['Скольжение и Стрелки', ['slide', 'direction']],
    ['Особая магия (14 карт)', ['mirror', 'ravens', 'swap_open', 'swap_closed', 'knight', 'reveal', 'summon', 'rotate', 'dash', 'springboard', 'hatch', 'extra_turn', 'launch', 'whirl']],
    ['Нейтральные (15)', ['neutral']]
  ];
  const byId = new Map(tiles.map(t => [t.id, t]));
  const group = c => groups.find(g => g[1].includes(c.kind))?.[0] || 'Другие';
  const filter = { search: '', group: '' };
  const elem = (tag, txt, cls) => { const n = document.createElement(tag); if (txt != null) n.textContent = txt; if (cls) n.className = cls; return n; };
  const link = (id, label) => { const a = elem('a', label); a.href = '#' + id; return a; };
  const img = (src, alt) => { const n = elem('img'); n.src = src; n.alt = alt; return n; };
  const nav = () => elem('nav', null, 'route-nav');
  const opt = (value, label) => { const n = elem('option', label); n.value = value; return n; };
  const mobile = elem('select', null, 'mobile-contents'); mobile.setAttribute('aria-label', 'Перейти к разделу');
  mobile.append(opt('cards', 'Каталог карточек (127)'));
  function menuItem(parent, id, label) { parent.append(link(id, label)); mobile.append(opt(id, label)); }
  for (const c of chapters) menuItem(document.getElementById('chapters'), c.id, c.title);
  const printDet = document.getElementById('printContents');
  if (printDet) printDet.hidden = true;
  contents.prepend(mobile); mobile.onchange = () => { location.hash = mobile.value; };
  function section(titleText, body) { article.append(elem('h2', titleText), elem('p', body)); }
  function related(ids) {
    const n = nav();
    for (const id of ids) {
      const name = chapters.find(c => c.id === id)?.title || byId.get(id.replace('card-', ''))?.title || (id === 'cards' ? 'Все 127 карточек' : id);
      n.append(link(id, name));
    }
    article.append(n);
  }
  function title(text) { document.title = text + ' · Муталесье'; }

  function renderPortalTrioBlock(titleText, peerIds, currentId) {
    const box = elem('section', null, 'portal-trio');
    box.append(elem('h3', titleText));
    const grid = elem('div', null, 'portal-trio-grid');
    for (const pid of peerIds) {
      const pCard = byId.get(pid);
      if (!pCard) continue;
      const a = link('card-' + pid, '');
      a.className = 'portal-peer' + (pid === currentId ? ' is-current' : '');
      a.append(img(seasonImg(pCard.image), cName(pCard)), elem('small', '№ ' + pid), elem('span', cName(pCard)));
      grid.append(a);
    }
    box.append(grid);
    return box;
  }

  function chapter(c) {
    title(c.title); article.append(elem('h1', c.title), elem('p', c.lead, 'lead'));
    if (c.id === 'start') { const cover = img(MUTALESYE_DATA.cover, 'Лес Муталесья'); cover.className = 'chapter-cover'; article.append(cover); }
    for (const [t, p] of c.parts || []) section(t, p);
    if (c.id === 'move') {
      article.append(
        renderPortalTrioBlock('Порталы · Группа 1 «Колодцы» (переход между этими 3 картами)', ['016', '066', '108'], null),
        renderPortalTrioBlock('Порталы · Группа 2 «Магические порталы» (переход между этими 3 картами)', ['013', '015', '018'], null)
      );
    }
    if (c.id === 'heroes') for (const [id, name, ruleText, cargo, cardId] of heroNotes) {
      const row = elem('section', null, 'hero-entry'), info = elem('div');
      const cardObj = byId.get(cardId);
      info.append(elem('h2', name), elem('p', ruleText), elem('p', cargo), cardObj ? link('card-' + cardId, 'Карточка № ' + cardId + ' · ' + cardObj.title) : elem('span', ''));
      row.append(img('assets/figures/' + id + '.webp', name), info); article.append(row);
    }
    related(c.links || ['cargo', 'encounter', 'cards']);
  }

  function catalog() {
    title('Каталог 127 карточек'); article.append(elem('h1', 'Каталог карточек (127)'));
    const form = elem('div', null, 'catalog-filters'), q = elem('input'), select = elem('select');
    q.type = 'search'; q.placeholder = 'Например, T10, портал, ворон или 085'; q.value = filter.search;
    const field = elem('label', 'Поиск'), category = elem('label', 'Группа'); field.append(q); select.append(opt('', 'Все 127 карточек'));
    groups.forEach(([name]) => select.append(opt(name, name))); select.value = filter.group; category.append(select);
    const scanBtn = elem('button', '📷 Найти карточку по фото', 'catalog-scan-btn'); scanBtn.type = 'button';
    scanBtn.onclick = () => window.MutalesyeCardScanner?.open({ assetPrefix: './', mode: 'rules' });
    const seasonBtn = elem('button', getSeason() === 'winter' ? '❄️ Тема: Зима' : '🌲 Тема: Лето', 'catalog-scan-btn'); seasonBtn.type = 'button';
    seasonBtn.onclick = () => {
      const next = getSeason() === 'winter' ? 'summer' : 'winter';
      try { localStorage.setItem('mutalesye.season', next); } catch {}
      seasonBtn.textContent = next === 'winter' ? '❄️ Тема: Зима' : '🌲 Тема: Лето';
      refresh();
    };
    form.append(field, category, seasonBtn, scanBtn);
    const counter = elem('p'); counter.id = 'counter'; counter.setAttribute('role', 'status');
    const grid = elem('div', null, 'cards'); article.append(form, counter, grid);
    function refresh() {
      filter.search = q.value; filter.group = select.value; const norm = x => x.toLowerCase().replace(/ё/g, 'е');
      const term = norm(q.value.trim().replace(/^[№#]\s*/, '')), num = /^\d{1,3}$/.test(term) ? Number(term) : null;
      const matches = tiles.filter(c => (!filter.group || group(c) === filter.group) && (num !== null ? (Number(c.id) === num || c.print_number === num) : norm(c.id + ' ' + (c.family || '') + ' ' + c.title + ' ' + cName(c) + ' ' + (c.effect || '') + ' ' + (c.allyHero?.name || '') + ' ' + group(c)).includes(term)));
      counter.textContent = matches.length + ' / ' + tiles.length; grid.replaceChildren();
      for (const c of matches) {
        const a = link('card-' + c.id, ''); a.className = 'entry'; const pic = img(seasonImg(c.image), ''); pic.loading = 'lazy';
        const badge = c.kind === 'treasure' ? `💎 ×${c.marking?.value || 1}` : (c.kind === 'source' ? `📜 ×${c.marking?.value || 1}` : (c.allyHero ? `${c.allyHero.icon} ${c.allyHero.name}` : (c.family || group(c))));
        a.append(pic, elem('small', '№ ' + c.id + ' · ' + badge), elem('strong', cName(c))); grid.append(a);
      }
      if (!matches.length) grid.append(elem('p', 'С таким запросом карточек нет. Измените название, номер или группу.', 'empty'));
    }
    q.oninput = refresh; select.onchange = refresh; refresh();
  }

  function cardNotes(c) {
    const k = c.kind, v = c.marking?.value || 1;
    if (k === 'treasure') {
      const w = v === 1 ? '1 кристалл' : (v >= 2 && v <= 4 ? v + ' кристалла' : v + ' кристаллов');
      return [
        ['Сколько кристаллов', `На этой карточке появляется ровно ${w} (всего в игре 52 кристалла на 17 картах).`],
        ['Перенос и доставка', 'Герой со свободными руками берёт 1 кристалл и несёт его в свой лагерь (+1 очко). Можно оставить кристаллы на поляне, чтобы идти дальше налегке.'],
        ['Повторный вход', 'Другие герои могут забрать оставшиеся кристаллы. Когда запас пуст, это обычная открытая клетка.']
      ];
    }
    if (k === 'portal_wells' || k === 'portal_magic') {
      const gName = k === 'portal_wells' ? 'Группа 1 «Колодцы» (№ 016, № 066, № 108)' : 'Группа 2 «Магические порталы» (№ 013, № 015, № 018)';
      return [
        ['Правило группы из 3 порталов', `Карточка относится к ${gName}. Переход работает ТОЛЬКО между открытыми карточками внутри этой тройки.`],
        ['Перенос с кристаллом', 'Да! Начиная ход на этом портале, герой может за 1 ход перенестись в другой открытый портал своей тройки вместе с кристаллом.']
      ];
    }
    if (k === 'home') return [
      ['Возврат на базу', 'Каждый раз при входе герой мгновенно переносится в свой лагерь вместе с кристаллом — кристалл сразу засчитывается в очки!'],
      ['Многоразовость', 'Эффект срабатывает при каждом заходе на эту карточку за всю партию.']
    ];
    if (k === 'lethal') return [
      ['Смертельная карточка', 'Вошедший герой погибает и снимается с поля. Если он нёс кристалл — кристалл остаётся лежать на этой карточке.'],
      ['Как воскресить героя', 'Встаньте другим героем на «Мандалу Сердца» (№ 106) или «Алтарь» (№ 074), чтобы вернуть погибшего героя в свой лагерь.']
    ];
    if (k === 'revive') return [
      ['Воскрешение', c.id === '074' ? 'Стоя на Алтаре, вместо шага можно вернуть 1 погибшего героя в свой лагерь. Если все живы — при первом открытии отряд получает +1 свиток спасения на базу. Драться здесь нельзя.' : 'Стоя на Мандале Сердца, герой возвращает 1 погибшего союзника обратно в свой лагерь. Если погибших нет — спокойная безопасная клетка.']
    ];
    if (k === 'retreat') return [
      ['Отбрасывание', 'Герой пугается и сразу отступает на клетку, откуда пришёл; ход на этом завершается.'],
      ['Выстрел Лучника (d6)', 'Лучник может прогнать опасность выстрелом по кубику d6 (1–3 — путь открыт).']
    ];
    if (k === 'trap') return [
      ['Как выбраться из Ямы', c.id === '064' ? 'Союзник может вытащить застрявшего, подойдя на соседнюю клетку (либо можно выйти свитком по d6). Особенность Спиральной ямы: в свой ход герой также может сам бросить d6 (1–2 — вылез на соседнюю клетку, 3–6 — остался в яме).' : 'Застрявшего героя вытаскивает союзник, подойдя на соседнюю клетку. Также можно освободиться сразу свитком по d6 (1–3 — ход сохранён, 4–6 — сработал, ход закончен).'],
      ['Способность Свинки (d6)', 'При входе в яму Свинка бросает d6: выпало 1–3 — проходит без остановки!']
    ];
    if (k === 'fountain') return [
      ['Как бочка рома в Jackal', 'Живительная сила удерживает героя у фонтана — он пропускает свой следующий ход и восстанавливается сам, НЕ тратя действие отряда на отдых.'],
      ['Чем ходить дальше', 'В следующий ход просто выберите другого героя своего отряда; через ход этот герой снова сможет двигаться.']
    ];
    if (k === 'confusion') return [
      ['Дурман (как в Jackal)', 'Вход завершает ход. На один круг управление смещается по часовой стрелке: следующий ход за ваш отряд делает соперник слева!']
    ];
    if (k === 'witch') return [
      ['Потеря кристалла', 'Вы теряете 1 кристалл (если несли в руках — пропадает он; если руки пусты — заберите 1 кристалл из лагеря). Кристалл выбывает из игры навсегда!']
    ];
    if (k === 'delay') return [
      ['Отдых 1 ход', 'Вошедший герой задерживается. В следующий ход потратьте ход на «Отдохнуть» или примените свиток спасения по d6 (1–3 — ход сохранён, 4–6 — освободился, ход завершён).']
    ];
    if (k === 'fortress') return [
      ['Крепость', 'Пока ваш герой стоит внутри, соперник НЕ может зайти на эту клетку и НЕ может атаковать или стрелять по вам.']
    ];
    if (k === 'shelter') return [
      ['Безопасность', 'Здесь вас «не видят»: драки и выстрелы Лучника запрещены. Герои разных отрядов могут стоять здесь мирно вместе.']
    ];
    if (k === 'source') return [
      ['Автоматически на базу', `При открытии свитки (${v} шт.) сразу поступают в запас вашего лагеря — нести их в руках не нужно!`],
      ['Применение (d6)', 'При использовании свитка бросайте d6: 1–3 — эффект сработал, оставшийся ход сохранён; 4–6 — эффект сработал, ход завершён. После применения свиток сбрасывается.']
    ];
    if (k === 'ally') {
      const hero = heroNotes.find(h => h[4] === c.id);
      return [
        ['Кто присоединяется', `В ваш отряд сразу вступает ${c.allyHero?.icon || ''} ${c.allyHero?.name || hero?.[1] || 'новый союзник'}!`],
        ['Способность', hero ? hero[2] : c.effect],
        ['Перенос груза', hero ? hero[3] : 'По общим правилам отряда.']
      ];
    }
    if (k === 'slide') return [
      ['Скольжение по пути', 'Герой продолжает движение дальше на следующую клетку в том же направлении, если она открыта. Если следующая клетка закрыта или край стола — останавливается здесь.']
    ];
    if (k === 'direction') return [
      ['Движение по стрелке', 'Зайдя сюда, сразу сделайте шаг дальше по нарисованному на карточке направлению (учитывайте поворот карточки на столе).']
    ];
    return [
      ['Как применять в партии', c.effect],
      ['Памятка d6', 'Единое правило кубика d6 в Муталесье: 1–3 — успех (или сохранение хода при свитке), 4–6 — неудача (или завершение хода после свитка).']
    ];
  }

  function card(c) {
    const ct = cName(c);
    title('№ ' + c.id + ' · ' + ct);
    const head = elem('div', null, 'card-head'), intro = elem('div');
    intro.append(
      elem('div', '№ ' + c.id + (c.print_number ? ' (№' + c.print_number + ')' : '') + ' · ' + (c.family || group(c)), 'rubric'),
      elem('h1', ct),
      elem('p', c.effect, 'lead')
    );
    head.append(img(seasonImg(c.image), ct), intro);
    article.append(head);

    if (c.allyHero) {
      const ab = elem('section', null, 'ally-banner');
      const tx = elem('div');
      tx.append(
        elem('strong', `${c.allyHero.icon} Доп. персонаж: ${c.allyHero.name}`),
        elem('span', 'Поставьте фигурку этого героя на поле — со следующего хода он ходит за ваш отряд.')
      );
      ab.append(img(c.allyHero.img, c.allyHero.name), tx);
      article.append(ab);
    }

    if (c.portalPeers?.length) {
      const gTitle = c.portalGroup === 'wells'
        ? 'Связанная тройка — Группа 1 «Колодцы» (переход только между этими 3 картами)'
        : 'Связанная тройка — Группа 2 «Магические порталы» (переход только между этими 3 картами)';
      article.append(renderPortalTrioBlock(gTitle, c.portalPeers, c.id));
    }

    if (window.ForestScenes) article.append(elem('p', ForestScenes.line(c), 'story'));
    for (const [t, p] of cardNotes(c)) section(t, p);

    const i = tiles.indexOf(c), n = nav();
    if (i > 0) n.append(link('card-' + tiles[i - 1].id, '← № ' + tiles[i - 1].id));
    n.append(link('cards', 'Все 127 карточек'));
    if (i + 1 < tiles.length) n.append(link('card-' + tiles[i + 1].id, '№ ' + tiles[i + 1].id + ' →'));
    article.append(n);
  }

  function draw() {
    const route = location.hash.slice(1) || 'start', c = byId.get(route.replace(/^card-/, ''));
    article.replaceChildren(); let selected = route;
    if (route === 'cards') catalog();
    else if (route.startsWith('card-') && c) { card(c); selected = 'cards'; }
    else { const ch = chapters.find(x => x.id === route) || chapters[0]; selected = ch.id; chapter(ch); }
    for (const a of contents.querySelectorAll('a')) {
      if (a.hash === '#' + selected) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    mobile.value = selected;
    window.scrollTo(0, 0); article.focus({ preventScroll: true });
  }
  const mastScanBtn = document.getElementById('rulesScanBtn');
  if (mastScanBtn) mastScanBtn.addEventListener('click', () => window.MutalesyeCardScanner?.open({ assetPrefix: './', mode: 'rules' }));
  window.addEventListener('hashchange', draw); draw();
})();
