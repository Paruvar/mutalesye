/* ============================================================================
   Mutalesye Hero Wardrobe, Coin Progression & Premium Skins Store (8 Languages)
   - Earn Forest Coins (🪙) & Games Played milestones automatically by playing
   - Free skins unlock via games played OR internal coins
   - Premium skins ready for Stripe / Google Play / Apple StoreKit / Steam IAP
     + live Preview & Promo Code support
   ============================================================================ */
(() => {
  'use strict';

  const STORAGE_KEY = 'mutalesye.skins.v1';

  // Configure live checkout URLs here when monetizing (Stripe Payment Links / itch.io / etc.)
  const STORE_CONFIG = {
    currency: '€',
    checkoutUrls: {
      // 'pig_royal': 'https://buy.stripe.com/...',
      // 'bundle_all': 'https://buy.stripe.com/...'
    },
    promoCodes: {
      'FOREST2026': 'bundle_all',
      'MUTALESYE': 'bundle_all',
      'VIP2026': 'bundle_all',
      'COINS500': 'coins_500'
    }
  };

  const ROLES_ORDER = ['pig', 'archer', 'engineer', 'raven', 'woodsman', 'hermit'];

  const CATALOG = [
    // ===== PIGLET =====
    {
      id: 'pig_classic', role: 'pig', tier: 'classic',
      sprite: 'assets/figures/pig.webp', filter: '', aura: null,
      priceCoins: 0, unlockGames: 0, priceEur: null,
      names: { ru: 'Звёздная Свинка', en: 'Starlight Piglet', es: 'Cerdito Estelar', de: 'Sternen-Schweinchen', fr: 'Porcelet Étoilé', pt: 'Porquinho Estelar', zh: '星光小猪', ja: '星明かりの子ブタ' },
      desc: { ru: 'Классическая резная фигурка с синей попоной.', en: 'Classic hand-carved figurine with blue starlight saddle.' }
    },
    {
      id: 'pig_emerald', role: 'pig', tier: 'free',
      sprite: 'assets/figures/pig.webp', filter: 'hue-rotate(105deg) saturate(1.22) brightness(1.04)', aura: { color: '#6ff2a8', style: 'leaves' },
      priceCoins: 100, unlockGames: 2, priceEur: null,
      names: { ru: 'Изумрудная Свинка', en: 'Emerald Piglet', es: 'Cerdito Esmeralda', de: 'Smaragd-Schweinchen', fr: 'Porcelet Émeraude', pt: 'Porquinho Esmeralda', zh: '翡翠小猪', ja: 'エメラルド子ブタ' },
      desc: { ru: 'Лесной мох и золотая листва. Откроется за 2 игры или 100 🪙.', en: 'Mossy woodland charm. Unlock after 2 games or 100 🪙.' }
    },
    {
      id: 'pig_frost', role: 'pig', tier: 'free',
      sprite: 'assets/figures/pig.webp', filter: 'hue-rotate(185deg) saturate(1.18) brightness(1.12)', aura: { color: '#9ceeff', style: 'frost' },
      priceCoins: 180, unlockGames: 5, priceEur: null,
      names: { ru: 'Морозная Свинка', en: 'Frost Piglet', es: 'Cerdito Helado', de: 'Frost-Schweinchen', fr: 'Porcelet Givré', pt: 'Porquinho Gelado', zh: '霜雪小猪', ja: '氷霜の子ブタ' },
      desc: { ru: 'Зимний иней и снежные искры. За 5 игр или 180 🪙.', en: 'Winter frost shimmer & snowflakes. Unlock after 5 games or 180 🪙.' }
    },
    {
      id: 'pig_royal', role: 'pig', tier: 'premium',
      sprite: 'assets/skins/pig-royal.png', fallbackSprite: 'assets/figures/pig.webp', filter: '', aura: { color: '#ffd966', style: 'crown' },
      priceCoins: null, unlockGames: null, priceEur: '1.99',
      names: { ru: 'Королевский Кабанчик', en: 'Royal Piglet', es: 'Cerdito Real', de: 'Königs-Schweinchen', fr: 'Porcelet Royal', pt: 'Porquinho Real', zh: '皇家金冠小猪', ja: 'ロイヤル子ブタ' },
      desc: { ru: 'Уникальный образ: золотая корона, царская бордовая попона и аура золотых искр.', en: 'Bespoke skin: sculpted golden crown, crimson velvet blanket & royal sparkle aura.' }
    },

    // ===== ARCHER =====
    {
      id: 'archer_classic', role: 'archer', tier: 'classic',
      sprite: 'assets/figures/archer.webp', filter: '', aura: null,
      priceCoins: 0, unlockGames: 0, priceEur: null,
      names: { ru: 'Лесной Лучник', en: 'Forest Archer', es: 'Arquero del Bosque', de: 'Waldschütze', fr: 'Archer Forestier', pt: 'Arqueiro da Floresta', zh: '森林弓箭手', ja: '森の弓使い' },
      desc: { ru: 'Классическая фигурка следопыта с деревянным луком.', en: 'Classic hand-carved forest ranger figurine.' }
    },
    {
      id: 'archer_autumn', role: 'archer', tier: 'free',
      sprite: 'assets/figures/archer.webp', filter: 'sepia(0.42) saturate(1.48) brightness(1.06)', aura: { color: '#ffae52', style: 'leaves' },
      priceCoins: 100, unlockGames: 2, priceEur: null,
      names: { ru: 'Осенний Следопыт', en: 'Autumn Ranger', es: 'Explorador de Otoño', de: 'Herbst-Waldläufer', fr: 'Rôdeur d’Automne', pt: 'Patrulheiro de Outono', zh: '秋枫游侠', ja: '秋風のレンジャー' },
      desc: { ru: 'Янтарный плащ и золотой листопад. За 2 игры или 100 🪙.', en: 'Amber cloak & drifting golden leaves. Unlock after 2 games or 100 🪙.' }
    },
    {
      id: 'archer_twilight', role: 'archer', tier: 'free',
      sprite: 'assets/figures/archer.webp', filter: 'saturate(0.48) contrast(1.18) brightness(0.94)', aura: { color: '#b494ff', style: 'stars' },
      priceCoins: 180, unlockGames: 5, priceEur: null,
      names: { ru: 'Сумеречный Стрелок', en: 'Twilight Marksman', es: 'Tirador Crepuscular', de: 'Zwielicht-Schütze', fr: 'Tireur Crépusculaire', pt: 'Atirador do Crepúsculo', zh: '暮光射手', ja: '黄昏の射手' },
      desc: { ru: 'Ночной индиго и лунные искры. За 5 игр или 180 🪙.', en: 'Midnight indigo & moonlight sparks. Unlock after 5 games or 180 🪙.' }
    },
    {
      id: 'archer_starlight', role: 'archer', tier: 'premium',
      sprite: 'assets/skins/archer-starlight.png', fallbackSprite: 'assets/figures/archer.webp', filter: '', aura: { color: '#7ce8ff', style: 'stars' },
      priceCoins: null, unlockGames: null, priceEur: '1.99',
      names: { ru: 'Звёздный Лучник', en: 'Starlight Archer', es: 'Arquero Astral', de: 'Sternenlicht-Schütze', fr: 'Archer Stellaire', pt: 'Arqueiro Estelar', zh: '星辰射手', ja: '星光の弓使い' },
      desc: { ru: 'Уникальный образ: серебряный шлем с полумесяцем, звёздный плащ и кристальный лук.', en: 'Bespoke skin: silver crescent helmet, constellation cloak & crystal bow.' }
    },

    // ===== ENGINEER =====
    {
      id: 'engineer_classic', role: 'engineer', tier: 'classic',
      sprite: 'assets/figures/engineer.webp', filter: '', aura: null,
      priceCoins: 0, unlockGames: 0, priceEur: null,
      names: { ru: 'Мастер-Инженер', en: 'Master Engineer', es: 'Maestro Ingeniero', de: 'Meister-Ingenieur', fr: 'Maître Ingénieur', pt: 'Mestre Engenheiro', zh: '大师工程师', ja: 'マスター技師' },
      desc: { ru: 'Классическая фигурка с буром и фонарём.', en: 'Classic hand-carved miner with drill and headlamp.' }
    },
    {
      id: 'engineer_copper', role: 'engineer', tier: 'free',
      sprite: 'assets/figures/engineer.webp', filter: 'sepia(0.58) saturate(1.55) contrast(1.08) brightness(1.04)', aura: { color: '#ffb86b', style: 'crown' },
      priceCoins: 100, unlockGames: 2, priceEur: null,
      names: { ru: 'Медный Механик', en: 'Brass Mechanic', es: 'Mecánico de Bronce', de: 'Kupfer-Mechaniker', fr: 'Mécanicien de Cuivre', pt: 'Mecânico de Bronze', zh: '赤铜机械师', ja: '真鍮の整備士' },
      desc: { ru: 'Тёплая латунь и золотые искры. За 2 игры или 100 🪙.', en: 'Warm brass armor & glowing sparks. Unlock after 2 games or 100 🪙.' }
    },
    {
      id: 'engineer_jade', role: 'engineer', tier: 'free',
      sprite: 'assets/figures/engineer.webp', filter: 'saturate(0.45) contrast(1.18) brightness(1.10)', aura: { color: '#5ef2c0', style: 'crystal' },
      priceCoins: 180, unlockGames: 5, priceEur: null,
      names: { ru: 'Стальной Геолог', en: 'Silver Geologist', es: 'Geólogo de Acero', de: 'Silber-Geologe', fr: 'Géologue d’Acier', pt: 'Geólogo de Aço', zh: '秘银地质师', ja: '白銀の地質学者' },
      desc: { ru: 'Серебристая броня и изумрудное сияние. За 5 игр или 180 🪙.', en: 'Silver-steel gear & emerald rune glow. Unlock after 5 games or 180 🪙.' }
    },
    {
      id: 'engineer_alchemist', role: 'engineer', tier: 'premium',
      sprite: 'assets/skins/engineer-alchemist.png', fallbackSprite: 'assets/figures/engineer.webp', filter: '', aura: { color: '#d88aff', style: 'crystal' },
      priceCoins: null, unlockGames: null, priceEur: '1.99',
      names: { ru: 'Кристальный Алхимик', en: 'Crystal Alchemist', es: 'Alquimista de Cristal', de: 'Kristall-Alchemist', fr: 'Alchimiste de Cristal', pt: 'Alquimista de Cristal', zh: '水晶炼金师', ja: 'クリスタル錬金術師' },
      desc: { ru: 'Уникальный образ: золотой шлем с аметистом, колбы алхимика и кристальный бур.', en: 'Bespoke skin: gilded amethyst helmet, alchemist vials & crystal drill.' }
    },

    // ===== ALLIES (RAVEN, WOODSMAN, HERMIT) =====
    {
      id: 'raven_classic', role: 'raven', tier: 'classic',
      sprite: 'assets/figures/raven.webp', filter: '', aura: null, priceCoins: 0, unlockGames: 0, priceEur: null,
      names: { ru: 'Ворон-проводник', en: 'Guide Raven', es: 'Cuervo Guía', de: 'Führer-Rabe', fr: 'Corbeau Guide', pt: 'Corvo Guia', zh: '向导乌鸦', ja: '導きのカラス' },
      desc: { ru: 'Классический лесной союзник.', en: 'Classic woodland ally.' }
    },
    {
      id: 'raven_snow', role: 'raven', tier: 'free',
      sprite: 'assets/figures/raven.webp', filter: 'saturate(0.35) brightness(1.38) contrast(1.06)', aura: { color: '#c4f2ff', style: 'frost' },
      priceCoins: 120, unlockGames: 3, priceEur: null,
      names: { ru: 'Белоснежный Ворон', en: 'Snowy Raven', es: 'Cuervo Niveo', de: 'Schnee-Rabe', fr: 'Corbeau des Neiges', pt: 'Corvo Nevado', zh: '雪羽乌鸦', ja: '白雪のカラス' },
      desc: { ru: 'Полярное оперение и морозный шлейф. За 3 игры или 120 🪙.', en: 'Arctic plumage & icy trail. Unlock after 3 games or 120 🪙.' }
    },
    {
      id: 'raven_phoenix', role: 'raven', tier: 'premium',
      sprite: 'assets/figures/raven.webp', filter: 'hue-rotate(-145deg) saturate(1.9) brightness(1.18)', aura: { color: '#ffae42', style: 'crown' },
      priceCoins: null, unlockGames: null, priceEur: '1.49',
      names: { ru: 'Золотой Феникс-Ворон', en: 'Golden Phoenix Raven', es: 'Cuervo Fénix Dorado', de: 'Goldener Phönix-Rabe', fr: 'Corbeau Phénix Doré', pt: 'Corvo Fênix Dourado', zh: '黄金凤凰鸦', ja: '黄金フェニックス' },
      desc: { ru: 'Огненно-золотое оперение и пламенная аура полёта.', en: 'Blazing golden feathers & ember flight aura.' }
    },

    {
      id: 'woodsman_classic', role: 'woodsman', tier: 'classic',
      sprite: 'assets/figures/woodsman.webp', filter: '', aura: null, priceCoins: 0, unlockGames: 0, priceEur: null,
      names: { ru: 'Лесовичок', en: 'Woodsman', es: 'Duende del Bosque', de: 'Waldgeist', fr: 'Lutin des Bois', pt: 'Duende da Floresta', zh: '林中小精灵', ja: '森の小人' },
      desc: { ru: 'Классический хранитель троп.', en: 'Classic woodland carrier.' }
    },
    {
      id: 'woodsman_amber', role: 'woodsman', tier: 'free',
      sprite: 'assets/figures/woodsman.webp', filter: 'hue-rotate(-38deg) saturate(1.45) brightness(1.08)', aura: { color: '#ffd066', style: 'leaves' },
      priceCoins: 120, unlockGames: 3, priceEur: null,
      names: { ru: 'Янтарный Лесовичок', en: 'Amber Woodsman', es: 'Duende Ámbar', de: 'Bernstein-Waldgeist', fr: 'Lutin d’Ambre', pt: 'Duende Âmbar', zh: '琥珀精灵', ja: '琥珀の森人' },
      desc: { ru: 'Тёплое золотистое сияние осеннего леса. За 3 игры или 120 🪙.', en: 'Golden autumn glow. Unlock after 3 games or 120 🪙.' }
    },
    {
      id: 'woodsman_spirit', role: 'woodsman', tier: 'premium',
      sprite: 'assets/figures/woodsman.webp', filter: 'hue-rotate(135deg) saturate(1.65) brightness(1.16)', aura: { color: '#78f5ff', style: 'crystal' },
      priceCoins: null, unlockGames: null, priceEur: '1.49',
      names: { ru: 'Дух Кристального Леса', en: 'Crystal Forest Spirit', es: 'Espíritu de Cristal', de: 'Kristall-Waldgeist', fr: 'Esprit de Cristal', pt: 'Espírito de Cristal', zh: '水晶森林之灵', ja: '水晶の森の精霊' },
      desc: { ru: 'Сияющий бирюзовый дух с аурой древних кристаллов.', en: 'Luminous turquoise forest spirit with crystal aura.' }
    },

    {
      id: 'hermit_classic', role: 'hermit', tier: 'classic',
      sprite: 'assets/figures/hermit.webp', filter: '', aura: null, priceCoins: 0, unlockGames: 0, priceEur: null,
      names: { ru: 'Лесной отшельник', en: 'Forest Hermit', es: 'Ermitaño del Bosque', de: 'Walderemit', fr: 'Ermite Forestier', pt: 'Eremita da Floresta', zh: '森林隐士', ja: '森の隠者' },
      desc: { ru: 'Классический защитник полян.', en: 'Classic sanctuary guardian.' }
    },
    {
      id: 'hermit_north', role: 'hermit', tier: 'free',
      sprite: 'assets/figures/hermit.webp', filter: 'hue-rotate(155deg) saturate(1.15) brightness(1.14)', aura: { color: '#a8ecff', style: 'frost' },
      priceCoins: 120, unlockGames: 3, priceEur: null,
      names: { ru: 'Северный Отшельник', en: 'Northern Hermit', es: 'Ermitaño del Norte', de: 'Nordischer Eremit', fr: 'Ermite du Nord', pt: 'Eremita do Norte', zh: '北境隐士', ja: '北の隠者' },
      desc: { ru: 'Серебряный посох и северное сияние. За 3 игры или 120 🪙.', en: 'Silver staff & aurora shimmer. Unlock after 3 games or 120 🪙.' }
    },
    {
      id: 'hermit_sage', role: 'hermit', tier: 'premium',
      sprite: 'assets/figures/hermit.webp', filter: 'hue-rotate(245deg) saturate(1.55) brightness(1.12)', aura: { color: '#e6a8ff', style: 'stars' },
      priceCoins: null, unlockGames: null, priceEur: '1.49',
      names: { ru: 'Звёздный Мудрец', en: 'Starlight Sage', es: 'Sabio Estelar', de: 'Sternen-Weiser', fr: 'Sage Stellaire', pt: 'Sábio Estelar', zh: '星辉贤者', ja: '星界の賢者' },
      desc: { ru: 'Аметистовая мантия и защитный круг звёзд.', en: 'Amethyst robes & orbiting starlight shield.' }
    }
  ];

  const UI = {
    ru: {
      btnSkins: 'Скины',
      title: 'Гардероб и скины героев',
      eyebrow: '✨ Бесплатно за игры и монеты 🪙 · Премиум-образы 👑',
      coinsLabel: 'Монеты',
      gamesLabel: 'Партий сыграно: {n}',
      earnHint: 'Зарабатывайте 🪙 в игре: +15 за кристалл, +40 за партию, +30 за победу, +20 за онлайн!',
      bundleTitle: '👑 Набор «Хранители Леса» — ВСЕ 6 премиум-скинов',
      bundleSub: 'Королевский Кабанчик, Звёздный Лучник, Кристальный Алхимик + 3 образа союзников + 200 🪙',
      bundleBtn: 'Открыть всё · €4.99',
      bundleOwned: '👑 Полная коллекция открыта!',
      promoPh: 'Есть промокод? (напр. FOREST2026)',
      promoBtn: 'Активировать',
      promoOk: '🎉 Промокод активирован! Все премиум-скины открыты!',
      promoCoins: '🎉 +500 🪙 добавлено в кошелёк!',
      promoBad: 'Промокод не найден. Попробуйте FOREST2026 для теста!',
      tagClassic: 'Классика',
      tagFree: 'Бесплатно',
      tagPremium: 'Премиум 👑',
      equipped: '✓ Выбран',
      equip: 'Надеть',
      buyCoins: 'Купить за {n} 🪙',
      orGames: 'или бесплатно за {g} игр (сейчас {cur})',
      notEnoughCoins: 'Нужно ещё {n} 🪙 (сыграйте ещё партии или соберите кристаллы)',
      buyPremium: 'Купить · €{price}',
      preview: '👁 Примерить',
      premiumCheckoutInfo: 'Оплата магазина подключается при релизе в Steam / Google Play / App Store / Stripe. Для теста всех платных скинов прямо сейчас введите промокод FOREST2026 ниже!',
      rewardCrystal: '+15 🪙 за доставленный кристалл!',
      rewardMatch: '+{n} 🪙 за партию! (Сыграно: {g})',
      unlockedByGames: '🎁 Новый бесплатный скин открыт за {g} игр: {name}!',
      close: 'Закрыть',
      roles: { pig: 'Свинка', archer: 'Лучник', engineer: 'Инженер', raven: 'Ворон', woodsman: 'Лесовичок', hermit: 'Отшельник' }
    },
    en: {
      btnSkins: 'Skins',
      title: 'Hero Wardrobe & Skins',
      eyebrow: '✨ Earn Free via Games & Coins 🪙 · Premium Outfits 👑',
      coinsLabel: 'Coins',
      gamesLabel: 'Games played: {n}',
      earnHint: 'Earn 🪙 by playing: +15 per crystal, +40 per match, +30 for winning, +20 online!',
      bundleTitle: '👑 Forest Guardians Pack — ALL 6 Premium Skins',
      bundleSub: 'Royal Piglet, Starlight Archer, Crystal Alchemist + 3 Ally Skins + 200 🪙',
      bundleBtn: 'Unlock All · €4.99',
      bundleOwned: '👑 Complete Collection Unlocked!',
      promoPh: 'Promo code? (try FOREST2026)',
      promoBtn: 'Redeem',
      promoOk: '🎉 Promo code redeemed! All Premium Skins unlocked!',
      promoCoins: '🎉 +500 🪙 added to your wallet!',
      promoBad: 'Invalid code. Try FOREST2026 to test all premium skins!',
      tagClassic: 'Classic',
      tagFree: 'Free',
      tagPremium: 'Premium 👑',
      equipped: '✓ Equipped',
      equip: 'Equip',
      buyCoins: 'Unlock · {n} 🪙',
      orGames: 'or free after {g} games ({cur}/{g})',
      notEnoughCoins: 'Need {n} more 🪙 (play matches & deliver crystals!)',
      buyPremium: 'Buy · €{price}',
      preview: '👁 Try',
      premiumCheckoutInfo: 'Store checkout activates upon release on Steam / Google Play / App Store / Stripe. To preview & unlock all paid skins right now, redeem promo code FOREST2026 below!',
      rewardCrystal: '+15 🪙 Crystal delivered!',
      rewardMatch: '+{n} 🪙 Match complete! (Games: {g})',
      unlockedByGames: '🎁 Free skin unlocked for {g} games: {name}!',
      close: 'Close',
      roles: { pig: 'Piglet', archer: 'Archer', engineer: 'Engineer', raven: 'Raven', woodsman: 'Woodsman', hermit: 'Hermit' }
    },
    es: {
      btnSkins: 'Skins', title: 'Armario y Skins de Héroes',
      eyebrow: '✨ Gratis jugando con monedas 🪙 · Skins Premium 👑',
      coinsLabel: 'Monedas', gamesLabel: 'Partidas jugadas: {n}',
      earnHint: 'Gana 🪙 jugando: +15 por cristal, +40 por partida, +30 por victoria, +20 online.',
      bundleTitle: '👑 Pack Guardianes del Bosque — 6 Skins Premium',
      bundleSub: 'Cerdito Real, Arquero Astral, Alquimista + 3 aliados + 200 🪙',
      bundleBtn: 'Desbloquear todo · €4.99', bundleOwned: '👑 ¡Colección completa!',
      promoPh: 'Código promo (ej. FOREST2026)', promoBtn: 'Canjear',
      promoOk: '🎉 ¡Código canjeado! ¡Skins Premium desbloqueados!',
      promoCoins: '🎉 ¡+500 🪙 añadidos!', promoBad: 'Código no válido. Prueba FOREST2026.',
      tagClassic: 'Clásico', tagFree: 'Gratis', tagPremium: 'Premium 👑',
      equipped: '✓ Equipado', equip: 'Equipar', buyCoins: 'Desbloquear · {n} 🪙',
      orGames: 'o gratis tras {g} partidas ({cur}/{g})', notEnoughCoins: 'Faltan {n} 🪙',
      buyPremium: 'Comprar · €{price}', preview: '👁 Ver',
      premiumCheckoutInfo: 'Pago de tienda listo para Steam / Google Play / App Store / Stripe. Usa el código FOREST2026 abajo para probar todos los skins ahora.',
      rewardCrystal: '+15 🪙 ¡Cristal entregado!', rewardMatch: '+{n} 🪙 ¡Partida terminada!',
      unlockedByGames: '🎁 Skin gratis desbloqueado: {name}!', close: 'Cerrar',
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
  function roleName(r) {
    const d = UI[lang()]?.roles || UI.en.roles;
    return d[r] || r;
  }

  function defaultProfile() {
    return {
      coins: 50,
      gamesPlayed: 0,
      owned: ['pig_classic', 'archer_classic', 'engineer_classic', 'raven_classic', 'woodsman_classic', 'hermit_classic'],
      equipped: {
        pig: 'pig_classic',
        archer: 'archer_classic',
        engineer: 'engineer_classic',
        raven: 'raven_classic',
        woodsman: 'woodsman_classic',
        hermit: 'hermit_classic'
      }
    };
  }

  let profile = defaultProfile();
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      profile = {
        coins: Number.isFinite(raw.coins) ? Math.max(0, Math.floor(raw.coins)) : 50,
        gamesPlayed: Number.isFinite(raw.gamesPlayed) ? Math.max(0, Math.floor(raw.gamesPlayed)) : 0,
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

  function getById(id) {
    return CATALOG.find(s => s.id === id) || null;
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

  function isOwned(id) {
    const sk = getById(id);
    if (!sk) return false;
    if (sk.tier === 'classic') return true;
    if (profile.owned.includes(id)) return true;
    if (sk.tier === 'free' && sk.unlockGames > 0 && profile.gamesPlayed >= sk.unlockGames) return true;
    return false;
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
    profile.coins += 15;
    persist();
    showCoinToast(st('rewardCrystal'));
  }

  function awardMatchComplete({ won = false, online = false } = {}) {
    const prevGames = profile.gamesPlayed;
    profile.gamesPlayed += 1;
    const reward = 40 + (won ? 30 : 0) + (online ? 20 : 0);
    profile.coins += reward;

    const newlyUnlocked = [];
    for (const sk of CATALOG) {
      if (sk.tier === 'free' && sk.unlockGames > 0 && prevGames < sk.unlockGames && profile.gamesPlayed >= sk.unlockGames && !profile.owned.includes(sk.id)) {
        profile.owned.push(sk.id);
        newlyUnlocked.push(sk);
      }
    }
    persist();
    if (newlyUnlocked.length) {
      showCoinToast(st('unlockedByGames', { g: profile.gamesPlayed, name: skinName(newlyUnlocked[0]) }));
    } else {
      showCoinToast(st('rewardMatch', { n: reward, g: profile.gamesPlayed }));
    }
  }

  function unlockWithCoins(id) {
    const sk = getById(id);
    if (!sk || sk.tier !== 'free' || isOwned(id)) return false;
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
    // Clean, store-compliant message when real billing isn't connected yet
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
    if (reward === 'bundle_all') {
      CATALOG.filter(s => s.tier === 'premium').forEach(s => {
        if (!profile.owned.includes(s.id)) profile.owned.push(s.id);
      });
      profile.coins += 200;
      window.ForestAudio?.victory();
      persist();
      if (msg) { msg.textContent = st('promoOk'); msg.hidden = false; }
      renderModal();
      return true;
    }
    if (reward === 'coins_500') {
      profile.coins += 500;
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
  let activeRole = 'pig';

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
        width: min(980px, 100%); max-height: calc(100dvh - 16px);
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
      .sk-eyebrow { display: block; font: 700 0.70rem/1.2 system-ui, sans-serif; letter-spacing: 0.1em; text-transform: uppercase; color: #ffe49c; margin-bottom: 2px; }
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
      .sk-role-tab img { width: 26px; height: 26px; object-fit: contain; }
      .sk-role-tab.is-active {
        background: linear-gradient(135deg, #ffe394, #f0b254); color: #1c281e; border-color: #fff4c8;
      }
      .sk-body {
        flex: 1 1 auto; min-height: 0; overflow-y: auto; -webkit-overflow-scrolling: touch;
        padding: 14px 18px 20px; display: flex; flex-direction: column; gap: 14px;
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
        display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 12px;
      }
      .sk-card {
        position: relative; display: flex; flex-direction: column; gap: 8px;
        padding: 14px; border-radius: 16px;
        background: rgba(255, 255, 255, 0.06); border: 1.5px solid rgba(226, 246, 232, 0.20);
        transition: transform 140ms ease, border-color 140ms ease;
      }
      .sk-card.is-equipped {
        border-color: #7ee898; background: linear-gradient(150deg, rgba(42, 96, 68, 0.38), rgba(16, 36, 30, 0.72));
        box-shadow: 0 0 0 2px rgba(126, 232, 152, 0.25);
      }
      .sk-card.is-premium {
        border-color: rgba(255, 212, 112, 0.52);
        background: linear-gradient(150deg, rgba(84, 54, 92, 0.34), rgba(20, 32, 34, 0.78));
      }
      .sk-tag {
        align-self: flex-start; padding: 3px 8px; border-radius: 999px;
        font: 700 0.68rem/1 system-ui, sans-serif; letter-spacing: 0.04em; text-transform: uppercase;
        background: rgba(255, 255, 255, 0.12); color: #e2f2e8;
      }
      .sk-tag.free { background: rgba(110, 232, 158, 0.20); color: #a4f8c4; border: 1px solid rgba(110, 232, 158, 0.42); }
      .sk-tag.premium { background: linear-gradient(135deg, rgba(255, 224, 130, 0.30), rgba(212, 128, 255, 0.28)); color: #ffeaa8; border: 1px solid rgba(255, 216, 120, 0.55); }
      .sk-stage {
        position: relative; height: 126px; display: grid; place-items: center;
        border-radius: 12px;
        background: radial-gradient(circle at 50% 62%, var(--sk-aura, rgba(164, 224, 182, 0.22)), rgba(10, 24, 20, 0.66) 72%);
      }
      .sk-stage img {
        width: 112px; height: 112px; object-fit: contain;
        filter: drop-shadow(0 10px 16px rgba(0, 0, 0, 0.52));
      }
      .sk-card h3 { margin: 0; font: 700 1.0rem/1.2 Georgia, serif; color: #fff6de; }
      .sk-card p { margin: 0; font: 400 0.80rem/1.35 system-ui, sans-serif; color: #cfe3d8; flex: 1; }
      .sk-or { font: 600 0.74rem/1.2 system-ui, sans-serif; color: #a8e4c4; }
      .sk-btn {
        min-height: 40px; padding: 8px 12px; border-radius: 10px; width: 100%;
        font: 700 0.84rem/1.2 system-ui, sans-serif; cursor: pointer;
        border: 1px solid rgba(255, 234, 178, 0.36); background: rgba(255, 255, 255, 0.10); color: #fff4d6;
      }
      .sk-btn.primary {
        background: linear-gradient(135deg, #ffe394 0%, #f0b254 60%, #e0963e 100%);
        color: #1c281e; border-color: #fff4c8;
      }
      .sk-btn.premium {
        background: linear-gradient(135deg, #ffe394 0%, #f0a854 55%, #c972e8 100%);
        color: #1a1822; border-color: #fff4c8;
      }
      .sk-btn.equipped {
        background: rgba(110, 232, 158, 0.22); border-color: #7ee898; color: #c4ffd8; cursor: default;
      }
      .sk-bundle {
        display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
        padding: 14px 16px; border-radius: 16px;
        background: linear-gradient(135deg, rgba(108, 62, 118, 0.48), rgba(26, 62, 54, 0.76));
        border: 1.5px solid rgba(255, 224, 138, 0.58);
      }
      .sk-bundle h3 { margin: 0 0 4px; font: 700 1.05rem/1.2 Georgia, serif; color: #ffeaa8; }
      .sk-bundle p { margin: 0; font: 500 0.82rem/1.35 system-ui, sans-serif; color: #e2f2e8; }
      .sk-bundle .sk-btn { width: auto; min-width: 185px; }
      .sk-promo {
        display: flex; gap: 8px; flex-wrap: wrap;
      }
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
        .sk-card { padding: 10px; }
        .sk-stage { height: 96px; }
        .sk-stage img { width: 84px; height: 84px; }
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

  function renderModal() {
    if (!modal || modal.hidden) return;
    modal.querySelector('#skEyebrow').textContent = st('eyebrow');
    modal.querySelector('#skTitle').textContent = st('title');
    modal.querySelector('#skCoinsPill').textContent = '🪙 ' + profile.coins;
    modal.querySelector('#skGamesPill').textContent = st('gamesLabel', { n: profile.gamesPlayed });
    modal.querySelector('#skClose').textContent = '✕ ' + st('close');

    // Role tabs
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

    // Skins grid for selected hero
    const grid = document.createElement('div');
    grid.className = 'sk-grid';
    const eqId = getEquippedId(activeRole);

    CATALOG.filter(s => s.role === activeRole).forEach(sk => {
      const owned = isOwned(sk.id);
      const isEq = eqId === sk.id;
      const card = document.createElement('article');
      card.className = 'sk-card' + (isEq ? ' is-equipped' : '') + (sk.tier === 'premium' ? ' is-premium' : '');

      const tag = document.createElement('span');
      tag.className = 'sk-tag ' + sk.tier;
      tag.textContent = sk.tier === 'classic' ? st('tagClassic') : sk.tier === 'free' ? st('tagFree') : st('tagPremium');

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

      if (sk.tier === 'free' && !owned && sk.unlockGames > 0) {
        const orLine = document.createElement('div');
        orLine.className = 'sk-or';
        orLine.textContent = st('orGames', { g: sk.unlockGames, cur: profile.gamesPlayed });
        card.appendChild(orLine);
      }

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
      } else if (sk.tier === 'free') {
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

    // Bundle Banner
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

    // Promo Code bar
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
    if (navBtn) navBtn.textContent = '✨ ' + st('btnSkins') + ' · 🪙' + profile.coins;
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
    awardCrystal,
    awardMatchComplete,
    openModal,
    closeModal,
    t: st
  };
})();
