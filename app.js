(() => {
  'use strict';
  const data = window.MUTALESYE_DATA, game = window.ForestGame;
  const $ = id => document.getElementById(id);
  const cards = new Map(data.tiles.map(c => [c.id, c]));
  const figure = role => 'assets/figures/' + role + '.webp';
  const saves=window.ForestSaves;
  const dialog = $('dialog'), body = $('dialogBody');
  let state = null, board = null, heroIndex = 0, mode = 'move', count = 2, gridToTile = [];
  let names = Array.from({length:8}, (_,i) => 'Отряд ' + (i + 1));
  let activeSlot=null, partyName='', storeAvailable=true;
  $('sessionName').value=saves.defaultName();
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function button(label, cls, fn) {
    const b = el('button', cls, label);
    b.type = 'button';
    b.addEventListener('click',fn);
    return b;
  }
  function art(url, alt = '') {
    const node = el('img'); node.src = url; node.alt = alt; node.draggable = false;
    return node;
  }
  function cargoName(value){
    if(value==='herb') return 'Мешочек с травами';
    if(value===3) return 'Сердце Леса';
    return value===2 ? '2 кристалла' : '1 кристалл';
  }
  const skillTip=$('skillTip'), skillNotice=$('skillNotice');
  let noticeTimer,tipTimer;
  function skillRow(role,description){
    const row=el('div','skill-row'),copy=el('div');
    copy.append(el('strong','',game.roleNames[role]+' · '+game.skillNames[role]),el('span','',description));
    row.append(art(figure(role)),copy);return row;
  }
  function hideSkillTip(){clearTimeout(tipTimer);skillTip.hidden=true;}
  function showSkillTip(role){
    clearTimeout(tipTimer);
    if(!role || !state || dialog.open){hideSkillTip();return;}
    skillTip.replaceChildren(skillRow(role,game.heroRule(role)));skillTip.hidden=false;
  }
  function deferHideTip(){clearTimeout(tipTimer);tipTimer=setTimeout(hideSkillTip,160);}
  skillTip.onpointerenter=()=>clearTimeout(tipTimer);
  skillTip.onpointerleave=deferHideTip;
  document.addEventListener('pointerdown',e=>{
    if(!e.target.closest('#heroes, #skillTip'))hideSkillTip();
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hideSkillTip();});
  function clearSkillNotice(){clearTimeout(noticeTimer);skillNotice.replaceChildren();}
  function actionFeedback(){
    const notes=[];
    return {notes,onSkill(role,result,tile){
      const title=tile && cards.get(tile.cardId)?.title;
      notes.push({role,text:result+(title?' «'+title+'»':'')+'.',tileIndex:tile?tile.index:-1});
    }};
  }
  const SKILL_META={
    pig:{color:'#ffd86b',badge:'🛡️ Ловушки',icon:'🐷'},
    archer:{color:'#56f0b0',badge:'🏹 Выстрел!',icon:'🏹'},
    engineer:{color:'#6bd8ff',badge:'⚙️ Разведка',icon:'⚙️'},
    raven:{color:'#b2e8ff',badge:'🪶 Перелёт',icon:'🪶'},
    woodsman:{color:'#a7f07c',badge:'🌿 Груз',icon:'🌿'},
    hermit:{color:'#ffe9a6',badge:'✨ Щит',icon:'✨'}
  };
  let bannerTimer=null;
  function showTvBanner(icon,title,detail,tone='info'){
    let box=document.getElementById('tvEventBanner');
    if(!box){
      box=el('div','tv-event-banner');
      box.id='tvEventBanner';
      box.setAttribute('role','status');
      box.setAttribute('aria-live','polite');
      document.body.appendChild(box);
    }
    clearTimeout(bannerTimer);
    box.className='tv-event-banner visible tone-'+tone;
    box.innerHTML='';
    box.append(el('span','tv-banner-icon',icon));
    const txt=el('div','tv-banner-copy');
    txt.append(el('strong','',title));
    if(detail)txt.append(el('span','',detail));
    box.append(txt);
    bannerTimer=setTimeout(()=>box.classList.remove('visible'),5800);
  }
  function heroAbilityReady(p,h,i){
    if(!state || state.finished)return null;
    const isActivePlayer=p.id===state.active;
    const tile=state.tiles[h.pos];
    if(h.role==='hermit' && tile && tile.camp===null){
      return {ready:true,...SKILL_META.hermit};
    }
    if(!isActivePlayer || state.acted || h.delay)return null;
    if(h.role==='archer' && game.shots(state,i).length>0){
      return {ready:true,...SKILL_META.archer};
    }
    if(h.role==='raven' && !h.cargo && tile && tile.camp===null){
      const m=game.moves(state,i);
      const canFly=m.some(idx=>{
        const dst=state.tiles[idx];
        return dst && Math.max(Math.abs(dst.x-tile.x),Math.abs(dst.y-tile.y))===2;
      });
      if(canFly)return {ready:true,...SKILL_META.raven};
    }
    if((h.role==='engineer' || h.role==='pig') && !h.cargo){
      const m=game.moves(state,i);
      const hasClosed=m.some(idx=>state.tiles[idx] && !state.tiles[idx].revealed);
      if(hasClosed)return {ready:true,...SKILL_META[h.role]};
    }
    if(h.role==='woodsman' && (h.cargo || game.lootOptions(h,tile).length>0)){
      return {ready:true,...SKILL_META.woodsman};
    }
    return null;
  }
  function buildCardBullets(card,options={}){
    const k=card.marking?.kind || card.category || card.kind || 'neutral';
    const v=Number(card.marking?.value)||1;
    const titleLower=(card.title||'').toLowerCase();
    const isPit=/ям|колод|провал/.test(titleLower);
    const pigAvoided=(options.skills||[]).some(n=>n.role==='pig');
    const heroName=state && !options.atlas ? state.players[state.active]?.heroes[heroIndex]?.name : 'Герой';
    const bullets=[];
    if(k==='trap'){
      if(pigAvoided){
        bullets.push({icon:'🐷',tone:'magic',title:'Свинка обошла ловушку!',text:'Сработала особая способность — задержки нет, можно спокойно играть дальше.'});
      } else {
        bullets.push({icon:'🕳️',tone:'warn',title:isPit?`Ваш герой (${heroName}) попал в яму!`:`Ваш герой (${heroName}) попал в ловушку!`,text:'Фигурка задержана и не сможет пойти дальше, пока не освободится.'});
        bullets.push({icon:'📜',tone:'good',title:'Освободиться сразу (свиток)',text:'Если у героя есть личный свиток спасения — нажмите «Применить свиток» в панели действий, и он сможет ходить сразу.'});
        bullets.push({icon:'⏳',tone:'info',title:'Выбраться без свитка',text:'В следующий ход нажмите «Отдохнуть» (герой освободится, потратив ход) — или пока походите другим героем отряда.'});
      }
    } else if(['skip','delay','confusion'].includes(k)){
      bullets.push({icon:'⚠️',tone:'warn',title:`Ваш герой (${heroName}) задержан на поляне!`,text:'Преграда не даёт идти дальше — герою нужно передохнуть или снять задержку.'});
      bullets.push({icon:'📜',tone:'good',title:'Снять задержку свитком',text:'Личный свиток спасения мгновенно снимает задержку без потери хода.'});
      bullets.push({icon:'⏳',tone:'info',title:'Отдохнуть в следующий ход',text:'Нажмите «Отдохнуть» в свой следующий ход или отправьте в лес другого героя.'});
    } else if(k==='retreat' || k==='lair'){
      bullets.push({icon:'🐾',tone:'warn',title:`Преграда отбросила героя назад!`,text:`${heroName} отступил на предыдущую клетку.`});
      bullets.push({icon:'✅',tone:'good',title:'Путь теперь свободен',text:'В следующий раз по этой поляне можно пройти без боя и задержек.'});
    } else if(k==='treasure'){
      bullets.push({icon:'💎',tone:'good',title:`Найдены кристаллы (${v} шт.)!`,text:'Можно забрать 1 кристалл в руки или оставить весь запас на поляне.'});
      bullets.push({icon:'🏕️',tone:'info',title:'Доставка в лагерь',text:'Очко начисляется, когда герой принесёт кристалл по открытым полянам домой.'});
      bullets.push({icon:'🧭',tone:'info',title:'Ограничение с грузом',text:'С грузом в руках герой не открывает новые клетки — ходит только по открытым.'});
    } else if(k==='special_treasure'){
      bullets.push({icon:'✨',tone:'magic',title:'Найдено Сердце Леса!',text:'Уникальный артефакт. Его можно взять в руки или оставить на поляне.'});
      bullets.push({icon:'🏕️',tone:'good',title:'Доставка в лагерь',text:'Принесите Сердце Леса в свой лагерь, чтобы добавить кристалл в счёт отряда.'});
    } else if(k==='source' && game.isHerbBag(card.id)){
      bullets.push({icon:'🌿',tone:'good',title:`Найдены мешочки с травами (${v} шт.)!`,text:'Возьмите один мешочек или оставьте запас на поляне.'});
      bullets.push({icon:'📜',tone:'info',title:'Свиток спасения для лагеря',text:'Доставленный в лагерь мешочек добавляет +1 свиток спасения (лечит задержку в яме и ловушках).'});
    } else if(k==='source'){
      bullets.push({icon:'📜',tone:'good',title:`Свитки спасения (+${v}) добавлены в лагерь!`,text:'Герои автоматически берут свиток при выходе из лагеря.'});
      bullets.push({icon:'⚡',tone:'info',title:'Как применить',text:'Свиток мгновенно освобождает героя из ямы, болота или ловушки.'});
    } else if(k==='ally'){
      const id=String(card.id).replace(/\D/g,'');
      const role=({102:'raven',103:'woodsman',104:'hermit'})[id] || 'raven';
      bullets.push({icon:'🤝',tone:'magic',title:`Новый союзник: ${game.roleNames[role]}!`,text:'Союзник сразу присоединился к вашему отряду на этой поляне.'});
      bullets.push({icon:'✨',tone:'good',title:'Способность союзника',text:game.heroRule(role)});
    } else if(k==='home'){
      bullets.push({icon:'🌀',tone:'magic',title:'Мгновенный возврат в лагерь!',text:'Лес перенёс героя прямо домой.'});
      bullets.push({icon:'🏕️',tone:'good',title:'Добыча зачислена',text:'Если герой нёс кристалл или мешочек, они автоматически сданы в лагерь.'});
    } else if(k==='portal' || k==='cave'){
      bullets.push({icon:'🌀',tone:'magic',title:'Тайный переход!',text:'В следующий ход можно перенестись на любую другую открытую клетку такого же типа.'});
    } else if(['direction','slide','launch','flight','knight'].includes(k)){
      bullets.push({icon:'💨',tone:'magic',title:'Дальний рывок!',text:'Отсюда в следующий ход можно пройти сразу через одну клетку (на 2 клетки по прямой или диагонали на открытый тайл).'});
    } else if(['corruption','quake','reveal','rotate','swap','lookout'].includes(k)){
      bullets.push({icon:'🔭',tone:'magic',title:'Разведка чащи!',text:`Лес автоматически открыл соседние поляны (до ${k==='lookout'?2:1} шт.) со всеми находками и союзниками.`});
    } else if(['fortress','sanctuary','shelter'].includes(k)){
      bullets.push({icon:'🛡️',tone:'good',title:'Безопасная стоянка',text:'На этой клетке отряды не могут атаковать друг друга и стрелять.'});
    } else if(k==='shout'){
      bullets.push({icon:'🐦',tone:'info',title:'Крикните «Кар!»',text:'Весёлая встреча с воронами. Герой спокойно остаётся на поляне.'});
    } else {
      bullets.push({icon:'🌲',tone:'info',title:'Спокойная лесная поляна',text:'Преград нет — в следующий ход можно безопасно продолжить путь.'});
    }
    if(options.atlas){
      const atlasJokes={
        trap:'Правило №1: первой в подозрительную яму всегда отправляйте Свинку — у неё встроенный иммунитет и отсутствие страха.',
        delay:'Если герой застрял в болоте — не паникуйте. Скажите, что он просто медитирует и копит мудрость.',
        skip:'Иногда лучший тактический ход — сделать вид, что ты вообще не хотел никуда идти.',
        confusion:'Если вы заблудились в трёх грибах — поздравляем, вы настоящий турист Муталесья.',
        retreat:'Зверь на поляне кусается только один раз — потом ему становится неловко, и он уходит.',
        lair:'В логове главное — вежливо постучаться. А лучше — отправить постучаться соперника.',
        treasure:'Кристалл в руках делает героя богатым, но медленным — и удивительно привлекательным для чужого Лучника.',
        special_treasure:'Сердце Леса светится так ярко, что его видно даже из лагеря соперников. Бегите зигзагами!',
        source:'Травы и свитки — как зонтик: пока несёшь с собой, ямы почему-то не попадаются.',
        ally:'Новый союзник ест за троих, зато работает бесплатно и никогда не просит прибавку.',
        home:'Лесной телепорт в лагерь — единственный бесплатный трансфер в этой чаще.',
        portal:'Портал переносит быстро, но страховка на потерянные шапки не распространяется.',
        cave:'В пещерах темно, зато можно сократить полкарты и эффектно выскочить прямо перед носом у соперника.',
        shout:'Кто крикнет «Кар!» тише всех — тот сам виноват, если вороны на него обидятся.',
        neutral:'Подозрительно спокойная поляна. Наслаждайтесь — за следующим поворотом наверняка яма!'
      };
      const joke=atlasJokes[k] || atlasJokes.neutral;
      bullets.push({icon:'🍄',tone:'magic',title:'Совет бывалого следопыта',text:joke});
    }
    return bullets;
  }
  function triggerSkillMagic(notes, originGridIndex){
    if(!notes || !notes.length)return;
    const first=notes[0];
    const targetGrid=first.tileIndex>=0 && state?.tiles[first.tileIndex] ? toGrid(state.tiles[first.tileIndex]) : -1;
    if(board && typeof board.magicBurst==='function' && originGridIndex>=0){
      board.magicBurst(originGridIndex, first.role, targetGrid);
    }
    window.ForestAudio?.skill(first.role);
    const meta=SKILL_META[first.role]||{icon:'✨'};
    showTvBanner(meta.icon, (game.roleNames[first.role]||'Герой')+' · Способность сработала!', first.text, 'magic');
    setTimeout(()=>{
      const btns=document.querySelectorAll('#heroes button');
      const btn=btns[heroIndex];
      if(btn){btn.classList.remove('skill-triggered');void btn.offsetWidth;btn.classList.add('skill-triggered');}
    },40);
  }
  function announceSkills(notes){
    clearSkillNotice();
    if(!notes.length)return;
    skillNotice.append(...notes.map(n=>skillRow(n.role,n.text)));
    noticeTimer=setTimeout(clearSkillNotice,7000);
  }
  function openDialog(label) {
    hideSkillTip();
    body.replaceChildren();
    dialog.classList.remove('discovery');
    dialog.setAttribute('aria-label',label);
    if (!dialog.open) dialog.showModal();
  }
  function dismiss() { if (dialog.open) dialog.close(); }
  dialog.querySelector('.x').onclick = dismiss;
  dialog.addEventListener('click',e => { if (e.target === dialog) dismiss(); });
  function foot(...buttons) {
    const row = el('div','dialog-foot'); row.append(...buttons); body.append(row);
  }
  function save() {
    try {activeSlot=saves.write('live',partyName,state,heroIndex,activeSlot);storeAvailable=true;return true;}
    catch {storeAvailable=false;return false;}
  }
  function canLeaveUnsaved(){
    return !state || storeAvailable || save() || window.confirm('Не удалось сохранить текущую партию на устройстве. Покинуть её и потерять последние изменения?');
  }
  window.addEventListener('beforeunload',e=>{if(state && !storeAvailable){e.preventDefault();e.returnValue='';}});
  function openRecord(id){
    if(!canLeaveUnsaved())return;
    const slot=saves.read(id);if(!slot){showLibrary('Это сохранение уже недоступно.');return;}
    dismiss();state=slot.state;activeSlot=slot.kind==='live' ? slot : null;
    partyName=slot.kind==='legacy' ? saves.defaultName() : slot.label;
    heroIndex=state.pickupHero ?? Math.min(Math.max(0,Number(slot.hero)||0),state.players[state.active].heroes.length-1);mode='move';
    const upgraded=game.upgradeCargo(state);
    if(slot.kind!=='live' || upgraded)save();
    showGame();if(state.finished)showWinners();
  }
  function recordType(rec){
    return rec.kind==='point'?'Снимок хода':rec.kind==='legacy'?'Партия до обновления':'Автосохранение';
  }
  function rosterText(rec){
    const players=rec.state.players;
    return players.length+(players.length<5?' игрока':' игроков')+' · '+players.map(p=>p.name).join(', ');
  }
  function saveInfo(rec){
    const info=el('div','save-info'),s=rec.state;
    info.append(el('strong','',rec.label),el('span','save-roster',rosterText(rec)),
      el('small','',recordType(rec)+(rec.time?' · '+saves.dateText(rec.time):'')),
      el('small','','Круг '+s.round+' · '+(s.finished?'Завершена':'Ходит '+s.players[s.active].name)+(rec.id===activeSlot?.id?' · Открыта сейчас':'')));
    return info;
  }
  function showLibrary(note=''){
    openDialog('Сохранения');body.append(el('h2','','Сохранения'));
    if(note)body.append(el('p','guidance',note));
    const entries=saves.list();
    const list=el('div','savelist');
    const search=el('input');search.type='search';search.placeholder='Название, игрок или дата';
    const label=el('label','session-label','Найти партию');label.append(search);
    if(entries.length)body.append(label);
    function showMatches(){
      const norm=value=>value.toLocaleLowerCase('ru').replace(/ё/g,'е');
      const words=norm(search.value).trim().split(/\s+/).filter(Boolean);
      const matches=entries.filter(rec=>{
        const text=norm([rec.label,rosterText(rec),recordType(rec),rec.time?saves.dateText(rec.time):''].join(' '));
        return words.every(word=>text.includes(word));
      });
      list.replaceChildren();
      for(const rec of matches){
        const row=el('div','saverow');row.append(saveInfo(rec),button('Открыть','secondary',()=>openRecord(rec.id)));
        if(rec.kind!=='legacy' && rec.id!==activeSlot?.id)row.append(button('Удалить','textbtn',()=>{
          openDialog('Удалить сохранение');body.append(el('h2','','Удалить сохранение?'),el('p','',rec.label));
          foot(button('Назад','secondary',()=>showLibrary()),button('Удалить','primary',()=>{try{saves.remove(rec.id);showResume();showLibrary();}catch{showLibrary('Браузер не разрешил удалить сохранение.');}}));
        }));
        list.append(row);
      }
      if(!matches.length)list.append(el('p','notice',entries.length?'Партии не найдены. Попробуйте другое имя или дату.':'Здесь появятся ваши партии и сохранённые ходы.'));
    }
    search.oninput=showMatches;showMatches();body.append(list);foot(button('Закрыть','secondary',dismiss));
  }
  function checkpoint(){
    openDialog('Сохранить игру');body.append(el('h2','','Сохранить этот ход'));
    const label=el('label','session-label','Название сохранения'), input=el('input');input.maxLength=80;
    input.value=(partyName+' · Круг '+state.round).slice(0,80);label.append(input);body.append(label);
    const msg=el('p','notice','Дата и время добавятся к записи. Последующие ходы продолжат партию отдельно от этой копии.');body.append(msg);
    const commit=()=>{try{saves.write('point',input.value,state,heroIndex);showLibrary('Ход сохранён.');}catch{msg.textContent='Браузер не сохранил копию. Проверьте свободное место или доступ к хранилищу.';}};
    foot(button('Назад','secondary',dismiss),button('Сохранить копию','primary',commit));
    input.addEventListener('keydown',e=>{if(e.key==='Enter')commit();});input.focus();input.select();
  }
  $('libraryBtn').onclick=()=>showLibrary();
  function fullScreen() {
    if (document.fullscreenElement) document.exitFullscreen().catch(()=>{});
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(()=>{
      openDialog('Полный экран'); body.append(el('h2','','Полный экран'),el('p','','Разверните окно браузера на телевизоре и нажмите F11.')); foot(button('Понятно','primary',dismiss));
    });
  }
  $('fullBtn').hidden = !document.fullscreenEnabled;
  $('fullBtn').onclick = fullScreen;
  function bookLink(label,route,cls='book-detail'){
    const a=el('a',cls,label);a.href='rules.html#'+route;a.target='_blank';a.rel='noopener';
    a.title='Открыть в отдельной вкладке';return a;
  }
  function showCard(card, options={}) {
    const atlas = !!options.atlas;
    openDialog(card.title);
    dialog.classList.toggle('discovery', !!options.reveal);
    const fig=el('figure','card-figure'), cap=el('figcaption');
    fig.append(art(card.image, card.title));
    const order=data.tiles.indexOf(card);
    cap.append(el('div','eyebrow',atlas ? 'Атлас леса · ' + (order+1) + ' / ' + data.tiles.length : options.reveal ? 'Новое открытие' : 'Открытый тайл'));
    cap.append(el('h2','',card.title));
    for(const note of options.skills||[])cap.append(skillRow(note.role,note.text));
    const taleText=ForestScenes.line(card);
    if(taleText) cap.append(el('p','card-tale',taleText));
    const bulletList=el('ul','tv-card-bullets');
    for(const b of buildCardBullets(card,options)){
      const li=el('li','tv-bullet tone-'+b.tone);
      li.append(el('span','tv-bullet-icon',b.icon));
      const copy=el('div','tv-bullet-copy');
      copy.append(el('strong','',b.title),el('span','',b.text));
      li.append(copy);
      bulletList.append(li);
    }
    cap.append(bulletList);
    fig.append(cap); body.append(fig,bookLink('Подробные правила ↗','card-'+card.id));
    const outcome=options.event?.replace(/^Открыта новая клетка\.\s*/,'');
    if (outcome) body.append(el('p','guidance',outcome));
    if (atlas) foot(button('Предыдущий','secondary',()=>showCard(data.tiles[(order+116)%117],{atlas:true})),button('Следующий','primary',()=>showCard(data.tiles[(order+1)%117],{atlas:true})));
    else if(options.reveal && state?.pickupHero!=null) lootButtons(state.pickupHero);
    else if(state?.pickupHero!=null) foot(button('Выбрать груз','primary',()=>chooseLoot(state.pickupHero)));
    else if(options.reveal && state.acted && !state.finished) foot(button('К полю','secondary',dismiss),button('Следующий игрок','primary',()=>{dismiss();endTurn();}));
    else foot(button('К полю','primary',dismiss));
  }

  ['003','078','104'].forEach(id=>{
    const card=cards.get(id), b=button('', 'sample', ()=>showCard(card,{atlas:true}));
    b.append(art(card.image),el('span','',card.title)); $('samples').append(b);
  });

  // Funny rotating tips inside «Атлас леса»
  const ATLAS_TIPS=[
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
  ];
  const albumPanel=document.querySelector('.album.panel');
  if(albumPanel){
    let tipIdx=Math.floor(Math.random()*ATLAS_TIPS.length);
    const tipBox=el('div','atlas-tip-box');
    const tipText=el('p','atlas-tip-text',ATLAS_TIPS[tipIdx]);
    const nextTip=button('🎲 Ещё совет','atlas-tip-btn',()=>{
      tipIdx=(tipIdx+1)%ATLAS_TIPS.length;
      tipText.textContent=ATLAS_TIPS[tipIdx];
      window.ForestAudio?.ui('ok');
    });
    tipBox.append(tipText,nextTip);
    albumPanel.append(tipBox);
  }
  function selectCount(n) {
    count=n;
    $('counts').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.n)===n)));
    $('mapSize').value = n>=7 ? '300' : n===6 ? '220' : n===5 ? '200' : '117';
  }
  $('counts').onclick = e => { if(e.target.dataset.n) selectCount(Number(e.target.dataset.n)); };
  $('namesBtn').onclick = ()=>{
    openDialog('Имена игроков'); body.append(el('h2','','Имена игроков'));
    const fields=el('div','names'), inputs=[];
    for(let i=0;i<count;i++){
      const label=el('label','','Игрок '+(i+1)), input=el('input');
      input.type='text'; input.maxLength=24; input.value=names[i];
      label.append(input); fields.append(label); inputs.push(input);
    }
    body.append(fields); foot(button('Сохранить','primary',()=>{
      inputs.forEach((input,i)=>{ names[i]=input.value.trim() || ('Отряд '+(i+1)); }); dismiss();
    }));
  };
  function showGame() {
    hideSkillTip();clearSkillNotice();
    $('lobby').hidden=true; $('table').hidden=false; document.body.classList.add('playing');
    if(!board) board=new ForestBoard($('board'),{
      onCell:chooseCell,
      onHover:()=>{ hideSkillTip(); },
      getInsets:()=>{
        const isMobile = window.innerWidth <= 767;
        const partyEl=document.querySelector('.party.hud');
        const headEl=document.querySelector('.map-head');
        const ordersEl=document.querySelector('.orders');
        const headBottom=headEl ? headEl.getBoundingClientRect().bottom : 64;
        if(isMobile){
          const partyTop=partyEl ? partyEl.getBoundingClientRect().top : window.innerHeight - 160;
          return {
            left: 10,
            right: 48,
            top: headBottom + 8,
            bottom: Math.max(20, window.innerHeight - partyTop + 10)
          };
        }
        const partyRight=partyEl ? partyEl.getBoundingClientRect().right : 12;
        const ordersTop=ordersEl ? ordersEl.getBoundingClientRect().top : window.innerHeight-72;
        return {
          left: Math.min(Math.max(12, partyRight + 16), window.innerWidth * 0.34),
          right: 76,
          top: headBottom + 12,
          bottom: Math.max(16, window.innerHeight - ordersTop + 14)
        };
      },
      onViewChange:view=>{
        $('fit').setAttribute('aria-pressed',String(view.mode==='overview'));
        $('follow').setAttribute('aria-pressed',String(view.mode==='hero'));
      }
    });
    render(); board.focusHero(false); window.scrollTo(0,0);
  }
  $('smaller').onclick=()=>board.zoomBy(1/1.25);
  $('larger').onclick=()=>board.zoomBy(1.25);
  $('fit').onclick=()=>board.resetView();
  $('follow').onclick=()=>board.focusHero();
  $('startForm').onsubmit=e=>{
    e.preventDefault();dismiss();
    partyName=$('sessionName').value.trim()||saves.defaultName();activeSlot=null;
    state=game.create({players:names.slice(0,count),size:Number($('mapSize').value)},data.tiles);
    heroIndex=0;mode='move';save();showGame();
  };
  function showResume(){
    const entries=saves.list();
    $('recentPanel').hidden=!entries.length;
    const recent=$('recentGames');recent.replaceChildren();
    for(const rec of entries.slice(0,3)){
      const row=button('','recent-game',()=>openRecord(rec.id));
      row.append(saveInfo(rec),el('span','resume-arrow','→'));
      row.setAttribute('aria-label','Открыть «'+rec.label+'». '+rosterText(rec)+'. Круг '+rec.state.round);
      recent.append(row);
    }
  }
  $('allSaves').onclick=()=>showLibrary();
  window.addEventListener('storage',e=>{if(!$('lobby').hidden && (!e.key || e.key.startsWith('mutalesye.')))showResume();});
  function leaveTable(){
    if(!canLeaveUnsaved())return;
    dismiss();state=null;activeSlot=null;$('sessionName').value=saves.defaultName();
    $('table').hidden=true; $('lobby').hidden=false; document.body.classList.remove('playing'); showResume(); window.scrollTo(0,0);
  }
  $('mapMenu').onclick=()=>{
    openDialog('Меню партии');body.append(el('h2','','Меню партии'));
    const openCount=state.tiles.filter(t=>t.camp===null && t.revealed).length;
    body.append(el('p','notice',partyName+' · Круг '+state.round+' · Открыто '+openCount+' из '+state.size+' тайлов.'));
    const list=el('div','map-menu-list');
    const audioBtn=button('Звук и музыка природы: '+(window.ForestAudio?.isEnabled()?'Вкл':'Выкл'),'secondary',()=>{
      const on=window.ForestAudio?.toggle();
      audioBtn.textContent='Звук и музыка природы: '+(on?'Вкл':'Выкл');
    });
    list.append(button('Сохранить этот ход','primary',checkpoint),audioBtn,button('Мои сохранения','secondary',()=>showLibrary()),bookLink('Правила и управление ↗','start','secondary book-link'),bookLink('Каталог карточек ↗','cards','secondary book-link'));
    if(document.fullscreenEnabled) list.append(button(document.fullscreenElement ? 'Выйти из полного экрана' : 'Во весь экран','secondary',()=>{dismiss();fullScreen();}));
    list.append(button('В главное меню','secondary',leaveTable));body.append(list);
    foot(button('Вернуться в лес','primary',dismiss));
  };
  $('scoreBtn').onclick=()=>{
    openDialog('Счёт отрядов'); body.append(el('h2','','Счёт отрядов'),el('p','notice',state.target===null?'Побеждает отряд, доставивший в лагерь больше всего кристаллов.':'Эта партия начата по прежним правилам. Цель — '+state.target+' очк.'));
    const list=el('ol','camp-scores');
    state.players.forEach(p=>{
      const row=el('li'), mark=el('span','team-mark');mark.style.setProperty('--team',p.color);
      row.append(mark,el('span','',p.name),el('strong','',String(p.score)));list.append(row);
    });
    body.append(list);foot(button('К полю','primary',dismiss));
  };
  function toGrid(t){return t.y*state.cols+t.x;}
  function allowed(){ if(mode==='inspect') return []; return mode==='shoot' ? game.shots(state,heroIndex) : game.moves(state,heroIndex); }
  function drawBoard(){
    const cells=Array(state.rows*state.cols).fill(null);
    const activePlayer=state.players[state.active], activeHero=activePlayer.heroes[heroIndex];
    gridToTile=Array(cells.length).fill(null);
    for(const tile of state.tiles){
      const isCamp=tile.camp!==null;
      const player=isCamp ? state.players[tile.camp] : null;
      const card=tile.revealed && !isCamp ? cards.get(tile.cardId) : null;
      const index=toGrid(tile);
      gridToTile[index]=tile;
      cells[index]={revealed:tile.revealed,art:card?.image || (isCamp ? data.camps[tile.camp%data.camps.length].image : undefined),
        title:isCamp ? 'Лагерь · '+player.name : card?.title || 'Закрытый тайл',
        campColor:player?.color, deliveryCamp:!state.finished && tile.index===activePlayer.home && !!activeHero.cargo, herbs:tile.herbs||0,
        pieces:[], crystal:tile.crystals+(tile.special ? 3 : 0)};
    }
    state.players.forEach(p=>p.heroes.forEach((h,i)=>{
      const ab=heroAbilityReady(p,h,i);
      cells[toGrid(state.tiles[h.pos])].pieces.push({color:p.color,selected:!state.finished && p.id===state.active && i===heroIndex,label:h.name+' · '+p.name,role:h.role,sprite:figure(h.role),cargo:h.cargo,skillReady:!!ab,skillColor:ab?.color});
    }));
    const h=state.players[state.active].heroes[heroIndex];
    board.render({cols:state.cols,rows:state.rows,cells,seed:state.seed,focusKey:state.active+':'+heroIndex,
      terrain:'assets/terrain/canopy.webp',selectedIndex:state.finished ? -1 : toGrid(state.tiles[h.pos]),
      reachable:allowed().map(i=>toGrid(state.tiles[i])),back:data.back});
  }
  function inspect(tile) {
    if(tile.camp!==null){
      const p=state.players[tile.camp]; openDialog('Лагерь');
      const fig=el('figure','card-figure'); fig.append(art(data.camps[p.id%data.camps.length].image));
      body.append(fig,el('h2','','Лагерь · '+p.name),el('p','',(state.target===null?'Кристаллов в лагере: ':'Доставлено очков: ')+p.score+'. Свитков спасения: '+p.scrolls+'.'));
      foot(button('К полю','primary',dismiss));
    } else if(tile.revealed) showCard(cards.get(tile.cardId));
    else $('event').textContent='Здесь пока лежит закрытый тайл. Герой без груза может открыть его своим ходом.';
  }
  function openTvQuickHub(){
    const p=state.players[state.active];
    openDialog('Выбор героя и меню');
    body.append(el('div','eyebrow',p.name+' · Круг '+state.round),el('h2','','Выбор героя и меню'));
    const list=el('div','map-menu-list');
    p.heroes.forEach((item,i)=>{
      const st=item.delay ? '🕳️ Задержан' : item.cargo==='herb' ? '🌿 Мешочек' : item.cargo ? '💎 Кристалл' : item.pos===p.home ? '🏕️ В лагере' : '🌲 В лесу';
      const ab=heroAbilityReady(p,item,i);
      const label=(i===heroIndex?'★ ':'')+item.name+' — '+st+(ab?' · '+ab.badge:'');
      list.append(button(label, i===heroIndex?'primary':'secondary', ()=>{
        heroIndex=i; mode='move'; if(!state.finished)save(); dismiss(); render(); board.focusHero();
      }));
    });
    list.append(
      button('⚡ Действия героя (выстрел / свиток / отдых / осмотр)','secondary',()=>{dismiss();showHeroActions();}),
      button('🗺️ Вся карта / Приблизить к герою','secondary',()=>{
        dismiss();
        if($('fit').getAttribute('aria-pressed')==='true') $('follow').click();
        else $('fit').click();
      }),
      button('⚙️ Меню партии и звук','secondary',()=>{dismiss();$('mapMenu').click();})
    );
    body.append(list);
    foot(button('Вернуться на карту','primary',dismiss));
  }
  function chooseCell(gridIndex){
    const tile=gridToTile[gridIndex]; if(!tile) return;
    if(mode==='inspect' || state.acted || state.finished) return inspect(tile);
    const curHero=state.players[state.active]?.heroes[heroIndex];
    if(document.documentElement.classList.contains('tv-mode') && curHero && tile.index===curHero.pos){
      return openTvQuickHub();
    }
    if(!allowed().includes(tile.index)) {
      if(tile.revealed) return inspect(tile);
      $('event').textContent='Выберите одну из подсвеченных клеток рядом с героем.'; return;
    }
    const hidden=!tile.revealed, walking=mode==='move';
    const activePlayer=state.players[state.active], activeHero=activePlayer.heroes[heroIndex], start=toGrid(state.tiles[activeHero.pos]);
    const prevScore=activePlayer.score, prevScrolls=activePlayer.scrolls, wasDelay=activeHero.delay;
    const isFlight=activeHero.role==='raven' && Math.max(Math.abs(tile.x-state.tiles[activeHero.pos].x),Math.abs(tile.y-state.tiles[activeHero.pos].y))===2;
    const arrival=walking ? ForestScenes.effect(tile) : null;
    const feedback=actionFeedback();
    const ok=mode==='shoot' ? game.shoot(state,heroIndex,tile.index,feedback) : game.move(state,heroIndex,tile.index,feedback);
    if(!ok) return;
    if(mode==='shoot') window.ForestAudio?.shoot();
    else window.ForestAudio?.step(isFlight);
    if(walking && activeHero.pos===tile.index) board.queueStep(start,toGrid(tile));
    if(walking)board.arrival(toGrid(tile),feedback.notes.some(n=>n.role==='pig')?'trail':arrival);
    mode='move'; save(); render();
    const heroNowGrid=toGrid(state.tiles[activeHero.pos]);
    const delivered=activePlayer.score>prevScore || activePlayer.scrolls>prevScrolls;
    if(delivered){
      window.ForestAudio?.deliver();
      showTvBanner('🏕️','Добыча доставлена в лагерь!',state.lastEvent,'good');
    }
    if(feedback.notes.length){
      triggerSkillMagic(feedback.notes, heroNowGrid);
    }
    if(hidden && tile.revealed){
      const avoided=feedback.notes.some(n=>n.role==='pig');
      window.ForestAudio?.card(tile.kind, avoided);
      if(!wasDelay && activeHero.delay){
        const cTitle=(cards.get(tile.cardId)?.title||'ловушка');
        showTvBanner('🕳️',`${activeHero.name} задержан: «${cTitle}»`,'Нужен личный свиток спасения или отдых в следующий ход.','warn');
      }
      clearSkillNotice();
      showCard(cards.get(tile.cardId),{reveal:true,event:state.lastEvent,skills:feedback.notes});
    }else if(state.pickupHero!=null){
      window.ForestAudio?.card(tile.kind, false);
      chooseLoot(state.pickupHero,feedback.notes);
    }else announceSkills(feedback.notes);
  }
  function showWinners(){
    window.ForestAudio?.victory();
    openDialog('Итоги партии');
    const winners=state.winners.map(i=>state.players[i]);
    body.append(el('div','eyebrow','Итоги партии'),el('h2','',winners.length===1 ? 'Победа!' : 'Ничья!'),el('p','finish-note',winners.map(p=>'«'+p.name+'»').join(', ')+' · '+winners[0].score+(state.target===null?' крист.':' очк.')));
    const list=el('ol'); state.players.slice().sort((a,b)=>b.score-a.score).forEach(p=>list.append(el('li','',p.name+' · '+p.score))); body.append(list);
    foot(button('К полю','secondary',dismiss),button('В меню','primary',leaveTable));
  }
  function endTurn(){
    clearSkillNotice();
    const wasExploring=board.mode==='free';
    if(!game.endTurn(state))return;
    heroIndex=0; mode='move'; save(); render();
    if(state.finished) showWinners();
    else if(wasExploring) board.focusHero();
  }
  function pass(){
    openDialog('Пропустить ход'); body.append(el('h2','','Пропустить ход?'),el('p','','Ход перейдёт к следующему отряду.'));
    foot(button('К полю','secondary',dismiss),button('Пропустить','primary',()=>{dismiss();endTurn();}));
  }
  function lootButtons(i){
    const h=state.players[state.active].heroes[i];
    const labels={crystal:'Взять кристалл',herb:'Взять мешочек',heart:'Взять Сердце Леса'};
    const choices=game.lootOptions(h,state.tiles[h.pos]).map(option=>button(labels[option],'primary',()=>{
      const feedback=actionFeedback();
      if(game.take(state,i,option,feedback)){heroIndex=i;save();dismiss();render();announceSkills(feedback.notes);}
    }));
    foot(...choices,button('Оставить на поляне','secondary',()=>{
      if(game.leaveLoot(state,i)){heroIndex=i;save();render();}
      dismiss();
    }));
  }
  function chooseLoot(i,notes=[]){
    clearSkillNotice();
    openDialog('Выбор груза');
    body.append(el('h2','','Взять находку?'),el('p','',state.players[state.active].heroes[i].name+' может взять один предмет. Со свободными руками можно открывать новые поляны.'));
    for(const note of notes)body.append(skillRow(note.role,note.text));
    lootButtons(i);
  }
  function showHeroActions(){
    const p=state.players[state.active], h=p.heroes[heroIndex];
    openDialog('Действия героя');
    body.append(el('div','eyebrow',p.name),el('h2','',h.name),el('p','',game.heroRule(h.role)));
    const cargo=h.cargo ? cargoName(h.cargo) : 'нет';
    body.append(el('p','notice','Груз: '+cargo+' · Личный свиток: '+(h.scroll||0)+' / 1 · В запасе лагеря: '+p.scrolls));
    const list=el('div','map-menu-list');
    const item=(name,fn)=>list.append(button(name,'secondary',()=>{dismiss();fn();}));
    if(!state.finished && !state.acted){
      if(!h.scroll && h.pos===p.home && p.scrolls)item('Взять свиток в лагере',()=>{game.equipScroll(state,heroIndex);save();render();});
      if(h.delay) item(h.scroll ? 'Использовать свиток' : 'Отдохнуть',()=>{game.rest(state,heroIndex);mode='move';save();render();});
      if(game.shots(state,heroIndex).length) item('Выстрелить',()=>{mode='shoot';render();});
      if(h.cargo && !h.delay) item('Оставить груз',()=>{game.drop(state,heroIndex);mode='move';save();render();});
      if(!h.delay && game.lootOptions(h,state.tiles[h.pos]).length)item('Взять находку',()=>chooseLoot(heroIndex));
      item('Пропустить ход',pass);
    }
    item('Осмотреть местность',()=>{mode='inspect';render();});
    body.append(list);foot(button('К полю','primary',dismiss));
  }
  $('moreActions').onclick=showHeroActions;
  function render(){
    const p=state.players[state.active], h=p.heroes[heroIndex];
    $('round').textContent=(state.finalRound!==null && !state.finished ? 'Последний круг' : 'Круг '+state.round);
    $('turnName').textContent=p.name; $('table').style.setProperty('--team',p.color);
    $('selectedRole').textContent=h.name+(h.cargo ? ' · '+cargoName(h.cargo) : '')+(h.scroll ? ' · Свиток' : '');
    $('scoreTotal').textContent=state.target===null?String(p.score):p.score+' / '+state.target;
    $('scoreBtn').setAttribute('aria-label','Счёт всех отрядов. '+p.name+': '+p.score+(state.target===null?' кристаллов в лагере':' из '+state.target));

    // Live all-teams crystals scoreboard strip in top HUD
    let scoreBar=document.getElementById('teamScoresBar');
    if(!scoreBar){
      scoreBar=el('div','team-scores-bar');
      scoreBar.id='teamScoresBar';
      scoreBar.setAttribute('aria-label','Кристаллы всех команд');
      const mapSystem=document.querySelector('.map-system');
      if(mapSystem) mapSystem.prepend(scoreBar);
    }
    scoreBar.replaceChildren();
    state.players.forEach(pl=>{
      const chip=button('','team-score-chip'+(pl.id===state.active?' is-active':''),()=>$('scoreBtn').click());
      chip.style.setProperty('--chip-team',pl.color);
      const dot=el('span','chip-dot');
      const nm=el('span','chip-name',pl.name);
      const val=el('strong','chip-val','💎 '+pl.score);
      chip.append(dot,nm,val);
      scoreBar.append(chip);
    });
    hideSkillTip();
    const heroes=$('heroes');heroes.replaceChildren();
    p.heroes.forEach((item,i)=>{
      const b=button('','roster-token',()=>{
        heroIndex=i;mode='move';if(!state.finished)save();render();board.focusHero();
        heroes.children[i].focus({preventScroll:true});showSkillTip(item.role);
      });
      const status=item.delay ? 'Задержка' : item.cargo ? 'Несёт груз' : item.pos===p.home ? 'В лагере' : 'В лесу';
      b.setAttribute('aria-pressed',String(i===heroIndex));b.setAttribute('aria-label',item.name);
      const description=el('span','sr-only',status+'. '+game.skillNames[item.role]+'. '+game.heroRule(item.role));
      description.id='hero-skill-'+i;b.append(description);b.setAttribute('aria-describedby',description.id);
      b.onpointerenter=e=>{if(e.pointerType!=='touch')showSkillTip(item.role);};b.onpointerleave=deferHideTip;
      b.onfocus=()=>showSkillTip(item.role);b.onblur=deferHideTip;
      const avatar=el('span','hero-avatar');
      avatar.append(art(figure(item.role)));
      if(item.scroll){const mark=el('span','scroll-badge','📜');mark.setAttribute('aria-label','Свиток спасения');avatar.append(mark);}
      if(item.cargo==='herb'){const badge=art('assets/herb-bag.svg','Мешочек с травами');badge.className='herb-badge';avatar.append(badge);}
      if(item.delay || (item.cargo && item.cargo!=='herb')) avatar.append(el('small','token-status',item.delay ? '🕳️' : '💎'));
      b.append(avatar);

      const meta=el('div','hero-meta');
      meta.append(el('strong','hero-name',item.name));
      const statusText=item.delay ? '🕳️ Задержан' : item.cargo==='herb' ? '🌿 Мешочек' : item.cargo ? '💎 Несёт кристалл' : item.pos===p.home ? '🏕️ В лагере' : '🌲 В лесу';
      meta.append(el('span','hero-state'+(item.delay?' is-delay':''),statusText));
      const readyAb=heroAbilityReady(p,item,i);
      if(readyAb){
        b.classList.add('skill-ready');
        b.style.setProperty('--skill-glow', readyAb.color);
        meta.append(el('span','skill-ready-pill',readyAb.badge));
      }
      b.append(meta);
      heroes.append(b);
    });
    let hint=state.lastEvent;
    if(state.finished) hint='Партия завершена.';
    else if(mode==='inspect') hint='Выберите открытую поляну для осмотра.';
    else if(mode==='shoot') hint='Выберите цель для выстрела.';
    else if(!state.acted && h.delay) hint='Герой задержан. Можно отдохнуть или выбрать другого.';
    else if(!state.acted) hint=h.cargo ? 'Несите добычу по открытым полянам к флагу своего лагеря.' : 'Золотые метки показывают доступные ходы.';
    $('event').textContent=hint+(storeAvailable ? '' : ' Сохранение в браузере недоступно.');
    const actions=$('actions'); actions.replaceChildren();
    const action=(text,cls,fn)=>actions.append(button(text,cls,fn));
    if(state.finished) action('Итоги партии','primary',showWinners);
    else if(mode!=='move') action('К обычному ходу','secondary',()=>{mode='move';render();});
    else if(state.pickupHero!=null) action('Выбрать груз','primary',()=>chooseLoot(state.pickupHero));
    else if(state.acted) action('Следующий игрок','primary',endTurn);
    else if(h.delay) action(h.scroll ? 'Применить свиток' : 'Отдохнуть','primary',()=>{game.rest(state,heroIndex);mode='move';save();render();});
    else action('Осмотр','secondary',()=>{mode='inspect';render();});
    if(h.cargo && !state.finished) action('Показать лагерь','secondary locate-camp',()=>board.panToCell(toGrid(state.tiles[p.home])));
    drawBoard();
  }
  showResume();
})();
