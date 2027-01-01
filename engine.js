/* Муталесье. Локальная редакция для общего экрана. */
(function (global) {
  'use strict';

  const VERSION = 1;
  const layouts = {64: [8, 8], 117: [11, 11], 200: [15, 14], 220: [16, 14], 300: [18, 17]};
  const colors = ['#eab753', '#e78070', '#85be8b', '#d2d6e6', '#77b8d0', '#b797dc', '#eb93bd', '#9da8ff'];
  const roleNames = {pig: 'Свинка', archer: 'Лучник', engineer: 'Инженер', woodsman: 'Лесовичок', raven: 'Ворон-проводник', hermit: 'Лесной отшельник'};
  const tr = (key, params, fallback) => {
    if (global.MutalesyeI18n) {
      const res = global.MutalesyeI18n.t(key, params);
      if (res !== key) return res;
    }
    if (!params) return fallback || key;
    return (fallback || key).replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? String(params[k]) : '{' + k + '}'));
  };
  const hName = h => roleNames[h.role] || h.name;
  const safeKinds = new Set(['camp', 'fortress', 'sanctuary', 'shelter', 'revive']);
  const jumpKinds = new Set(['direction', 'slide', 'launch', 'flight', 'knight', 'springboard']);
  const portalKinds = new Set(['portal', 'cave', 'portal_wells', 'portal_magic']);
  const peekKinds = new Set(['corruption', 'quake', 'reveal', 'rotate', 'swap', 'swap_open', 'swap_closed', 'lookout', 'mirror']);
  const uniqueKinds = new Set(['special_treasure', 'ally']);
  const directions = [[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];
  const coordinateCache = new WeakMap();
  const kindOf = card => card.marking?.kind || card.category || card.kind || 'neutral';
  const valueOf = card => Number(card.marking?.value) || 1;
  const coord = (x, y) => x + ',' + y;
  const distance = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
  const makeHero = (role, pos) => ({role, name: roleNames[role], pos, cargo: 0, scroll: 0, delay: 0});

  function seedNumber(value) {
    let hash = 2166136261;
    for (const ch of String(value)) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619);
    return hash >>> 0;
  }

  function random(source) {
    source.rng = (Math.imul(source.rng, 1664525) + 1013904223) >>> 0;
    return source.rng / 4294967296;
  }

  function shuffle(array, source) {
    for (let i = array.length - 1; i > 0; --i) {
      const j = Math.floor(random(source) * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function coordinates(state) {
    if (!coordinateCache.has(state)) {
      coordinateCache.set(state, new Map(state.tiles.map(t => [coord(t.x, t.y), t])));
    }
    return coordinateCache.get(state);
  }

  function at(state, x, y) { return coordinates(state).get(coord(x, y)); }

  // Take equally spaced gates around the four sides, starting with the north side.
  function gatesFor(w, h, n) {
    const gates = [];
    for (let x = 3; x <= w-2; x++) gates.push({x,y:1,dx:0,dy:-1});
    for (let y = 3; y <= h-2; y++) gates.push({x:w,y,dx:1,dy:0});
    for (let x = w-2; x >= 3; x--) gates.push({x,y:h,dx:0,dy:1});
    for (let y = h-2; y >= 3; y--) gates.push({x:1,y,dx:-1,dy:0});
    const start = Math.floor((w - 5) / 2);
    return Array.from({length:n}, (_,i) => gates[(start + Math.round(i * gates.length / n)) % gates.length]);
  }

  function makeBoard(w, h, size, gates) {
    const tiles = [];
    const grid = [];
    for (let y=1; y<=h; y++) for (let x=1; x<=w; x++) {
      const edgeX = Math.min(x-1,w-x), edgeY = Math.min(y-1,h-y);
      grid.push({x, y, corner: edgeX+edgeY, edge: Math.max(edgeX,edgeY)});
    }
    // Trim the far corners without creating any holes. Gates must have an approach.
    const orderedCorners = grid.slice().sort((a,b) => a.corner-b.corner || a.edge-b.edge);
    const absent = new Set(orderedCorners.filter(t => !gates.some(g => g.x===t.x && g.y===t.y))
      .slice(0, w*h-size));
    for (const t of grid) if (!absent.has(t)) tiles.push(newTile(tiles.length,t.x,t.y));
    gates.forEach((g,i) => {
      const t = newTile(tiles.length,g.x+g.dx,g.y+g.dy);
      Object.assign(t,{camp:i,kind:'camp',revealed:true,used:true});
      tiles.push(t);
    });
    return tiles;
  }

  function newTile(index,x,y) {
    return {index,x,y,camp:null,cardId:null,kind:'neutral',value:1,ally:null,
      revealed:false,used:false,crystals:0,special:false};
  }

  function allyRole(card) {
    const id = String(card.id).replace(/\D/g,'');
    const byId = {'102':'raven','103':'woodsman','104':'hermit'};
    return byId[id] || card.spawns_character?.id?.toLowerCase() || null;
  }

  function dealCards(state, cards, gates) {
    const basic = cards.filter(c => !uniqueKinds.has(kindOf(c)));
    const pool = shuffle(cards.slice(), state);
    while (pool.length < state.size) {
      pool.push(...shuffle(basic.slice(),state).slice(0,state.size-pool.length));
    }
    const remaining = state.tiles.filter(t => t.camp === null);
    const put = (tile, card) => {
      tile.cardId = card.id;
      tile.kind = kindOf(card);
      tile.value = valueOf(card);
      tile.ally = tile.kind === 'ally' ? allyRole(card) : null;
      remaining.splice(remaining.indexOf(tile),1);
    };
    const draw = test => {
      const idx = pool.findIndex(test);
      if (idx < 0) return null;
      return pool.splice(idx,1)[0];
    };
    for (const gate of gates) {
      const tile = at(state,gate.x,gate.y);
      const card = draw(c => kindOf(c)==='neutral');
      put(tile,card);
      tile.revealed = true;
      tile.used = true;
    }
    // A comparable, discoverable deposit at each approach. Other deposits stay shuffled.
    for (const gate of gates) {
      const firstRing = remaining.filter(t => distance(t,gate)===1 &&
        (t.x-gate.x)*gate.dx+(t.y-gate.y)*gate.dy < 0);
      if (!firstRing.length) continue;
      const tile = firstRing[Math.floor(random(state)*firstRing.length)];
      const card = draw(c => kindOf(c)==='treasure' && valueOf(c)===2) ||
        draw(c => kindOf(c)==='treasure');
      put(tile,card);
    }
    const heart = draw(c => kindOf(c)==='special_treasure');
    const inside = remaining.filter(t => t.x>2 && t.y>2 && t.x<state.cols-3 && t.y<state.rows-3);
    if (heart) put((inside.length ? inside : remaining)[Math.floor(random(state)*(inside.length || remaining.length))],heart);
    const locations = shuffle(remaining.slice(),state);
    for (const tile of locations) put(tile,pool.pop());
  }

  function create(options = {}, cards = global.MUTALESYE_DATA?.tiles) {
    if (!Array.isArray(cards) || cards.length !== 117 || new Set(cards.map(c=>c.id)).size!==117)
      throw new Error('Для игры нужен каталог из 117 карт.');
    const count = Array.isArray(options.players) ? options.players.length : Number(options.players ?? 4);
    if (!Number.isInteger(count) || count<2 || count>8) throw new Error('Выберите от двух до восьми игроков.');
    const size = Number(options.size ?? (count>=7 ? 300 : count===6 ? 220 : count===5 ? 200 : 117));
    if (!(size in layouts)) throw new Error('Неизвестный размер леса.');
    const target = null;
    const seed = String(options.seed || ('Лес-' + Math.random().toString(36).slice(2,9)));
    const [w,h] = layouts[size], gates = gatesFor(w,h,count);
    const state = {version:VERSION,seed,size,target,cols:w+2,rows:h+2,round:1,active:0,
      acted:false,finished:false,finalRound:null,winners:[],consecutivePasses:0,
      lastEvent:tr('eng.start',null,'Выберите героя и соседнюю клетку.'),rng:seedNumber(seed),tiles:makeBoard(w,h,size,gates),players:[],
      peaceful:!!options.peaceful,maxRounds:options.maxRounds?Number(options.maxRounds):null,
      heartBonus3:!!options.heartBonus3,luckyEngineer:!!options.luckyEngineer};
    dealCards(state,cards,gates);
    for (let i=0; i<count; i++) {
      const home = size+i;
      const rawName = Array.isArray(options.players) ? options.players[i] : '';
      const name = String(rawName || '').trim().slice(0,32) || tr('squadN',{n:i+1},'Отряд ' + (i+1));
      const heroes = ['pig','archer','engineer'].map(role => {
        const hh = makeHero(role,home);
        if (options.startScroll) hh.scroll = 1;
        return hh;
      });
      state.players.push({id:i,name,color:colors[i],home,score:0,scrolls:options.startScroll?2:0,heroes});
    }
    return state;
  }

  function activeHero(s,i) {
    if (!s || s.finished || s.acted) return null;
    return s.players[s.active]?.heroes[i] || null;
  }

  function enemiesAt(s,index) {
    return s.players.flatMap(p => p.id===s.active ? [] : p.heroes.filter(h => h.pos===index).map(h=>({hero:h,player:p})));
  }
  function protectedAt(s,tile) {
    return !!s.peaceful || safeKinds.has(tile.kind) || s.players.some(p => p.heroes.some(h=>h.pos===tile.index && h.role==='hermit'));
  }
  function canFight(hero) { return !hero.cargo && hero.role!=='woodsman' && hero.role!=='hermit'; }

  function moves(s,i) {
    const hero=activeHero(s,i);
    if (!hero || hero.delay) return [];
    const here=s.tiles[hero.pos], p=s.players[s.active], prospects=new Set();
    function offer(t) {
      if (!t || t.index===here.index || (t.camp!==null && t.camp!==s.active)) return;
      if (hero.cargo && !t.revealed) return;
      if (t.kind==='fortress' && enemiesAt(s,t.index).length) return;
      if (!canFight(hero) && enemiesAt(s,t.index).length && !protectedAt(s,t)) return;
      prospects.add(t.index);
    }
    for (const [dx,dy] of directions) {
      const step=at(s,here.x+dx,here.y+dy);
      offer(step);
      if (here.camp!==null || !step || step.camp!==null) continue;
      if (jumpKinds.has(here.kind) || (hero.role==='raven' && !hero.cargo)) {
        const far=at(s,here.x+2*dx,here.y+2*dy);
        if (far?.revealed && far.camp===null) offer(far);
      }
      if (here.kind==='launch' && (dx===0 || dy===0)) {
        const far3=at(s,here.x+3*dx,here.y+3*dy);
        if (far3?.revealed && far3.camp===null) offer(far3);
      }
    }
    if (here.kind==='knight') {
      for (const [dx,dy] of [[2,1],[2,-1],[-2,1],[-2,-1],[1,2],[1,-2],[-1,2],[-1,-2]]) {
        const kTile=at(s,here.x+dx,here.y+dy);
        if (kTile && kTile.camp===null) offer(kTile);
      }
    }
    if (portalKinds.has(here.kind)) {
      for (const t of s.tiles) if (t.revealed && t.kind===here.kind) offer(t);
    }
    if (here.kind==='hatch' && !hero.cargo) {
      offer(s.tiles[p.home]);
    }
    return Array.from(prospects);
  }

  function shots(s,i) {
    if (s?.peaceful) return [];
    const h=activeHero(s,i);
    if (!h || h.delay || h.role!=='archer' || h.cargo || s.tiles[h.pos].camp!==null) return [];
    const t=s.tiles[h.pos], result=[];
    for (const [dx,dy] of directions) {
      const middle=at(s,t.x+dx,t.y+dy), far=at(s,t.x+2*dx,t.y+2*dy);
      if (middle && middle.camp===null && far?.revealed && !protectedAt(s,far) && enemiesAt(s,far.index).length) result.push(far.index);
    }
    return result;
  }

  function putDown(hero,t) {
    if (hero.cargo==='herb') t.herbs=(t.herbs||0)+1;
    else if (hero.cargo===3) t.special=true;
    else t.crystals+=hero.cargo;
    hero.cargo=0;
  }

  function pushBack(s,t,events) {
    const others=enemiesAt(s,t.index);
    for (const {hero,player} of others) {
      putDown(hero,t);
      hero.pos=player.home;
      hero.delay=0;
    }
    if (others.length) events.push(tr('eng.pushedBack',null,'Соперники отступили в свои лагеря.'));
  }

  function shoot(s,i,index,{onSkill}={}) {
    if (!shots(s,i).includes(index)) return false;
    const events=[tr('eng.archerShot',null,'Лучник выстрелил через клетку.')];
    pushBack(s,s.tiles[index],events);
    onSkill?.('archer',tr('eng.archerSkill',null,'Выстрел заставил соперников отступить с клетки'),s.tiles[index]);
    s.acted=true;
    s.lastEvent=events.join(' ');
    return true;
  }

  function discover(s,t,p,events) {
    if (t.revealed) return;
    t.revealed=true;
    if (t.kind==='treasure') t.crystals=t.value;
    if (t.kind==='special_treasure') t.special=true;
    if (t.kind==='source') {
      p.scrolls+=t.value;
      events.push(tr('eng.scrollsAdded',{n:p.scrolls},'Свитки автоматически отправлены в лагерь. Запас: '+p.scrolls+'.'));
    }
    if (t.kind==='revive' && t.cardId==='074') {
      p.scrolls+=1;
      events.push('Алтарь благословляет отряд: +1 свиток спасения на базу.');
    }
    if (t.ally && roleNames[t.ally]) {
      p.heroes.push(makeHero(t.ally,t.index));
      events.push(tr('eng.allyJoined',{role:roleNames[t.ally]},'В отряде новый союзник: '+roleNames[t.ally]+'.'));
    }
  }

  function exploreNearby(s,t,p,count,events) {
    const closed=directions.map(([dx,dy])=>at(s,t.x+dx,t.y+dy)).filter(a=>a && !a.revealed);
    const revealed=shuffle(closed,s).slice(0,count);
    for (const next of revealed) discover(s,next,p,events);
    if (revealed.length) events.push(tr('eng.scouted',{n:revealed.length},'Разведаны соседние клетки: '+revealed.length+'.'));
    return revealed;
  }

  function isHerbBag() { return false; }

  function lootOptions(h,t) {
    if (!h || h.role==='hermit' || h.cargo || !t || t.camp!==null) return [];
    const options=[];
    if (t.special) options.push('heart');
    if (t.crystals>0) options.push('crystal');
    if (t.herbs>0) options.push('herb');
    return options;
  }

  function collect(h,t,item,onSkill) {
    if(h.role==='woodsman'){
      const load=item==='herb'?tr('herbBag',null,'мешочек с травами'):item==='heart'?tr('forestHeart',null,'Сердце Леса'):tr('crystal1',null,'кристалл');
      onSkill?.('woodsman',tr('eng.woodsmanTake',{load},'Лесовичок взял '+load+' для доставки в лагерь'));
    }
    if (item==='herb') { t.herbs--; h.cargo='herb'; return tr('eng.tookHerb',null,'Герой несёт мешочек с травами. В лагере он даст один свиток спасения.'); }
    if (item==='heart') { t.special=false; h.cargo=3; return tr('eng.tookHeart',null,'Герой несёт Сердце Леса до своего лагеря.'); }
    t.crystals--; h.cargo=1; return tr('eng.tookCrystal',null,'Кристалл у героя. Вернитесь в свой лагерь.');
  }

  function take(s,i,item,{onSkill}={}) {
    const h=s.players[s.active]?.heroes[i];
    if (s.finished || !h || (s.acted && s.pickupHero!==i) || (s.pickupHero==null && h.delay)) return false;
    const t=s.tiles[h.pos];
    if (!lootOptions(h,t).includes(item)) return false;
    s.lastEvent=collect(h,t,item,onSkill); s.pickupHero=null; return true;
  }

  function leaveLoot(s,i) {
    if (s.finished || i==null || s.pickupHero!==i) return false;
    s.pickupHero=null;
    s.lastEvent=tr('eng.leftLoot',null,'Находки остались на поляне. У героя свободны руки.');
    return true;
  }

  function returnHome(s,h,p,events) {
    h.pos=p.home; h.delay=0;
    if (h.cargo==='herb') {
      h.cargo=0; p.scrolls++;
      events.push(tr('eng.deliveredHerb',null,'Мешочек доставлен. Запас лагеря пополнен на один свиток спасения.'));
    } else if (h.cargo) {
      const value=(s.target===null && !s.heartBonus3 && h.cargo===3) ? 1 : h.cargo;
      p.score+=value; h.cargo=0;
      events.push(tr('eng.deliveredCrystal',{n:value},'Добыча в лагере: +'+value+'.'));
      if (s.target!==null && p.score>=s.target && s.finalRound===null) {
        s.finalRound=s.round;
        events.push(tr('eng.finalRoundEvent',null,'Последний круг! У всех останется поровну ходов.'));
      }
    }
  }

  // Old sessions allowed the woodsman to carry two ordinary crystals.
  function upgradeCargo(s) {
    let changed=false;
    for(const p of s.players)for(const h of p.heroes){
      if(h.scroll===undefined){h.scroll=0;changed=true;}
      if(h.cargo!==2)continue;
      if(h.pos===p.home)returnHome(s,h,p,[]);
      else {s.tiles[h.pos].crystals++;h.cargo=1;}
      changed=true;
    }
    return changed;
  }

  function equipScroll(s,i) {
    const p=s.players[s.active],h=activeHero(s,i);
    if(!h || h.pos!==p.home || h.scroll || p.scrolls<1)return false;
    p.scrolls--;h.scroll=1;s.lastEvent=tr('eng.tookScroll',{hero:hName(h)},hName(h)+' берёт один свиток спасения в дорогу.');
    return true;
  }

  function move(s,i,index,{onSkill}={}) {
    if (!moves(s,i).includes(index)) return false;
    const p=s.players[s.active], h=p.heroes[i], t=s.tiles[index], previous=h.pos;
    const first=!t.revealed, firstVisit=!t.used, events=[];
    if(previous===p.home && equipScroll(s,i))events.push(s.lastEvent);
    const wasProtected=protectedAt(s,t);
    const origin=s.tiles[previous];
    const networkStep=portalKinds.has(origin.kind) && origin.kind===t.kind;
    if(h.role==='raven' && !h.cargo && distance(origin,t)===2 && !jumpKinds.has(origin.kind) && !networkStep){
      onSkill?.('raven',tr('eng.ravenSkill',null,'Ворон перелетел через одну клетку на поляну'),t);
    }
    if(wasProtected && !safeKinds.has(t.kind) && enemiesAt(s,index).length){
      onSkill?.('hermit',tr('eng.hermitProtected',null,'Отшельник защитил поляну. Отряды встретились без боя'));
    }
    if (!wasProtected) pushBack(s,t,events);
    h.pos=index; s.acted=true;
    if (t.camp!==null) {
      returnHome(s,h,p,events);
      if (!events.length) events.push(tr('eng.inCamp',{hero:hName(h)},hName(h)+' в лагере.'));
    } else {
      if (first) events.push(tr('eng.openedNew',null,'Открыта новая клетка.'));
      discover(s,t,p,events);
      t.used=true;
      if(firstVisit && t.kind==='trap' && h.role==='pig')onSkill?.('pig',tr('eng.pigSkill',null,'Свинка без задержки прошла ловушку'),t);
      if (firstVisit && ['skip','delay','confusion','trap'].includes(t.kind) && !(t.kind==='trap' && h.role==='pig')) {
        h.delay=1;
        events.push(tr('eng.needsRest',null,'Герою нужна передышка на одно действие.'));
      }
      if (t.kind==='fountain') {
        h.delay=1;
        h.fountainRest=1;
        events.push('Фонтан: герой восстанавливается и пропускает следующий ход (ходите другим героем отряда).');
      }
      if (firstVisit && t.kind==='whirl') {
        if (random(s) < 0.5) events.push('Водоворот леса (d6: 1–3): герой ловко вырвался из корней!');
        else { h.delay=1; events.push('Водоворот леса (d6: 4–6): герой запутался — нужен отдых 1 ход.'); }
      }
      if (firstVisit && t.kind==='witch') {
        if (h.cargo && h.cargo!=='herb') { h.cargo=0; events.push('Ведьма-лес: герой потерял кристалл — он выбыл из игры!'); }
        else if (p.score>0) { p.score--; events.push('Ведьма-лес: ваш отряд потерял 1 кристалл — он выбыл из игры!'); }
        else events.push('Ведьма-лес: кристаллов нет, чары рассеялись.');
      }
      if (firstVisit && t.kind==='lethal') {
        putDown(h,t);
        h.pos=p.home; h.delay=1;
        events.push('Смертельная опасность! Герой выбыл в лагерь, груз остался на поляне. Воскрешение — на Мандале Сердца (№ 106) или Алтаре (№ 074).');
      } else if (firstVisit && (t.kind==='retreat' || t.kind==='lair')) {
        h.pos=previous;
        events.push(tr('eng.retreated',null,'Герой отступил на прежнюю клетку. Путь теперь свободен.'));
      } else if (t.kind==='home') {
        returnHome(s,h,p,events);
        events.push(tr('eng.returnedHome',null,'Лес вернул героя домой.'));
      } else {
        if (t.kind==='revive') {
          let revived=0;
          for (const ally of p.heroes) if (ally!==h && ally.delay) { ally.delay=0; ally.fountainRest=0; revived++; }
          if (revived) events.push('Воскрешение: союзники вашего отряда снова в строю!');
        }
        if (t.kind==='ravens' && !t.ravensUsed && p.heroes.some(ally=>ally.role==='raven')) {
          t.ravensUsed=true;
          const closed=s.tiles.filter(x=>x.camp===null && !x.revealed);
          const pick=shuffle(closed,s).slice(0,3);
          for (const next of pick) discover(s,next,p,events);
          if (pick.length) events.push('Вороны помогли отряду: открыто закрытых карточек: '+pick.length+'!');
        }
        if (firstVisit && peekKinds.has(t.kind)) exploreNearby(s,t,p,t.kind==='mirror'||t.kind==='lookout' ? 2 : 1,events);
        if (firstVisit && (t.kind==='extra_turn' || t.kind==='dash')) {
          s.acted=false;
          events.push(t.kind==='extra_turn' ? 'Песочные часы: сразу делайте ещё один ход этим же героем!' : 'Каменная арка: +1 бесплатный шаг в этот же ход!');
        }
        if (lootOptions(h,t).length) {
          s.pickupHero=i;
          events.push(tr('eng.lootPrompt',null,'Возьмите один предмет или оставьте находки на поляне.'));
        }
        if (first && h.role==='engineer' && random(s)<(s.luckyEngineer ? 2/3 : 1/3)){
          const [found]=exploreNearby(s,t,p,1,events);
          if(found)onSkill?.('engineer',tr('eng.engineerSkill',null,'Разведана соседняя клетка'),found);
        }
        if(h.role==='hermit' && !wasProtected)onSkill?.('hermit',tr('eng.hermitGuard',null,'Отшельник встал на защиту поляны'),t);
      }
    }
    s.lastEvent=events.join(' ') || tr('eng.moved',{hero:hName(h)},hName(h)+' перемещается по лесу.');
    return true;
  }

  function rest(s,i) {
    const h=activeHero(s,i);
    if (!h || !h.delay) return false;
    h.delay=0;
    if (h.scroll) {
      h.scroll=0;
      s.lastEvent=tr('eng.scrollCleared',{hero:hName(h)},'Свиток снимает задержку. '+hName(h)+' может ходить.');
    } else {
      s.acted=true;
      s.lastEvent=tr('eng.rested',{hero:hName(h)},hName(h)+' отдохнул и снова готов к следующему ходу.');
    }
    return true;
  }

  function drop(s,i) {
    const h=activeHero(s,i);
    if (!h || !h.cargo || h.delay || s.tiles[h.pos].camp!==null) return false;
    putDown(h,s.tiles[h.pos]);
    s.lastEvent=tr('eng.dropped',null,'Груз оставлен на клетке. Герой может исследовать лес.');
    return true;
  }

  function endTurn(s) {
    if (!s || s.finished || s.pickupHero!=null) return false;
    s.consecutivePasses=s.acted ? 0 : s.consecutivePasses+1;
    const wrap=s.active===s.players.length-1;
    const exhausted=s.tiles.every(t=>(t.revealed || (s.target===null && t.kind!=='treasure' && t.kind!=='special_treasure')) && !t.special && !t.crystals) &&
      s.players.every(p=>p.heroes.every(h=>!h.cargo || h.cargo==='herb'));
    if ((exhausted || (s.maxRounds && s.round>=s.maxRounds)) && s.finalRound===null) s.finalRound=s.round;
    if (wrap && (s.finalRound!==null || s.consecutivePasses>=3*s.players.length)) {
      s.finished=true;
      const best=Math.max(...s.players.map(p=>p.score));
      s.winners=s.players.filter(p=>p.score===best).map(p=>p.id);
      s.lastEvent=tr('hintFinished',null,'Партия завершена.');
      return true;
    }
    // Clear fountain (barrel-of-rum) rest automatically after the squad finishes a turn with another hero
    const curPlayer=s.players[s.active];
    if (curPlayer && s.acted) {
      for (const hh of curPlayer.heroes) {
        if (hh.fountainRest) {
          if (hh.fountainRest===1) hh.fountainRest=2;
          else { hh.fountainRest=0; hh.delay=0; }
        }
      }
    }
    s.active=(s.active+1)%s.players.length;
    if (wrap) s.round++;
    s.acted=false;
    s.lastEvent=tr('eng.turnNext',{name:s.players[s.active].name},'Ход отряда «'+s.players[s.active].name+'».');
    return true;
  }

  function rule(card, oldTarget=null) {
    if (!card) return '';
    const k=kindOf(card), v=valueOf(card);
    if (global.MutalesyeI18n && global.MutalesyeI18n.lang !== 'ru') {
      if (k==='treasure') return tr('bullets.treasureT',{v})+' '+tr('bullets.treasureD');
      if (k==='special_treasure') return tr('bullets.heartT')+' '+tr('bullets.heartDeliverD');
      if (k==='source' && isHerbBag(card.id)) return tr('bullets.herbsT',{v})+' '+tr('bullets.herbsCampD');
      if (k==='source') return tr('bullets.scrollsT',{v})+' '+tr('bullets.scrollUseD');
      if (k==='ally') { const role=allyRole(card); return tr('bullets.allyT',{role:roleNames[role]||role})+' '+heroRule(role); }
      if (k==='trap') return tr('bullets.trapD')+' '+tr('bullets.scrollFreeD');
      if (['skip','delay','confusion'].includes(k)) return tr('bullets.delayD');
      if (k==='retreat' || k==='lair') return tr('bullets.pathFreeD');
      if (k==='home') return tr('bullets.homeD')+' '+tr('bullets.homeLootD');
      if (k==='portal' || k==='cave') return tr('bullets.portalD');
      if (jumpKinds.has(k)) return tr('bullets.jumpD');
      if (peekKinds.has(k)) return tr('bullets.scoutD',{v:k==='lookout'?2:1});
      if (safeKinds.has(k)) return tr('bullets.safeD');
      if (k==='shout') return tr('bullets.shoutD');
      return tr('bullets.neutralD');
    }
    if (card.effect) return card.effect;
    return 'Нейтральная поляна без особых эффектов.';
  }

  const skillNames={pig:'Проход ловушек',archer:'Выстрел',engineer:'Разведка',raven:'Перелёт',woodsman:'Переноска',hermit:'Мирная защита'};
  function heroRule(role) {
    const localized = tr('heroRules.'+role, null, '');
    if (localized) return localized;
    return ({
      pig:'Проходит яму, верёвочную ловушку и колодец с лебёдкой без задержки. На других трудных клетках отдыхает по общим правилам.',
      archer:'Без груза вне лагеря может вместо шага выстрелить ровно через одну клетку по прямой или диагонали. Соперники на открытой незащищённой цели отступают.',
      engineer:'При открытии новой клетки своим шагом с шансом 1 из 3 разведывает ещё одну закрытую клетку рядом. Сам остаётся на первой.',
      raven:'Без груза вне лагеря может перелететь через одну лесную клетку на открытую поляну по прямой или диагонали.',
      woodsman:'Доставляет в лагерь один кристалл или один мешочек за рейс. В ближнем бою не атакует.',
      hermit:'Защищает всех на своей клетке от ближних атак и выстрелов. Сам не нападает и не переносит груз.'
    })[role] || '';
  }

  function isValid(s,cards=global.MUTALESYE_DATA?.tiles) {
    if (!s || s.version!==VERSION || !layouts[s.size] || !Array.isArray(s.players) || !Array.isArray(cards) ||
        s.players.length<2 || s.players.length>8 || !Array.isArray(s.tiles) || s.tiles.length!==s.size+s.players.length) return false;
    const [w,h]=layouts[s.size], ids=new Set(cards.map(c=>c.id)), n=s.players.length;
    const integer=(x,min,max)=>Number.isInteger(x) && x>=min && x<=max;
    if (s.cols!==w+2 || s.rows!==h+2 || !integer(s.active,0,n-1) || (s.target!==null && !integer(s.target,1,40)) ||
        !integer(s.round,1,Number.MAX_SAFE_INTEGER) || !integer(s.rng,0,0xffffffff) || !Array.isArray(s.winners) ||
        !integer(s.consecutivePasses,0,Number.MAX_SAFE_INTEGER) || typeof s.acted!=='boolean' || typeof s.finished!=='boolean') return false;
    if (!s.tiles.every((t,i)=>t && t.index===i && integer(t.x,0,s.cols-1) && integer(t.y,0,s.rows-1) &&
        (i<s.size ? t.camp===null && ids.has(t.cardId) : t.camp===i-s.size) &&
        typeof t.revealed==='boolean' && typeof t.special==='boolean' && integer(t.crystals,0,1000) &&
        (t.herbs===undefined || integer(t.herbs,0,1000)))) return false;
    if (s.pickupHero!=null && (!s.acted || !integer(s.pickupHero,0,(s.players[s.active]?.heroes?.length||0)-1))) return false;
    return s.players.every((p,i)=>p && p.id===i && p.home===s.size+i && typeof p.name==='string' &&
      integer(p.score,0,1000) && integer(p.scrolls,0,1000) && Array.isArray(p.heroes) && p.heroes.length>=3 && p.heroes.length<=6 &&
      p.heroes.every(h=>h && Object.hasOwn(roleNames,h.role) && integer(h.pos,0,s.tiles.length-1) &&
        (integer(h.cargo,0,3) || h.cargo==='herb') && (h.scroll===undefined || integer(h.scroll,0,1)) && integer(h.delay,0,1)));
  }

  const api={create,moves,move,rest,drop,take,leaveLoot,lootOptions,isHerbBag,equipScroll,upgradeCargo,shots,shoot,endTurn,rule,heroRule,skillNames,roleNames,isValid,colors,VERSION};
  global.ForestGame=api;
  if (typeof module!=='undefined' && module.exports) module.exports=api;
})(globalThis);

