(() => {
  'use strict';
  if (window.self !== window.top) document.documentElement.classList.add('in-app-frame');
  const tiles=[...MUTALESYE_DATA.tiles, ...(MUTALESYE_DATA.transformers || [])];
  const cName = c => window.MutalesyeCardsI18n ? window.MutalesyeCardsI18n.cardTitle(c) : c.title;
  const tUI = (k, fb) => window.MutalesyeI18n ? (window.MutalesyeI18n.t(k) !== k ? window.MutalesyeI18n.t(k) : fb) : fb;
  const getSeason = () => (localStorage.getItem('mutalesye.season') || 'winter') === 'summer' ? 'summer' : 'winter';
  const seasonImg = url => {
    if (!url || getSeason() !== 'winter') return url;
    return String(url)
      .replace(/^assets\/tiles\/(\d{3}\.webp)$/, 'assets/tiles-winter/$1')
      .replace(/^assets\/camps\//, 'assets/camps-winter/')
      .replace(/^assets\/cover-hero\.jpg$/, 'assets/cover-hero-winter.jpg');
  };
  const {chapters,heroNotes}=FOREST_BOOK;
  const article=document.getElementById('article');
  const contents=document.querySelector('.contents');
  const groups=[
    ['Полянки и стоянки',['neutral','fortress','sanctuary','shelter','shout']],
    ['Пути и переходы',['direction','knight','slide','flight','launch','cave','portal','home']],
    ['Задержки и отступления',['skip','delay','trap','confusion','retreat','lair']],
    ['Разведка',['reveal','lookout','rotate','swap','corruption','quake']],
    ['Добыча и припасы',['treasure','special_treasure','source']],['Союзники',['ally']],
    ['Дополнение «Трансформеры» (T01–T10)',['transformer']]
  ];
  const byId=new Map(tiles.map(t=>[t.id,t]));
  const group=c=>c.expansion==='transformers'?'Дополнение «Трансформеры» (T01–T10)':(groups.find(g=>g[1].includes(c.kind))?.[0]||'Другие');
  const filter={search:'',group:''};
  const elem=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n;};
  const link=(id,label)=>{const a=elem('a',label);a.href='#'+id;return a;};
  const img=(src,alt)=>{const n=elem('img');n.src=src;n.alt=alt;return n;};
  const nav=()=>elem('nav',null,'route-nav');
  const opt=(value,label)=>{const n=elem('option',label);n.value=value;return n;};
  const mobile=elem('select',null,'mobile-contents');mobile.setAttribute('aria-label','Перейти к разделу');
  mobile.append(opt('cards','Каталог карточек'));
  function menuItem(parent,id,label){parent.append(link(id,label));mobile.append(opt(id,label));}
  for(const c of chapters)menuItem(document.getElementById('chapters'),c.id,c.title);
  PRINT_CHAPTERS.forEach((c,i)=>menuItem(document.getElementById('printLinks'),'book-'+(i+1),'V5 · '+c.title));
  contents.prepend(mobile);mobile.onchange=()=>{location.hash=mobile.value;};
  function section(title,body){article.append(elem('h2',title),elem('p',body));}
  function related(ids){const n=nav();for(const id of ids){
    const name=chapters.find(c=>c.id===id)?.title || byId.get(id.replace('card-',''))?.title || (id==='cards'?'Все карточки':id);
    n.append(link(id,name));
  }article.append(n);}
  function title(text){document.title=text+' · Муталесье';}
  function chapter(c){
    title(c.title);article.append(elem('h1',c.title),elem('p',c.lead,'lead'));
    if(c.id==='start'){const cover=img(MUTALESYE_DATA.cover,'Лес Муталесья');cover.className='chapter-cover';article.append(cover);}
    for(const [t,p] of c.parts||[])section(t,p);
    if(c.id==='heroes')for(const [id,name,rule,cargo,card] of heroNotes){
      const row=elem('section',null,'hero-entry'),info=elem('div');
      info.append(elem('h2',name),elem('p',rule),elem('p',cargo),link('card-'+card,byId.get(card).title));
      row.append(img('assets/figures/'+id+'.webp',name),info);article.append(row);
    }
    related(c.links||['cargo','encounter','cards']);
  }
  function printChapter(index){
    const c=PRINT_CHAPTERS[index];title(c.title);article.append(elem('p','Печатное издание · V5','rubric'),elem('h1',c.title));
    c.paragraphs.forEach(p=>article.append(elem('p',p)));
    const n=nav();if(index>0)n.append(link('book-'+index,'← '+PRINT_CHAPTERS[index-1].title));
    if(index+1<PRINT_CHAPTERS.length)n.append(link('book-'+(index+2),PRINT_CHAPTERS[index+1].title+' →'));
    article.append(n);
  }
  function catalog(){
    title('Каталог карточек');article.append(elem('h1','Каталог карточек'));
    const form=elem('div',null,'catalog-filters'),q=elem('input'),select=elem('select');
    q.type='search';q.placeholder='Например, 100 или «рудник»';q.value=filter.search;
    const field=elem('label','Поиск'),category=elem('label','Действие');field.append(q);select.append(opt('','Все действия'));
    groups.forEach(([name])=>select.append(opt(name,name)));select.value=filter.group;category.append(select);
    const scanBtn=elem('button','📷 Найти карточку по фото','catalog-scan-btn');scanBtn.type='button';
    scanBtn.onclick=()=>window.MutalesyeCardScanner?.open({assetPrefix:'./',mode:'rules'});
    const seasonBtn=elem('button',getSeason()==='winter'?'❄️ Тема: Зима':'🌲 Тема: Лето','catalog-scan-btn');seasonBtn.type='button';
    seasonBtn.onclick=()=>{
      const next=getSeason()==='winter'?'summer':'winter';
      try{localStorage.setItem('mutalesye.season',next);}catch{}
      seasonBtn.textContent=next==='winter'?'❄️ Тема: Зима':'🌲 Тема: Лето';
      refresh();
    };
    form.append(field,category,seasonBtn,scanBtn);
    const counter=elem('p');counter.id='counter';counter.setAttribute('role','status');
    const grid=elem('div',null,'cards');article.append(form,counter,grid);
    function refresh(){
      filter.search=q.value;filter.group=select.value;const norm=x=>x.toLowerCase().replace(/ё/g,'е');
      const term=norm(q.value.trim().replace(/^[№#]\s*/,'')),num=/^\d{1,3}$/.test(term)?Number(term):null;
      const matches=tiles.filter(c=>(!filter.group||group(c)===filter.group) && (num!==null?(Number(c.id)===num||c.print_number===num):norm(c.id+' '+(c.source_id||'')+' '+(c.family||'')+' '+c.title+' '+cName(c)+' '+(c.effect||'')+' '+ForestGame.rule(c)+' '+group(c)).includes(term)));
      counter.textContent=matches.length+' / '+tiles.length;grid.replaceChildren();
      for(const c of matches){
        const a=link('card-'+c.id,'');a.className='entry';const pic=img(seasonImg(c.image),'');pic.loading='lazy';
        a.append(pic,elem('small','№ '+c.id+' · '+group(c)),elem('strong',cName(c)));grid.append(a);
      }
      if(!matches.length)grid.append(elem('p','С таким запросом карточек нет. Измените название, номер или действие.','empty'));
    }
    q.oninput=refresh;select.onchange=refresh;refresh();
  }
  function cardNotes(c){
    if(c.expansion==='transformers'){
      return [
        ['Дополнение «10 Трансформеров» ('+c.id+' · №'+c.print_number+')','Эта карточка входит в печатную коробку как часть модуля «10 Трансформеров» (T01–T10, всего 127 игровых тайлов + 4 лагеря). Семейство эффекта: «'+c.family+'».'],
        ['Когда срабатывает',c.trigger||'При открытии: один раз.'],
        ['Что происходит по правилам V5',c.effect],
        ['Как использовать в настольной партии','В базовой партии на 117 клеток карточки T01–T10 можно заменить вместо обычных полян № 001–010 (эта карта заменяет № '+c.replaces_base_number+') либо просто замешать дополнительно в большую раскладку, чтобы лес стал более непредсказуемым.']
      ];
    }
    const k=c.kind,v=c.marking?.value||1;
    if(k==='treasure'||k==='special_treasure'||(k==='source'&&ForestGame.isHerbBag(c.id))){
      const bag=k==='source',heart=k==='special_treasure';
      const qtyText=bag?(v===1?'1 мешочек с травами':v+' мешочка с травами'):(v===1?'1 кристалл':v+' кристалла');
      return [
        ['Что появляется на поляне',heart?'Здесь лежит единственное Сердце Леса. Если поляну открыли разведкой издалека, оно останется ждать первого героя.':'При первом открытии здесь появляется '+qtyText+'. Если клетку разведали издалека, находку сразу увидят все игроки.'],
        ['Как забрать',v===1?'Герой со свободными руками может забрать предмет или оставить его на поляне, чтобы идти дальше налегке. Герой с занятыми руками и Отшельник забрать груз не могут.':'Герой со свободными руками может забрать 1 предмет за раз или оставить находки на поляне. Герой с занятыми руками и Отшельник забрать груз не могут.'],
        ['Что даёт доставка в лагерь',bag?'Донесите мешочек до флага своего лагеря — отряд получит 1 свиток спасения. Пока герой несёт мешочек, рядом с ним виден зелёный значок.':'Донесите кристалл до флага своего лагеря — он принесёт +1 очко в счёт отряда. '+(heart?'На карте у героя появится золотой значок Сердца Леса.':'На карте рядом с героем появится голубой значок кристалла.')],
        ['Если зайти сюда снова','Другой герой может забрать оставшиеся предметы. Когда на поляне ничего не останется, это просто безопасная открытая тропа — через неё можно ходить или положить здесь свой груз.']
      ];
    }
    if(k==='source')return [
      ['Что происходит при открытии','Цветочный источник сразу добавляет 1 свиток спасения в запас вашего лагеря (даже если клетку открыли разведкой с соседней поляны).'],
      ['Как использовать свиток','Выходя из лагеря, герой автоматически берёт 1 свиток с собой. Если герой попадёт в ловушку или яму, нажмите «Применить свиток» — он сразу освободится и сможет ходить в этот же ход.'],
      ['Повторный вход','Свиток выдаётся только при первом открытии. Потом через эту поляну можно свободно ходить, в том числе с грузом.']
    ];
    if(k==='ally'){
      const hero=heroNotes.find(h=>h[4]===c.id);
      return [
        ['Как получить союзника','Отряд, который первым открыл эту поляну, получает нового героя — '+hero[1]+' сразу появляется здесь (работает и при разведке издалека).'],
        ['Особая способность',hero[2]],
        ['Перенос груза',hero[3]],
        ['Дальше по игре','Уже в свой следующий ход можно выбрать нового союзника на панели героев и ходить им. При повторном заходе на эту поляну новых союзников не появляется.']
      ];
    }
    if(['direction','knight','slide','flight','launch'].includes(k))return [
      ['Как это работает','Вы заходите на поляну и заканчиваете шаг. В следующий раз, когда выберете этого героя, на карте подсветятся не только соседи, но и дальние клетки для прыжка.'],
      ['Куда можно прыгнуть','На любую открытую клетку ровно через одну поляну (по прямой или по диагонали). Клетка между ними должна существовать, но её эффект при перелёте не срабатывает. Вместо прыжка всегда можно сделать обычный шаг.'],
      ['Можно ли прыгать с грузом','Да! Дальний прыжок с этой поляны работает даже с кристаллом или мешочком в руках. Единственное ограничение: с грузом нельзя атаковать соперника.'],
      ['Повторный вход','Прыжком с этой клетки может пользоваться любой ваш герой, который начинает ход отсюда.']
    ];
    if(k==='cave'||k==='portal'){const type=k==='cave'?'пещеру':'портал';return [
      ['Быстрый переход','Когда герой начинает ход здесь, он может за одно действие мгновенно перенестись в любую другую открытую '+(k==='cave'?'пещеру':'точку портала')+' на карте.'],
      ['Если выход пока один','Пока открыта только одна такая клетка, перенестись некуда — исследуйте лес дальше. Как только откроется вторая, проход между ними заработает.'],
      ['Совет','Удобно быстро доставлять кристаллы: открыли '+type+' рядом со своим лагерем — и в один ход перенесли груз почти к самому дому!']
    ];}
    if(['skip','delay','confusion','trap'].includes(k))return [
      ['Что происходит при входе','Герой попадает в задержку на месте. '+(k==='trap'?'Исключение — Свинка: она спокойно проходит обычные ловушки без остановки!':'От этой задержки не защищена даже Свинка.')+' Если клетку открыли разведкой издалека, она сработает на первом герое, который туда наступит.'],
      ['Как выбраться','В следующий ход выберите этого героя и нажмите «Отдохнуть» (это займёт 1 действие). Либо просто сходите другим героем отряда, а этого освободите позже.'],
      ['Как выйти свитком','Если у героя есть личный свиток спасения, нажмите «Применить свиток» — задержка снимется мгновенно, а ход не потратится.'],
      ['Повторный вход','Препятствие срабатывает только 1 раз. После этого все герои проходят здесь без задержки.']
    ];
    if(['retreat','lair'].includes(k))return [
      ['Что происходит при входе','Герой открывает клетку, пугается препятствия и сразу отступает назад — туда, откуда пришёл. Ход на этом заканчивается. Если клетку разведали издалека, отступление сработает на первом вошедшем.'],
      ['Что будет с грузом','Если герой что-то нёс, груз остаётся у него. Подобрать предметы с этой клетки в момент отступления нельзя.'],
      ['Повторный вход','После первой встречи путь расчищен — в следующий ход сюда можно спокойно зайти и остановиться.']
    ];
    if(['rotate','swap','lookout','quake','corruption','reveal'].includes(k))return [
      ['Что даёт эта поляна','При первом входе автоматически открывается '+(k==='lookout'?'до двух случайных закрытых клеток рядом':'одна случайная закрытая клетка рядом')+' (включая диагонали). Если вокруг всё уже открыто, герой просто остаётся на месте.'],
      ['Если открылась находка или союзник','Кристаллы и мешочки останутся лежать на открытой поляне — их можно забрать позже. А вот союзник или свиток из Цветочного источника достаются вашему отряду сразу!'],
      ['Если открылась ловушка','Герой стоит безопасно на своей клетке и в ловушку не попадает. Она сработает только на том, кто потом наступит на неё. Повторный вход новых клеток не открывает.']
    ];
    if(k==='home')return [
      ['Как это работает','Каждый раз, когда герой заходит сюда, он мгновенно переносится в свой лагерь. При разведке издалека перенос не срабатывает.'],
      ['Если герой несёт груз','Отличный способ быстрой доставки! Кристалл сразу засчитается в очки отряда, мешочек превратится в свиток в лагере, а руки героя снова станут свободными.'],
      ['Многоразовая клетка','Телепортом домой можно пользоваться сколько угодно раз за партию.']
    ];
    if(['fortress','sanctuary','shelter'].includes(k))return [
      ['Безопасное убежище','На этой клетке запрещён бой: герои разных отрядов могут спокойно стоять здесь вместе. Ни вытолкнуть, ни подстрелить героя в убежище нельзя.'],
      ['Находки рядом с соперником','Если на поляне лежит кристалл или мешочек, его можно забрать по обычным правилам (1 предмет в руки), даже если рядом стоит вражеский герой.'],
      ['Когда выходите из убежища','Защита работает только внутри этой клетки. Как только герой сделает шаг на обычную соседнюю поляну — на него снова можно напасть. А те герои, кто остался в убежище, по-прежнему в безопасности.']
    ];
    return [
      ['Обычная поляна',k==='shout'?'Весёлая карточка: открыв воронов, можно всей компанией крикнуть «Кар!». Герой просто остаётся на месте, ход завершён.':'Спокойная открытая поляна без ловушек. Отсюда герой со свободными руками может открывать соседние закрытые клетки.'],
      ['Встреча с соперником','Если сюда заходит боеспособный герой без груза, он вытесняет чужих героев в их лагеря (если только на клетке не стоит Лесной отшельник — он защищает всех вокруг).'],
      ['Удобный проход','По открытым полянам удобно прокладывать безопасный путь с кристаллами обратно к своему лагерю.']
    ];
  }
  function card(c){
    const ct = cName(c);
    title('№ '+c.id+' · '+ct);
    const head=elem('div',null,'card-head'),intro=elem('div');
    const leadRule = c.expansion === 'transformers' ? c.effect : ForestGame.rule(c);
    intro.append(elem('div','№ '+c.id+(c.print_number?' (№'+c.print_number+')':'')+' · '+group(c),'rubric'),elem('h1',ct),elem('p',leadRule,'lead'));
    head.append(img(seasonImg(c.image),ct),intro);article.append(head,elem('p',ForestScenes.line(c),'story'));
    for(const [t,p] of cardNotes(c))section(t,p);
    const note=elem('details',null,'book-note');note.append(elem('summary','Правило печатного издания V5'),elem('p',c.effect));
    const dirs=c.marking?.directions_deg_clockwise_from_north,arrow=['↑','↗','→','↘','↓','↙','←','↖'];
    if(dirs?.length)note.append(elem('p','Направления исходного тайла при верхней стороне на север: '+dirs.map(d=>arrow[((d/45)%8+8)%8]||d+'°').join('  ')));
    article.append(note);const i=tiles.indexOf(c),n=nav();
    if(i>0)n.append(link('card-'+tiles[i-1].id,'← № '+tiles[i-1].id));
    n.append(link('cards','Все карточки'));
    if(i+1<tiles.length)n.append(link('card-'+tiles[i+1].id,'№ '+tiles[i+1].id+' →'));
    article.append(n);
  }
  function draw(){
    const route=location.hash.slice(1)||'start',c=byId.get(route.replace(/^card-/,'')),p=/^book-(\d+)$/.exec(route);
    article.replaceChildren();let selected=route;
    if(route==='cards')catalog();
    else if(route.startsWith('card-')&&c){card(c);selected='cards';}
    else if(p&&PRINT_CHAPTERS[Number(p[1])-1])printChapter(Number(p[1])-1);
    else {const ch=chapters.find(x=>x.id===route)||chapters[0];selected=ch.id;chapter(ch);}
    for(const a of contents.querySelectorAll('a')){if(a.hash==='#'+selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}
    mobile.value=selected;if(selected.startsWith('book-'))document.getElementById('printContents').open=true;
    window.scrollTo(0,0);article.focus({preventScroll:true});
  }
  const mastScanBtn=document.getElementById('rulesScanBtn');
  if(mastScanBtn)mastScanBtn.addEventListener('click',()=>window.MutalesyeCardScanner?.open({assetPrefix:'./',mode:'rules'}));
  window.addEventListener('hashchange',draw);draw();
})();
