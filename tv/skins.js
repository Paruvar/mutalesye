/* ============================================================================
   Mutalesye Hero Wardrobe, Coin Progression & Premium Skins Store (8 Languages)
   Economy: +10 🪙 per match (+2 🪙 crystal, +5 🪙 win, +5 🪙 online)
   Tiers:
     - Classic (0 🪙)
     - Basic Outfit & Hat (120 🪙, ~12 games)
     - Advanced Outfit (1000 🪙)
     - Master Outfit (2500 🪙)
     - Mythic Premium (€1.99–€2.99 / All-in-One Pack €6.99) — full figure transformation
   ============================================================================ */
(() => {
  'use strict';

  const STORAGE_KEY = 'mutalesye.skins.v2';

  // Configure live checkout URLs here when monetizing (Stripe Payment Links / Google Play / Apple / Steam)
  const STORE_CONFIG = {
    currency: '€',
    checkoutUrls: {
      // 'archer_elf': 'https://buy.stripe.com/...',
      // 'bundle_all': 'https://buy.stripe.com/...'
    },
    promoCodes: {
      'FOREST2026': 'bundle_all',
      'MUTALESYE': 'bundle_all',
      'VIP2026': 'bundle_all',
      'COINS2500': 'coins_2500'
    }
  };

  const ROLES_ORDER = ['pig', 'archer', 'engineer', 'raven', 'woodsman', 'hermit'];

  const CATALOG = [
    // ===== PIGLET =====
    {
      id: 'pig_classic', role: 'pig', tier: 'classic',
      sprite: 'assets/figures/pig.webp', filter: '', aura: null,
      priceCoins: 0, priceEur: null,
      names: { ru: 'Звёздная Свинка', en: 'Starlight Piglet', es: 'Cerdito Estelar', de: 'Sternen-Schweinchen', fr: 'Porcelet Étoilé', pt: 'Porquinho Estelar', zh: '星光小猪', ja: '星明かりの子ブタ' },
      desc: { ru: 'Классическая резная фигурка с синей попоной.', en: 'Classic hand-carved figurine with blue starlight saddle.' }
    },
    {
      id: 'pig_emerald', role: 'pig', tier: 'free',
      sprite: 'assets/skins/pig-emerald.webp', fallbackSprite: 'assets/figures/pig.webp', filter: '', aura: { color: '#6ff2a8', style: 'leaves' },
      priceCoins: 120, priceEur: null,
      names: { ru: 'Лесная Свинка', en: 'Woodland Piglet', es: 'Cerdito del Bosque', de: 'Wald-Schweinchen', fr: 'Porcelet Forestier', pt: 'Porquinho da Floresta', zh: '林野小猪', ja: '森の子ブタ' },
      desc: { ru: 'Изумрудная попона с дубовым листом и венок из листьев. Минимум ~12 игр.', en: 'Emerald oak-leaf blanket & forest wreath. Earned in ~12 matches.' }
    },
    {
      id: 'pig_frost', role: 'pig', tier: 'advanced',
      sprite: 'assets/skins/pig-frost.webp', fallbackSprite: 'assets/figures/pig.webp', filter: '', aura: { color: '#9ceeff', style: 'frost' },
      priceCoins: 1000, priceEur: null,
      names: { ru: 'Зимняя Свинка', en: 'Winter Beanie Piglet', es: 'Cerdito Invernal', de: 'Winter-Schweinchen', fr: 'Porcelet d’Hiver', pt: 'Porquinho de Inverno', zh: '冬日绒帽小猪', ja: '冬帽子の子ブタ' },
      desc: { ru: 'Вязаная шапочка с помпоном, меховая попона со снежинками и морозная аура.', en: 'Knitted pom-pom beanie, fur-trimmed snowflake blanket & frost aura.' }
    },
    {
      id: 'pig_royal', role: 'pig', tier: 'master',
      sprite: 'assets/skins/pig-royal.webp', fallbackSprite: 'assets/figures/pig.webp', filter: '', aura: { color: '#ffd966', style: 'crown' },
      priceCoins: 2500, priceEur: null,
      names: { ru: 'Королевский Кабанчик', en: 'Royal Crown Piglet', es: 'Cerdito Real', de: 'Königs-Schweinchen', fr: 'Porcelet Royal', pt: 'Porquinho Real', zh: '皇家金冠小猪', ja: 'ロイヤル子ブタ' },
      desc: { ru: 'Мастер-образ: золотая корона с рубином, царская бордовая попона и аура искр.', en: 'Master skin: sculpted gold crown, crimson velvet blanket & royal sparkles.' }
    },
    {
      id: 'pig_dragon', role: 'pig', tier: 'premium',
      sprite: 'assets/skins/pig-dragon.webp', fallbackSprite: 'assets/figures/pig.webp', filter: '', aura: { color: '#ff7849', style: 'crown' },
      priceCoins: null, priceEur: '2.99',
      names: { ru: 'Драконья Свинка-Рыцарь', en: 'Dragon Knight Piglet', es: 'Cerdito Caballero Dragón', de: 'Drachenritter-Schweinchen', fr: 'Porcelet Chevalier Dragon', pt: 'Porquinho Cavaleiro Dragão', zh: '龙翼骑士小猪', ja: 'ドラゴン騎士子ブタ' },
      desc: { ru: 'Колоссальный премиум-образ: рогатый драконий шлем, стальные латы, щит и крылья дракона!', en: 'Mythic transformation: horned dragon helm, steel plate barding, shield & dragon wings!' }
    },
    {
      id: 'pig_pirate', role: 'pig', tier: 'premium',
      sprite: 'assets/skins/pig-pirate.webp', fallbackSprite: 'assets/figures/pig.webp', filter: '', aura: { color: '#ffd25a', style: 'crown' },
      priceCoins: null, priceEur: '2.99',
      names: { ru: 'Капитан Свинка-Корсар', en: 'Pirate Captain Piglet', es: 'Cerdito Capitán Pirata', de: 'Piratenkapitän-Schweinchen', fr: 'Porcelet Capitaine Pirate', pt: 'Porquinho Capitão Pirata', zh: '海盗船长小猪', ja: '海賊船長の子ブタ' },
      desc: { ru: 'Колоссальный премиум-образ: треуголка с пером, монокль, капитанский мундир и сундуки с золотом!', en: 'Mythic transformation: feathered tricorne hat, brass monocle, captain coat & overflowing treasure chests!' }
    },

    // ===== ARCHER =====
    {
      id: 'archer_classic', role: 'archer', tier: 'classic',
      sprite: 'assets/figures/archer.webp', filter: '', aura: null,
      priceCoins: 0, priceEur: null,
      names: { ru: 'Лесной Лучник', en: 'Forest Archer', es: 'Arquero del Bosque', de: 'Waldschütze', fr: 'Archer Forestier', pt: 'Arqueiro da Floresta', zh: '森林弓箭手', ja: '森の弓使い' },
      desc: { ru: 'Классическая фигурка следопыта с деревянным луком.', en: 'Classic hand-carved forest ranger figurine.' }
    },
    {
      id: 'archer_autumn', role: 'archer', tier: 'free',
      sprite: 'assets/skins/archer-autumn.webp', fallbackSprite: 'assets/figures/archer.webp', filter: '', aura: { color: '#ffae52', style: 'leaves' },
      priceCoins: 120, priceEur: null,
      names: { ru: 'Осенний Следопыт', en: 'Robin Hood Ranger', es: 'Explorador de Otoño', de: 'Herbst-Waldläufer', fr: 'Rôdeur d’Automne', pt: 'Patrulheiro de Outono', zh: '秋枫游侠', ja: '秋風のレンジャー' },
      desc: { ru: 'Зелёная шляпа с алым пером, осенний кафтан и плащ. Минимум ~12 игр.', en: 'Forest-green feathered cap, autumn russet tunic & mossy cloak (~12 games).' }
    },
    {
      id: 'archer_night', role: 'archer', tier: 'advanced',
      sprite: 'assets/skins/archer-night.webp', fallbackSprite: 'assets/figures/archer.webp', filter: '', aura: { color: '#9ab4ff', style: 'stars' },
      priceCoins: 1000, priceEur: null,
      names: { ru: 'Ночной Капюшон', en: 'Midnight Hood Archer', es: 'Capucha Nocturna', de: 'Nachtkapuzen-Schütze', fr: 'Capuche de Minuit', pt: 'Capuz da Meia-Noite', zh: '夜行兜帽射手', ja: '夜陰のフード弓使い' },
      desc: { ru: 'Глубокий капюшон следопыта, серебристая отделка и тёмно-синий плащ.', en: 'Drooping midnight ranger hood, slate-teal tunic & sapphire cloak.' }
    },
    {
      id: 'archer_starlight', role: 'archer', tier: 'master',
      sprite: 'assets/skins/archer-starlight.webp', fallbackSprite: 'assets/figures/archer.webp', filter: '', aura: { color: '#7ce8ff', style: 'stars' },
      priceCoins: 2500, priceEur: null,
      names: { ru: 'Звёздный Лучник', en: 'Starlight Archer', es: 'Arquero Astral', de: 'Sternenlicht-Schütze', fr: 'Archer Stellaire', pt: 'Arqueiro Estelar', zh: '星辰射手', ja: '星光の弓使い' },
      desc: { ru: 'Мастер-образ: серебряный шлем с полумесяцем, плащ созвездий и кристальный лук.', en: 'Master skin: silver crescent helm, starry cloak & crystal recurve bow.' }
    },
    {
      id: 'archer_elf', role: 'archer', tier: 'premium',
      sprite: 'assets/skins/archer-elf-mage.webp?v=2', fallbackSprite: 'assets/figures/archer.webp', filter: '', aura: { color: '#6effb8', style: 'leaves' },
      priceCoins: null, priceEur: '2.99',
      names: { ru: 'Эльф-Лучник в мантии', en: 'High Elf Mantle Archer', es: 'Elfo Arquero con Manto', de: 'Hochelfen-Bogenschütze', fr: 'Haut-Elfe en Manteau', pt: 'Elfo Arqueiro de Manto', zh: '精灵长袍射手', ja: 'ハイエルフの弓使い' },
      desc: { ru: 'Колоссальный премиум-образ: благородный лесной эльф в золотой мантии с венцом и руническим луком!', en: 'Mythic transformation: noble high elf in emerald-gold mantle robe with leaf crown & rune bow!' }
    },
    {
      id: 'archer_samurai', role: 'archer', tier: 'premium',
      sprite: 'assets/skins/archer-samurai.webp', fallbackSprite: 'assets/figures/archer.webp', filter: '', aura: { color: '#ff6e5c', style: 'crown' },
      priceCoins: null, priceEur: '2.99',
      names: { ru: 'Самурай-Лучник Сёгуна', en: 'Shogun Samurai Archer', es: 'Arquero Samurái Shogun', de: 'Shogun-Samurai-Schütze', fr: 'Archer Samouraï Shogun', pt: 'Arqueiro Samurai Shogun', zh: '幕府武士弓箭手', ja: '将軍侍の弓使い' },
      desc: { ru: 'Колоссальный премиум-образ: алый шлем кабуто с золотым полумесяцем, доспехи и японский лук юми!', en: 'Mythic transformation: crimson kabuto helm with gold crescent, lamellar armor & Japanese yumi bow!' }
    },

    // ===== ENGINEER =====
    {
      id: 'engineer_classic', role: 'engineer', tier: 'classic',
      sprite: 'assets/figures/engineer.webp', filter: '', aura: null,
      priceCoins: 0, priceEur: null,
      names: { ru: 'Мастер-Инженер', en: 'Master Engineer', es: 'Maestro Ingeniero', de: 'Meister-Ingenieur', fr: 'Maître Ingénieur', pt: 'Mestre Engenheiro', zh: '大师工程师', ja: 'マスター技師' },
      desc: { ru: 'Классическая фигурка с жёлтой каской и буром.', en: 'Classic hand-carved miner with hard hat and drill.' }
    },
    {
      id: 'engineer_copper', role: 'engineer', tier: 'free',
      sprite: 'assets/skins/engineer-copper.webp', fallbackSprite: 'assets/figures/engineer.webp', filter: '', aura: { color: '#ffb86b', style: 'crown' },
      priceCoins: 120, priceEur: null,
      names: { ru: 'Медный Механик', en: 'Aviator Copper Mechanic', es: 'Mecánico Aviador', de: 'Kupfer-Mechaniker', fr: 'Mécanicien Aviateur', pt: 'Mecânico Aviador', zh: '赤铜飞行技师', ja: '真鍮の飛行整備士' },
      desc: { ru: 'Кожаная лётная шапка с латунными очками и медный фартук. Минимум ~12 игр.', en: 'Leather aviator cap with brass goggles & burnished copper apron (~12 games).' }
    },
    {
      id: 'engineer_polar', role: 'engineer', tier: 'advanced',
      sprite: 'assets/skins/engineer-polar.webp', fallbackSprite: 'assets/figures/engineer.webp', filter: '', aura: { color: '#8ee6ff', style: 'frost' },
      priceCoins: 1000, priceEur: null,
      names: { ru: 'Полярный Геолог', en: 'Polar Ushanka Geologist', es: 'Geólogo Polar', de: 'Polar-Geologe', fr: 'Géologue Polaire', pt: 'Geólogo Polar', zh: '极地地质师', ja: '極地の地質学者' },
      desc: { ru: 'Меховая шапка-ушанка с ледяным фонарём, зимняя парка и стальной рюкзак.', en: 'Fur-lined polar ushanka with ice headlamp, winter parka & frosted pack.' }
    },
    {
      id: 'engineer_alchemist', role: 'engineer', tier: 'master',
      sprite: 'assets/skins/engineer-alchemist.webp', fallbackSprite: 'assets/figures/engineer.webp', filter: '', aura: { color: '#d88aff', style: 'crystal' },
      priceCoins: 2500, priceEur: null,
      names: { ru: 'Кристальный Алхимик', en: 'Crystal Alchemist', es: 'Alquimista de Cristal', de: 'Kristall-Alchemist', fr: 'Alchimiste de Cristal', pt: 'Alquimista de Cristal', zh: '水晶炼金师', ja: 'クリスタル錬金術師' },
      desc: { ru: 'Мастер-образ: золотой шлем с аметистом, колбы зелий и кристальный бур.', en: 'Master skin: gilded amethyst helmet, glowing potion vials & crystal drill.' }
    },
    {
      id: 'engineer_steampunk', role: 'engineer', tier: 'premium',
      sprite: 'assets/skins/engineer-steampunk.webp', fallbackSprite: 'assets/figures/engineer.webp', filter: '', aura: { color: '#6ef2ff', style: 'crystal' },
      priceCoins: null, priceEur: '2.99',
      names: { ru: 'Стимпанк-Экзокостюм', en: 'Steampunk Mech Engineer', es: 'Ingeniero Exotraje Vapor', de: 'Steampunk-Mech-Ingenieur', fr: 'Ingénieur Exosquelette', pt: 'Engenheiro Steampunk', zh: '蒸汽朋克机甲师', ja: 'スチームパンク装甲技師' },
      desc: { ru: 'Колоссальный премиум-образ: латунная мех-броня, паровые трубы, реактор и мега-бур!', en: 'Mythic transformation: riveted brass exosuit armor, twin smokestacks, reactor core & mega-drill!' }
    },
    {
      id: 'engineer_astronaut', role: 'engineer', tier: 'premium',
      sprite: 'assets/skins/engineer-astronaut.webp', fallbackSprite: 'assets/figures/engineer.webp', filter: '', aura: { color: '#7eeeff', style: 'stars' },
      priceCoins: null, priceEur: '2.99',
      names: { ru: 'Космический Первопроходец', en: 'Retro Space Astronaut', es: 'Ingeniero Astronauta', de: 'Weltraum-Ingenieur', fr: 'Ingénieur Astronaute', pt: 'Engenheiro Astronauta', zh: '星际宇航工程师', ja: '宇宙飛行士エンジニア' },
      desc: { ru: 'Колоссальный премиум-образ: ретро-скафандр со стеклянным куполом, реактивный ранец и плазма-бур!', en: 'Mythic transformation: retro spacesuit with glass bubble helmet, rocket jetpack & plasma drill!' }
    },

    // ===== ALLIES (RAVEN, WOODSMAN, HERMIT) =====
    {
      id: 'raven_classic', role: 'raven', tier: 'classic',
      sprite: 'assets/figures/raven.webp', filter: '', aura: null, priceCoins: 0, priceEur: null,
      names: { ru: 'Ворон-проводник', en: 'Guide Raven', es: 'Cuervo Guía', de: 'Führer-Rabe', fr: 'Corbeau Guide', pt: 'Corvo Guia', zh: '向导乌鸦', ja: '導きのカラス' },
      desc: { ru: 'Классический лесной союзник.', en: 'Classic woodland ally.' }
    },
    {
      id: 'raven_snow', role: 'raven', tier: 'free',
      sprite: 'assets/skins/raven-snow.webp', fallbackSprite: 'assets/figures/raven.webp', filter: '', aura: { color: '#c4f2ff', style: 'frost' },
      priceCoins: 120, priceEur: null,
      names: { ru: 'Снежный Ворон', en: 'Snowy Scarf Raven', es: 'Cuervo Niveo', de: 'Schnee-Rabe', fr: 'Corbeau des Neiges', pt: 'Corvo Nevado', zh: '雪羽围巾乌鸦', ja: '白雪マフラーカラス' },
      desc: { ru: 'Белоснежное оперение со снежинками на крыле и уютный красный шарфик (~12 игр).', en: 'Snow-white plumage with wing snowflakes & cozy crimson winter scarf (~12 games).' }
    },
    {
      id: 'raven_phoenix', role: 'raven', tier: 'premium',
      sprite: 'assets/skins/raven-phoenix.webp', fallbackSprite: 'assets/figures/raven.webp', filter: '', aura: { color: '#ffae42', style: 'crown' },
      priceCoins: null, priceEur: '1.99',
      names: { ru: 'Золотой Феникс-Ворон', en: 'Golden Phoenix Raven', es: 'Cuervo Fénix Dorado', de: 'Goldener Phönix-Rabe', fr: 'Corbeau Phénix Doré', pt: 'Corvo Fênix Dourado', zh: '黄金凤凰鸦', ja: '黄金フェニックス' },
      desc: { ru: 'Колоссальный премиум-образ: огненно-золотой феникс с солнечным гербом и короной-хохолком!', en: 'Mythic transformation: blazing golden phoenix figurine with sun-crest wings & head crest!' }
    },
    {
      id: 'raven_mech', role: 'raven', tier: 'premium',
      sprite: 'assets/skins/raven-mech.webp', fallbackSprite: 'assets/figures/raven.webp', filter: '', aura: { color: '#8ad4ff', style: 'crystal' },
      priceCoins: null, priceEur: '2.49',
      names: { ru: 'Механический Ворон', en: 'Clockwork Automaton Raven', es: 'Cuervo Mecánico', de: 'Uhrwerk-Rabe', fr: 'Corbeau Mécanique', pt: 'Corvo Mecânico', zh: '发条机械乌鸦', ja: 'からくり機械カラス' },
      desc: { ru: 'Колоссальный премиум-образ: латунный стимпанк-автоматон с шестерёнками, ключом завода и сапфировым глазом!', en: 'Mythic transformation: antique brass clockwork raven with wing gears, winding key & sapphire eye!' }
    },

    {
      id: 'woodsman_classic', role: 'woodsman', tier: 'classic',
      sprite: 'assets/figures/woodsman.webp', filter: '', aura: null, priceCoins: 0, priceEur: null,
      names: { ru: 'Лесовичок', en: 'Woodsman', es: 'Duende del Bosque', de: 'Waldgeist', fr: 'Lutin des Bois', pt: 'Duende da Floresta', zh: '林中小精灵', ja: '森の小人' },
      desc: { ru: 'Классический хранитель троп.', en: 'Classic woodland carrier.' }
    },
    {
      id: 'woodsman_amber', role: 'woodsman', tier: 'free',
      sprite: 'assets/skins/woodsman-amber.webp', fallbackSprite: 'assets/figures/woodsman.webp', filter: '', aura: { color: '#ffd066', style: 'leaves' },
      priceCoins: 120, priceEur: null,
      names: { ru: 'Янтарный Лесовичок', en: 'Amber Acorn Woodsman', es: 'Duende Ámbar', de: 'Bernstein-Waldgeist', fr: 'Lutin d’Ambre', pt: 'Duende Âmbar', zh: '琥珀橡果精灵', ja: '琥珀どんぐり森人' },
      desc: { ru: 'Осенний янтарный капюшон с золотым жёлудем, бордовый кафтан и корзина шишек (~12 игр).', en: 'Burnt-amber autumn hood with golden acorn, burgundy coat & pinecone basket (~12 games).' }
    },
    {
      id: 'woodsman_spirit', role: 'woodsman', tier: 'premium',
      sprite: 'assets/skins/woodsman-spirit.webp', fallbackSprite: 'assets/figures/woodsman.webp', filter: '', aura: { color: '#78f5ff', style: 'crystal' },
      priceCoins: null, priceEur: '1.99',
      names: { ru: 'Древний Дух Леса', en: 'Ancient Crystal Spirit', es: 'Espíritu Ancestral', de: 'Uralter Kristallgeist', fr: 'Esprit Ancien de Cristal', pt: 'Espírito Ancestral', zh: '远古水晶林灵', ja: '古の水晶精霊' },
      desc: { ru: 'Колоссальный премиум-образ: корона с бирюзовыми кристаллами, рога из желудей, корзина самоцветов и фонарик!', en: 'Mythic transformation: mossy crystal crown, golden acorn antlers, crystal basket & lantern!' }
    },
    {
      id: 'woodsman_mushroom', role: 'woodsman', tier: 'premium',
      sprite: 'assets/skins/woodsman-mushroom.webp', fallbackSprite: 'assets/figures/woodsman.webp', filter: '', aura: { color: '#ff7a6b', style: 'leaves' },
      priceCoins: null, priceEur: '2.49',
      names: { ru: 'Король Мухоморов', en: 'Mushroom King Woodsman', es: 'Rey Champiñón', de: 'Pilzkönig-Waldgeist', fr: 'Roi Champignon', pt: 'Rei Cogumelo', zh: '蘑菇之王精灵', ja: 'キノコ王の森人' },
      desc: { ru: 'Колоссальный премиум-образ: гигантская шляпа-мухомор с короной, бархатная мантия и корзина волшебных грибов!', en: 'Mythic transformation: giant crowned toadstool cap, royal velvet cloak & glowing mushroom basket!' }
    },

    {
      id: 'hermit_classic', role: 'hermit', tier: 'classic',
      sprite: 'assets/figures/hermit.webp', filter: '', aura: null, priceCoins: 0, priceEur: null,
      names: { ru: 'Лесной отшельник', en: 'Forest Hermit', es: 'Ermitaño del Bosque', de: 'Walderemit', fr: 'Ermite Forestier', pt: 'Eremita da Floresta', zh: '森林隐士', ja: '森の隠者' },
      desc: { ru: 'Классический защитник полян.', en: 'Classic sanctuary guardian.' }
    },
    {
      id: 'hermit_autumn', role: 'hermit', tier: 'free',
      sprite: 'assets/skins/hermit-autumn.webp', fallbackSprite: 'assets/figures/hermit.webp', filter: '', aura: { color: '#ffe08a', style: 'leaves' },
      priceCoins: 120, priceEur: null,
      names: { ru: 'Золотой Отшельник', en: 'Golden Autumn Hermit', es: 'Ermitaño Dorado', de: 'Goldener Eremit', fr: 'Ermite Doré', pt: 'Eremita Dourado', zh: '金秋隐士', ja: '黄金の隠者' },
      desc: { ru: 'Ало-золотая осенняя шляпа с кленовыми листьями и вышитая терракотовая мантия (~12 игр).', en: 'Crimson-gold maple-leaf wide hat & embroidered amber-terracotta autumn mantle (~12 games).' }
    },
    {
      id: 'hermit_archmage', role: 'hermit', tier: 'premium',
      sprite: 'assets/skins/hermit-archmage.webp', fallbackSprite: 'assets/figures/hermit.webp', filter: '', aura: { color: '#b8d8ff', style: 'stars' },
      priceCoins: null, priceEur: '1.99',
      names: { ru: 'Звёздный Архимаг', en: 'Celestial Archmage', es: 'Archimago Celestial', de: 'Sternen-Erzmagier', fr: 'Archimage Céleste', pt: 'Arquimago Celestial', zh: '星界大法师', ja: '星界の大魔導士' },
      desc: { ru: 'Колоссальный премиум-образ: остроконечная шляпа мага, мантия созвездий и парящий золотой фонарь над посохом!', en: 'Mythic transformation: pointed starry wizard hat, constellation cloak & floating golden lantern!' }
    },
    {
      id: 'hermit_druid', role: 'hermit', tier: 'premium',
      sprite: 'assets/skins/hermit-druid.webp', fallbackSprite: 'assets/figures/hermit.webp', filter: '', aura: { color: '#6effa6', style: 'leaves' },
      priceCoins: null, priceEur: '2.99',
      names: { ru: 'Древний Друид Дуба', en: 'Ancient Oak Druid', es: 'Druida del Roble', de: 'Uralter Eichendruide', fr: 'Druide du Chêne', pt: 'Druida do Carvalho', zh: '远古橡树德鲁伊', ja: '古の樫のドルイド' },
      desc: { ru: 'Колоссальный премиум-образ: корона из золотых оленьих рогов, сова на плече и посох с цветущим кристаллом!', en: 'Mythic transformation: golden stag-antler crown, carved owl on shoulder & blooming crystal staff!' }
    },
    {
      id: 'hermit_frostking', role: 'hermit', tier: 'premium',
      sprite: 'assets/skins/hermit-frostking.webp', fallbackSprite: 'assets/figures/hermit.webp', filter: '', aura: { color: '#9eeeff', style: 'frost' },
      priceCoins: null, priceEur: '2.99',
      names: { ru: 'Ледяной Волхв Севера', en: 'Frost Sage King', es: 'Rey Sabio Helado', de: 'Eis-Erzmagier', fr: 'Roi Sage des Glaces', pt: 'Rei Sábio Gélido', zh: '北境冰霜法王', ja: '北の氷霜賢王' },
      desc: { ru: 'Колоссальный премиум-образ: ледяная корона с сапфиром, меховая мантия со снежинками и скипетр из алмазного льда!', en: 'Mythic transformation: sapphire ice crown, fur-trimmed snowflake mantle & glacial diamond scepter!' }
    }
  ];

  const UI = {
    ru: {
      btnSkins: 'Скины',
      title: 'Гардероб и скины героев',
      eyebrow: '✨ 120 / 1000 / 2500 🪙 за игры · Эпические Премиум-образы 👑',
      gamesLabel: 'Партий: {n}',
      earnHint: 'Зарабатывайте монеты 🪙 в игре: +10 за партию (мин. 12 игр на 1-й скин), +2 за кристалл, +5 за победу, +5 за онлайн!',
      bundleTitle: '👑 Набор «Легенды Муталесья» — ВСЕ 13 колоссальных Премиум-скинов',
      bundleSub: 'Эльф-Лучник, Самурай, Стимпанк, Астронавт, Дракон, Пират, Архимаг, Друид, Ледяной Волхв, Феникс, Мех-Ворон, Дух Леса и Король Мухоморов + 1000 🪙',
      bundleBtn: 'Открыть всё · €9.99',
      bundleOwned: '👑 Все 13 легендарных образов открыты!',
      promoPh: 'Промокод (для теста: FOREST2026 или COINS2500)',
      promoBtn: 'Активировать',
      promoOk: '🎉 Промокод активирован! Открыты все 13 Премиум-скинов + 1000 🪙!',
      promoCoins: '🎉 +2500 🪙 добавлено в кошелёк!',
      promoBad: 'Промокод не найден. Для теста используйте FOREST2026 или COINS2500.',
      tagClassic: 'Классика',
      tagFree: 'Базовый · 120 🪙',
      tagAdvanced: 'Проработанный · 1000 🪙',
      tagMaster: 'Мастер · 2500 🪙',
      tagPremium: 'Премиум 👑',
      equipped: '✓ Выбран',
      equip: 'Надеть',
      buyCoins: 'Купить за {n} 🪙',
      notEnoughCoins: 'Нужно ещё {n} 🪙 (сыграйте ещё партии — по +10 🪙 за игру!)',
      buyPremium: 'Купить · €{price}',
      premiumCheckoutInfo: 'Оплата магазина подключается при релизе в Steam / Google Play / App Store / Stripe. Чтобы прямо сейчас примерить все 6 легендарных премиум-скинов, введите промокод FOREST2026 ниже!',
      rewardCrystal: '+2 🪙 за кристалл!',
      rewardMatch: '+{n} 🪙 за партию! (Сыграно: {g})',
      close: 'Закрыть',
      roles: { pig: 'Свинка', archer: 'Лучник', engineer: 'Инженер', raven: 'Ворон', woodsman: 'Лесовичок', hermit: 'Отшельник' }
    },
    en: {
      btnSkins: 'Skins',
      title: 'Hero Wardrobe & Skins',
      eyebrow: '✨ 120 / 1000 / 2500 🪙 via Gameplay · Mythic Premium 👑',
      gamesLabel: 'Games: {n}',
      earnHint: 'Earn 🪙 by playing: +10 per match (~12 games for your 1st skin), +2 per crystal, +5 win bonus, +5 online!',
      bundleTitle: '👑 Legends of Mutalesye Pack — ALL 13 Mythic Premium Skins',
      bundleSub: 'High Elf, Samurai, Steampunk, Astronaut, Dragon Knight, Pirate, Archmage, Druid, Frost King, Phoenix, Clockwork Raven, Spirit & Mushroom King + 1000 🪙',
      bundleBtn: 'Unlock All · €9.99',
      bundleOwned: '👑 All 13 Mythic Skins Unlocked!',
      promoPh: 'Promo code (test: FOREST2026 or COINS2500)',
      promoBtn: 'Redeem',
      promoOk: '🎉 Redeemed! All 13 Mythic Premium Skins + 1000 🪙 unlocked!',
      promoCoins: '🎉 +2500 🪙 added to your wallet!',
      promoBad: 'Invalid code. Try FOREST2026 or COINS2500 to test!',
      tagClassic: 'Classic',
      tagFree: 'Basic · 120 🪙',
      tagAdvanced: 'Detailed · 1000 🪙',
      tagMaster: 'Master · 2500 🪙',
      tagPremium: 'Mythic 👑',
      equipped: '✓ Equipped',
      equip: 'Equip',
      buyCoins: 'Unlock · {n} 🪙',
      notEnoughCoins: 'Need {n} more 🪙 (+10 🪙 per match played!)',
      buyPremium: 'Buy · €{price}',
      premiumCheckoutInfo: 'Store checkout activates upon release on Steam / Google Play / App Store / Stripe. Redeem FOREST2026 below to test all 6 mythic skins right now!',
      rewardCrystal: '+2 🪙 Crystal delivered!',
      rewardMatch: '+{n} 🪙 Match complete! (Games: {g})',
      close: 'Close',
      roles: { pig: 'Piglet', archer: 'Archer', engineer: 'Engineer', raven: 'Raven', woodsman: 'Woodsman', hermit: 'Hermit' }
    },
    es: {
      btnSkins: 'Skins', title: 'Armario y Skins de Héroes',
      eyebrow: '✨ 120 / 1000 / 2500 🪙 jugando · Skins Míticos Premium 👑',
      gamesLabel: 'Partidas: {n}',
      earnHint: 'Gana 🪙 jugando: +10 por partida (mín. 12 partidas), +2 por cristal, +5 victoria, +5 online.',
      bundleTitle: '👑 Pack Leyendas — TODOS los 13 Skins Míticos Premium',
      bundleSub: 'Elfo, Samurái, Steampunk, Astronauta, Dragón, Pirata, Archimago, Druida, Rey Helado, Fénix, Cuervo Mecánico, Espíritu y Rey Champiñón + 1000 🪙',
      bundleBtn: 'Desbloquear todo · €9.99', bundleOwned: '👑 ¡Los 13 skins míticos desbloqueados!',
      promoPh: 'Código promo (FOREST2026 o COINS2500)', promoBtn: 'Canjear',
      promoOk: '🎉 ¡13 Skins Míticos + 1000 🪙 desbloqueados!', promoCoins: '🎉 ¡+2500 🪙 añadidos!',
      promoBad: 'Código no válido. Usa FOREST2026 o COINS2500.',
      tagClassic: 'Clásico', tagFree: 'Básico · 120 🪙', tagAdvanced: 'Detallado · 1000 🪙',
      tagMaster: 'Maestro · 2500 🪙', tagPremium: 'Premium 👑',
      equipped: '✓ Equipado', equip: 'Equipar', buyCoins: 'Desbloquear · {n} 🪙',
      notEnoughCoins: 'Faltan {n} 🪙 (+10 🪙 por partida)', buyPremium: 'Comprar · €{price}',
      premiumCheckoutInfo: 'Pago listo para Steam / Google Play / App Store / Stripe. Usa FOREST2026 abajo para probar los 6 skins míticos ahora.',
      rewardCrystal: '+2 🪙 ¡Cristal!', rewardMatch: '+{n} 🪙 ¡Partida terminada!', close: 'Cerrar',
      roles: { pig: 'Cerdito', archer: 'Arquero', engineer: 'Ingeniero', raven: 'Cuervo', woodsman: 'Duende', hermit: 'Ermitaño' }
    }
  };

  function lang() { return window.MutalesyeI18n?.lang || 'ru'; }
  function st(key, params) {
    const d = UI[lang()] || UI.en;
    let s = d[key] || UI.en[key] || UI.ru[key] || key;
    if (params) s = s.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? String(params[k]) : '{' + k + '}'));
    return s;
  }
  function skinName(sk) { return sk.names[lang()] || sk.names.en || sk.names.ru; }
  function skinDesc(sk) { return sk.desc[lang()] || sk.desc.en || sk.desc.ru; }
  function roleName(r) { return (UI[lang()]?.roles || UI.en.roles)[r] || r; }

  function defaultProfile() {
    return {
      coins: 0,
      gamesPlayed: 0,
      redeemed: [],
      owned: ['pig_classic', 'archer_classic', 'engineer_classic', 'raven_classic', 'woodsman_classic', 'hermit_classic'],
      equipped: {
        pig: 'pig_classic', archer: 'archer_classic', engineer: 'engineer_classic',
        raven: 'raven_classic', woodsman: 'woodsman_classic', hermit: 'hermit_classic'
      }
    };
  }

  let profile = defaultProfile();
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      profile = {
        coins: Number.isFinite(raw.coins) ? Math.max(0, Math.floor(raw.coins)) : 0,
        gamesPlayed: Number.isFinite(raw.gamesPlayed) ? Math.max(0, Math.floor(raw.gamesPlayed)) : 0,
        redeemed: Array.isArray(raw.redeemed) ? raw.redeemed.map(String) : [],
        owned: Array.from(new Set([...defaultProfile().owned, ...(Array.isArray(raw.owned) ? raw.owned : [])])),
        equipped: { ...defaultProfile().equipped, ...(raw.equipped || {}) }
      };
    }
  } catch {}

  function persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(profile)); } catch {}
    refreshBadges();
    window.dispatchEvent(new CustomEvent('mutalesye:skinschange'));
  }

  function getById(id) { return CATALOG.find(s => s.id === id) || null; }
  function isOwned(id) {
    const sk = getById(id);
    if (!sk) return false;
    return sk.tier === 'classic' || profile.owned.includes(id);
  }
  function getEquippedId(role) {
    const id = profile.equipped[role];
    const sk = getById(id);
    if (sk && isOwned(sk.id)) return sk.id;
    return role + '_classic';
  }
  function getSkin(role, overrideId = null) {
    if (overrideId) {
      const ov = getById(overrideId);
      if (ov && ov.role === role) return ov;
    }
    return getById(getEquippedId(role)) || CATALOG.find(s => s.role === role && s.tier === 'classic');
  }
  function hasAllPremium() {
    return CATALOG.filter(s => s.tier === 'premium').every(s => isOwned(s.id));
  }

  function showCoinToast(text) {
    let el = document.getElementById('skinToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'skinToast';
      el.className = 'sk-toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add('is-show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('is-show'), 3600);
  }

  function awardCrystal() {
    profile.coins += 2;
    persist();
    showCoinToast(st('rewardCrystal'));
  }

  function awardMatchComplete({ won = false, online = false } = {}) {
    profile.gamesPlayed += 1;
    const reward = 10 + (won ? 5 : 0) + (online ? 5 : 0);
    profile.coins += reward;
    persist();
    showCoinToast(st('rewardMatch', { n: reward, g: profile.gamesPlayed }));
  }

  function unlockWithCoins(id) {
    const sk = getById(id);
    if (!sk || !sk.priceCoins || isOwned(id)) return false;
    if (profile.coins < sk.priceCoins) {
      showCoinToast(st('notEnoughCoins', { n: sk.priceCoins - profile.coins }));
      return false;
    }
    profile.coins -= sk.priceCoins;
    if (!profile.owned.includes(id)) profile.owned.push(id);
    profile.equipped[sk.role] = id;
    window.ForestAudio?.deliver();
    persist();
    renderModal();
    return true;
  }

  function equip(id) {
    const sk = getById(id);
    if (!sk || !isOwned(id)) return false;
    profile.equipped[sk.role] = id;
    window.ForestAudio?.ui('ok');
    persist();
    renderModal();
    return true;
  }

  function buyPremium(idOrBundle) {
    const url = STORE_CONFIG.checkoutUrls[idOrBundle];
    if (url) {
      window.open(url, '_blank', 'noopener');
      return;
    }
    if (modal) {
      const msg = modal.querySelector('#skNotice');
      if (msg) {
        msg.textContent = st('premiumCheckoutInfo');
        msg.hidden = false;
        msg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }

  function redeemPromo(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    const reward = STORE_CONFIG.promoCodes[code];
    const msg = modal?.querySelector('#skNotice');
    if (!reward) {
      if (msg) { msg.textContent = st('promoBad'); msg.hidden = false; }
      return false;
    }
    if (!Array.isArray(profile.redeemed)) profile.redeemed = [];
    if (profile.redeemed.includes(code)) {
      if (msg) { msg.textContent = st('promoBad'); msg.hidden = false; }
      return false;
    }
    profile.redeemed.push(code);
    if (reward === 'bundle_all') {
      CATALOG.filter(s => s.tier === 'premium').forEach(s => {
        if (!profile.owned.includes(s.id)) profile.owned.push(s.id);
      });
      profile.coins += 1000;
      window.ForestAudio?.victory();
      persist();
      if (msg) { msg.textContent = st('promoOk'); msg.hidden = false; }
      renderModal();
      return true;
    }
    if (reward === 'coins_2500') {
      profile.coins += 2500;
      window.ForestAudio?.deliver();
      persist();
      if (msg) { msg.textContent = st('promoCoins'); msg.hidden = false; }
      renderModal();
      return true;
    }
    return false;
  }

  // ==================== MODAL UI ====================
  let modal = null;
  let activeRole = 'archer';

  function injectStyles() {
    if (document.getElementById('mutalesye-skins-css')) return;
    const style = document.createElement('style');
    style.id = 'mutalesye-skins-css';
    style.textContent = `
      .sk-overlay {
        position: fixed; inset: 0; z-index: 9650;
        background: rgba(6, 18, 16, 0.86);
        display: flex; align-items: center; justify-content: center;
        padding: max(8px, env(safe-area-inset-top)) max(10px, env(safe-area-inset-right)) max(8px, env(safe-area-inset-bottom)) max(10px, env(safe-area-inset-left));
      }
      .sk-overlay[hidden] { display: none !important; }
      .sk-shell {
        width: min(1080px, 100%); max-height: calc(100dvh - 16px);
        display: flex; flex-direction: column; overflow: hidden;
        background: linear-gradient(155deg, #1b3830 0%, #122622 58%, #0e1d1c 100%);
        border: 1.5px solid rgba(255, 232, 174, 0.45);
        border-radius: 20px; box-shadow: 0 28px 80px rgba(0, 0, 0, 0.78);
        color: #f4f8f0;
      }
      .sk-head {
        flex: none; position: relative; padding: 14px 20px;
        background: url("assets/menu-banner.jpg") center 50% / cover no-repeat;
        border-bottom: 1px solid rgba(255, 234, 178, 0.28);
        display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
      }
      .sk-head::before {
        content: ""; position: absolute; inset: 0;
        background: linear-gradient(90deg, rgba(10, 26, 22, 0.90) 0%, rgba(10, 26, 22, 0.65) 55%, rgba(10, 26, 22, 0.88) 100%);
      }
      .sk-head > * { position: relative; z-index: 1; }
      .sk-eyebrow { display: block; font: 700 0.70rem/1.2 system-ui, sans-serif; letter-spacing: 0.08em; text-transform: uppercase; color: #ffe49c; margin-bottom: 2px; }
      .sk-head h2 { margin: 0; font: 700 1.35rem/1.15 Georgia, serif; color: #fff6de; }
      .sk-wallet { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .sk-coin-pill {
        display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px;
        background: rgba(12, 30, 26, 0.86); border: 1.5px solid rgba(255, 220, 124, 0.65);
        color: #ffe8a3; font: 800 0.92rem/1 system-ui, sans-serif;
      }
      .sk-games-pill {
        padding: 6px 11px; border-radius: 999px;
        background: rgba(255, 255, 255, 0.10); border: 1px solid rgba(226, 246, 232, 0.26);
        color: #dff2e8; font: 650 0.80rem/1 system-ui, sans-serif;
      }
      .sk-close {
        min-height: 36px; padding: 6px 12px; border-radius: 10px;
        background: rgba(255, 224, 148, 0.18); border: 1px solid rgba(255, 224, 148, 0.55);
        color: #fff4d2; font: 700 0.84rem/1 system-ui, sans-serif; cursor: pointer;
      }
      .sk-roles {
        flex: none; display: flex; gap: 6px; padding: 10px 16px;
        overflow-x: auto; scrollbar-width: none;
        background: rgba(10, 24, 22, 0.72); border-bottom: 1px solid rgba(255, 234, 178, 0.16);
      }
      .sk-roles::-webkit-scrollbar { display: none; }
      .sk-role-tab {
        flex: none; display: inline-flex; align-items: center; gap: 7px;
        min-height: 40px; padding: 5px 12px; border-radius: 11px;
        background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(226, 246, 232, 0.20);
        color: #e4f2e8; font: 700 0.86rem/1 system-ui, sans-serif; cursor: pointer;
      }
      .sk-role-tab img { width: 28px; height: 28px; object-fit: contain; }
      .sk-role-tab.is-active {
        background: linear-gradient(135deg, #ffe394, #f0b254); color: #1c281e; border-color: #fff4c8;
      }
      .sk-body {
        flex: 1 1 auto; min-height: 0; overflow-y: auto; -webkit-overflow-scrolling: touch;
        padding: 14px 18px 20px; display: flex; flex-direction: column; gap: 13px;
      }
      .sk-earn-bar {
        padding: 8px 12px; border-radius: 10px;
        background: rgba(126, 232, 152, 0.10); border: 1px solid rgba(126, 232, 152, 0.28);
        color: #d9f6e2; font: 600 0.82rem/1.35 system-ui, sans-serif;
      }
      .sk-notice {
        padding: 10px 14px; border-radius: 11px;
        background: rgba(255, 214, 114, 0.14); border: 1px solid rgba(255, 214, 114, 0.52);
        border-left: 4px solid #ffd87d; color: #fff4d6; font: 600 0.84rem/1.38 system-ui, sans-serif;
      }
      .sk-notice[hidden] { display: none !important; }
      .sk-grid {
        display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 11px;
      }
      .sk-card {
        position: relative; display: flex; flex-direction: column; gap: 7px;
        padding: 12px; border-radius: 16px;
        background: rgba(255, 255, 255, 0.06); border: 1.5px solid rgba(226, 246, 232, 0.20);
        transition: transform 140ms ease, border-color 140ms ease;
      }
      .sk-card.is-equipped {
        border-color: #7ee898; background: linear-gradient(150deg, rgba(42, 96, 68, 0.38), rgba(16, 36, 30, 0.72));
        box-shadow: 0 0 0 2px rgba(126, 232, 152, 0.25);
      }
      .sk-card.is-advanced {
        border-color: rgba(122, 212, 255, 0.42);
        background: linear-gradient(150deg, rgba(28, 66, 94, 0.34), rgba(14, 30, 34, 0.76));
      }
      .sk-card.is-master {
        border-color: rgba(255, 216, 120, 0.50);
        background: linear-gradient(150deg, rgba(94, 72, 28, 0.34), rgba(18, 30, 28, 0.78));
      }
      .sk-card.is-premium {
        border-color: rgba(232, 146, 255, 0.62);
        background: linear-gradient(150deg, rgba(102, 46, 114, 0.44), rgba(20, 32, 34, 0.82));
        box-shadow: 0 8px 26px rgba(182, 92, 224, 0.18);
      }
      .sk-tag {
        align-self: flex-start; padding: 3px 8px; border-radius: 999px;
        font: 700 0.66rem/1 system-ui, sans-serif; letter-spacing: 0.03em; text-transform: uppercase;
        background: rgba(255, 255, 255, 0.12); color: #e2f2e8;
      }
      .sk-tag.free { background: rgba(110, 232, 158, 0.20); color: #a4f8c4; border: 1px solid rgba(110, 232, 158, 0.42); }
      .sk-tag.advanced { background: rgba(110, 212, 255, 0.20); color: #b6ecff; border: 1px solid rgba(110, 212, 255, 0.44); }
      .sk-tag.master { background: rgba(255, 218, 120, 0.22); color: #ffeaa8; border: 1px solid rgba(255, 218, 120, 0.52); }
      .sk-tag.premium { background: linear-gradient(135deg, rgba(255, 224, 130, 0.36), rgba(212, 128, 255, 0.36)); color: #fff0bd; border: 1px solid rgba(255, 216, 120, 0.65); }
      .sk-stage {
        position: relative; height: 122px; display: grid; place-items: center;
        border-radius: 12px;
        background: radial-gradient(circle at 50% 62%, var(--sk-aura, rgba(164, 224, 182, 0.20)), rgba(10, 24, 20, 0.68) 72%);
      }
      .sk-stage img {
        width: 112px; height: 112px; object-fit: contain;
        filter: drop-shadow(0 10px 16px rgba(0, 0, 0, 0.52));
      }
      .sk-card h3 { margin: 0; font: 700 0.96rem/1.2 Georgia, serif; color: #fff6de; }
      .sk-card p { margin: 0; font: 400 0.77rem/1.34 system-ui, sans-serif; color: #cfe3d8; flex: 1; }
      .sk-btn {
        min-height: 38px; padding: 7px 10px; border-radius: 10px; width: 100%;
        font: 700 0.82rem/1.2 system-ui, sans-serif; cursor: pointer;
        border: 1px solid rgba(255, 234, 178, 0.36); background: rgba(255, 255, 255, 0.10); color: #fff4d6;
      }
      .sk-btn.primary {
        background: linear-gradient(135deg, #ffe394 0%, #f0b254 60%, #e0963e 100%);
        color: #1c281e; border-color: #fff4c8;
      }
      .sk-btn.premium {
        background: linear-gradient(135deg, #ffe394 0%, #f0a854 50%, #d078f0 100%);
        color: #1a1822; border-color: #fff4c8;
      }
      .sk-btn.equipped {
        background: rgba(110, 232, 158, 0.22); border-color: #7ee898; color: #c4ffd8; cursor: default;
      }
      .sk-bundle {
        display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
        padding: 14px 16px; border-radius: 16px;
        background: linear-gradient(135deg, rgba(108, 52, 124, 0.52), rgba(24, 62, 54, 0.78));
        border: 1.5px solid rgba(255, 224, 138, 0.62);
      }
      .sk-bundle h3 { margin: 0 0 4px; font: 700 1.02rem/1.2 Georgia, serif; color: #ffeaa8; }
      .sk-bundle p { margin: 0; font: 500 0.80rem/1.35 system-ui, sans-serif; color: #e2f2e8; }
      .sk-bundle .sk-btn { width: auto; min-width: 185px; }
      .sk-promo { display: flex; gap: 8px; flex-wrap: wrap; }
      .sk-promo input {
        flex: 1 1 200px; min-height: 42px; padding: 8px 12px; border-radius: 10px;
        background: rgba(12, 28, 24, 0.85); border: 1px solid rgba(255, 234, 178, 0.30);
        color: #fff8e6; font: 600 16px/1.2 system-ui, sans-serif; text-transform: uppercase;
      }
      .sk-promo button { flex: none; width: auto; padding: 8px 16px; }
      .sk-toast {
        position: fixed; left: 50%; top: max(60px, calc(env(safe-area-inset-top) + 54px));
        transform: translate(-50%, -14px); opacity: 0; pointer-events: none; z-index: 9850;
        padding: 10px 18px; border-radius: 999px;
        background: rgba(18, 42, 34, 0.96); border: 1.5px solid #ffd87d;
        color: #fff6de; font: 700 0.90rem/1.2 system-ui, sans-serif;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
        transition: opacity 220ms ease, transform 220ms ease;
      }
      .sk-toast.is-show { opacity: 1; transform: translate(-50%, 0); }

      @media (max-width: 680px) {
        .sk-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        .sk-card { padding: 9px; }
        .sk-stage { height: 96px; }
        .sk-stage img { width: 88px; height: 88px; }
        .sk-head { padding: 10px 12px; }
        .sk-head h2 { font-size: 1.08rem; }
        .sk-body { padding: 10px 12px 16px; }
      }
      @media (max-height: 540px) and (orientation: landscape) {
        .sk-shell { height: 100%; max-height: 100%; border-radius: 12px; overflow-y: auto; display: block; }
        .sk-head { position: sticky; top: 0; z-index: 5; padding: 6px 12px; }
        .sk-eyebrow { display: none; }
        .sk-body { overflow: visible; }
        .sk-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      }
    `;
    document.head.appendChild(style);
  }

  function ensureModal() {
    if (modal) return modal;
    injectStyles();
    modal = document.createElement('div');
    modal.id = 'skinsModal';
    modal.className = 'sk-overlay';
    modal.hidden = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="sk-shell">
        <header class="sk-head">
          <div>
            <span class="sk-eyebrow" id="skEyebrow"></span>
            <h2 id="skTitle"></h2>
          </div>
          <div class="sk-wallet">
            <span class="sk-coin-pill" id="skCoinsPill"></span>
            <span class="sk-games-pill" id="skGamesPill"></span>
            <button type="button" class="sk-close" id="skClose"></button>
          </div>
        </header>
        <div class="sk-roles" id="skRoles"></div>
        <div class="sk-body" id="skBody"></div>
      </div>
    `;
    modal.querySelector('#skClose').onclick = closeModal;
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.body.appendChild(modal);
    return modal;
  }

  function tierTag(tier) {
    if (tier === 'classic') return st('tagClassic');
    if (tier === 'free') return st('tagFree');
    if (tier === 'advanced') return st('tagAdvanced');
    if (tier === 'master') return st('tagMaster');
    return st('tagPremium');
  }

  function renderModal() {
    if (!modal || modal.hidden) return;
    modal.querySelector('#skEyebrow').textContent = st('eyebrow');
    modal.querySelector('#skTitle').textContent = st('title');
    modal.querySelector('#skCoinsPill').textContent = '🪙 ' + profile.coins;
    modal.querySelector('#skGamesPill').textContent = st('gamesLabel', { n: profile.gamesPlayed });
    modal.querySelector('#skClose').textContent = '✕ ' + st('close');

    const rolesEl = modal.querySelector('#skRoles');
    rolesEl.replaceChildren();
    ROLES_ORDER.forEach(r => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sk-role-tab' + (r === activeRole ? ' is-active' : '');
      const eq = getSkin(r);
      const img = document.createElement('img');
      img.src = eq.sprite;
      if (eq.filter) img.style.filter = eq.filter;
      img.alt = '';
      btn.append(img, document.createTextNode(roleName(r)));
      btn.onclick = () => { activeRole = r; renderModal(); };
      rolesEl.appendChild(btn);
    });

    const body = modal.querySelector('#skBody');
    const prevNotice = body.querySelector('#skNotice');
    const prevNoticeText = prevNotice && !prevNotice.hidden ? prevNotice.textContent : '';
    body.replaceChildren();

    const earn = document.createElement('div');
    earn.className = 'sk-earn-bar';
    earn.textContent = '🪙 ' + st('earnHint');
    body.appendChild(earn);

    const notice = document.createElement('div');
    notice.id = 'skNotice';
    notice.className = 'sk-notice';
    notice.hidden = !prevNoticeText;
    notice.textContent = prevNoticeText;
    body.appendChild(notice);

    const grid = document.createElement('div');
    grid.className = 'sk-grid';
    const eqId = getEquippedId(activeRole);

    CATALOG.filter(s => s.role === activeRole).forEach(sk => {
      const owned = isOwned(sk.id);
      const isEq = eqId === sk.id;
      const card = document.createElement('article');
      card.className = 'sk-card is-' + sk.tier + (isEq ? ' is-equipped' : '');

      const tag = document.createElement('span');
      tag.className = 'sk-tag ' + sk.tier;
      tag.textContent = tierTag(sk.tier);

      const stage = document.createElement('div');
      stage.className = 'sk-stage';
      if (sk.aura?.color) stage.style.setProperty('--sk-aura', sk.aura.color + '44');
      const img = document.createElement('img');
      img.src = sk.sprite;
      if (sk.fallbackSprite) img.onerror = () => { img.src = sk.fallbackSprite; };
      if (sk.filter) img.style.filter = sk.filter + ' drop-shadow(0 10px 16px rgba(0,0,0,0.52))';
      img.alt = skinName(sk);
      stage.appendChild(img);

      const h3 = document.createElement('h3');
      h3.textContent = skinName(sk);
      const p = document.createElement('p');
      p.textContent = skinDesc(sk);
      card.append(tag, stage, h3, p);

      const btn = document.createElement('button');
      btn.type = 'button';
      if (isEq) {
        btn.className = 'sk-btn equipped';
        btn.textContent = st('equipped');
        btn.disabled = true;
      } else if (owned) {
        btn.className = 'sk-btn primary';
        btn.textContent = st('equip');
        btn.onclick = () => equip(sk.id);
      } else if (sk.priceCoins) {
        btn.className = 'sk-btn primary';
        btn.textContent = st('buyCoins', { n: sk.priceCoins });
        btn.onclick = () => unlockWithCoins(sk.id);
      } else {
        btn.className = 'sk-btn premium';
        btn.textContent = st('buyPremium', { price: sk.priceEur });
        btn.onclick = () => buyPremium(sk.id);
      }
      card.appendChild(btn);
      grid.appendChild(card);
    });
    body.appendChild(grid);

    const bundle = document.createElement('div');
    bundle.className = 'sk-bundle';
    const bCopy = document.createElement('div');
    const bh = document.createElement('h3'); bh.textContent = st('bundleTitle');
    const bp = document.createElement('p'); bp.textContent = st('bundleSub');
    bCopy.append(bh, bp);
    const bBtn = document.createElement('button');
    bBtn.type = 'button';
    if (hasAllPremium()) {
      bBtn.className = 'sk-btn equipped';
      bBtn.textContent = st('bundleOwned');
      bBtn.disabled = true;
    } else {
      bBtn.className = 'sk-btn premium';
      bBtn.textContent = st('bundleBtn');
      bBtn.onclick = () => buyPremium('bundle_all');
    }
    bundle.append(bCopy, bBtn);
    body.appendChild(bundle);

    const promo = document.createElement('form');
    promo.className = 'sk-promo';
    const pIn = document.createElement('input');
    pIn.placeholder = st('promoPh');
    pIn.maxLength = 32;
    const pBtn = document.createElement('button');
    pBtn.type = 'submit';
    pBtn.className = 'sk-btn';
    pBtn.textContent = '🎁 ' + st('promoBtn');
    promo.onsubmit = e => {
      e.preventDefault();
      if (redeemPromo(pIn.value)) pIn.value = '';
    };
    promo.append(pIn, pBtn);
    body.appendChild(promo);
  }

  function openModal(role = null) {
    ensureModal();
    if (role && ROLES_ORDER.includes(role)) activeRole = role;
    modal.hidden = false;
    renderModal();
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  function refreshBadges() {
    const navBtn = document.getElementById('skinsNavBtn');
    if (navBtn) {
      navBtn.innerHTML = '✨ <span class="sk-nav-lbl">' + st('btnSkins') + '</span> 🪙' + profile.coins;
    }
    if (modal && !modal.hidden) renderModal();
  }

  function mountNavButton() {
    injectStyles();
    const nav = document.querySelector('.mast nav');
    if (nav && !document.getElementById('skinsNavBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'skinsNavBtn';
      btn.className = 'navbtn';
      btn.onclick = () => openModal();
      const onlineBtn = document.getElementById('onlineNavBtn');
      if (onlineBtn && onlineBtn.nextSibling) nav.insertBefore(btn, onlineBtn.nextSibling);
      else nav.prepend(btn);
    }
    refreshBadges();
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });
  window.addEventListener('mutalesye:langchange', refreshBadges);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountNavButton);
  else mountNavButton();

  window.MutalesyeSkins = {
    catalog: CATALOG,
    getProfile: () => ({ ...profile, owned: [...profile.owned], equipped: { ...profile.equipped } }),
    getSkin,
    getEquippedId,
    isOwned,
    equip,
    unlockWithCoins,
    redeemPromo,
    grantCoins(n) {
      const add = Math.max(0, Math.floor(Number(n) || 0));
      if (!add) return profile.coins;
      profile.coins += add;
      persist();
      return profile.coins;
    },
    awardCrystal,
    awardMatchComplete,
    openModal,
    closeModal,
    t: st
  };
})();
