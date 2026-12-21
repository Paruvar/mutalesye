/* Full 117-Card Multi-Language Catalog (EN, ES, DE, FR, PT, ZH, JA; RU uses data.js native titles) */
(() => {
  'use strict';

  // [en, es, de, fr, pt, zh, ja]
  const CARD_TITLES = {
    'Стартовая поляна': ['Starting Clearing', 'Claro Inicial', 'Startlichtung', 'Clairière de Départ', 'Clareira Inicial', '起始林地', '始まりの空き地'],
    'Деревянный мост': ['Wooden Bridge', 'Puente de Madera', 'Holzbrücke', 'Pont de Bois', 'Ponte de Madeira', '木桥', '木の橋'],
    'Грибная поляна': ['Mushroom Clearing', 'Claro de Setas', 'Pilzlichtung', 'Clairière aux Champignons', 'Clareira dos Cogumelos', '蘑菇林地', 'キノコの空き地'],
    'Лесная тропа': ['Forest Trail', 'Sendero del Bosque', 'Waldpfad', 'Sentier Forestier', 'Trilha da Floresta', '林间小径', '森の小道'],
    'Каменная тропа': ['Stone Path', 'Camino de Piedra', 'Steinpfad', 'Sentier de Pierre', 'Caminho de Pedra', '石板小路', '石畳の道'],
    'Следы': ['Footprints', 'Huellas', 'Spuren', 'Empreintes', 'Pegadas', '足迹', '足跡'],
    'Каменный мост': ['Stone Bridge', 'Puente de Piedra', 'Steinbrücke', 'Pont de Pierre', 'Ponte de Pedra', '石桥', '石の橋'],
    'Малый пруд': ['Small Pond', 'Pequeño Estanque', 'Kleiner Teich', 'Petit Étang', 'Pequeno Lago', '小池塘', '小さな池'],
    'Цветочная поляна': ['Flower Meadow', 'Prado de Flores', 'Blumenlichtung', 'Clairière Fleurie', 'Clareira Florida', '鲜花草地', '花畑の空き地'],
    'Светлячки': ['Fireflies', 'Luciérnagas', 'Glühwürmchen', 'Lucioles', 'Vaga-lumes', '萤火虫', 'ホタル'],
    'Берёзовая роща': ['Birch Grove', 'Bosquecillo de Abedules', 'Birkenhain', 'Bosquet de Bouleaux', 'Bosque de Bétulas', '白桦林', '白樺の林'],
    'Еловая роща': ['Spruce Grove', 'Bosquecillo de Abetos', 'Fichtenhain', 'Bosquet d’Épicéas', 'Bosque de Abetos', '云杉林', 'トウヒの林'],
    'Рунический круг': ['Runic Circle', 'Círculo Rúnico', 'Runenkreis', 'Cercle Runique', 'Círculo Rúnico', '符文圆环', 'ルーンの円環'],
    'Круг из ветвей': ['Circle of Branches', 'Círculo de Ramas', 'Zweigkreis', 'Cercle de Branches', 'Círculo de Galhos', '树枝圆环', '枝の輪'],
    'Фиолетовый портал': ['Violet Portal', 'Portal Violeta', 'Violettes Portal', 'Portail Violet', 'Portal Violeta', '紫色传送门', '紫のポータル'],
    'Чёрный колодец': ['Black Well', 'Pozo Negro', 'Schwarzer Brunnen', 'Puits Noir', 'Poço Negro', '黑井', '黒い井戸'],
    'Гримуар': ['Grimoire', 'Grimorio', 'Grimoire', 'Grimoire', 'Grimório', '魔典', 'グリモワール'],
    'Сердце Порчи': ['Heart of Blight', 'Corazón de la Corrupción', 'Herz der Verderbnis', 'Cœur du Fléau', 'Coração da Praga', '腐化之心', '蝕みの核'],
    'Древесный указатель — 1 прямая': ['Wood Signpost — 1 Straight', 'Señal de Madera — 1 Recta', 'Holzwegweiser — 1 Gerade', 'Panneau de Bois — 1 Droite', 'Placa de Madeira — 1 Reta', '木路标 — 1直向', '木道標 — 1直線'],
    'Каменная руна — 1 прямая': ['Stone Rune — 1 Straight', 'Runa de Piedra — 1 Recta', 'Steinrune — 1 Gerade', 'Rune de Pierre — 1 Droite', 'Runa de Pedra — 1 Reta', '石符文 — 1直向', '石ルーン — 1直線'],
    'Светящаяся тропа — 1 прямая': ['Glowing Trail — 1 Straight', 'Senda Luminosa — 1 Recta', 'Leuchtpfad — 1 Gerade', 'Sentier Lumineux — 1 Droite', 'Trilha Brilhante — 1 Reta', '光径 — 1直向', '光の道 — 1直線'],
    'Древесный указатель — 1 диагональная': ['Wood Signpost — 1 Diagonal', 'Señal de Madera — 1 Diagonal', 'Holzwegweiser — 1 Diagonale', 'Panneau de Bois — 1 Diagonale', 'Placa de Madeira — 1 Diagonal', '木路标 — 1斜向', '木道標 — 1斜線'],
    'Каменная руна — 1 диагональная': ['Stone Rune — 1 Diagonal', 'Runa de Piedra — 1 Diagonal', 'Steinrune — 1 Diagonale', 'Rune de Pierre — 1 Diagonale', 'Runa de Pedra — 1 Diagonal', '石符文 — 1斜向', '石ルーン — 1斜線'],
    'Светящаяся тропа — 1 диагональная': ['Glowing Trail — 1 Diagonal', 'Senda Luminosa — 1 Diagonal', 'Leuchtpfad — 1 Diagonale', 'Sentier Lumineux — 1 Diagonale', 'Trilha Brilhante — 1 Diagonal', '光径 — 1斜向', '光の道 — 1斜線'],
    'Древесный указатель — 2 прямые': ['Wood Signpost — 2 Straight', 'Señal de Madera — 2 Rectas', 'Holzwegweiser — 2 Geraden', 'Panneau de Bois — 2 Droites', 'Placa de Madeira — 2 Retas', '木路标 — 2直向', '木道標 — 2直線'],
    'Каменная руна — 2 прямые': ['Stone Rune — 2 Straight', 'Runa de Piedra — 2 Rectas', 'Steinrune — 2 Geraden', 'Rune de Pierre — 2 Droites', 'Runa de Pedra — 2 Retas', '石符文 — 2直向', '石ルーン — 2直線'],
    'Светящаяся тропа — 2 прямые': ['Glowing Trail — 2 Straight', 'Senda Luminosa — 2 Rectas', 'Leuchtpfad — 2 Geraden', 'Sentier Lumineux — 2 Droites', 'Trilha Brilhante — 2 Retas', '光径 — 2直向', '光の道 — 2直線'],
    'Древесный указатель — 2 диагональные': ['Wood Signpost — 2 Diagonals', 'Señal de Madera — 2 Diagonales', 'Holzwegweiser — 2 Diagonalen', 'Panneau de Bois — 2 Diagonales', 'Placa de Madeira — 2 Diagonais', '木路标 — 2斜向', '木道標 — 2斜線'],
    'Каменная руна — 2 диагональные': ['Stone Rune — 2 Diagonals', 'Runa de Piedra — 2 Diagonales', 'Steinrune — 2 Diagonalen', 'Rune de Pierre — 2 Diagonales', 'Runa de Pedra — 2 Diagonais', '石符文 — 2斜向', '石ルーン — 2斜線'],
    'Светящаяся тропа — 2 диагональные': ['Glowing Trail — 2 Diagonals', 'Senda Luminosa — 2 Diagonales', 'Leuchtpfad — 2 Diagonalen', 'Sentier Lumineux — 2 Diagonales', 'Trilha Brilhante — 2 Diagonais', '光径 — 2斜向', '光の道 — 2斜線'],
    'Древесный указатель — 3 направления': ['Wood Signpost — 3 Ways', 'Señal de Madera — 3 Rutas', 'Holzwegweiser — 3 Richtungen', 'Panneau de Bois — 3 Voies', 'Placa de Madeira — 3 Direções', '木路标 — 3方向', '木道標 — 3方向'],
    'Каменная руна — 3 направления': ['Stone Rune — 3 Ways', 'Runa de Piedra — 3 Rutas', 'Steinrune — 3 Richtungen', 'Rune de Pierre — 3 Voies', 'Runa de Pedra — 3 Direções', '石符文 — 3方向', '石ルーン — 3方向'],
    'Светящаяся тропа — 3 направления': ['Glowing Trail — 3 Ways', 'Senda Luminosa — 3 Rutas', 'Leuchtpfad — 3 Richtungen', 'Sentier Lumineux — 3 Voies', 'Trilha Brilhante — 3 Direções', '光径 — 3方向', '光の道 — 3方向'],
    'Перекрёсток троп': ['Crossroads', 'Cruce de Senderos', 'Wegkreuzung', 'Carrefour des Sentiers', 'Encruzilhada', '十字路口', '分かれ道'],
    'Каменная руна — 4 прямые': ['Stone Rune — 4 Straight', 'Runa de Piedra — 4 Rectas', 'Steinrune — 4 Geraden', 'Rune de Pierre — 4 Droites', 'Runa de Pedra — 4 Retas', '石符文 — 4直向', '石ルーン — 4直線'],
    'Светящаяся тропа — 4 прямые': ['Glowing Trail — 4 Straight', 'Senda Luminosa — 4 Rectas', 'Leuchtpfad — 4 Geraden', 'Sentier Lumineux — 4 Droites', 'Trilha Brilhante — 4 Retas', '光径 — 4直向', '光の道 — 4直線'],
    'Древесный указатель — 4 диагональные': ['Wood Signpost — 4 Diagonals', 'Señal de Madera — 4 Diagonales', 'Holzwegweiser — 4 Diagonalen', 'Panneau de Bois — 4 Diagonales', 'Placa de Madeira — 4 Diagonais', '木路标 — 4斜向', '木道標 — 4斜線'],
    'Каменная руна — 4 диагональные': ['Stone Rune — 4 Diagonals', 'Runa de Piedra — 4 Diagonales', 'Steinrune — 4 Diagonalen', 'Rune de Pierre — 4 Diagonales', 'Runa de Pedra — 4 Diagonais', '石符文 — 4斜向', '石ルーン — 4斜線'],
    'Светящаяся тропа — 4 диагональные': ['Glowing Trail — 4 Diagonals', 'Senda Luminosa — 4 Diagonales', 'Leuchtpfad — 4 Diagonalen', 'Sentier Lumineux — 4 Diagonales', 'Trilha Brilhante — 4 Diagonais', '光径 — 4斜向', '光の道 — 4斜線'],
    'Олень-страж': ['Guardian Stag', 'Ciervo Guardián', 'Wächterhirsch', 'Cerf Gardien', 'Cervo Guardião', '守护雄鹿', '守護の鹿'],
    'Каменный лесной кузнечик': ['Stone Forest Hopper', 'Saltamontes de Piedra', 'Steinerner Waldhüpfer', 'Sauterelle de Pierre', 'Gafanhoto de Pedra', '石林蚱蜢', '石の森バッタ'],
    'Песочные часы': ['Hourglass', 'Reloj de Arena', 'Sanduhr', 'Sablier', 'Ampulheta', '沙漏', '砂時計'],
    'Синяя шляпка': ['Blue Cap Mushroom', 'Seta Sombrero Azul', 'Blauhütchen', 'Chapeau Bleu', 'Chapéu Azul', '蓝帽蘑菇', '青い傘キノコ'],
    'Споровое облако': ['Spore Cloud', 'Nube de Esporas', 'Sporenwolke', 'Nuage de Spores', 'Nuvem de Esporos', '孢子云', '胞子の雲'],
    'Дурманящий улей': ['Drowsy Hive', 'Colmena Soporífera', 'Betäubender Bienenstock', 'Ruche Étourdisante', 'Colmeia Sonolenta', '迷魂蜂巢', 'まどろみの蜂の巣'],
    'Тропа с корнями': ['Root-Tangled Trail', 'Senda de Raíces', 'Wurzelpfad', 'Sentier aux Racines', 'Trilha de Raízes', '树根小径', '根の絡む道'],
    'Колючая заросль': ['Thorny Thicket', 'Matorral Espinoso', 'Dornengestrüpp', 'Fourré Épineux', 'Moita Espinhosa', '荆棘丛', 'イバラの茂み'],
    'Перепутанные ветви': ['Tangled Branches', 'Ramas Enredadas', 'Verflochtene Äste', 'Branches Entremêlées', 'Galhos Emaranhados', '纠缠枝干', '絡み合う枝'],
    'Заросший валежник': ['Overgrown Windfall', 'Troncos Caídos', 'Überwuchertes Totholz', 'Bois Mort Envahi', 'Troncos Tombados', '杂草倒木', '草むした倒木'],
    'Змеиные корни': ['Serpent Roots', 'Raíces Serpenteantes', 'Schlangenwurzeln', 'Racines-Serpents', 'Raízes Serpentes', '蛇形树根', '蛇の根'],
    'Ядовитая лужа': ['Toxic Puddle', 'Charco Venenoso', 'Giftpfütze', 'Flaque Toxique', 'Poça Venenosa', '毒水洼', '毒の水たまり'],
    'Болотце с черепом': ['Skull Bog', 'Pantano del Cráneo', 'Schädelsumpf', 'Marais du Crâne', 'Pântano do Crânio', '骷髅泥沼', '骸骨の沼'],
    'Вязкая трясина': ['Sticky Quagmire', 'Ciénaga Pegajosa', 'Zähes Moor', 'Bourbier Visqueux', 'Lodaçal Pegajoso', '黏稠泥潭', '底なし沼'],
    'Глухой лесной туман': ['Dense Forest Fog', 'Niebla Densa', 'Dichter Waldnebel', 'Brouillard Épais', 'Névoa Densa', '浓密林雾', '深い森の霧'],
    'Грибной лабиринт': ['Mushroom Labyrinth', 'Laberinto de Setas', 'Pilzlabyrinth', 'Labyrinthe de Champignons', 'Labirinto de Cogumelos', '蘑菇迷宫', 'キノコの迷宮'],
    'Спиральный корневой лабиринт': ['Spiral Root Maze', 'Laberinto de Raíces', 'Spiral-Wurzellabyrinth', 'Labyrinthe de Racines', 'Labirinto Espiral', '螺旋根迷宫', '螺旋の根迷宮'],
    'Вековая чаща': ['Ancient Thicket', 'Espesura Milenaria', 'Uraltes Dickicht', 'Fourré Séculaire', 'Mata Centenária', '古老密林', '太古の密林'],
    'Светящийся слизень': ['Glowing Slug', 'Babosa Luminosa', 'Leuchtschnecke', 'Limace Lumineuse', 'Lesma Brilhante', '发光蛞蝓', '光るナメクジ'],
    'Ледяная роса': ['Frost Dew', 'Rocío Helado', 'Eistau', 'Rosée Glacée', 'Orvalho Gelado', '冰露', '氷の露'],
    'Поток светящихся корней': ['Glowing Root Stream', 'Corriente de Raíces', 'Leuchtwurzelstrom', 'Flux de Racines', 'Fluxo de Raízes', '发光根流', '光る根の流れ'],
    'Мокрая листва': ['Wet Leaves', 'Hojas Mojadas', 'Nasses Laub', 'Feuilles Mouillées', 'Folhas Molhadas', '湿滑落叶', '濡れた落ち葉'],
    'Хрустальный настил': ['Crystal Deck', 'Pasarela de Cristal', 'Kristallsteg', 'Passerelle de Cristal', 'Tablado de Cristal', '水晶铺道', '水晶の歩道'],
    'Лунный лёд': ['Moon Ice', 'Hielo Lunar', 'Mondeis', 'Glace Lunaire', 'Gelo Lunar', '月光冰面', '月光の氷'],
    'Спиральная яма': ['Spiral Pit', 'Foso en Espiral', 'Spiralgrube', 'Fosse en Spirale', 'Fosso Espiral', '螺旋陷阱', '螺旋の落とし穴'],
    'Верёвка в яму': ['Rope Pit Trap', 'Trampa de Cuerda', 'Seilgrube', 'Piège à Corde', 'Armadilha de Corda', '绳索陷阱', 'ロープの落とし穴'],
    'Колодец с лебёдкой': ['Winch Well', 'Pozo con Torno', 'Windenbrunnen', 'Puits à Treuil', 'Poço com Guincho', '绞盘井', '巻き上げ井戸'],
    'Хищный цветок': ['Carnivorous Flower', 'Flor Carnívora', 'Fleischfressende Blume', 'Fleur Carnivore', 'Flor Carnívora', '食人花', '人食い花'],
    'Дикий кабан': ['Wild Boar', 'Jabalí Salvaje', 'Wildschwein', 'Sanglier Sauvage', 'Javali Selvagem', '野猪', '野生のイノシシ'],
    'Жаба-мутант': ['Mutant Toad', 'Sapo Mutante', 'Mutantenkröte', 'Crapaud Mutant', 'Sapo Mutante', '变异巨蟾', '変異ガマ'],
    'Грибной хищник': ['Mushroom Predator', 'Depredador Fúngico', 'Pilzräuber', 'Prédateur Fongique', 'Predador Fúngico', '蘑菇掠食者', 'キノコ捕食者'],
    'Логово мутанта': ['Mutant Lair', 'Guarida del Mutante', 'Mutantenhöhle', 'Antre du Mutant', 'Covil do Mutante', '变异兽巢', '変異体の巣窟'],
    'Разрушенная площадка': ['Ruined Outpost', 'Puesto en Ruinas', 'Verfallene Bastion', 'Bastion en Ruines', 'Posto em Ruínas', '残破哨台', '崩れた見張り台'],
    'Баррикада': ['Barricade', 'Barricada', 'Barrikade', 'Barricade', 'Barricada', '木栅营垒', 'バリケード'],
    'Алтарь': ['Sanctuary Altar', 'Altar Sagrado', 'Heiliger Altar', 'Autel Sanctuaire', 'Altar Sagrado', '庇护祭坛', '聖域の祭壇'],
    'Янтарный кристалл': ['Amber Crystal', 'Cristal Ámbar', 'Bernsteinkristall', 'Cristal d’Ambre', 'Cristal Âmbar', '琥珀水晶', '琥珀の水晶'],
    'Яйцо с кристаллом': ['Crystal Egg', 'Huevo de Cristal', 'Kristallei', 'Œuf de Cristal', 'Ovo de Cristal', '水晶蛋', '水晶の卵'],
    'Синий кристалл': ['Blue Crystal', 'Cristal Azul', 'Blauer Kristall', 'Cristal Bleu', 'Cristal Azul', '蓝色水晶', '青い水晶'],
    'Фиолетовый кристалл': ['Violet Crystal', 'Cristal Violeta', 'Violetter Kristall', 'Cristal Violet', 'Cristal Violeta', '紫色水晶', '紫の水晶'],
    'Рудник': ['Crystal Mine', 'Mina de Cristales', 'Kristallmine', 'Mine de Cristaux', 'Mina de Cristais', '水晶矿脉', '水晶の鉱山'],
    'Сумка с кристаллами': ['Pouch of Crystals', 'Bolsa de Cristales', 'Kristallbeutel', 'Sacoche de Cristaux', 'Bolsa de Cristais', '水晶袋', '水晶の袋'],
    'Фиолетовые кристаллы': ['Violet Crystals', 'Cristales Violetas', 'Violette Kristalle', 'Cristaux Violets', 'Cristais Violetas', '紫色水晶簇', '紫の水晶群'],
    'Кристалл в коконе': ['Cocoon Crystal', 'Cristal en Capullo', 'Kokon-Kristall', 'Cristal en Cocon', 'Cristal no Casulo', '茧中水晶', '繭の中の水晶'],
    'Кристальный цветок': ['Crystal Blossom', 'Flor de Cristal', 'Kristallblüte', 'Fleur de Cristal', 'Flor de Cristal', '水晶之花', '水晶の花'],
    'Кристаллы в шипах': ['Thorny Crystals', 'Cristales en Espinas', 'Dornenkristalle', 'Cristaux aux Épines', 'Cristais nos Espinhos', '荆棘水晶', '茨の中の水晶'],
    'Золотой кристалл': ['Golden Crystal', 'Cristal Dorado', 'Goldkristall', 'Cristal d’Or', 'Cristal Dourado', '黄金水晶', '黄金の水晶'],
    'Красный кристалл': ['Crimson Crystal', 'Cristal Carmesí', 'Rubinkristall', 'Cristal Pourpre', 'Cristal Carmesim', '赤红水晶', '紅の水晶'],
    'Белый кристалл': ['White Crystal', 'Cristal Blanco', 'Weißer Kristall', 'Cristal Blanc', 'Cristal Branco', '纯白水晶', '白の水晶'],
    'Зеркало': ['Camp Mirror', 'Espejo del Campamento', 'Lagerspiegel', 'Miroir du Camp', 'Espelho do Acampamento', '归营魔镜', '帰還の鏡'],
    'Домовой вихрь': ['Homeward Whirlwind', 'Torbellino al Hogar', 'Heimkehrwirbel', 'Tourbillon du Retour', 'Redemoinho do Retorno', '归家旋风', '帰郷のつむじ風'],
    'Лист-лодка': ['Leaf Boat', 'Hoja-Barca', 'Blattboot', 'Feuille-Barque', 'Folha-Barco', '树叶小舟', '葉の小舟'],
    'Каменный механизм': ['Stone Mechanism', 'Mecanismo de Piedra', 'Steinmechanismus', 'Mécanisme de Pierre', 'Mecanismo de Pedra', '石制机关', '石の仕掛け'],
    'Корень-катапульта': ['Root Catapult', 'Raíz Catapulta', 'Wurzelkatapult', 'Racine-Catapulte', 'Raiz Catapulta', '树根弹射器', '根のカタパルト'],
    'Цветочный источник': ['Blossom Spring', 'Fuente Floral', 'Blütenquelle', 'Source Florale', 'Fonte Floral', '繁花泉源', '花の泉'],
    'Узелки травницы — 1': ['Herbalist Pouch ×1', 'Bolsita de Hierbas ×1', 'Kräuterbeutel ×1', 'Bourse d’Herbes ×1', 'Bolsa de Ervas ×1', '草药包 ×1', '薬草袋 ×1'],
    'Узелки травницы — 2': ['Herbalist Pouches ×2', 'Bolsitas de Hierbas ×2', 'Kräuterbeutel ×2', 'Bourses d’Herbes ×2', 'Bolsas de Ervas ×2', '草药包 ×2', '薬草袋 ×2'],
    'Узелки травницы — 3': ['Herbalist Pouches ×3', 'Bolsitas de Hierbas ×3', 'Kräuterbeutel ×3', 'Bourses d’Herbes ×3', 'Bolsas de Ervas ×3', '草药包 ×3', '薬草袋 ×3'],
    'Гнездовье проводника': ['Guide Raven’s Roost', 'Nido del Cuervo Guía', 'Horst des Führerraben', 'Perchoir du Corbeau', 'Ninho do Corvo Guia', '向导渡鸦巢', '案内カラスの巣'],
    'Дупло Лесовичка': ['Woodsman’s Hollow', 'Hueco del Duende', 'Höhle des Waldschrats', 'Creux du Lutin', 'Toca do Duende', '林间精灵树洞', '森小人のうろ'],
    'Скит Отшельника': ['Hermit’s Sanctuary', 'Ermita del Bosque', 'Klause des Eremiten', 'Ermitage Forestier', 'Refúgio do Ermitão', '森林隐士居', '森の隠者の庵'],
    'Сердце Леса (синий)': ['Heart of the Forest', 'Corazón del Bosque', 'Herz des Waldes', 'Cœur de la Forêt', 'Coração da Floresta', '森林之心', '森の心臓'],
    'Мандала Сердца': ['Heart Mandala', 'Mandala del Corazón', 'Herz-Mandala', 'Mandala du Cœur', 'Mandala do Coração', '心之曼陀罗', '心の曼荼羅'],
    'Простая пещера': ['Simple Cave', 'Cueva Simple', 'Einfache Höhle', 'Grotte Simple', 'Caverna Simples', '幽暗洞窟', '素朴な洞窟'],
    'Колодец-портал': ['Portal Well', 'Pozo Portal', 'Portalbrunnen', 'Puits-Portail', 'Poço Portal', '传送古井', 'ポータル井戸'],
    'Чёрная нора': ['Black Burrow', 'Madriguera Negra', 'Schwarzer Bau', 'Terrier Noir', 'Toca Negra', '黑色地穴', '黒い穴蔵'],
    'Люк / спуск': ['Forest Hatch', 'Escotilla del Bosque', 'Waldluke', 'Trappe Forestière', 'Alçapão da Floresta', '林间暗门', '森の落とし戸'],
    'Папоротниковая заросль': ['Fern Shelter', 'Refugio de Helechos', 'Farnversteck', 'Abri de Fougères', 'Abrigo de Samambaias', '蕨草庇护所', 'シダの隠れ家'],
    'Синие растения': ['Blue Foliage', 'Plantas Azules', 'Blaues Dickicht', 'Plantes Bleues', 'Plantas Azuis', '蓝色密植', '青い茂み'],
    'Тёмная роща': ['Shadow Grove', 'Arboleda Oscura', 'Schattenhain', 'Bosquet Sombre', 'Bosque Sombrio', '幽影树林', '影の林'],
    'Круг грибов': ['Fairy Ring', 'Círculo de Setas', 'Hexenring', 'Cercle de Fées', 'Círculo de Cogumelos', '蘑菇秘环', 'キノコの輪'],
    'Морок': ['Forest Mirage', 'Espejismo del Bosque', 'Waldtäuschung', 'Mirage Forestier', 'Miragem da Floresta', '林间迷障', '森の蜃気楼'],
    'Вороны': ['Crows (“Caw!”)', 'Cuervos («¡Crá!»)', 'Krähen („Krah!“)', 'Corneilles (« Croâ ! »)', 'Corvos (“Crá!”)', '乌鸦群（喊一声“嘎！”）', 'カラスの群れ（「カー！」）'],
    'Деревянная платформа': ['Lookout Platform', 'Plataforma Mirador', 'Aussichtsplattform', 'Plateforme de Guet', 'Plataforma Mirante', '林冠瞭望台', '見張りのやぐら']
  };

  // Atmospheric localized lore lines by tile kind (used when language !== 'ru')
  const KIND_LORE = {
    neutral: [
      'Warm dappled light filters through the canopy. A calm stretch of forest to plan your next move.',
      'La luz se filtra entre las hojas. Un claro tranquilo para planear el siguiente paso.',
      'Warmes Licht fällt durch die Kronen. Eine ruhige Lichtung für deinen nächsten Zug.',
      'Une douce lumière perce la canopée. Une clairière paisible pour préparer la suite.',
      'A luz suave atravessa a copa. Uma clareira calma para planejar o próximo passo.',
      '温暖的斑驳阳光透过树冠洒下，宁静的林间空地适合规划下一步路线。',
      '木漏れ日が差し込む穏やかな空き地。次の一手を練るのにちょうどいい。'
    ],
    trap: [
      'Hidden leaves cover a clever woodland snare. Only the keen-nosed Piglet trots past without worry.',
      'Las hojas ocultan una trampa del bosque. Solo el Cerdito logra esquivarla sin retraso.',
      'Unter dem Laub lauert eine Falle. Nur das Schweinchen huscht mühelos daran vorbei.',
      'Des feuilles masquent un piège forestier. Seul le Porcelet le traverse sans encombre.',
      'Folhas escondem uma armadilha da mata. Só o Porquinho passa sem perder tempo.',
      '落叶下暗藏森林陷阱，唯有灵敏的小猪能从容穿过。',
      '落ち葉の下に森の罠が潜んでいる。子ブタだけは難なくすり抜けられる。'
    ],
    delay: [
      'Twisted roots and thick mist cling to every boot. Catch your breath—or spend a rescue scroll.',
      'Raíces y niebla retienen tus pasos. Descansa un turno o usa un pergamino de rescate.',
      'Wurzeln und dichter Nebel bremsen jeden Schritt. Kurz rasten oder eine Schriftrolle nutzen.',
      'Racines et brume retiennent vos pas. Reprenez souffle ou utilisez un parchemin.',
      'Raízes e névoa seguram seus passos. Descanse um turno ou use um pergaminho.',
      '盘错的树根与浓雾缠住脚步，需稍作休整或使用救援卷轴脱身。',
      '絡み合う根と霧が足を取る。ひと休みするか、救出の巻物を使おう。'
    ],
    retreat: [
      'A grumpy forest guardian lunges across the trail! After the first scare, the path opens freely.',
      '¡Un guardián salvaje bloquea el paso! Tras el primer susto, el camino queda libre.',
      'Ein wilder Waldwächter schreckt dich zurück! Danach ist der Pfad frei begehbar.',
      'Une bête sauvage vous repousse ! Après cette première frayeur, la voie est libre.',
      'Uma fera da mata faz você recuar! Depois do primeiro susto, a trilha fica livre.',
      '森林守卫猛然扑出！经历初次惊吓后，这条小径便会彻底畅通。',
      '森の番人が飛び出してきた！一度驚かされた後は道が開ける。'
    ],
    treasure: [
      'A cool crystalline glint shimmers beneath the moss. Carry it safely home to score for your squad!',
      'Un brillo cristalino asoma bajo el musgo. ¡Llévalo a tu campamento para sumar puntos!',
      'Kühler Kristallglanz schimmert im Moos. Bring ihn sicher ins Lager, um zu punkten!',
      'Un éclat cristallin luit sous la mousse. Rapportez-le au camp pour marquer !',
      'Um brilho cristalino cintila sob o musgo. Leve-o ao acampamento para pontuar!',
      '苔藓下闪烁着清冷的水晶微光，将其平安带回营地即可计分！',
      '苔の下で水晶が涼やかに光っている。キャンプへ持ち帰れば得点だ！'
    ],
    special_treasure: [
      'The legendary Heart of the Forest pulses with sapphire light. Guard it closely on the road home!',
      'El legendario Corazón del Bosque late con luz zafiro. ¡Cuídalo camino a casa!',
      'Das legendäre Herz des Waldes pulsiert in Saphirlicht. Behüte es auf dem Heimweg!',
      'Le légendaire Cœur de la Forêt pulse d’une lueur saphir. Protégez-le jusqu’au camp !',
      'O lendário Coração da Floresta pulsa em luz safira. Proteja-o no retorno!',
      '传说中的森林之心脉动着蓝宝石般的光芒，回营路上千万小心守护！',
      '伝説の「森の心臓」が蒼く脈打つ。帰路では狙われないよう注意！'
    ],
    source: [
      'Fragrant forest herbs and dry scrolls tucked beneath the leaves—worth their weight in saved turns.',
      'Hierbas aromáticas y pergaminos secos bajo las hojas: salvan turnos valiosos.',
      'Duftende Kräuter und Schriftrollen unter dem Laub – retten dir kostbare Züge.',
      'Herbes parfumées et parchemins secs sous les feuilles : de précieux tours sauvés.',
      'Ervas aromáticas e pergaminhos escondidos: salvam turnos preciosos.',
      '叶片下藏着芬芳草药与干燥卷轴，关键时刻能省下宝贵回合。',
      '葉陰に隠された薬草と乾いた巻物。ピンチの時に頼れる備えになる。'
    ],
    ally: [
      'A woodland companion steps out from shelter and joins your expedition with a unique gift.',
      'Un aliado del bosque sale de su refugio y se une a tu escuadrón con un don único.',
      'Ein Waldgefährte tritt hervor und verstärkt deinen Trupp mit seiner besonderen Gabe.',
      'Un compagnon sylvestre rejoint aussitôt votre équipe avec son talent unique.',
      'Um aliado da floresta surge e se junta à equipe com uma habilidade única.',
      '一位森林伙伴走出栖所，携独特能力立刻加入你的探险小队。',
      '森の仲間が姿を見せ、特別な力を携えて部隊に加わる。'
    ],
    home: [
      'A shimmering gust of hearth-smoke swirls around you—and carries you straight back to camp!',
      'Un remolino con olor a hoguera te envuelve y te lleva directo a tu campamento.',
      'Ein magischer Wirbel trägt dich samt Beute direkt zurück ins eigene Lager!',
      'Un tourbillon au parfum de feu de camp vous ramène aussitôt chez vous !',
      'Um redemoinho mágico leva você e sua carga direto para o acampamento!',
      '带着营火气息的奇异旋风卷起，瞬间将英雄连同战利品送回营地！',
      '焚き火の香るつむじ風が英雄を包み、荷物ごと一瞬でキャンプへ運ぶ！'
    ],
    portal: [
      'A quiet draft whispers from deep within—connect two open passages to cross the forest in one leap.',
      'Una corriente susurra desde lo hondo: conecta dos pasos abiertos para cruzar el bosque.',
      'Ein leiser Luftzug flüstert aus der Tiefe – verbinde zwei offene Ausgänge für weite Sprünge.',
      'Un souffle murmure au fond : reliez deux passages ouverts pour traverser la forêt.',
      'Uma brisa ecoa nas profundezas: ligue duas passagens abertas para cruzar a mata.',
      '幽深处传来微风回响——连通两处已开启的通道，便可一步跨越森林。',
      '奥から涼しい風が囁く。開かれた二つの通路を繋げば一気に移動できる。'
    ],
    direction: [
      'Ancient markers point cleanly past the next clearing—offering a swift two-tile leap along open ground.',
      'Antiguas marcas señalan un atajo rápido de dos casillas por claros abiertos.',
      'Alte Zeichen weisen einen schnellen Doppelschritt über zwei Felder hinweg.',
      'D’anciens repères ouvrent un bond rapide de deux cases vers une clairière ouverte.',
      'Marcas antigas abrem um salto rápido de duas casas por clareiras abertas.',
      '古老的路标指向前方空地，可沿着开阔地势一口气跨越两格。',
      '古の道標が先の空き地を指す。開かれた道なら二マス先へ跳躍できる。'
    ],
    reveal: [
      'The mist parts around the treetops, unveiling hidden neighboring tiles before you even step inside.',
      'La niebla se abre entre las copas y revela casillas vecinas sin arriesgar un paso.',
      'Der Nebel lichtet sich und enthüllt benachbarte Felder, noch bevor du sie betrittst.',
      'La brume s’écarte et dévoile des tuiles voisines sans même y poser le pied.',
      'A névoa se abre entre as copas e revela casas vizinhas sem precisar entrar nelas.',
      '林冠间迷雾散开，尚未踏足便能提前窥见相邻地块的秘密。',
      '木々の霧が晴れ、踏み込む前に隣のマスの秘密が明らかになる。'
    ],
    safe: [
      'Weapons rest peacefully here. Even rival squads share this shelter without conflict.',
      'Aquí descansan las armas. Incluso escuadrones rivales comparten este refugio en paz.',
      'Hier ruhen die Waffen. Selbst rivalisierende Trupps teilen diesen Schutz friedlich.',
      'Ici les armes se taisent. Même les équipes rivales partagent cet abri en paix.',
      'Aqui as armas descansam. Mesmo equipes rivais dividem este abrigo em paz.',
      '此处刀兵止息，即便是敌对小队也能在庇护所中和平共处。',
      'ここでは争いは起きない。ライバル部隊同士でも穏やかに休める聖域だ。'
    ],
    shout: [
      'A flock of mischievous crows bursts into chorus! Shout “Caw!” around the table for good luck.',
      '¡Una bandada de cuervos traviesos alza el coro! Grita «¡Crá!» en la mesa para tener suerte.',
      'Ein Schwarm frecher Krähen krächzt los! Ruf laut „Krah!“ am Tisch für gutes Gelingen.',
      'Une volée de corneilles éclate en chœur ! Criez « Croâ ! » autour de la table.',
      'Um bando de corvos entra em coro! Grite “Crá!” na mesa para dar sorte.',
      '一群顽皮的乌鸦齐声欢鸣！在桌旁大喊一声“嘎！”沾沾好运吧。',
      'いたずらなカラスが一斉に鳴く！テーブルのみんなで「カー！」と叫ぼう。'
    ]
  };

  const LANG_INDEX = { en: 0, es: 1, de: 2, fr: 3, pt: 4, zh: 5, ja: 6 };

  function getLang() {
    return window.MutalesyeI18n?.lang || 'ru';
  }

  function cardTitle(card) {
    if (!card) return '';
    const lang = getLang();
    if (lang === 'ru') return card.title || '';
    const idx = LANG_INDEX[lang];
    const row = CARD_TITLES[card.title];
    if (row && idx !== undefined && row[idx]) return row[idx];
    return card.title || '';
  }

  function cardLore(card, fallbackRu) {
    if (!card) return '';
    const lang = getLang();
    if (lang === 'ru') return fallbackRu || '';
    const idx = LANG_INDEX[lang];
    const k = card.marking?.kind || card.category || card.kind || 'neutral';
    let bucket = 'neutral';
    if (k === 'trap') bucket = 'trap';
    else if (['skip', 'delay', 'confusion'].includes(k)) bucket = 'delay';
    else if (k === 'retreat' || k === 'lair') bucket = 'retreat';
    else if (k === 'treasure') bucket = 'treasure';
    else if (k === 'special_treasure') bucket = 'special_treasure';
    else if (k === 'source') bucket = 'source';
    else if (k === 'ally') bucket = 'ally';
    else if (k === 'home') bucket = 'home';
    else if (k === 'portal' || k === 'cave') bucket = 'portal';
    else if (['direction', 'slide', 'launch', 'flight', 'knight'].includes(k)) bucket = 'direction';
    else if (['corruption', 'quake', 'reveal', 'rotate', 'swap', 'lookout'].includes(k)) bucket = 'reveal';
    else if (['fortress', 'sanctuary', 'shelter'].includes(k)) bucket = 'safe';
    else if (k === 'shout') bucket = 'shout';
    return KIND_LORE[bucket]?.[idx] || KIND_LORE.neutral[idx] || fallbackRu || '';
  }

  window.MutalesyeCardsI18n = { cardTitle, cardLore, CARD_TITLES };
})();
