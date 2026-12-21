(() => {
  'use strict';
  const tiles=MUTALESYE_DATA.tiles;
  const cName = c => window.MutalesyeCardsI18n ? window.MutalesyeCardsI18n.cardTitle(c) : c.title;
  const tUI = (k, fb) => window.MutalesyeI18n ? (window.MutalesyeI18n.t(k) !== k ? window.MutalesyeI18n.t(k) : fb) : fb;
  const {chapters,heroNotes}=FOREST_BOOK;
  const article=document.getElementById('article');
  const contents=document.querySelector('.contents');
  const groups=[
    ['Полянки и стоянки',['neutral','fortress','sanctuary','shelter','shout']],
    ['Пути и переходы',['direction','knight','slide','flight','launch','cave','portal','home']],
    ['Задержки и отступления',['skip','delay','trap','confusion','retreat','lair']],
    ['Разведка',['reveal','lookout','rotate','swap','corruption','quake']],
    ['Добыча и припасы',['treasure','special_treasure','source']],['Союзники',['ally']]
  ];
  const byId=new Map(tiles.map(t=>[t.id,t]));
  const group=c=>groups.find(g=>g[1].includes(c.kind))?.[0]||'Другие';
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
    groups.forEach(([name])=>select.append(opt(name,name)));select.value=filter.group;category.append(select);form.append(field,category);
    const counter=elem('p');counter.id='counter';counter.setAttribute('role','status');
    const grid=elem('div',null,'cards');article.append(form,counter,grid);
    function refresh(){
      filter.search=q.value;filter.group=select.value;const norm=x=>x.toLowerCase().replace(/ё/g,'е');
      const term=norm(q.value.trim().replace(/^[№#]\s*/,'')),num=/^\d{1,3}$/.test(term)?Number(term):null;
      const matches=tiles.filter(c=>(!filter.group||group(c)===filter.group) && (num!==null?Number(c.id)===num:norm(c.title+' '+cName(c)+' '+ForestGame.rule(c)+' '+group(c)).includes(term)));
      counter.textContent=matches.length+' / '+tiles.length;grid.replaceChildren();
      for(const c of matches){
        const a=link('card-'+c.id,'');a.className='entry';const pic=img(c.image,'');pic.loading='lazy';
        a.append(pic,elem('small','№ '+c.id+' · '+group(c)),elem('strong',cName(c)));grid.append(a);
      }
      if(!matches.length)grid.append(elem('p','С таким запросом карточек нет. Измените название, номер или действие.','empty'));
    }
    q.oninput=refresh;select.onchange=refresh;refresh();
  }
  function cardNotes(c){
    const k=c.kind,v=c.marking?.value||1;
    if(k==='treasure'||k==='special_treasure'||(k==='source'&&ForestGame.isHerbBag(c.id))){
      const bag=k==='source',heart=k==='special_treasure';
      return [
        ['Когда открыли',heart?'На поляне появляется единственное Сердце Леса. При разведке издалека оно останется лежать до прихода героя.':'Запас на этой клетке при первом открытии — '+v+(bag?' меш. с травами.':' шт. обычных кристаллов.')+' Дистанционная разведка покажет находку всем отрядам.'],
        ['При входе','Герой со свободными руками может взять один предмет или выбрать «Оставить на поляне», даже если находка всего одна. Герой с занятыми руками и Отшельник оставляют находки на месте.'],
        ['Доставка',bag?'Донесите мешочек до своего флага. На карте у носителя зелёный значок мешочка. В лагере появится один свиток спасения.':heart?'На карте носителя отмечает золотой кристалл. Доставьте его домой. В новой партии Сердце пополняет запас на один кристалл.':'Голубой кристалл рядом с героем означает, что находка в пути. Когда герой войдёт в свой лагерь, в запасе отряда станет на один кристалл больше.'],
        ['Следующий посетитель','Может подобрать одну из оставшихся находок или пройти налегке. Истощённая клетка остаётся открытой. Сюда можно принести и положить новый груз.']
      ];
    }
    if(k==='source')return [['При открытии','Цветочный источник сразу выдаёт отряду один свиток. Это работает и при разведке соседней клетки.'],['Кто может воспользоваться','На выходе из лагеря герой берёт из запаса один личный свиток. При задержке выберите этого героя и нажмите «Применить свиток». Он сможет продолжить ход.'],['Повторный вход','Запас уже получен. Через открытую клетку можно пройти с грузом, свиток при этом остаётся в запасе отряда.']];
    if(k==='ally'){
      const hero=heroNotes.find(h=>h[4]===c.id);
      return [['Кому достанется союзник','При первом открытии '+hero[1]+' появляется на этой клетке и присоединяется к открывшему отряду. Это может произойти и при разведке на расстоянии.'],['Способность',hero[2]],['Груз',hero[3]],['Дальнейшие ходы','На следующем ходу отряда выберите портрет союзника. Новый визит в жилище другого союзника той же карточки не создаёт.']];
    }
    if(['direction','knight','slide','flight','launch'].includes(k))return [
      ['Вход и остановка','Герой завершает свой шаг здесь. Когда снова выберете этого героя, карта покажет соседние клетки и доступные дальние цели.'],
      ['Как выполнить дальний ход','Выберите открытую лесную клетку ровно в двух шагах по горизонтали, вертикали или диагонали. Между стартом и целью должна существовать лесная клетка. Эффект промежуточной клетки не срабатывает. Можно выбрать и обычный шаг.'],
      ['С грузом','Способность самой местности доступна носителю. На дальнюю открытую безопасную поляну можно прийти даже при наличии соперника. С грузом нельзя начинать бой.'],
      ['Повторное посещение','Дальний ход доступен любому вашему герою, который начинает действие здесь. Картинка и стрелки печатной версии приведены ниже.']
    ];
    if(k==='cave'||k==='portal'){const type=k==='cave'?'пещеру':'портал';return [
      ['Доступные выходы','Начните ход на этой клетке. Кроме обычных шагов станут доступны открытые клетки сети. Для перехода выберите другую открытую '+(k==='cave'?'пещеру.':'клетку портала.')],
      ['Когда маршрут появится','Если открыта только одна клетка сети, исследуйте лес дальше. При следующем посещении можно будет выбрать другой выход, как только он будет разведан.'],
      ['Пример','Герой несёт мешочек. Откройте маршрут через '+type+' ближе к своему лагерю и сделайте переход за одно действие. Для входа на занятую противником клетку действуют общие правила боя.']
    ];}
    if(['skip','delay','confusion','trap'].includes(k))return [
      ['Кого задержит','Клетка сработает при первом входе героя. Если её открыли разведкой, задержка ждёт первого посетителя. '+(k==='trap'?'Свинка проходит обычную ловушку сразу.':'Эта задержка действует и на Свинку.')],
      ['Когда снова ходить','При следующем выборе этого героя нажмите «Отдохнуть», если свитков нет. Это отдельное действие. Можно выбрать другого героя отряда и оставить задержанного на месте.'],
      ['Если есть свиток','Личный свиток этого героя снимает задержку сразу. Груз остаётся у героя, а действие отряда сохраняется. Цифровая пауза требует одного отдыха независимо от значения печатного тайла.'],
      ['Повторный вход','Первый вход уже израсходован. Остальные герои могут посещать эту клетку без новой задержки.']
    ];
    if(['retreat','lair'].includes(k))return [
      ['Первая встреча','Герой открывает местность и возвращается точно на клетку, откуда пришёл. Действие потрачено. Если клетку открывал разведчик издалека, встреча ждёт первого вошедшего.'],
      ['Что с находками','Отступивший сохраняет свой груз. Забрать предмет с клетки встречи в этот вход нельзя.'],
      ['Следующий вход','После первой встречи путь свободен. Прийти и остановиться здесь может тот же герой или соперник.']
    ];
    if(['rotate','swap','lookout','quake','corruption','reveal'].includes(k))return [
      ['Что откроется','При первом входе игра случайно открывает '+(k==='lookout'?'до двух закрытых соседних клеток.':'одну закрытую соседнюю клетку.')+' Учитываются и диагонали. Если закрытых соседей нет, герой просто останавливается здесь.'],
      ['Если увидели находку','Разведчик остаётся на своей клетке. Кристаллы и мешочки будут ждать на открытой поляне. Открытое жилище сразу даёт союзника, а Цветочный источник — свиток.'],
      ['Если увидели ловушку','Дистанционное открытие не задерживает героя. Эффект первого входа сработает на том, кто впоследствии туда наступит. При повторном входе на клетку разведки дополнительного открытия нет.']
    ];
    if(k==='home')return [['Когда срабатывает','Каждый раз при входе герой тут же перемещается в свой лагерь. При раскрытии издалека никто не перемещается.'],['Если руки заняты','Один кристалл, включая Сердце, пополняет коллекцию на один. Мешочек приносит один свиток. Руки доставившего груз героя освободятся.'],['На следующем ходу','Этот герой начинает в лагере. Другой герой отряда может действовать вместо него. На карту возвращения можно прийти снова.']];
    if(['fortress','sanctuary','shelter'].includes(k))return [['Защита','Герои разных отрядов могут одновременно стоять здесь. Вход на клетку и выстрел по ней никого не вытесняют.'],['Находки','Если здесь лежит груз, его можно взять по обычным правилам даже рядом с соперником. Одному носителю доступен один предмет.'],['Когда уходите','Защита принадлежит клетке и продолжает действовать для оставшихся героев. На соседней обычной поляне снова возможен бой.']];
    return [
      ['При входе',k==='shout'?'Открыв воронов, можно всей компанией крикнуть «Кар!». Герой остаётся на месте, и действие завершено.':'Завершите обычный шаг и остановитесь на открытой поляне. Отсюда можно исследовать закрытых соседей, если руки героя свободны.'],
      ['Если клетка занята','На обычной клетке боеспособный герой без груза вытесняет соперников в их лагеря. Присутствие Отшельника защищает всех на клетке.'],
      ['Груз и повторный вход','По открытой поляне можно проводить носителя к своему лагерю. Если другой герой оставил здесь груз, посетитель со свободными руками может подобрать один предмет.']
    ];
  }
  function card(c){
    const ct = cName(c);
    title('№ '+c.id+' · '+ct);
    const head=elem('div',null,'card-head'),intro=elem('div');
    intro.append(elem('div','№ '+c.id+' · '+group(c),'rubric'),elem('h1',ct),elem('p',ForestGame.rule(c),'lead'));
    head.append(img(c.image,ct),intro);article.append(head,elem('p',ForestScenes.line(c),'story'));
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
  window.addEventListener('hashchange',draw);draw();
})();
