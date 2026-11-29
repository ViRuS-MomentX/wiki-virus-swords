const counts = {
  weapons: 38,
  materials: 43,
  trophies: 55
};
const built = "2026-11-29";
const words = {
  weapons: "клинков",
  materials: "материала",
  trophies: "достижений"
};
const icons = {
  forge_heart: "images/icons/forge_heart.webp",
  seraph_feather: "images/icons/seraph_feather.webp",
  jungle_heart: "images/icons/jungle_heart.webp",
  soul_shard: "images/icons/soul_shard.png",
  celestial_shard: "images/icons/celestial_shard.png",
  jungle_shard: "images/icons/jungle_shard.png",
  night_seal: "images/icons/night_seal.webp",
  black_substance: "images/icons/black_substance.webp",
  ancient_part: "images/icons/ancient_part.webp",
  harbinger_core: "images/icons/harbinger_core.webp",
  terra_essence: "images/icons/terra_essence.png",
  royal_clock: "images/icons/royal_clock.png",
  rewind_gear: "images/icons/rewind_gear.webp",
  terra_compass: "images/icons/terra_compass.png",
  forgotten_key: "images/icons/forgotten_key.png",
  forgotten_key_moss: "images/icons/forgotten_key_moss.png",
  architect: "images/icons/architect.png",
  celestial: "images/icons/celestial.png",
  celestial_helmet: "images/icons/celestial_helmet.png",
  terra_ingot: "images/icons/terra_ingot.webp",
  demon_soul: "images/icons/demon_soul.webp",
  ancient: "images/icons/ancient.png",
  hell_essence: "images/icons/hell_essence.png",
  wanderer_cube: "images/icons/wanderer_cube.png",
  wanderer_cube_green: "images/icons/wanderer_cube.png",
  wanderer_cube_blue: "images/icons/wanderer_cube_blue.png",
  wanderer_cube_orange: "images/icons/wanderer_cube_orange.png",
  wanderer_cube_purple: "images/icons/wanderer_cube_purple.png",
  wanderer_cube_red: "images/icons/wanderer_cube_red.png",
  wanderer_cube_gray: "images/icons/wanderer_cube_gray.png",
  molten_helmet: "images/icons/molten_helmet.png",
  paladin_helmet: "images/icons/paladin_helmet.png",
  night_king_helmet: "images/icons/night_king_helmet.png",
  terra_helmet: "images/icons/terra_helmet.png",
  demon_helmet: "images/icons/demon_helmet.png",
  lord_soul: "images/icons/lord_soul.webp",
  arachnid: "images/icons/arachnid.png",
  berserker_axe: "images/icons/berserker_axe.png",
  bouquet_of_lies: "images/icons/bouquet_of_lies.png",
  crimson: "images/icons/crimson.png",
  cutter: "images/icons/cutter.png",
  demon_slayer: "images/icons/demon_slayer.png",
  golden_phoenix: "images/icons/golden_phoenix.png",
  hyperion: "images/icons/hyperion.png",
  night_fury: "images/icons/night_fury.png",
  phantom_guard: "images/icons/phantom_guard.png",
  solstice: "images/icons/solstice.png",
  soul_collector: "images/icons/soul_collector.png",
  terra_magnet: "images/icons/terra_magnet.webp",
  twilight_axe: "images/icons/twilight_axe.png",
  verdict: "images/icons/verdict.png"
};
const guideIcons = {
  diamond: "images/guide/diamond.png",
  emerald: "images/guide/emerald.png",
  emerald_block: "images/guide/emerald_block.png",
  crying_obsidian: "images/guide/crying_obsidian.png",
  nether_star: "images/guide/nether_star.png",
  wind_charge: "images/guide/wind_charge.png",
  nether_brick: "images/guide/nether_brick.png",
  compass: "images/guide/compass.png",
  lapis_block: "images/guide/lapis_block.png",
  diamond_block: "images/guide/diamond_block.png",
  gold_block: "images/guide/gold_block.png",
  copper_block: "images/guide/copper_block.png",
  iron_block: "images/guide/iron_block.png",
  redstone_block: "images/guide/redstone_block.png",
  ender_pearl: "images/guide/ender_pearl.png",
  netherite_ingot: "images/guide/netherite_ingot.png",
  amethyst_shard: "images/guide/amethyst_shard.png",
  paper: "images/guide/paper.png",
  light_blue_dye: "images/guide/light_blue_dye.png",
  black_dye: "images/guide/black_dye.png",
  quartz: "images/guide/quartz.png",
  totem_of_undying: "images/guide/totem_of_undying.png",
  phantom_membrane: "images/guide/phantom_membrane.png",
  red_mushroom: "images/guide/red_mushroom.png",
  brown_mushroom: "images/guide/brown_mushroom.png",
  gunpowder: "images/guide/gunpowder.png",
  blaze_powder: "images/guide/blaze_powder.png",
  netherite_scrap: "images/guide/netherite_scrap.png",
  sculk_shrieker: "images/guide/sculk_shrieker.png",
  ancient_debris: "images/guide/ancient_debris.png",
  air_compass: "images/guide/compass.png",
  night_compass: "images/guide/compass.png",
  unknown_compass: "images/guide/compass.png",
  forge_compass: "images/guide/compass.png",
  jungle_compass: "images/guide/compass.png",
  "minecraft:spyglass": "images/guide/minecraft:spyglass.png",
  "minecraft:wither_skeleton_skull": "images/guide/minecraft:wither_skeleton_skull.png",
  "minecraft:totem_of_undying": "images/guide/totem_of_undying.png",
  "minecraft:zombie_head": "images/guide/minecraft:zombie_head.png",
  "minecraft:sculk_shrieker": "images/guide/sculk_shrieker.png",
  "minecraft:ender_eye": "images/guide/minecraft:ender_eye.png",
  "minecraft:iron_sword": "images/guide/minecraft:iron_sword.png",
  "minecraft:emerald": "images/guide/emerald.png",
  "minecraft:skeleton_skull": "images/guide/minecraft:skeleton_skull.png",
  "minecraft:crossbow": "images/guide/minecraft:crossbow.png",
  "minecraft:experience_bottle": "images/guide/minecraft:experience_bottle.png",
  "minecraft:nether_star": "images/guide/nether_star.png",
  "minecraft:red_dye": "images/guide/minecraft:red_dye.png",
  "minecraft:writable_book": "images/guide/minecraft:writable_book.png"
};
const stills = {
  ancient_part: [
    "images/icons/ancient_part.webp",
    "images/icons/ancient_part.png"
  ],
  angel_box: [
    "images/icons/angel_box.webp",
    "images/icons/angel_box.png"
  ],
  ash_box: [
    "images/icons/ash_box.webp",
    "images/icons/ash_box.png"
  ],
  black_substance: [
    "images/icons/black_substance.webp",
    "images/icons/black_substance.png"
  ],
  demon_soul: [
    "images/icons/demon_soul.webp",
    "images/icons/demon_soul.png"
  ],
  fire_pouch: [
    "images/icons/fire_pouch.webp",
    "images/icons/fire_pouch.png"
  ],
  forge_heart: [
    "images/icons/forge_heart.webp",
    "images/icons/forge_heart.png"
  ],
  harbinger_core: [
    "images/icons/harbinger_core.webp",
    "images/icons/harbinger_core.png"
  ],
  jungle_box: [
    "images/icons/jungle_box.webp",
    "images/icons/jungle_box.png"
  ],
  jungle_heart: [
    "images/icons/jungle_heart.webp",
    "images/icons/jungle_heart.png"
  ],
  lord_soul: [
    "images/icons/lord_soul.webp",
    "images/icons/lord_soul.png"
  ],
  night_seal: [
    "images/icons/night_seal.webp",
    "images/icons/night_seal.png"
  ],
  portable_terminal: [
    "images/icons/portable_terminal.webp",
    "images/icons/portable_terminal.png"
  ],
  rewind_gear: [
    "images/icons/rewind_gear.webp",
    "images/icons/rewind_gear.png"
  ],
  seraph_feather: [
    "images/icons/seraph_feather.webp",
    "images/icons/seraph_feather.png"
  ],
  smoke_mushroom: [
    "images/icons/smoke_mushroom.webp",
    "images/icons/smoke_mushroom.png"
  ],
  tarot_hierophant: [
    "images/icons/tarot_hierophant.webp",
    "images/icons/tarot_hierophant.png"
  ],
  tarot_justice: [
    "images/icons/tarot_justice.webp",
    "images/icons/tarot_justice.png"
  ],
  tarot_moon: [
    "images/icons/tarot_moon.webp",
    "images/icons/tarot_moon.png"
  ],
  terra_ingot: [
    "images/icons/terra_ingot.webp",
    "images/icons/terra_ingot.png"
  ],
  terra_magnet: [
    "images/icons/terra_magnet.webp",
    "images/icons/terra_magnet.png"
  ],
  warden_heart: [
    "images/icons/warden_heart.webp",
    "images/icons/warden_heart.png"
  ],
  wind_horn: [
    "images/icons/wind_horn.webp",
    "images/icons/wind_horn.png"
  ],
  wither_soul: [
    "images/icons/wither_soul.webp",
    "images/icons/wither_soul.png"
  ]
};
const images = {
  forge: "images/places/forge.webp",
  temple: "images/places/temple.webp",
  jungle: "images/places/jungle.webp",
  factory: "images/places/factory.webp",
  night: "images/places/night.webp",
  castle: "images/places/castle.webp"
};
const rarities = [
  {
    "const": "COMMON",
    label: "Обычная",
    palette: [
      "#c9cfd6",
      "#9aa3ad"
    ],
    period: 0,
    motion: "неподвижная",
    used: [
      "Погибель",
      "Резак"
    ]
  },
  {
    "const": "UNCOMMON",
    label: "Необычная",
    palette: [
      "#7ae04a",
      "#3f9e2a"
    ],
    period: 0,
    motion: "неподвижная",
    used: [
      "Арахнид",
      "Сумрачная секира"
    ]
  },
  {
    "const": "EPIC",
    label: "Эпическая",
    palette: [
      "#c479ff",
      "#7a2fd0"
    ],
    period: 0,
    motion: "неподвижная",
    used: [
      "Демонический резак",
      "Мятежник"
    ]
  },
  {
    "const": "HELLISH",
    label: "Адская",
    palette: [
      "#ff9a3c",
      "#c21e1e"
    ],
    period: 0,
    motion: "неподвижная",
    used: [
      "Бедствие",
      "Воля Демона",
      "Убийца демонов",
      "Сборщик душ",
      "Секира берсерка",
      "Душа демона",
      "Осколок души",
      "Дымовой гриб",
      "Огненный мешочек",
      "Рукоять Спарды",
      "Гарда Спарды"
    ]
  },
  {
    "const": "SUPER_HELLISH",
    label: "Супер-адская",
    palette: [
      "#ffe66b",
      "#ff6a1e",
      "#8f1400",
      "#ff6a1e"
    ],
    period: 60,
    motion: "переливается, проход 3 с",
    used: [
      "Люцифер",
      "Магморос",
      "Кримсон",
      "Спарда",
      "Душа Иссушителя",
      "Адская сущность",
      "Королевские часы",
      "Шестерня вспять",
      "Тайник пепла",
      "Душа лорда",
      "Лезвие Спарды"
    ]
  },
  {
    "const": "ULTRA_HELLISH",
    label: "Ультра-адская",
    palette: [
      "#141414",
      "#5c5c5c",
      "#c4c4c4",
      "#5c5c5c"
    ],
    period: 20,
    motion: "переливается, проход 1 с",
    used: [
      "Все-Чёрный",
      "Империум",
      "Сердце кузни",
      "Чёрная душа",
      "Тессеракт"
    ]
  },
  {
    "const": "TERRA",
    label: "Терра",
    palette: [
      "#f0ffc0",
      "#8ee83a",
      "#0a4a12",
      "#8ee83a"
    ],
    period: 45,
    motion: "переливается, проход 2.25 с",
    used: [
      "Терра-резак",
      "Терра-блейд",
      "Шёпот Древнего Леса",
      "Энигма",
      "Букет лжи",
      "Терра-слиток",
      "Реликтовый осколок",
      "Сердце джунглей",
      "Терра-сущность",
      "Терра-компас",
      "Джунглевый ключ Забытого мира",
      "Терра-магнит",
      "Джунглевая коробка"
    ]
  },
  {
    "const": "ASCENDANT",
    label: "Целестиальная",
    palette: [
      "#ffe7a3",
      "#f08a5d",
      "#b8235a",
      "#f08a5d"
    ],
    period: 45,
    motion: "переливается, проход 2.25 с",
    used: [
      "Целестиал",
      "Архитектор",
      "Целестиальный ключ Забытого мира"
    ]
  },
  {
    "const": "CELESTIAL",
    label: "Небесная",
    palette: [
      "#fff8e0",
      "#a8e2ff",
      "#ffd36b",
      "#a8e2ff"
    ],
    period: 40,
    motion: "золотой перелив, проход 2 с",
    used: [
      "Золотой феникс",
      "Солнцестояние",
      "Призрачный страж",
      "Приговор",
      "Hyperion",
      "Небесный осколок",
      "Перо серафима",
      "Ангельская шкатулка",
      "V — Иерофант",
      "VIII — Правосудие",
      "XVIII — Луна",
      "Небесная арфа",
      "Горн ветра"
    ]
  },
  {
    "const": "CELESTIAL_NIGHT",
    label: "Небесная",
    palette: [
      "#0a1440",
      "#2f6bff",
      "#a9c8ff",
      "#2f6bff"
    ],
    period: 40,
    motion: "синий перелив, проход 2 с",
    used: [
      "Ночная фурия",
      "Звёздная грань",
      "Реквием девятого неба",
      "Истинный Экскалибур",
      "Страж безлунья",
      "Печать ночи"
    ]
  },
  {
    "const": "BLOODY",
    label: "Кровавая",
    palette: [
      "#ff6b6b",
      "#c20000",
      "#3d0000",
      "#c20000"
    ],
    period: 35,
    motion: "переливается, проход 1.75 с",
    used: [
      "Сердце хранителя"
    ]
  },
  {
    "const": "TECHNO",
    label: "Техно",
    palette: [
      "#e6e9ec",
      "#8e959c",
      "#3a3f45",
      "#d61f1f"
    ],
    period: 30,
    motion: "переливается, проход 1.5 с",
    used: [
      "Энцефало-меч",
      "Энцефало-клинок",
      "Антихрист",
      "X-Calibre",
      "Древняя деталь",
      "Ядро Предвестника",
      "Призывной медный голем",
      "Призывной малый Предвестник",
      "Сборочный купол",
      "Улучшенный крикун",
      "Материальный разрушитель",
      "Портативный терминал"
    ]
  }
];
const items = [
  {
    kind: "weapon",
    id: "doom",
    name: "Погибель",
    rarity: "COMMON",
    rarityLabel: "Обычная",
    line: "hell",
    lore: [
      '<span style="color:#808080"><em>Задолго до первого камня он ждал в темноте.</em></span>',
      '<span style="color:#808080"><em>Город вырос над ним — и стал лишь отсрочкой.</em></span>',
      "",
      '<span style="color:#AAAAAA">Ни чар, ни хитростей. Только сталь,</span>',
      '<span style="color:#AAAAAA">пережившая всех, кто её страшился.</span>'
    ],
    abilities: [],
    stats: "Урон 7 · Скорость 1.6",
    damage: 7,
    speed: 1.6,
    icon: "images/other/c0bc28b533.png",
    obtain: "Сундуки древнего города",
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "calamity",
    name: "Бедствие",
    rarity: "HELLISH",
    rarityLabel: "Адская",
    line: "hell",
    lore: [
      '<span style="color:#808080"><em>Когда небо раскололось, пламя ушло в сталь.</em></span>',
      '<span style="color:#808080"><em>Теперь оно ждёт, когда мир снова дрогнет.</em></span>'
    ],
    abilities: [
      {
        name: "Пекло",
        colour: "#FFAA00",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "5 мин с конца действия",
        text: "<span>На минуту — скорость, сила и огнестойкость.</span> <span>Из вас хлещет пламя, и это видно всем.</span>"
      }
    ],
    stats: "Урон 10 · Скорость 1.6",
    damage: 10,
    speed: 1.6,
    icon: "images/other/63b7d512ee.png",
    obtain: "Эволюция Погибели в Незеритовой кузне; пепельная кровь со 2-й формы",
    blood: "ember",
    form: 2,
    method: "evolve",
    methodLabel: "Эволюция у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "demon_will",
    name: "Воля Демона",
    rarity: "HELLISH",
    rarityLabel: "Адская",
    line: "hell",
    lore: [
      '<span style="color:#808080"><em>Иссушитель пал. Его воля — нет.</em></span>',
      '<span style="color:#808080"><em>Она вошла в сталь и сама выбирает, кому служить.</em></span>'
    ],
    abilities: [
      {
        name: "Черепа Иссушителя",
        colour: "#FFAA00",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "9 с",
        text: "<span>Три чёрных черепа летят за врагами перед вами</span> <span>и взрываются: 7 урона, 2 — рядом, Иссушение II.</span>"
      },
      {
        name: "Пробуждение",
        colour: "#FFAA00",
        trigger: "Shift + правый клик",
        kind: "other",
        rest: "35 с",
        text: "<span>Взрыв Иссушителя вокруг вас: 12 урона врагам</span> <span>в 6 блоках, отброс и Иссушение II. За каждого</span> <span>задетого — поглощение (до четырёх уровней).</span>"
      },
      {
        name: "Иссушение",
        colour: "#FF5555",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Каждый удар иссушает. Удар по иссушённому</span> <span>возвращает вам пятую часть урона здоровьем.</span> <span>Сами вы не иссыхаете.</span>"
      }
    ],
    stats: "Урон 12 · Скорость 1.6",
    damage: 12,
    speed: 1.6,
    icon: "images/other/bc91d43701.png",
    obtain: "Эволюция Бедствия в Незеритовой кузне",
    blood: "ember",
    form: 3,
    method: "evolve",
    methodLabel: "Эволюция у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "all_black",
    name: "Все-Чёрный",
    rarity: "ULTRA_HELLISH",
    rarityLabel: "Ультра-адская",
    line: "abyss",
    lore: [
      '<span style="color:#808080"><em>Из его тьмы на вас кто-то смотрит.</em></span>',
      '<span style="color:#808080"><em>Дотянуться он может. Просто не хочет.</em></span>',
      "",
      '<span style="color:#AAAAAA"><em>Чтобы презирать богов, надо их знать.</em></span>'
    ],
    abilities: [
      {
        name: "Геноцид",
        colour: "#FF5A5A",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Каждый новый вид моба, убитый клинком, навсегда</span> <span>добавляет ему 0,3 урона. Вторая овца не в счёт.</span>"
      },
      {
        name: "Ужас",
        colour: "#FF5A5A",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Всё живое в 24 блоках идёт на вас;</span> <span>мирных и стрелков тянет вплотную.</span>"
      },
      {
        name: "Удар в спину",
        colour: "#FF5A5A",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Удар сзади в полтора раза сильнее.</span>"
      },
      {
        name: "Жертва",
        colour: "#FF5A5A",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Первый, кого вы ударите, на 30 секунд становится</span> <span>жертвой: от её руки вы не умрёте.</span>"
      },
      {
        name: "Затмение",
        colour: "#FF5A5A",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "9 с",
        text: "<span>Там, куда вы смотрите, загорается чёрное солнце:</span> <span>1,5 с тянет к себе врагов в 6 блоках и схлопывается —</span> <span>14 урона и половина Геноцида, иссушение и тьма.</span> <span>Поймало кого-то — готово через 4 секунды.</span>"
      },
      {
        name: "Чёрное зеркало",
        colour: "#FF5A5A",
        trigger: "Shift + правый клик",
        kind: "other",
        rest: null,
        text: '<span>0,4 секунды клинок держит удар: пришедший в этот</span> <span>миг не ранит и возвращается ударившему вдвойне,</span> <span>оглушая его; зеркало готово через 1,5 с.</span> <br><span style="color:#808080">Поднято впустую — 7 секунд отдыха.</span>'
      }
    ],
    stats: "Урон 14 · Скорость 1.6",
    damage: 14,
    speed: 1.6,
    icon: "images/other/b8d1f1cd53.png",
    obtain: "Эволюция короны крови с Чёрной душой у алтаря своего храма",
    blood: "abyss",
    form: 0,
    method: "evolve",
    methodLabel: "Эволюция у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "imperium",
    name: "Империум",
    rarity: "ULTRA_HELLISH",
    rarityLabel: "Ультра-адская",
    line: "hell",
    lore: [
      '<span style="color:#808080"><em>Выкованный из сердца самого Пекла,</em></span>',
      '<span style="color:#808080"><em>он правит всеми клинками, что были до него.</em></span>'
    ],
    abilities: [
      {
        name: "Огненный эдикт",
        colour: "#FFAA00",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "5 мин",
        text: "<span>Огненное поле на 15 секунд: враги в нём горят,</span> <span>даже неуязвимые к огню.</span>"
      },
      {
        name: "Дыхание пекла",
        colour: "#FFAA00",
        trigger: "Зажать ПКМ",
        kind: "hold",
        rest: null,
        text: "<span>Огонь вперёд, как дыхание дракона: ранит и поджигает</span> <span>врагов. Без перезарядки.</span>"
      },
      {
        name: "Душа пекла",
        colour: "#55FFFF",
        trigger: "Под «Пламенем за спиной»",
        kind: "other",
        rest: null,
        text: "<span>Пока пепельная кровь пробуждена, Империум горит</span> <span>огнём душ: сильнее, дальше, эдикт замедляет —</span> <span>и берёт всех, кроме союзников, даже мирных мобов.</span>"
      },
      {
        name: "Дом",
        colour: "#FFAA00",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>В Незере удары и способности — вдвое сильнее.</span>"
      }
    ],
    stats: "Урон 14 · Скорость 1.6",
    damage: 14,
    speed: 1.6,
    icon: "images/other/4290e3a7d5.png",
    obtain: "Эволюция Воли Демона в Незеритовой кузне",
    blood: "ember",
    form: 4,
    method: "evolve",
    methodLabel: "Эволюция у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "cutter",
    name: "Резак",
    rarity: "COMMON",
    rarityLabel: "Обычная",
    line: "cleaver",
    lore: [
      '<span style="color:#808080"><em>Кто-то унёс его под землю и не вернулся.</em></span>'
    ],
    abilities: [
      {
        name: "Разделка",
        colour: "#CFC9D6",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Удар достаёт врагов в области 3×3×3 вокруг цели.</span>"
      }
    ],
    stats: "Урон 5 · Скорость 1",
    damage: 5,
    speed: 1,
    icon: "images/icons/cutter.png",
    obtain: "Сундуки древнего города · сундуки Истинного голема в Забытом мире",
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "demonic_cutter",
    name: "Демонический резак",
    rarity: "EPIC",
    rarityLabel: "Эпическая",
    line: "cleaver",
    lore: [
      '<span style="color:#808080"><em>Лезвие почернело, впитав демонскую кровь.</em></span>',
      '<span style="color:#808080"><em>И с каждым ударом берёт всё больше, не насыщаясь.</em></span>'
    ],
    abilities: [
      {
        name: "Разделка",
        colour: "#FF55FF",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Удар достаёт врагов в области 4×4×4 вокруг цели.</span>"
      }
    ],
    stats: "Урон 7 · Скорость 1",
    damage: 7,
    speed: 1,
    icon: "images/other/95cfb67a88.png",
    obtain: "Крафт: Резак + Душа демона",
    method: "craft",
    methodLabel: "Верстак",
    recipe: true,
    model3d: true
  },
  {
    kind: "weapon",
    id: "terra_cutter",
    name: "Терра-резак",
    rarity: "TERRA",
    rarityLabel: "Терра",
    line: "cleaver",
    lore: [
      '<span style="color:#808080"><em>Зелёный металл, рождённый в глубинах Терры,</em></span>',
      '<span style="color:#808080"><em>не тупится никогда и никогда не прощает.</em></span>'
    ],
    abilities: [
      {
        name: "Разделка",
        colour: "#55FF55",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Удар достаёт врагов в области 5×5×5 вокруг цели.</span>"
      },
      {
        name: "Жила",
        colour: "#55FF55",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>С каждого убитого падает изумруд. Шанс — треть.</span>"
      }
    ],
    stats: "Урон 10 · Скорость 1",
    damage: 10,
    speed: 1,
    icon: "images/other/2e90025b93.png",
    obtain: "Крафт из Демонического резака и терра-слитков",
    blood: "steel",
    form: 1,
    method: "craft",
    methodLabel: "Верстак",
    recipe: true,
    model3d: true
  },
  {
    kind: "weapon",
    id: "arachnid",
    name: "Арахнид",
    rarity: "UNCOMMON",
    rarityLabel: "Необычная",
    line: "blood",
    lore: [
      '<span style="color:#808080"><em>Говорят, кузнец растил пауков не ради яда,</em></span>',
      '<span style="color:#808080"><em>а ради нитей, на которых подвешивают судьбы.</em></span>'
    ],
    abilities: [
      {
        name: "Свой среди чужих",
        colour: "#C86BFF",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>По паукам бьёт вдвое сильнее.</span>"
      },
      {
        name: "Свора",
        colour: "#FF55FF",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Удар зовёт паука на ту же цель. Он ваш и вас не тронет,</span> <span>но уходит, простояв без дела полминуты.</span>"
      }
    ],
    stats: "Урон 8 · Скорость 1.6",
    damage: 8,
    speed: 1.6,
    icon: "images/icons/arachnid.png",
    obtain: "Сундуки заброшенной шахты · сундуки Истинного голема в Забытом мире (только пепельной крови)",
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "demon_slayer",
    name: "Убийца демонов",
    rarity: "HELLISH",
    rarityLabel: "Адская",
    line: "blood",
    lore: [
      '<span style="color:#808080"><em>Паучья сталь напилась демонской крови</em></span>',
      '<span style="color:#808080"><em>и с тех пор не знает пощады.</em></span>'
    ],
    abilities: [
      {
        name: "Жажда",
        colour: "#FF5555",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Удар с шансом в треть возвращает вам половину</span> <span>того, что вы нанесли.</span>"
      },
      {
        name: "Добыча",
        colour: "#FF5555",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Убийство возвращает пятую часть здоровья цели —</span> <span>чем крупнее добыча, тем больше достаётся вам.</span>"
      }
    ],
    stats: "Урон 10 · Скорость 1.6",
    damage: 10,
    speed: 1.6,
    icon: "images/icons/demon_slayer.png",
    obtain: "Эволюция Арахнида в Незеритовой кузне · сундуки Истинного голема в Забытом мире",
    blood: "ember",
    form: 1,
    method: "evolve",
    methodLabel: "Эволюция у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "soul_collector",
    name: "Сборщик душ",
    rarity: "HELLISH",
    rarityLabel: "Адская",
    line: "blood",
    lore: [
      '<span style="color:#808080"><em>Он помнит лицо Проклятого короля —</em></span>',
      '<span style="color:#808080"><em>настоящее, не пиглинье. Каждая трещина</em></span>',
      '<span style="color:#808080"><em>на этом оружии — след разорванного контракта,</em></span>',
      '<span style="color:#808080"><em>а его холодный блеск — напоминание о том,</em></span>',
      '<span style="color:#808080"><em>что любая корона рано или поздно превращается</em></span>',
      '<span style="color:#808080"><em>в прах под копытами свиней.</em></span>'
    ],
    abilities: [
      {
        name: "Жажда",
        colour: "#FF5555",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Удар с шансом в треть возвращает вам половину</span> <span>того, что вы нанесли.</span>"
      },
      {
        name: "Добыча",
        colour: "#FF5555",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Убийство возвращает пятую часть здоровья цели.</span>"
      },
      {
        name: "Свита могил",
        colour: "#FF5555",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "60 с",
        text: "<span>Три скелета-иссушителя встают и бьются за вас.</span> Стоят 30 секунд."
      }
    ],
    stats: "Урон 11 · Скорость 1.6",
    damage: 11,
    speed: 1.6,
    icon: "images/icons/soul_collector.png",
    obtain: "Эволюция Убийцы демонов в Незеритовой кузне · сундуки Целестиала в Забытом мире",
    blood: "ember",
    form: 2,
    method: "evolve",
    methodLabel: "Эволюция у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "lucifer",
    name: "Люцифер",
    rarity: "SUPER_HELLISH",
    rarityLabel: "Супер-адская",
    line: "blood",
    lore: [
      '<span style="color:#808080"><em>Выкованный из осколков утренней звезды,</em></span>',
      '<span style="color:#808080"><em>этот клинок хранит в себе первородный свет,</em></span>',
      '<span style="color:#808080"><em>ставший всепожирающим пламенем.</em></span>'
    ],
    abilities: [
      {
        name: "Дары незера",
        colour: "#FF5555",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Каждого, кого вы ударили, с вами связывает</span> <span>красный луч — до 10 целей, до 20 блоков.</span> <span>Связанные теряют 2 здоровья в секунду,</span> <span>и всё отнятое лучами лечит вас.</span> <span>Отойдут дальше — луч рвётся.</span>"
      },
      {
        name: "Сделка с дьяволом",
        colour: "#FFAA00",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "2 мин",
        text: "<span>Поднимает купол радиусом 30 блоков на 30 секунд.</span> <span>Свои под ним исцеляются, бьют сильнее и держат удар.</span> <span>Чужие под ним горят и не могут залечить ран,</span> <span>а всё, что отнял у них огонь, лечит вас.</span>"
      }
    ],
    stats: "Урон 14 · Скорость 1.6",
    damage: 14,
    speed: 1.6,
    icon: "images/other/08c5999cab.png",
    obtain: "???",
    blood: "ember",
    form: 3,
    method: "secret",
    methodLabel: "Секрет",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "twilight_axe",
    name: "Сумрачная секира",
    rarity: "UNCOMMON",
    rarityLabel: "Необычная",
    line: "axe",
    lore: [
      '<span style="color:#808080"><em>Её ковали там, где рассвет не знает дороги.</em></span>',
      '<span style="color:#808080"><em>Она и не ждёт его — ей довольно тьмы.</em></span>'
    ],
    abilities: [
      {
        name: "Тяжесть",
        colour: "#CFC9D6",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Критический удар в прыжке замедляет цель</span> <span>на 2 секунды.</span>"
      },
      {
        name: "Иной облик",
        colour: "#C86BFF",
        trigger: null,
        kind: null,
        rest: null,
        text: "<span>Будь при вас, когда падёт страж святилища:</span> <span>Горнило — и она станет Секирой берсерка,</span> <span>Серафим — и она станет Золотым фениксом.</span>"
      }
    ],
    stats: "Урон 10 · Скорость 1",
    damage: 10,
    speed: 1,
    icon: "images/icons/twilight_axe.png",
    obtain: "Сундуки крепости Незера · сундуки Истинного голема в Забытом мире",
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "berserker_axe",
    name: "Секира берсерка",
    rarity: "HELLISH",
    rarityLabel: "Адская",
    line: "axe",
    lore: [
      '<span style="color:#808080"><em>Она видела, как погас последний горн Горнила.</em></span>',
      '<span style="color:#808080"><em>Его жар ушёл в неё, и каждая рана делает её тяжелее.</em></span>'
    ],
    abilities: [
      {
        name: "Ярость",
        colour: "#FF5555",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>+5% урона за каждое потерянное сердце, до +50%.</span>"
      },
      {
        name: "Боевой клич",
        colour: "#FF5555",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "60 с",
        text: "<span>10 секунд силы II, скорости и стойкости</span> <span>к отбрасыванию. Пока клич звучит, раны не заживают.</span> <span>Волна рёва отбрасывает врагов в 5 блоках и замедляет.</span>"
      }
    ],
    stats: "Урон 13 · Скорость 1",
    damage: 13,
    speed: 1,
    icon: "images/icons/berserker_axe.png",
    obtain: "Сумрачная секира меняется сама в испытании Незеритовой кузни · сундуки Целестиала в Забытом мире",
    blood: "ember",
    form: 1,
    method: "grows",
    methodLabel: "Растёт сам",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "magmoros",
    name: "Магморос",
    rarity: "SUPER_HELLISH",
    rarityLabel: "Супер-адская",
    line: "axe",
    lore: [
      '<span style="color:#808080"><em>Секира берсерка остыла в лаве и проснулась великаном.</em></span>',
      '<span style="color:#808080"><em>С тех пор она падает с неба туда, куда ей укажут.</em></span>'
    ],
    abilities: [
      {
        name: "Раскол",
        colour: "#FF5555",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Удар не замечает пятой части брони врага.</span> <span>Убитый им скелет-иссушитель с шансом 5%</span> <span>роняет свой череп.</span>"
      },
      {
        name: "Падение Магмороса",
        colour: "#FF5555",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "20 с",
        text: '<span>Туда, куда вы смотрите (до 20 блоков), с неба</span> <span>падает исполинский топор: 16 урона и огонь</span> <span>всем врагам в 8 блоках, их подбрасывает.</span> <br><span style="color:#808080">Пепельная кровь, со второй формы.</span>'
      }
    ],
    stats: "Урон 15 · Скорость 0.9",
    damage: 15,
    speed: 0.9,
    icon: "images/other/34ffeb13e6.png",
    obtain: "Эволюция Секиры берсерка в Незеритовой кузне: 6 незеритовых ломов, 6 железных блоков; пепельная кровь со 2-й формы",
    blood: "ember",
    form: 2,
    method: "evolve",
    methodLabel: "Эволюция у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "crimson",
    name: "Кримсон",
    rarity: "SUPER_HELLISH",
    rarityLabel: "Супер-адская",
    line: "forgotten",
    lore: [
      '<span style="color:#808080"><em>Пламя в нём не горит — оно кружит,</em></span>',
      '<span style="color:#808080"><em>как вихрь, который ищет, кого поднять.</em></span>'
    ],
    abilities: [
      {
        name: "Добивание",
        colour: "#FF5555",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Чем меньше здоровья у врага, тем больнее удар:</span> <span>до +60% на последних сердцах.</span>"
      },
      {
        name: "Огненный столб",
        colour: "#FF5555",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "40 с",
        text: '<span>Там, куда вы смотрите, закручивается спиральный</span> <span>столб огня. 15 секунд он ползёт к сильнейшему</span> <span>врагу рядом (блок в секунду), жжёт и поджигает.</span> <span>Удерживайте ПКМ — столб идёт туда, куда вы</span> <span>смотрите (до 5 блоков в секунду), лишь поджигая.</span> <br><span style="color:#808080">Пепельная кровь, с третьей формы.</span>'
      }
    ],
    stats: "Урон 12 · Скорость 1.6",
    damage: 12,
    speed: 1.6,
    icon: "images/icons/crimson.png",
    obtain: "Только сундуки Забытого мира (Истинный голем и Целестиал); пепельная кровь с 3-й формы",
    blood: "ember",
    form: 3,
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "golden_phoenix",
    name: "Золотой феникс",
    rarity: "CELESTIAL",
    rarityLabel: "Небесная",
    line: "axe",
    lore: [
      '<span style="color:#808080"><em>Серафим пал, и последний луч его света искал, где остаться.</em></span>',
      '<span style="color:#808080"><em>Сумрачная сталь впервые увидела рассвет — и возродилась золотой.</em></span>'
    ],
    abilities: [
      {
        name: "Из пепла",
        colour: "#FFAA00",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Раз в 10 минут смертельный удар не убивает:</span> <span>4 сердца, огнестойкость и пламя вокруг.</span>"
      },
      {
        name: "Крыло",
        colour: "#FFAA00",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "15 с",
        text: "<span>Огненная дуга на 8 блоков перед собой:</span> <span>10 урона и огонь, союзников не задевает.</span>"
      }
    ],
    stats: "Урон 14 · Скорость 1",
    damage: 14,
    speed: 1,
    icon: "images/icons/golden_phoenix.png",
    obtain: "Сумрачная секира меняется сама в испытании Небесного храма · сундуки Целестиала в Забытом мире",
    blood: "sky",
    form: 1,
    method: "grows",
    methodLabel: "Растёт сам",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "solstice",
    name: "Солнцестояние",
    rarity: "CELESTIAL",
    rarityLabel: "Небесная",
    line: "sky",
    lore: [
      '<span style="color:#808080"><em>Самый долгий день в году, когда солнце не спешит садиться.</em></span>',
      '<span style="color:#808080"><em>Для кого-то он стал последним.</em></span>'
    ],
    abilities: [
      {
        name: "Зенит",
        colour: "#FFFF55",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Днём +2 урона.</span>"
      },
      {
        name: "Полдень",
        colour: "#FFFF55",
        trigger: "Зажать ПКМ",
        kind: "hold",
        rest: null,
        text: '<span>Пока кнопка зажата, клинок вспыхивает каждую</span> <span>секунду: 2 урона всему враждебному в 12 блоках,</span> <span>нежить загорается.</span> <br><span style="color:#808080">Без перезарядки.</span>'
      }
    ],
    stats: "Урон 13 · Скорость 1.6",
    damage: 13,
    speed: 1.6,
    icon: "images/icons/solstice.png",
    obtain: "Сокровищница бастиона, редко · сундуки Истинного голема в Забытом мире",
    blood: "sky",
    form: 2,
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "night_fury",
    name: "Ночная фурия",
    rarity: "CELESTIAL_NIGHT",
    rarityLabel: "Небесная",
    line: "night",
    lore: [
      '<span style="color:#808080"><em>Мелодия, которую играют лишь для тех, кто не спит.</em></span>',
      '<span style="color:#808080"><em>Тех, кто её услышал, уже не разбудит рассвет.</em></span>',
      "",
      "",
      "",
      '<span style="color:#808080">Солнцестояние в одной руке и Ночная фурия в другой</span>',
      '<span style="color:#808080">не знают ни дня, ни ночи.</span>'
    ],
    abilities: [
      {
        name: "Полночь",
        colour: "#7F8BFF",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Ночью +2 урона. В руке — ночное зрение.</span>"
      },
      {
        name: "Ночной разрез",
        colour: "#7F8BFF",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "6 с",
        text: "<span>Синий серп летит на 10 блоков вперёд и</span> <span>пронзает врагов на пути: 10 урона каждому.</span>"
      }
    ],
    stats: "Урон 13 · Скорость 1.6",
    damage: 13,
    speed: 1.6,
    icon: "images/icons/night_fury.png",
    obtain: "Ковка в Тёмном храме или эволюция Солнцестояния · сундуки Целестиала в Забытом мире",
    blood: "night",
    form: 1,
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "phantom_guard",
    name: "Призрачный страж",
    rarity: "CELESTIAL",
    rarityLabel: "Небесная",
    line: "sky",
    lore: [
      '<span style="color:#808080"><em>Он стоит на страже так давно, что позабыл,</em></span>',
      '<span style="color:#808080"><em>кого охраняет. Тебя — пока что.</em></span>'
    ],
    abilities: [
      {
        name: "Бесплотность",
        colour: "#55FFFF",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Каждый четвёртый удар проходит насквозь.</span> <span>Фантомы не трогают владельца.</span>"
      },
      {
        name: "Призрачная стая",
        colour: "#55FFFF",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "12 с",
        text: "<span>Пять фантомов кружат вокруг вас, и круг</span> <span>всё шире. Задетый враг получает 6 урона.</span> Стая держится 5 секунд."
      }
    ],
    stats: "Урон 12 · Скорость 1.6",
    damage: 12,
    speed: 1.6,
    icon: "images/icons/phantom_guard.png",
    obtain: "Сокровищница Проклятого замка, 50% (где нет лезвия Спарды) · сундуки Целестиала в Забытом мире",
    blood: "sky",
    form: 2,
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "stars_edge",
    name: "Звёздная грань",
    rarity: "CELESTIAL_NIGHT",
    rarityLabel: "Небесная",
    line: "night",
    lore: [
      '<span style="color:#808080"><em>Её выковали из того, что падает с неба</em></span>',
      '<span style="color:#808080"><em>в ночь, когда луна полна.</em></span>'
    ],
    abilities: [
      {
        name: "Созвездие",
        colour: "#7F8BFF",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Каждый удар зажигает над целью звезду.</span> <span>Пятая складывает созвездие: +8 урона и слепота.</span>"
      },
      {
        name: "Звездопад",
        colour: "#7F8BFF",
        trigger: "ПКМ",
        kind: "rmb",
        rest: null,
        text: "<span>Туда, куда вы смотрите, падают 5 звёзд:</span> <span>каждая ранит и подбрасывает врагов рядом.</span> <span>Ночью звёзд вдвое больше. Раз в 4 секунды.</span>"
      }
    ],
    stats: "Урон 13 · Скорость 1.6",
    damage: 13,
    speed: 1.6,
    icon: "images/other/d94c8a111d.png",
    obtain: "Ковка в Тёмном храме",
    blood: "night",
    form: 1,
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "requiem",
    name: "Реквием девятого неба",
    rarity: "CELESTIAL_NIGHT",
    rarityLabel: "Небесная",
    line: "night",
    lore: [
      '<span style="color:#808080"><em>Ночная фурия поднялась на девятое небо</em></span>',
      '<span style="color:#808080"><em>и вернулась оттуда жнецом, несущим вечный покой.</em></span>'
    ],
    abilities: [
      {
        name: "Жатва",
        colour: "#7F8BFF",
        trigger: "При ударе",
        kind: "hit",
        rest: null,
        text: "<span>Коса бьёт не одного: врагам в дуге перед вами</span> <span>(4 блока) достаётся три четверти удара.</span>"
      },
      {
        name: "Души",
        colour: "#7F8BFF",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Убитый косой оставляет вам душу — до 7, каждая</span> <span>+1,5 урона. Через 45 секунд без новых они уходят;</span> <span>ночью — остаются.</span>"
      },
      {
        name: "Погребальный звон",
        colour: "#7F8BFF",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "10 с",
        text: "<span>Колокол: 12 урона врагам в 10 блоках и +4 за каждую</span> <span>душу. Души уходят, возвращая по сердцу.</span> <span>Задетые отпеты на 8 секунд: отпетого с 30%</span> <span>здоровья или меньше следующий удар косы убивает</span> <span>(боссу и игроку — удар вдвое сильнее).</span>"
      },
      {
        name: "Последний такт",
        colour: "#7F8BFF",
        trigger: "Shift + правый клик",
        kind: "other",
        rest: "7 с",
        text: "<span>Бросок косы на 16 блоков: 14 урона всем на пути</span> <span>туда и ещё 14 обратно; возвращаясь, она тащит</span> <span>задетых к вам.</span>"
      }
    ],
    stats: "Урон 17 · Скорость 1.2",
    damage: 17,
    speed: 1.2,
    icon: "images/other/6131db9961.png",
    obtain: "Эволюция Ночной фурии в Тёмном храме",
    blood: "night",
    form: 1,
    method: "evolve",
    methodLabel: "Эволюция у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "true_excalibur",
    name: "Истинный Экскалибур",
    rarity: "CELESTIAL_NIGHT",
    rarityLabel: "Небесная",
    line: "night",
    lore: [
      '<span style="color:#808080"><em>Камень был лишь ножнами. Истинный клинок —</em></span>',
      '<span style="color:#808080"><em>то, что в них спало, пока не явился достойный.</em></span>'
    ],
    abilities: [
      {
        name: "Достойный",
        colour: "#FFAA00",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Пока у вас 90% здоровья и больше — +3 урона.</span>"
      },
      {
        name: "Клинок света",
        colour: "#FFAA00",
        trigger: "При ударе",
        kind: "hit",
        rest: null,
        text: "<span>Каждый третий удар подряд пускает серп света</span> <span>на 8 блоков: 6 урона всем на пути, нежить горит.</span>"
      },
      {
        name: "Экскалибур",
        colour: "#FFAA00",
        trigger: "Удерживать правую кнопку",
        kind: "other",
        rest: "25 с",
        text: "<span>Клинок поднят и копит свет до 3 секунд; отпустите —</span> <span>и по взгляду на 30 блоков бьёт река света:</span> <span>от 12 до 36 урона по времени заряда, нежити —</span> <span>в полтора раза больше. Пока копите, вы медленны,</span> <span>а пропущенный удар выбивает четверть заряда.</span>"
      },
      {
        name: "Авалон",
        colour: "#FFAA00",
        trigger: "Shift + правый клик",
        kind: "other",
        rest: "45 с",
        text: "<span>3 секунды в ножнах: вас не ранить, раны</span> <span>затягиваются (6 сердец), но и вы никого не бьёте.</span> <span>Затем ножны раскрываются: 6 урона и половина</span> <span>принятого (до 30) всем врагам в 6 блоках.</span>"
      }
    ],
    stats: "Урон 16 · Скорость 1.6",
    damage: 16,
    speed: 1.6,
    icon: "images/other/d69fca03b5.png",
    obtain: "Ковка в Тёмном храме: Hyperion и Звёздная грань",
    blood: "night",
    form: 4,
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "terra_blade",
    name: "Терра-блейд",
    rarity: "TERRA",
    rarityLabel: "Терра",
    line: "jungle",
    lore: [
      '<span style="color:#808080"><em>Лес вырастил его сам — из корней, света</em></span>',
      '<span style="color:#808080"><em>и всего, что в нём когда-то умерло и проросло вновь.</em></span>'
    ],
    abilities: [
      {
        name: "Терра-лучи",
        colour: "#55FF55",
        trigger: "Зажать ПКМ",
        kind: "hold",
        rest: null,
        text: '<span>Пока кнопка зажата, клинок строчит зелёными лучами:</span> <span>1 урон и отравление первому, кого луч заденет.</span> <span>Долгая стрельба греет клинок: лучи идут всё реже,</span> <span>а отпустите кнопку — он остынет за несколько секунд.</span> <br><span style="color:#808080">Союзников лучи проходят насквозь.</span>'
      },
      {
        name: "Щит жизни",
        colour: "#55FF55",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Пока клинок в руке, вас окружает зелёный щит:</span> <span>любое исцеление вдвое сильнее.</span>"
      }
    ],
    stats: "Урон 12 · Скорость 1.6",
    damage: 12,
    speed: 1.6,
    icon: "images/other/765e686369.png",
    obtain: "Ковка в Храме джунглей",
    blood: "steel",
    form: 2,
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "ancient",
    name: "Шёпот Древнего Леса",
    rarity: "TERRA",
    rarityLabel: "Терра",
    line: "terra",
    lore: [
      '<span style="color:#808080"><em>Тетиву свили из корня, что старше гор.</em></span>',
      '<span style="color:#808080"><em>Лес не стреляет. Лес сеет — и ждёт всходов.</em></span>',
      "",
      "",
      "",
      "",
      "",
      '<span style="color:#808080">Зачаровывается как обычный лук.</span>'
    ],
    abilities: [
      {
        name: "Семена",
        colour: "#55FF55",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Каждая стрела оставляет во враге семя — до трёх,</span> <span>на 8 секунд; они кружат над его головой.</span>"
      },
      {
        name: "Цветение",
        colour: "#55FF55",
        trigger: "Третье семя",
        kind: "other",
        rest: null,
        text: "<span>Третье семя раскрывается: 8 урона носителю и всем</span> <span>врагам в 3,5 блока, корни держат их 2 секунды,</span> <span>а вам возвращаются 2 сердца.</span>"
      },
      {
        name: "Ливень шипов",
        colour: "#55FF55",
        trigger: "Держать тетиву 2,5 с",
        kind: "other",
        rest: "12 с",
        text: "<span>Вместо одной стрелы веером летят пять,</span> <span>и в каждой — семя.</span>"
      },
      {
        name: "Лоза",
        colour: "#55FF55",
        trigger: "Выстрел с Shift",
        kind: "other",
        rest: "8 с",
        text: "<span>Стрела тянет за собой лозу. Воткнулась в блок —</span> <span>вас притянет к ней; попала во врага — притянет</span> <span>его к вам. До 40 блоков.</span>"
      }
    ],
    stats: "Урон 1 · Скорость 4",
    damage: 1,
    speed: 4,
    icon: "images/icons/ancient.png",
    obtain: "Бочки Терра-подземелья",
    blood: "steel",
    form: 2,
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "enigma",
    name: "Энигма",
    rarity: "TERRA",
    rarityLabel: "Терра",
    line: "jungle",
    lore: [
      '<span style="color:#808080"><em>Предки не оставили ответа. Они оставили вопрос —</em></span>',
      '<span style="color:#808080"><em>и тому, кто сумеет его вынести, суждено стать легендой.</em></span>'
    ],
    abilities: [
      {
        name: "Благодать",
        colour: "#55FF55",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Любое исцеление вдвое сильнее.</span>"
      },
      {
        name: "Метка неба",
        colour: "#55FF55",
        trigger: "При ударе",
        kind: "hit",
        rest: null,
        text: "<span>Цель светится зелёным 10 секунд</span> <span>и исцеляется вдвое слабее.</span>"
      },
      {
        name: "Разлом тверди",
        colour: "#55FF55",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "40 с",
        text: "<span>Земля вокруг встаёт волной и оглушает врагов</span> <span>на 3 секунды.</span>"
      },
      {
        name: "Гнев небосвода",
        colour: "#55FF55",
        trigger: "Зажать ПКМ",
        kind: "hold",
        rest: "5 мин",
        text: "<span>Держите 7 секунд — и молнии бьют каждого врага</span> <span>вокруг: 40 урона каждому.</span>"
      }
    ],
    stats: "Урон 15 · Скорость 1.6",
    damage: 15,
    speed: 1.6,
    icon: "images/other/5e5218c8bc.png",
    obtain: "Эволюция Терра-блейда в Храме джунглей, 3-я форма Терра крови",
    blood: "steel",
    form: 3,
    method: "evolve",
    methodLabel: "Эволюция у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "verdict",
    name: "Приговор",
    rarity: "CELESTIAL",
    rarityLabel: "Небесная",
    line: "sky",
    lore: [
      '<span style="color:#808080"><em>Он не промахивается. Он откладывает.</em></span>'
    ],
    abilities: [
      {
        name: "Бросок",
        colour: "#FFAA00",
        trigger: "Замах и отпустить ПКМ",
        kind: "other",
        rest: null,
        text: "<span>Летит как трезубец; задев существо, ранит,</span> <span>замедляет и тащит его к вам. Возвращается всегда.</span>"
      },
      {
        name: "Небесный суд",
        colour: "#FFAA00",
        trigger: "Бросок в небо",
        kind: "other",
        rest: "40 с",
        text: "<span>Сотня трезубцев падает вокруг вас пять секунд —</span> <span>по 5 урона врагам, не чаще раза в полсекунды.</span>"
      },
      {
        name: "Круг приговора",
        colour: "#FFAA00",
        trigger: "Бросок с Shift",
        kind: "other",
        rest: "25 с",
        text: "<span>Задетый оглушён на 2 секунды, а трезубец сразу</span> <span>встаёт вилами в землю рядом: круг на 8 секунд, врагам —</span> <span>7 урона в секунду, союзникам — регенерация II.</span>"
      }
    ],
    stats: "Урон 11 · Скорость 1.1",
    damage: 11,
    speed: 1.1,
    icon: "images/icons/verdict.png",
    obtain: "Наградные сундуки Забытого мира (голем и Целестиал), как Кримсон; падает с Небесного Трибунала. Отвечает только небесной крови 3-й формы (и ночной с 3-й)",
    method: "place",
    methodLabel: "Святилище",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "bouquet_of_lies",
    name: "Букет лжи",
    rarity: "TERRA",
    rarityLabel: "Терра",
    line: "jungle",
    lore: [
      '<span style="color:#808080"><em>Самые красивые цветы дарят тем,</em></span>',
      '<span style="color:#808080"><em>кому собираются солгать.</em></span>'
    ],
    abilities: [
      {
        name: "Алые розы",
        colour: "#FF5555",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "6 с",
        text: "<span>Три розы срываются в толпу врагов. Каждая</span> <span>сама находит цель и, как бумеранг, перескакивает</span> <span>с врага на врага — до 5 целей, по 6 урона</span> <span>каждой, оставляя алый шлейф лепестков, —</span> <span>и возвращается в руку.</span>"
      },
      {
        name: "Шипы",
        colour: "#FF5555",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Задетый розой кровоточит: замедление I</span> <span>на 2 секунды, а ваш следующий удар</span> <span>по нему — +4 урона.</span>"
      }
    ],
    stats: "Урон 13 · Скорость 1.6",
    damage: 13,
    speed: 1.6,
    icon: "images/icons/bouquet_of_lies.png",
    obtain: "Только наградные сундуки Забытого мира (голем и Целестиал)",
    blood: "steel",
    form: 3,
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "celestial",
    name: "Целестиал",
    rarity: "ASCENDANT",
    rarityLabel: "Целестиальная",
    line: "forgotten",
    lore: [
      '<span style="color:#808080"><em>Ответ на вопрос предков — тот, которого никто не ждал.</em></span>',
      '<span style="color:#808080"><em>Ответ сплетён из света. Теперь он в ваших руках.</em></span>'
    ],
    abilities: [
      {
        name: "???",
        colour: "#f1b94d",
        trigger: null,
        kind: null,
        rest: null,
        text: "Способности этого клинка переделываются — описание появится позже."
      }
    ],
    stats: "Урон 16 · Скорость 1.6",
    damage: 16,
    speed: 1.6,
    icon: "images/icons/celestial.png",
    obtain: "Не куётся: только сундуки Целестиала в Забытом мире; Терра кровь 5-й формы",
    blood: "steel",
    form: 5,
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "architect",
    name: "Архитектор",
    rarity: "ASCENDANT",
    rarityLabel: "Целестиальная",
    line: "forgotten",
    lore: [
      '<span style="color:#808080"><em>Предки строили не стены. Они строили порядок.</em></span>'
    ],
    abilities: [
      {
        name: "???",
        colour: "#f1b94d",
        trigger: null,
        kind: null,
        rest: null,
        text: "Способности этого клинка переделываются — описание появится позже."
      }
    ],
    stats: "Урон 15 · Скорость 1.4",
    damage: 15,
    speed: 1.4,
    icon: "images/icons/architect.png",
    obtain: "Не куётся: только сундуки Целестиала в Забытом мире; Терра кровь 5-й формы",
    blood: "steel",
    form: 5,
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "encephalo_sword",
    name: "Энцефало-меч",
    rarity: "TECHNO",
    rarityLabel: "Техно",
    line: "techno",
    lore: [
      '<span style="color:#808080"><em>Сталь, провод и багряный свет. Фабрика дарит его</em></span>',
      '<span style="color:#808080"><em>каждому, кто впустил её в свою кровь.</em></span>'
    ],
    abilities: [
      {
        name: "Проводник",
        colour: "#FF5555",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Каждый пятый удар бьёт молнией ещё двух</span> <span>ближайших врагов в 5 блоках: по 4 урона.</span>"
      },
      {
        name: "Медный голем",
        colour: "#FF5555",
        trigger: "ПКМ",
        kind: "rmb",
        rest: null,
        text: '<span>Голем на 60 секунд бьёт тех, кого бьёте вы.</span> <br><span style="color:#808080">Снова — через 30 секунд после его гибели.</span>'
      },
      {
        name: "Отталкивающий луч",
        colour: "#FF5555",
        trigger: "Зажать ПКМ",
        kind: "hold",
        rest: null,
        text: '<span>Луч до самой стены: 0,5 урона и сильный отброс</span> <span>всех на пути; кто в нём остался, того несёт дальше.</span> <br><span style="color:#808080">Без перезарядки.</span>'
      }
    ],
    stats: "Урон 10 · Скорость 1.6",
    damage: 10,
    speed: 1.6,
    icon: "images/other/ca1c321e43.png",
    obtain: "Дар Древней фабрики вместе с техноорганической кровью",
    blood: "techno",
    form: 1,
    method: "gift",
    methodLabel: "Дар святилища",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "encephalo_blade",
    name: "Энцефало-клинок",
    rarity: "TECHNO",
    rarityLabel: "Техно",
    line: "techno",
    lore: [
      '<span style="color:#808080"><em>Второе поколение. Тоньше, быстрее,</em></span>',
      '<span style="color:#808080"><em>и в нём не осталось ни одного изъяна.</em></span>'
    ],
    abilities: [
      {
        name: "Проводник",
        colour: "#FF5555",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Каждый четвёртый удар бьёт молнией ещё трёх</span> <span>ближайших врагов в 5 блоках: по 5 урона.</span>"
      },
      {
        name: "Медные големы",
        colour: "#FF5555",
        trigger: "ПКМ",
        kind: "rmb",
        rest: null,
        text: '<span>Три голема на 60 секунд бьют тех, кого бьёте вы.</span> <br><span style="color:#808080">Снова — через 30 секунд после гибели последнего.</span>'
      },
      {
        name: "Лазеры",
        colour: "#FF5555",
        trigger: "Зажать ПКМ",
        kind: "hold",
        rest: null,
        text: "<span>Поток лазеров, по 1 урона. Без перезарядки.</span>"
      }
    ],
    stats: "Урон 12 · Скорость 1.6",
    damage: 12,
    speed: 1.6,
    icon: "images/other/e3b8ab68d3.png",
    obtain: "Сам вырастает из Энцефало-меча",
    blood: "techno",
    form: 2,
    method: "grows",
    methodLabel: "Растёт сам",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "antichrist",
    name: "Антихрист",
    rarity: "TECHNO",
    rarityLabel: "Техно",
    line: "techno",
    lore: [
      '<span style="color:#808080"><em>На нём нет нитей. Его ковали, чтобы</em></span>',
      '<span style="color:#808080"><em>мир наконец заработал как следует.</em></span>'
    ],
    abilities: [
      {
        name: "Проводник",
        colour: "#FF5555",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Каждый третий удар бьёт молнией ещё четырёх</span> <span>ближайших врагов в 5 блоках: по 6 урона.</span>"
      },
      {
        name: "Нет предела совершенству",
        colour: "#FF5555",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Каждый разряд даёт +1 урона на 10 секунд,</span> <span>до +5 подряд.</span>"
      },
      {
        name: "Механический фантом",
        colour: "#FF5555",
        trigger: "При ударе",
        kind: "hit",
        rest: null,
        text: "<span>Удар посылает фантома на цель; нет его — зовёт.</span>"
      },
      {
        name: "Пришествие",
        colour: "#FFAA00",
        trigger: "Зажать ПКМ",
        kind: "hold",
        rest: "45 с. Падение не ранит",
        text: "<span>Пока держите, до 6 секунд, вы медленно</span> <span>возноситесь в нимбе красных молний: каждые</span> <span>полсекунды разряд бьёт трёх ближайших врагов</span> <span>в 10 блоках, по 12 урона, и копит «Нет предела</span> <span>совершенству». Отпустите — удар о землю в</span> <span>5 блоках: 10 урона и +1,5 за каждый блок</span> <span>подъёма, до 20, и отброс.</span>"
      },
      {
        name: "Лазерный луч",
        colour: "#FF5555",
        trigger: "Shift + удерживать правый клик",
        kind: "other",
        rest: null,
        text: "<span>Луч до стены, до 48 блоков: 3 урона всем</span> <span>на линии 4 раза в секунду. Без перезарядки.</span>"
      }
    ],
    stats: "Урон 14 · Скорость 1.6",
    damage: 14,
    speed: 1.6,
    icon: "images/other/9c859cd09e.png",
    obtain: "Сам вырастает из Энцефало-клинка",
    blood: "techno",
    form: 4,
    method: "grows",
    methodLabel: "Растёт сам",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "hyperion",
    name: "Hyperion",
    rarity: "CELESTIAL",
    rarityLabel: "Небесная",
    line: "sky",
    lore: [
      '<span style="color:#808080"><em>Титан света, чьё имя носит этот клинок,</em></span>',
      '<span style="color:#808080"><em>для которого расстояние перестаёт быть преградой.</em></span>'
    ],
    abilities: [
      {
        name: "Странствие",
        colour: "#55FFFF",
        trigger: "ПКМ",
        kind: "rmb",
        rest: null,
        text: "<span>Подъём и толчок по направлению взгляда.</span> <span>Цельтесь выше и жмите снова — каждый рывок</span> <span>складывается с уже набранной скоростью.</span> <span>Падение после этого не ранит.</span>"
      }
    ],
    stats: "Урон 14 · Скорость 1.6",
    damage: 14,
    speed: 1.6,
    icon: "images/icons/hyperion.png",
    obtain: "Ковка в Небесном храме · сундуки Истинного голема в Забытом мире",
    blood: "sky",
    form: 3,
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "moonless_guard",
    name: "Страж безлунья",
    rarity: "CELESTIAL_NIGHT",
    rarityLabel: "Небесная",
    line: "night",
    lore: [
      '<span style="color:#808080"><em>Стража, которая не спит в ночь без луны.</em></span>',
      '<span style="color:#808080"><em>Ей не нужно видеть цель: хватит твоего взгляда.</em></span>'
    ],
    abilities: [
      {
        name: "Бесплотность",
        colour: "#7F8BFF",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Каждый четвёртый удар проходит насквозь.</span> <span>Фантомы не трогают владельца.</span>"
      },
      {
        name: "Ночной дозор",
        colour: "#7F8BFF",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "20 с",
        text: "<span>Семь фантомов 12 секунд кружат вокруг вас</span> <span>и режут задетых врагов: 4 урона.</span> <span>Повторный правый клик — стая по одному</span> <span>пикирует со всех сторон на цель под взглядом:</span> <span>6 урона за каждого фантома.</span>"
      }
    ],
    stats: "Урон 14 · Скорость 1.6",
    damage: 14,
    speed: 1.6,
    icon: "images/other/4250306ab2.png",
    obtain: "Эволюция Призрачного стража в Тёмном храме",
    blood: "night",
    form: 1,
    method: "evolve",
    methodLabel: "Эволюция у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "x_calibre",
    name: "X-Calibre",
    rarity: "TECHNO",
    rarityLabel: "Техно",
    line: "techno",
    lore: [
      '<span style="color:#808080"><em>Экскалибур, каким его выковала бы машина.</em></span>',
      '<span style="color:#808080"><em>Из камня его вынет только тот, в ком ток.</em></span>'
    ],
    abilities: [
      {
        name: "Биозамок",
        colour: "#FF5555",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Слушается только технокровь четвёртой</span> <span>формы. В руке чужой крови бьёт током:</span> <span>полсердца в секунду.</span>"
      },
      {
        name: "Икс-волна",
        colour: "#FF5555",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "10 с",
        text: "<span>Плазменный X в три блока летит на 20</span> <span>блоков: 12 урона и огонь каждому на пути.</span> <span>Врезавшись в стену, впечатывается в неё</span> <span>и 3 секунды горит.</span>"
      },
      {
        name: "Расстыковка",
        colour: "#FFAA00",
        trigger: "Shift + правый клик",
        kind: "other",
        rest: "60 с",
        text: "<span>Четыре луча гарды улетают дронами:</span> <span>каждый берёт врага, на цель под взглядом —</span> <span>двое. 8 секунд режут лазером: 1 урон</span> <span>4 раза в секунду, убитого меняют на</span> <span>ближайшего. Потом возвращаются в гарду.</span>"
      }
    ],
    stats: "Урон 15 · Скорость 1.6",
    damage: 15,
    speed: 1.6,
    icon: "images/other/7a384c9724.png",
    obtain: "Сборка у алтаря Древней фабрики, технокровь 4-й формы: 64 древние детали, звезда Незера и лезвие Спарды",
    blood: "techno",
    form: 4,
    method: "assemble",
    methodLabel: "Сборка у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "sparda",
    name: "Спарда",
    rarity: "SUPER_HELLISH",
    rarityLabel: "Супер-адская",
    line: "sparda",
    lore: [
      '<span style="color:#808080"><em>Меч легендарного демона, что восстал</em></span>',
      '<span style="color:#808080"><em>против своих. В его хребте ещё бьётся жизнь.</em></span>'
    ],
    abilities: [
      {
        name: "Хай-тайм и Хелм-брейкер",
        colour: "#FF5555",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Удар с Shift подбрасывает врага в воздух.</span> <span>Удар в падении — сверху вниз: урон +60%,</span> <span>и враги вокруг получают 40% от него.</span>"
      },
      {
        name: "Раунд-трип",
        colour: "#FF5555",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "8 с",
        text: "<span>Бросок: меч вращается у первого врага</span> <span>2 секунды, режет всех рядом по 3 урона</span> <span>четыре раза в секунду и возвращается.</span>"
      },
      {
        name: "Проп и Шреддер",
        colour: "#FFAA00",
        trigger: "Shift + правый клик",
        kind: "other",
        rest: "12 с",
        text: "<span>Лезвие становится косой: вихрь вокруг</span> <span>подбрасывает врагов (3 удара по 3,5), потом</span> <span>рывок на 4 блока — 9 урона всем на пути.</span>"
      }
    ],
    stats: "Урон 14 · Скорость 1.6",
    damage: 14,
    speed: 1.6,
    icon: "images/other/444b2d32b7.png",
    obtain: "Сборка у алтаря Незеритовой кузни, пепельная кровь 3-й формы: гарда, рукоять и лезвие Спарды",
    blood: "ember",
    form: 3,
    method: "assemble",
    methodLabel: "Сборка у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "weapon",
    id: "rebel",
    name: "Мятежник",
    rarity: "EPIC",
    rarityLabel: "Эпическая",
    line: "rebel",
    lore: [
      '<span style="color:#808080"><em>Погибель взбунтовалась: холодная сталь</em></span>',
      '<span style="color:#808080"><em>сама выбрала, кого ей защищать.</em></span>',
      "",
      "",
      "",
      "",
      '<span style="color:#808080">Не служит технокрови и крови бездны.</span>'
    ],
    abilities: [
      {
        name: "Стиль",
        colour: "#FF5555",
        trigger: "Пассивно",
        kind: "passive",
        rest: null,
        text: "<span>Удары поднимают ранг: D, C, B, A, S, SS, SSS —</span> <span>+5% урона за каждый. Пропущенный удар</span> <span>роняет ранг, без драки он гаснет.</span>"
      },
      {
        name: "Стингер",
        colour: "#FF5555",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "5 с",
        text: "<span>Выпад на 8 блоков: первый враг на пути —</span> <span>10 урона и отброс, враги рядом с ним — 4.</span>"
      },
      {
        name: "Триггер демона",
        colour: "#FFAA00",
        trigger: "Shift + правый клик",
        kind: "other",
        rest: "60 с",
        text: "<span>С ранга S: 12 секунд демона — урон +30%,</span> <span>скорость II, регенерация II, сопротивление,</span> <span>и ранг не гаснет.</span>"
      }
    ],
    stats: "Урон 9 · Скорость 1.6",
    damage: 9,
    speed: 1.6,
    icon: "images/other/2a46e61749.png",
    obtain: "??? В Погибели что-то спит. Что ей нужно, знает только Путеводитель. Не для технокрови и крови бездны",
    method: "secret",
    methodLabel: "Секрет",
    recipe: false,
    model3d: true
  },
  {
    kind: "material",
    id: "demon_soul",
    name: "Душа демона",
    rarity: "HELLISH",
    rarityLabel: "Адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Оно моргает. Это не отражение.</em></span>',
      "",
      '<span style="color:#AAAAAA">Вплавляется в клинок и меняет его природу —</span>',
      '<span style="color:#AAAAAA">на верстаке или у алтаря Незеритовой кузни.</span>',
      '<span style="color:#AAAAAA">Брошенная на крыше Незера, показывает путь</span>',
      '<span style="color:#AAAAAA">к Проклятому замку — кровь любой формы.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Сокровищница бастиона · сундуки Истинного голема в Забытом мире (только пепельной крови)",
    icon: "images/icons/demon_soul.webp",
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "terra_ingot",
    name: "Терра-слиток",
    rarity: "TERRA",
    rarityLabel: "Терра",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Алмаз, перекованный вокруг изумрудной жилы.</em></span>',
      "",
      '<span style="color:#AAAAAA">Металл, который не тупится.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Крафт: алмаз в кольце из 8 изумрудов",
    icon: "images/icons/terra_ingot.webp",
    method: "craft",
    methodLabel: "Верстак",
    recipe: true,
    model3d: false
  },
  {
    kind: "material",
    id: "wither_soul",
    name: "Душа Иссушителя",
    rarity: "SUPER_HELLISH",
    rarityLabel: "Супер-адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Три головы — и ни одной мысли, кроме голода.</em></span>',
      "",
      '<span style="color:#AAAAAA">Её отдают алтарю Незеритовой кузни вместе с Бедствием —</span>',
      '<span style="color:#AAAAAA">и оно становится Волей Демона.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Иногда падает с Иссушителя · сундуки Целестиала в Забытом мире",
    icon: "images/icons/wither_soul.webp",
    method: "drop",
    methodLabel: "Добыча",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "soul_shard",
    name: "Осколок души",
    rarity: "HELLISH",
    rarityLabel: "Адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Кусок того, что горело в кузне дольше, чем стоит мир.</em></span>',
      "",
      '<span style="color:#AAAAAA">Незеритовая кузня принимает его в уплату.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Незеритовая кузня",
    icon: "images/icons/soul_shard.png",
    method: "place",
    methodLabel: "Святилище",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "celestial_shard",
    name: "Небесный осколок",
    rarity: "CELESTIAL",
    rarityLabel: "Небесная",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Свет, который упал и не разбился до конца.</em></span>',
      "",
      '<span style="color:#AAAAAA">Небесный и Тёмный храмы принимают его в уплату.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Небесный и Тёмный храмы",
    icon: "images/icons/celestial_shard.png",
    method: "place",
    methodLabel: "Святилище",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "jungle_shard",
    name: "Реликтовый осколок",
    rarity: "TERRA",
    rarityLabel: "Терра",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Зелёный камень, который помнит, каким был лес до леса.</em></span>',
      "",
      '<span style="color:#AAAAAA">Храм джунглей принимает его в уплату.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Храм джунглей",
    icon: "images/icons/jungle_shard.png",
    method: "place",
    methodLabel: "Святилище",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "warden_heart",
    name: "Сердце хранителя",
    rarity: "BLOODY",
    rarityLabel: "Кровавая",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Оно всё ещё слушает. Не шумите.</em></span>',
      "",
      '<span style="color:#AAAAAA">Падает с Хранителя, сражённого особым клинком.</span>',
      '<span style="color:#AAAAAA">Им питается Реквием девятого неба.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Иногда падает с Хранителя",
    icon: "images/icons/warden_heart.webp",
    method: "drop",
    methodLabel: "Добыча",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "forge_heart",
    name: "Сердце кузни",
    rarity: "ULTRA_HELLISH",
    rarityLabel: "Ультра-адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Горнило остыло. Это — всё, что в нём ещё горит.</em></span>',
      "",
      '<span style="color:#AAAAAA">Нужно, чтобы перековать клинок в последнюю форму.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Испытания Незеритовой кузни (15% / 25% / 30% по уровню), боссы Проклятого замка (15%); без смертей в бою шанс вдвое выше",
    icon: "images/icons/forge_heart.webp",
    method: "trial",
    methodLabel: "Испытание",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "seraph_feather",
    name: "Перо серафима",
    rarity: "CELESTIAL",
    rarityLabel: "Небесная",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Он падал долго. Это перо падало дольше.</em></span>',
      "",
      '<span style="color:#AAAAAA">Небесный храм ценит его выше золота.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Испытания Небесного храма (15% / 25% / 30% по уровню), боссы Забытого мира (15%); без смертей в бою шанс вдвое выше",
    icon: "images/icons/seraph_feather.webp",
    method: "trial",
    methodLabel: "Испытание",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "jungle_heart",
    name: "Сердце джунглей",
    rarity: "TERRA",
    rarityLabel: "Терра",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Оно всё ещё бьётся. Корни вокруг него — тоже.</em></span>',
      "",
      '<span style="color:#AAAAAA">Храм джунглей куёт из него Терра-блейд и Энигму.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Испытания Храма джунглей (15% / 25% / 30% по уровню), Джунглевый голем (15%); без смертей в бою шанс вдвое выше",
    icon: "images/icons/jungle_heart.webp",
    method: "trial",
    methodLabel: "Испытание",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "ancient_part",
    name: "Древняя деталь",
    rarity: "TECHNO",
    rarityLabel: "Техно",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Шестерня, которая всё ещё тёплая. Изнутри.</em></span>',
      "",
      '<span style="color:#AAAAAA">Терминал Древней фабрики принимает её в уплату.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Древняя фабрика",
    icon: "images/icons/ancient_part.webp",
    method: "place",
    methodLabel: "Святилище",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "night_seal",
    name: "Печать ночи",
    rarity: "CELESTIAL_NIGHT",
    rarityLabel: "Небесная",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Воск чёрный, оттиск — луна. Сломать её страшно.</em></span>',
      "",
      '<span style="color:#AAAAAA">Куётся у алтаря Небесного храма небесной</span>',
      '<span style="color:#AAAAAA">кровью третьей формы.</span>',
      '<span style="color:#AAAAAA">Правый клик в Небесном храме: барьер падёт,</span>',
      '<span style="color:#AAAAAA">храм рухнет, а всех в нём призовут на суд</span>',
      '<span style="color:#AAAAAA">Небесного Трибунала. Победите судью — и</span>',
      '<span style="color:#AAAAAA">небесная кровь третьей формы станет ночной.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Ковка у алтаря Небесного храма, небесная кровь 3-й формы: Душа Иссушителя, 128 небесных осколков, Перо серафима. Ломается в самом храме и призывает Небесного Трибунала",
    icon: "images/icons/night_seal.webp",
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "black_substance",
    name: "Чёрная душа",
    rarity: "ULTRA_HELLISH",
    rarityLabel: "Ультра-адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Она не отражает свет. Она его ест.</em></span>',
      '<span style="color:#808080"><em>Когда-то её отдали сами. Цену не помнит никто.</em></span>',
      "",
      '<span style="color:#AAAAAA">Висит над троном Проклятого замка, как трофей.</span>',
      '<span style="color:#AAAAAA">Вместе с короной крови становится Все-Чёрным.</span>',
      '<span style="color:#AAAAAA">Техноорганическая кровь платит ею за четвёртую форму.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Рамка над троном Проклятого замка",
    icon: "images/icons/black_substance.webp",
    method: "place",
    methodLabel: "Святилище",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "terra_essence",
    name: "Терра-сущность",
    rarity: "TERRA",
    rarityLabel: "Терра",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Многогранник, в котором бьётся зелёное сердце земли.</em></span>',
      "",
      '<span style="color:#AAAAAA">Остаётся после Джунглевого голема в Терра-подземелье.</span>',
      '<span style="color:#AAAAAA">Улучшает алтарь Храма джунглей: открывает</span>',
      '<span style="color:#AAAAAA">третье испытание. Часть Тессеракта.</span>',
      "",
      '<span style="color:#00AA00">Отравляет носящего — кроме Терра крови и техноорганической.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Большой зал Терра-подземелья, после Джунглевого голема",
    icon: "images/icons/terra_essence.png",
    method: "place",
    methodLabel: "Святилище",
    recipe: false,
    model3d: true
  },
  {
    kind: "material",
    id: "hell_essence",
    name: "Адская сущность",
    rarity: "SUPER_HELLISH",
    rarityLabel: "Супер-адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Многогранник, в котором тлеет красное сердце Незера.</em></span>',
      "",
      '<span style="color:#AAAAAA">Хранится в часовой башне Проклятого замка.</span>',
      '<span style="color:#AAAAAA">Улучшает алтарь Незеритовой кузни: открывает</span>',
      '<span style="color:#AAAAAA">третье испытание. Часть Тессеракта.</span>',
      "",
      '<span style="color:#FF5555">Жжёт носящего; пепельной крови огонь не страшен.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Часовая башня Проклятого замка",
    icon: "images/icons/hell_essence.png",
    method: "place",
    methodLabel: "Святилище",
    recipe: false,
    model3d: true
  },
  {
    kind: "material",
    id: "terra_compass",
    name: "Терра-компас",
    rarity: "TERRA",
    rarityLabel: "Терра",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Стрелку тянет вниз, под корни, к зелёному сердцу.</em></span>',
      "",
      '<span style="color:#AAAAAA">Указывает путь к Терра-подземелью.</span>',
      '<span style="color:#808080">Собирает Терра кровь у алтаря Храма джунглей.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Сборка Терра кровью у алтаря Храма джунглей",
    icon: "images/icons/terra_compass.png",
    method: "assemble",
    methodLabel: "Сборка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "royal_clock",
    name: "Королевские часы",
    rarity: "SUPER_HELLISH",
    rarityLabel: "Супер-адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Стрелки стоят. Время идёт — для всех, кроме владельца.</em></span>',
      "",
      '<span style="color:#AAAAAA">Спасают от смерти, как тотем бессмертия,</span>',
      '<span style="color:#AAAAAA">и на 5 секунд останавливают время вокруг.</span>',
      '<span style="color:#AAAAAA">Падают с Хронарха.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Хронарх в Зале маятника Проклятого замка",
    icon: "images/icons/royal_clock.png",
    method: "place",
    methodLabel: "Святилище",
    recipe: false,
    model3d: true
  },
  {
    kind: "material",
    id: "forgotten_key_moss",
    name: "Джунглевый ключ Забытого мира",
    rarity: "TERRA",
    rarityLabel: "Терра",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Мох на нём ещё помнит, как дышит голем.</em></span>',
      "",
      '<span style="color:#AAAAAA">Правый клик в большом зале Терра-подземелья,</span>',
      '<span style="color:#AAAAAA">когда Джунглевый голем пал и Терра-сущность</span>',
      '<span style="color:#AAAAAA">взята: за холмом ложится платформа, её видят все.</span>',
      '<span style="color:#AAAAAA">10 секунд на ней —</span>',
      '<span style="color:#AAAAAA">и отряд уходит в Забытый мир.</span>',
      '<span style="color:#55FF55">Внизу ждёт Истинный Джунглевый голем.</span>',
      '<span style="color:#808080">Тратится, когда открывает путь.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Ковка у алтаря Храма джунглей Терра кровью с 3-й формы: 8 терра-слитков и по 16 осколков души, небесных и реликтовых",
    icon: "images/icons/forgotten_key_moss.png",
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "material",
    id: "forgotten_key",
    name: "Целестиальный ключ Забытого мира",
    rarity: "ASCENDANT",
    rarityLabel: "Целестиальная",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Он открывает не дверь, а небо за ней.</em></span>',
      "",
      '<span style="color:#AAAAAA">Правый клик в большом зале Терра-подземелья,</span>',
      '<span style="color:#AAAAAA">когда Джунглевый голем пал и Терра-сущность</span>',
      '<span style="color:#AAAAAA">взята: за холмом ложится платформа, её видят все.</span>',
      '<span style="color:#AAAAAA">10 секунд на ней —</span>',
      '<span style="color:#AAAAAA">и отряд уходит в Забытый мир.</span>',
      '<span style="color:#FFAA00">Внизу ждёт Целестиал.</span>',
      '<span style="color:#808080">Тратится, когда открывает путь.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Ковка у алтаря Храма джунглей Терра кровью с 4-й формы: 16 терра-слитков, по 64 осколка каждого вида и Сердце джунглей",
    icon: "images/icons/forgotten_key.png",
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "material",
    id: "rewind_gear",
    name: "Шестерня вспять",
    rarity: "SUPER_HELLISH",
    rarityLabel: "Супер-адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Зубцы стёрты с обратной стороны: её крутили против хода.</em></span>'
    ],
    abilities: [
      {
        name: "Пять секунд назад",
        colour: "#FFAA00",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "3 мин",
        text: "<span>Возвращает туда, где вы стояли 5 секунд назад,</span> <span>и здоровье, если тогда его было больше.</span> <span>Не тратится. Падает с Хронарха.</span>"
      }
    ],
    stats: "",
    obtain: "Хронарх в Зале маятника Проклятого замка: шанс 15%, без смертей в бою 30%",
    icon: "images/icons/rewind_gear.webp",
    method: "place",
    methodLabel: "Святилище",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "harbinger_core",
    name: "Ядро Предвестника",
    rarity: "TECHNO",
    rarityLabel: "Техно",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Оно тикает. Не как часы — как сердце.</em></span>',
      "",
      '<span style="color:#AAAAAA">Всё, что осталось от Предвестника.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Предвестник Древней фабрики: 15% за бой, в рейдах 15% / 25% / 30% по уровню; без смертей вдвое выше",
    icon: "images/icons/harbinger_core.webp",
    method: "drop",
    methodLabel: "Добыча",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "copper_automaton",
    name: "Призывной медный голем",
    rarity: "TECHNO",
    rarityLabel: "Техно",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Сложен в ладонь. Развернётся сам.</em></span>',
      "",
      '<span style="color:#AAAAAA">Правый клик: медный голем на 60 секунд,</span>',
      '<span style="color:#AAAAAA">как у Энцефало-меча. Предмет тратится.</span>',
      '<span style="color:#AAAAAA">В строю — не больше 10 медных големов.</span>'
    ],
    abilities: [
      {
        name: "Шахтёр",
        colour: "#FFAA00",
        trigger: "Кирка, потом руда",
        kind: "other",
        rest: null,
        text: "<span>ПКМ по голему киркой — он остаётся шахтёром.</span> <span>ПКМ рудой или слитком — 10 минут ищет</span> <span>такую же под землёй и несёт всё вам.</span> <span>ПКМ пустой рукой — его сумка.</span>"
      }
    ],
    stats: "",
    obtain: "Сборка на алтаре Древней фабрики",
    icon: "images/other/6f71e94f18.png",
    method: "assemble",
    methodLabel: "Сборка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "mini_harbinger",
    name: "Призывной малый Предвестник",
    rarity: "TECHNO",
    rarityLabel: "Техно",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Маленький. Злой. Помнит своего создателя.</em></span>',
      "",
      '<span style="color:#AAAAAA">Правый клик: малый Предвестник на 60 секунд,</span>',
      '<span style="color:#AAAAAA">с лучом смерти и ракетами. Предмет тратится.</span>',
      '<span style="color:#AAAAAA">В строю — не больше 3 малых Предвестников.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Сборка на алтаре Древней фабрики",
    icon: "images/other/897fc1caae.png",
    method: "assemble",
    methodLabel: "Сборка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "terra_magnet",
    name: "Терра-магнит",
    rarity: "TERRA",
    rarityLabel: "Терра",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Зелёный металл помнит, где лежит всё живое.</em></span>'
    ],
    abilities: [
      {
        name: "Притяжение",
        colour: "#55FF55",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "1 с",
        text: "<span>Тянет к вам существо или лежащий предмет, пока</span> <span>магнит в руке. Повторный клик отпускает.</span> <span>Терра кровь, со второй формы.</span> <span>Только из сундуков Забытого мира.</span>"
      }
    ],
    stats: "",
    obtain: "Ковка у алтаря Храма джунглей: 16 терра-слитков, 64 реликтовых осколка; Терра кровь с 3-й формы · сундуки Целестиала в Забытом мире",
    icon: "images/icons/terra_magnet.webp",
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "jungle_box",
    name: "Джунглевая коробка",
    rarity: "TERRA",
    rarityLabel: "Терра",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Из щелей пахнет болотом. Кто-то внутри шуршит.</em></span>'
    ],
    abilities: [
      {
        name: "Болотная свита",
        colour: "#55FF55",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "4 мин",
        text: "<span>Три болотника на минуту бьются за вас, а ведьма</span> <span>держится рядом и бросает в вас зелья исцеления,</span> <span>когда вы ранены. Только Терра кровь.</span>"
      }
    ],
    stats: "",
    obtain: "Ковка у алтаря Храма джунглей: 128 реликтовых осколков, Терра кровь",
    icon: "images/icons/jungle_box.webp",
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "angel_box",
    name: "Ангельская шкатулка",
    rarity: "CELESTIAL",
    rarityLabel: "Небесная",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Её открывают тихо: внутри поют.</em></span>'
    ],
    abilities: [
      {
        name: "Небесный хор",
        colour: "#55FFFF",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "4 мин",
        text: "<span>Пять ангелов-вредин на минуту бьются за вас.</span> <span>Небесная и ночная небесная кровь.</span>"
      }
    ],
    stats: "",
    obtain: "Ковка у алтаря Небесного или Тёмного храма: 128 небесных осколков, небесная или ночная кровь",
    icon: "images/icons/angel_box.webp",
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "ash_box",
    name: "Тайник пепла",
    rarity: "SUPER_HELLISH",
    rarityLabel: "Супер-адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Обугленный сундучок. Тёплый, даже зимой.</em></span>'
    ],
    abilities: [
      {
        name: "Стража пекла",
        colour: "#FFAA00",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "4 мин",
        text: "<span>Брут и два скелета-иссушителя на минуту</span> <span>бьются за вас. Только пепельная кровь.</span>"
      }
    ],
    stats: "",
    obtain: "Ковка у алтаря Незеритовой кузни: 128 осколков души, пепельная кровь",
    icon: "images/icons/ash_box.webp",
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "smoke_mushroom",
    name: "Дымовой гриб",
    rarity: "HELLISH",
    rarityLabel: "Адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Споры с пеплом и порохом. Лучше не нюхать.</em></span>'
    ],
    abilities: [
      {
        name: "Дымовой взрыв",
        colour: "#FFAA00",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "10 с",
        text: "<span>Гриб лопается облаком дыма и подбрасывает</span> <span>вас на 10 блоков вверх; падение не ранит.</span> <span>Пепельная кровь, со второй формы. Не тратится.</span>"
      }
    ],
    stats: "",
    obtain: "Ковка у алтаря Незеритовой кузни: 16 мухоморов, 16 коричневых грибов, 32 пороха, 32 осколка души; пепельная кровь со 2-й формы",
    icon: "images/icons/smoke_mushroom.webp",
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "tarot_hierophant",
    name: "V — Иерофант",
    rarity: "CELESTIAL",
    rarityLabel: "Небесная",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Ангел трубит — и стрелы не долетают.</em></span>'
    ],
    abilities: [
      {
        name: "Аура воздуха",
        colour: "#FFFFFF",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "2 мин",
        text: "<span>15 секунд скорости, и снаряды отскакивают от вас —</span> <span>кроме лечебных зелий союзников. Ближний бой</span> <span>бьёт как обычно. Карта тратится.</span> <span>Небесная и ночная кровь, со второй формы.</span>"
      }
    ],
    stats: "",
    obtain: "Ковка у алтаря Небесного или Тёмного храма: 32 небесных осколка, 8 бумаги, 2 голубых красителя; небесная или ночная кровь со 2-й формы · сундуки Целестиала в Забытом мире",
    icon: "images/icons/tarot_hierophant.webp",
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "tarot_justice",
    name: "VIII — Правосудие",
    rarity: "CELESTIAL",
    rarityLabel: "Небесная",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Весы не видят, чья рана. Они делят.</em></span>'
    ],
    abilities: [
      {
        name: "Общая чаша",
        colour: "#FFAA00",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "2 мин, общая с Иерофантом",
        text: "<span>На 15 секунд связывает вас с союзниками рядом:</span> <span>урон по любому из вас делится поровну на всех.</span> <span>Карта тратится.</span> <span>Небесная и ночная кровь, со второй формы.</span>"
      }
    ],
    stats: "",
    obtain: "Ковка у алтаря Небесного или Тёмного храма: 32 небесных осколка, 8 бумаги, 2 голубых красителя; небесная или ночная кровь со 2-й формы · сундуки Целестиала в Забытом мире",
    icon: "images/icons/tarot_justice.webp",
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "tarot_moon",
    name: "XVIII — Луна",
    rarity: "CELESTIAL",
    rarityLabel: "Небесная",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Чёрная луна течёт на землю и укрывает тебя.</em></span>'
    ],
    abilities: [
      {
        name: "Чёрная луна",
        colour: "#00AAAA",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "10 мин — одна на весь сервер",
        text: "<span>На 15 секунд наступает ночь, а у вас —</span> <span>ряд из 10 жёлтых сердец.</span> <span>Карта тратится. Ночная кровь, с третьей формы.</span>"
      }
    ],
    stats: "",
    obtain: "Ковка у алтаря Тёмного храма: 64 небесных осколка, 12 чёрных красителей, 16 кварца, тотем бессмертия; ночная кровь с 3-й формы · сундуки Целестиала в Забытом мире",
    icon: "images/icons/tarot_moon.webp",
    method: "forge",
    methodLabel: "Ковка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "assembly_dome",
    name: "Сборочный купол",
    rarity: "TECHNO",
    rarityLabel: "Техно",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Внутри него — целый цех. Сложенный.</em></span>',
      "",
      '<span style="color:#AAAAAA">Правый клик: купол на минуту. В нём собираются</span>',
      '<span style="color:#AAAAAA">автоматоны и бьют врагов. Предмет не тратится.</span>',
      '<span style="color:#808080">Перезарядка 2 минуты.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Сборка на алтаре Древней фабрики",
    icon: "images/other/23434c7088.png",
    method: "assemble",
    methodLabel: "Сборка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "wanderer_cube",
    name: "Тессеракт",
    rarity: "ULTRA_HELLISH",
    rarityLabel: "Ультра-адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Земля и пекло, запертые в одной грани.</em></span>'
    ],
    abilities: [
      {
        name: "Правый клик",
        colour: "#FFAA00",
        trigger: "Цвет подсказывает, что будет",
        kind: "other",
        rest: null,
        text: '<span style="color:#FF5555">Красный</span><span> — в чужом куполе, поле, эдикте или</span> <span>под чужой Луной: развеивает их.</span> <br><span style="color:#55FF55">Зелёный</span><span> — не всё здоровье: +50% вам и своим рядом.</span> <br><span style="color:#55FFFF">Голубой</span><span> — в мире: к случайному храму.</span> <br><span style="color:#FFAA00">Оранжевый</span><span> — в Незере: к Незеритовой кузне.</span> <br><span style="color:#FF55FF">Фиолетовый</span><span> — в Энде: к точке возрождения.</span> <span>Переносит всех в круге рядом; круг горит</span> <span>ещё немного и забирает вошедших.</span> <br><span style="color:#808080">Серый — перезарядка: 10 минут, лечение — 5.</span>'
      }
    ],
    stats: "",
    obtain: "Крафт: Терра-сущность, звезда Незера, Адская сущность, 6 плачущих обсидианов",
    icon: "images/icons/wanderer_cube.png",
    method: "craft",
    methodLabel: "Верстак",
    recipe: true,
    model3d: true
  },
  {
    kind: "material",
    id: "lord_soul",
    name: "Душа лорда",
    rarity: "SUPER_HELLISH",
    rarityLabel: "Супер-адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Горнило не умирает. Оно отдаёт то, что в нём горело.</em></span>',
      "",
      '<span style="color:#AAAAAA">Остаётся там, где пало Горнило</span>',
      '<span style="color:#AAAAAA">третьего испытания Незеритовой кузни.</span>',
      '<span style="color:#AAAAAA">Из неё, незеритовой брони и 64 осколков души</span>',
      '<span style="color:#AAAAAA">кузня отливает Расплавленный доспех.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Горнило третьего испытания Незеритовой кузни",
    icon: "images/icons/lord_soul.webp",
    method: "place",
    methodLabel: "Святилище",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "fire_pouch",
    name: "Огненный мешочек",
    rarity: "HELLISH",
    rarityLabel: "Адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Кошель с пояса пиглина. Тёплый, тяжёлый, звенит.</em></span>'
    ],
    abilities: [
      {
        name: "Добыча рейда",
        colour: "#FFAA00",
        trigger: "ПКМ",
        kind: "rmb",
        rest: null,
        text: "<span>Золото, обсидиан и сокровища бастионов —</span> <span>а изредка и клинок Кримсон.</span>"
      }
    ],
    stats: "",
    obtain: "По 5 каждому участнику отражённого рейда пиглинов; ПКМ — открыть",
    icon: "images/icons/fire_pouch.webp",
    method: "place",
    methodLabel: "Святилище",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "sky_harp",
    name: "Небесная арфа",
    rarity: "CELESTIAL",
    rarityLabel: "Небесная",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Её струны натянуты из первого света. Ранить ими нельзя.</em></span>'
    ],
    abilities: [
      {
        name: "Отзвук",
        colour: "#55FFFF",
        trigger: "В руке",
        kind: "other",
        rest: null,
        text: "<span>Вы и союзники в 6 блоках понемногу лечитесь.</span>"
      },
      {
        name: "Мелодия рассвета",
        colour: "#55FFFF",
        trigger: "Зажать ПКМ",
        kind: "hold",
        rest: null,
        text: "<span>Пока держите, арфа играет: раз в секунду вы</span> <span>и свои в 6 блоках лечитесь на 0,5 здоровья.</span>"
      },
      {
        name: "Колыбельная небес",
        colour: "#55FFFF",
        trigger: "Shift + правый клик",
        kind: "other",
        rest: "45 с",
        text: "<span>Свои в 6 блоках: яды и слабости сняты,</span> <span>поглощение и сопротивление на 8 секунд.</span> <span>Только небесная кровь с третьей формы.</span>"
      }
    ],
    stats: "",
    obtain: "Огненный мешочек (3%); небесная кровь с 3-й формы",
    icon: "images/other/9a8322215a.png",
    method: "place",
    methodLabel: "Святилище",
    recipe: false,
    model3d: true
  },
  {
    kind: "material",
    id: "improved_shrieker",
    name: "Улучшенный крикун",
    rarity: "TECHNO",
    rarityLabel: "Техно",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Аметист настроил его на один звук — чужой.</em></span>'
    ],
    abilities: [
      {
        name: "Страж глубин",
        colour: "#FF5555",
        trigger: "Поставленный",
        kind: "other",
        rest: null,
        text: "<span>Слышит на 16 блоков. Услышав цель —</span> <span>враждебного моба или чужого игрока, —</span> <span>зовёт вардена: тот вылезает из-под земли</span> <span>и бросается на неё. Вас и ваш клан</span> <span>не трогает. Когда враги стихнут,</span> <span>варден уходит под землю.</span>"
      },
      {
        name: "Настройка",
        colour: "#55FFFF",
        trigger: "Shift + ПКМ по нему",
        kind: "other",
        rest: null,
        text: '<span>Цели: мирные, нейтральные, враждебные,</span> <span>игроки — в любых сочетаниях; дежурство,</span> <span>слух, предупреждение, сигнализация.</span> <span>ПКМ пустой рукой — забрать с настройками.</span> <br><span style="color:#808080">Крадущихся не слышит.</span>'
      }
    ],
    stats: "",
    obtain: "Сборка на алтаре Древней фабрики, любая кровь: рецепт открывает ZorahM-GPT в Древнем городе или прошлый заход в терминал",
    icon: "images/other/44a3894fbb.png",
    method: "assemble",
    methodLabel: "Сборка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "material_destroyer",
    name: "Материальный разрушитель",
    rarity: "TECHNO",
    rarityLabel: "Техно",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Он не ломает материю. Он её отменяет.</em></span>'
    ],
    abilities: [
      {
        name: "Столб отмены",
        colour: "#FF5555",
        trigger: "Поставленный",
        kind: "other",
        rest: null,
        text: '<span>Приставьте к бедроку: столб 3×3 высотой</span> <span>до 10 блоков уходит вверх или вниз —</span> <span>от грани, к которой его поставили.</span> <span>Берёт только бедрок: крышу Незера и дно</span> <span>верхнего мира. Остальное не трогает.</span> <br><span style="color:#808080">Тратится.</span>'
      }
    ],
    stats: "",
    obtain: "Сборка на алтаре Древней фабрики, любая кровь",
    icon: "images/other/fb4e721ad2.png",
    method: "assemble",
    methodLabel: "Сборка у алтаря",
    recipe: false,
    model3d: true
  },
  {
    kind: "material",
    id: "portable_terminal",
    name: "Портативный терминал",
    rarity: "TECHNO",
    rarityLabel: "Техно",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Фабрика всегда при тебе. Она не против.</em></span>'
    ],
    abilities: [
      {
        name: "Связь с фабрикой",
        colour: "#55FFFF",
        trigger: "ПКМ",
        kind: "rmb",
        rest: null,
        text: '<span>Открывает терминал Древней фабрики где угодно —</span> <span>но только его лавку: медный голем, малый</span> <span>Предвестник, а когда терминал их откроет —</span> <span>Улучшенный крикун и Материальный разрушитель.</span> <span>Цены и формы крови — как у терминала.</span> <br><span style="color:#808080">Не тратится.</span>'
      }
    ],
    stats: "",
    obtain: "Сборка на алтаре Древней фабрики: техноорганическая кровь со второй формы, 64 детали",
    icon: "images/icons/portable_terminal.webp",
    method: "assemble",
    methodLabel: "Сборка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "wind_horn",
    name: "Горн ветра",
    rarity: "CELESTIAL",
    rarityLabel: "Небесная",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Небо отвечает на его зов — и не всегда ласково.</em></span>'
    ],
    abilities: [
      {
        name: "Звуковая волна",
        colour: "#55FFFF",
        trigger: "ПКМ",
        kind: "rmb",
        rest: "24 с",
        text: "<span>Враги в 8 блоках отброшены и замедлены,</span> <span>летящие в вас снаряды развёрнуты назад.</span>"
      },
      {
        name: "Вихрь",
        colour: "#55FFFF",
        trigger: "Зажать ПКМ",
        kind: "hold",
        rest: "40 с",
        text: "<span>Пока держите, враги в 10 блоках оглушены</span> <span>и притянуты к вам; отпустите — заряд ветра</span> <span>подбросит их высоко, падать им больно.</span> <span>Вас, ваш клан и ваших не трогает.</span>"
      }
    ],
    stats: "",
    obtain: "Сборка на алтаре Небесного храма, 64 небесных осколка; падает с Небесного Трибунала — 50%, без смертей на суде всегда. Звучит только у небесной крови 3-й формы (и ночной с 3-й)",
    icon: "images/icons/wind_horn.webp",
    method: "assemble",
    methodLabel: "Сборка у алтаря",
    recipe: false,
    model3d: false
  },
  {
    kind: "material",
    id: "sparda_hilt",
    name: "Рукоять Спарды",
    rarity: "HELLISH",
    rarityLabel: "Адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Свита, как жила. Чья рука её стёрла — не скажет.</em></span>',
      "",
      '<span style="color:#AAAAAA">Одна из трёх частей Спарды. Лежит в сундуках</span>',
      '<span style="color:#AAAAAA">бастионов, и найти её может лишь пепельная кровь —</span>',
      '<span style="color:#AAAAAA">один раз за жизнь. Потерял — выменивай у своих.</span>',
      '<span style="color:#AAAAAA">Гарда, рукоять и лезвие соединяются у алтаря</span>',
      '<span style="color:#AAAAAA">Незеритовой кузни, с третьей формы.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Сундуки любого бастиона, 10%: только пепельная кровь, один раз за жизнь",
    icon: "images/other/e538efe10a.png",
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: true
  },
  {
    kind: "material",
    id: "sparda_guard",
    name: "Гарда Спарды",
    rarity: "HELLISH",
    rarityLabel: "Адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Голова демона. Красный глаз ещё следит за тобой.</em></span>',
      "",
      '<span style="color:#AAAAAA">Одна из трёх частей Спарды. Лежит в сундуках</span>',
      '<span style="color:#AAAAAA">крепостей Незера, и найти её может лишь пепельная</span>',
      '<span style="color:#AAAAAA">кровь — один раз за жизнь. Потерял — выменивай.</span>',
      '<span style="color:#AAAAAA">Гарда, рукоять и лезвие соединяются у алтаря</span>',
      '<span style="color:#AAAAAA">Незеритовой кузни, с третьей формы.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Сундуки крепости Незера, 10%: только пепельная кровь, один раз за жизнь",
    icon: "images/other/a619be9958.png",
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: true
  },
  {
    kind: "material",
    id: "sparda_blade",
    name: "Лезвие Спарды",
    rarity: "SUPER_HELLISH",
    rarityLabel: "Супер-адская",
    line: "material",
    lore: [
      '<span style="color:#808080"><em>Сталь полумесяцем, а по хребту ещё бежит кровь.</em></span>',
      "",
      '<span style="color:#AAAAAA">Лежит в сокровищнице Проклятого замка — для</span>',
      '<span style="color:#AAAAAA">любой крови, но каждому лишь один раз за жизнь.</span>',
      '<span style="color:#AAAAAA">Пепельной крови — третья часть Спарды,</span>',
      '<span style="color:#AAAAAA">технокрови четвёртой формы — сердце X-Calibre.</span>'
    ],
    abilities: [],
    stats: "",
    obtain: "Сокровищница Проклятого замка, 50%: любая кровь, один раз за жизнь (в других замках там Призрачный страж)",
    icon: "images/other/2410011558.png",
    method: "loot",
    methodLabel: "Находка",
    recipe: false,
    model3d: true
  }
];
const altar = [
  {
    kind: "evolve",
    result: "calamity",
    from: "doom",
    at: "Незеритовая кузня",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "soul_shard",
        n: 8
      },
      {
        key: "demon_soul",
        n: 1
      }
    ]
  },
  {
    kind: "evolve",
    result: "demon_will",
    from: "calamity",
    at: "Незеритовая кузня",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "soul_shard",
        n: 16
      },
      {
        key: "wither_soul",
        n: 1
      }
    ]
  },
  {
    kind: "evolve",
    result: "imperium",
    from: "demon_will",
    at: "Незеритовая кузня",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "forge_heart",
        n: 1
      },
      {
        key: "soul_shard",
        n: 128
      },
      {
        key: "v:blaze_powder",
        n: 64
      },
      {
        key: "v:nether_star",
        n: 1
      }
    ]
  },
  {
    kind: "evolve",
    result: "demon_slayer",
    from: "arachnid",
    at: "Незеритовая кузня",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "demon_soul",
        n: 1
      }
    ]
  },
  {
    kind: "evolve",
    result: "soul_collector",
    from: "demon_slayer",
    at: "Незеритовая кузня",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "soul_shard",
        n: 16
      },
      {
        key: "v:netherite_ingot",
        n: 1
      },
      {
        key: "wither_soul",
        n: 1
      }
    ]
  },
  {
    kind: "evolve",
    result: "magmoros",
    from: "berserker_axe",
    at: "Незеритовая кузня",
    time: "",
    blood: "Пепельная кровь",
    form: 2,
    costs: [
      {
        key: "v:netherite_scrap",
        n: 6
      },
      {
        key: "v:iron_block",
        n: 6
      }
    ]
  },
  {
    kind: "evolve",
    result: "terra_cutter",
    from: "demonic_cutter",
    at: "Храм джунглей",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "jungle_shard",
        n: 24
      },
      {
        key: "terra_ingot",
        n: 4
      }
    ]
  },
  {
    kind: "evolve",
    result: "enigma",
    from: "terra_blade",
    at: "Храм джунглей",
    time: "",
    blood: "Терра кровь",
    form: 3,
    costs: [
      {
        key: "terra_ingot",
        n: 16
      },
      {
        key: "jungle_shard",
        n: 128
      }
    ]
  },
  {
    kind: "evolve",
    result: "night_fury",
    from: "solstice",
    at: "Тёмный храм",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "celestial_shard",
        n: 16
      },
      {
        key: "v:lapis_block",
        n: 8
      }
    ]
  },
  {
    kind: "evolve",
    result: "requiem",
    from: "night_fury",
    at: "Тёмный храм",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "celestial_shard",
        n: 64
      },
      {
        key: "seraph_feather",
        n: 1
      },
      {
        key: "warden_heart",
        n: 1
      }
    ]
  },
  {
    kind: "evolve",
    result: "moonless_guard",
    from: "phantom_guard",
    at: "Тёмный храм",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "celestial_shard",
        n: 32
      },
      {
        key: "v:phantom_membrane",
        n: 16
      }
    ]
  },
  {
    kind: "evolve",
    result: "all_black",
    from: "imperium",
    at: "Незеритовая кузня",
    time: "",
    blood: "Пепельная кровь",
    form: 4,
    costs: [
      {
        key: "black_substance",
        n: 1
      }
    ]
  },
  {
    kind: "evolve",
    result: "all_black",
    from: "lucifer",
    at: "Незеритовая кузня",
    time: "",
    blood: "Пепельная кровь",
    form: 4,
    costs: [
      {
        key: "black_substance",
        n: 1
      }
    ]
  },
  {
    kind: "evolve",
    result: "all_black",
    from: "true_excalibur",
    at: "Тёмный храм",
    time: "",
    blood: "Ночная небесная кровь",
    form: 4,
    costs: [
      {
        key: "black_substance",
        n: 1
      }
    ]
  },
  {
    kind: "evolve",
    result: "all_black",
    from: "celestial",
    at: "Храм джунглей",
    time: "",
    blood: "Терра кровь",
    form: 4,
    costs: [
      {
        key: "black_substance",
        n: 1
      }
    ]
  },
  {
    kind: "evolve",
    result: "all_black",
    from: "antichrist",
    at: "Древняя фабрика",
    time: "",
    blood: "Техноорганическая кровь",
    form: 4,
    costs: [
      {
        key: "black_substance",
        n: 1
      }
    ]
  },
  {
    kind: "forge",
    result: "hyperion",
    at: "Небесный храм",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "celestial_shard",
        n: 40
      },
      {
        key: "seraph_feather",
        n: 1
      },
      {
        key: "v:ender_pearl",
        n: 16
      }
    ]
  },
  {
    kind: "forge",
    result: "night_fury",
    at: "Тёмный храм",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "celestial_shard",
        n: 40
      },
      {
        key: "seraph_feather",
        n: 1
      },
      {
        key: "v:lapis_block",
        n: 8
      }
    ]
  },
  {
    kind: "forge",
    result: "stars_edge",
    at: "Тёмный храм",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "celestial_shard",
        n: 48
      },
      {
        key: "seraph_feather",
        n: 1
      },
      {
        key: "v:nether_star",
        n: 1
      },
      {
        key: "v:amethyst_shard",
        n: 16
      }
    ]
  },
  {
    kind: "forge",
    result: "true_excalibur",
    at: "Тёмный храм",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "hyperion",
        n: 1
      },
      {
        key: "stars_edge",
        n: 1
      }
    ]
  },
  {
    kind: "forge",
    result: "ash_box",
    at: "Незеритовая кузня",
    time: "",
    blood: "Пепельная кровь",
    form: 1,
    costs: [
      {
        key: "soul_shard",
        n: 128
      }
    ]
  },
  {
    kind: "forge",
    result: "smoke_mushroom",
    at: "Незеритовая кузня",
    time: "",
    blood: "Пепельная кровь",
    form: 2,
    costs: [
      {
        key: "v:red_mushroom",
        n: 16
      },
      {
        key: "v:brown_mushroom",
        n: 16
      },
      {
        key: "v:gunpowder",
        n: 32
      },
      {
        key: "soul_shard",
        n: 32
      }
    ]
  },
  {
    kind: "forge",
    result: "sparda",
    at: "Незеритовая кузня",
    time: "",
    blood: "Пепельная кровь",
    form: 3,
    costs: [
      {
        key: "sparda_guard",
        n: 1
      },
      {
        key: "sparda_hilt",
        n: 1
      },
      {
        key: "sparda_blade",
        n: 1
      }
    ]
  },
  {
    kind: "forge",
    result: "angel_box",
    at: "Небесный храм",
    time: "",
    blood: "Небесная кровь",
    form: 1,
    costs: [
      {
        key: "celestial_shard",
        n: 128
      }
    ]
  },
  {
    kind: "forge",
    result: "angel_box",
    at: "Тёмный храм",
    time: "",
    blood: "Ночная небесная кровь",
    form: 1,
    costs: [
      {
        key: "celestial_shard",
        n: 128
      }
    ]
  },
  {
    kind: "forge",
    result: "tarot_hierophant",
    at: "Небесный храм",
    time: "",
    blood: "Небесная кровь",
    form: 2,
    costs: [
      {
        key: "celestial_shard",
        n: 32
      },
      {
        key: "v:paper",
        n: 8
      },
      {
        key: "v:light_blue_dye",
        n: 2
      }
    ]
  },
  {
    kind: "forge",
    result: "tarot_justice",
    at: "Небесный храм",
    time: "",
    blood: "Небесная кровь",
    form: 2,
    costs: [
      {
        key: "celestial_shard",
        n: 32
      },
      {
        key: "v:paper",
        n: 8
      },
      {
        key: "v:light_blue_dye",
        n: 2
      }
    ]
  },
  {
    kind: "forge",
    result: "wind_horn",
    at: "Небесный храм",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "celestial_shard",
        n: 64
      }
    ]
  },
  {
    kind: "forge",
    result: "night_seal",
    at: "Небесный храм",
    time: "",
    blood: "Небесная кровь",
    form: 3,
    costs: [
      {
        key: "wither_soul",
        n: 1
      },
      {
        key: "celestial_shard",
        n: 128
      },
      {
        key: "seraph_feather",
        n: 1
      }
    ]
  },
  {
    kind: "forge",
    result: "tarot_hierophant",
    at: "Тёмный храм",
    time: "",
    blood: "Ночная небесная кровь",
    form: 2,
    costs: [
      {
        key: "celestial_shard",
        n: 32
      },
      {
        key: "v:paper",
        n: 8
      },
      {
        key: "v:light_blue_dye",
        n: 2
      }
    ]
  },
  {
    kind: "forge",
    result: "tarot_justice",
    at: "Тёмный храм",
    time: "",
    blood: "Ночная небесная кровь",
    form: 2,
    costs: [
      {
        key: "celestial_shard",
        n: 32
      },
      {
        key: "v:paper",
        n: 8
      },
      {
        key: "v:light_blue_dye",
        n: 2
      }
    ]
  },
  {
    kind: "forge",
    result: "tarot_moon",
    at: "Тёмный храм",
    time: "",
    blood: "Ночная небесная кровь",
    form: 3,
    costs: [
      {
        key: "celestial_shard",
        n: 64
      },
      {
        key: "v:black_dye",
        n: 12
      },
      {
        key: "v:quartz",
        n: 16
      },
      {
        key: "v:totem_of_undying",
        n: 1
      }
    ]
  },
  {
    kind: "forge",
    result: "jungle_box",
    at: "Храм джунглей",
    time: "",
    blood: "Терра кровь",
    form: 1,
    costs: [
      {
        key: "jungle_shard",
        n: 128
      }
    ]
  },
  {
    kind: "forge",
    result: "copper_automaton",
    at: "Древняя фабрика",
    time: "",
    blood: "Техноорганическая кровь",
    form: 2,
    costs: [
      {
        key: "v:copper_block",
        n: 2
      },
      {
        key: "ancient_part",
        n: 10
      }
    ]
  },
  {
    kind: "forge",
    result: "mini_harbinger",
    at: "Древняя фабрика",
    time: "",
    blood: "Техноорганическая кровь",
    form: 3,
    costs: [
      {
        key: "v:iron_block",
        n: 4
      },
      {
        key: "ancient_part",
        n: 20
      }
    ]
  },
  {
    kind: "forge",
    result: "assembly_dome",
    at: "Древняя фабрика",
    time: "",
    blood: "Техноорганическая кровь",
    form: 3,
    costs: [
      {
        key: "ancient_part",
        n: 128
      }
    ]
  },
  {
    kind: "forge",
    result: "improved_shrieker",
    at: "Древняя фабрика",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "v:sculk_shrieker",
        n: 1
      },
      {
        key: "v:amethyst_shard",
        n: 16
      },
      {
        key: "ancient_part",
        n: 16
      }
    ]
  },
  {
    kind: "forge",
    result: "material_destroyer",
    at: "Древняя фабрика",
    time: "",
    blood: "",
    form: 0,
    costs: [
      {
        key: "v:crying_obsidian",
        n: 16
      },
      {
        key: "v:ancient_debris",
        n: 1
      }
    ]
  },
  {
    kind: "forge",
    result: "portable_terminal",
    at: "Древняя фабрика",
    time: "",
    blood: "Техноорганическая кровь",
    form: 2,
    costs: [
      {
        key: "ancient_part",
        n: 64
      }
    ]
  },
  {
    kind: "forge",
    result: "x_calibre",
    at: "Древняя фабрика",
    time: "",
    blood: "Техноорганическая кровь",
    form: 4,
    costs: [
      {
        key: "ancient_part",
        n: 64
      },
      {
        key: "v:nether_star",
        n: 1
      },
      {
        key: "sparda_blade",
        n: 1
      }
    ]
  },
  {
    kind: "forge",
    result: "terra_blade",
    at: "Храм джунглей",
    time: "",
    blood: "Терра кровь",
    form: 2,
    costs: [
      {
        key: "terra_ingot",
        n: 8
      },
      {
        key: "v:gold_block",
        n: 3
      },
      {
        key: "jungle_shard",
        n: 64
      }
    ]
  },
  {
    kind: "forge",
    result: "terra_compass",
    at: "Храм джунглей",
    time: "",
    blood: "Терра кровь",
    form: 1,
    costs: [
      {
        key: "v:compass",
        n: 1
      },
      {
        key: "terra_ingot",
        n: 8
      }
    ]
  },
  {
    kind: "forge",
    result: "forgotten_key_moss",
    at: "Храм джунглей",
    time: "",
    blood: "Терра кровь",
    form: 3,
    costs: [
      {
        key: "terra_ingot",
        n: 8
      },
      {
        key: "soul_shard",
        n: 16
      },
      {
        key: "celestial_shard",
        n: 16
      },
      {
        key: "jungle_shard",
        n: 16
      }
    ]
  },
  {
    kind: "forge",
    result: "forgotten_key",
    at: "Храм джунглей",
    time: "",
    blood: "Терра кровь",
    form: 4,
    costs: [
      {
        key: "terra_ingot",
        n: 16
      },
      {
        key: "soul_shard",
        n: 64
      },
      {
        key: "celestial_shard",
        n: 64
      },
      {
        key: "jungle_shard",
        n: 64
      },
      {
        key: "jungle_heart",
        n: 1
      }
    ]
  }
];
const chains = [
  {
    key: "hell",
    title: "Адская линия",
    entries: [
      {
        id: "doom",
        sep: ""
      },
      {
        id: "calamity",
        sep: "→"
      },
      {
        id: "demon_will",
        sep: "→"
      },
      {
        id: "imperium",
        sep: "→"
      }
    ]
  },
  {
    key: "cleaver",
    title: "Резаки",
    entries: [
      {
        id: "cutter",
        sep: ""
      },
      {
        id: "demonic_cutter",
        sep: "→"
      },
      {
        id: "terra_cutter",
        sep: "→"
      }
    ]
  },
  {
    key: "blood",
    title: "Кровавая линия",
    entries: [
      {
        id: "arachnid",
        sep: ""
      },
      {
        id: "demon_slayer",
        sep: "→"
      },
      {
        id: "soul_collector",
        sep: "→"
      },
      {
        id: "lucifer",
        sep: "→"
      }
    ]
  },
  {
    key: "axe",
    title: "Секиры",
    entries: [
      {
        id: "twilight_axe",
        sep: ""
      },
      {
        id: "berserker_axe",
        sep: "→"
      },
      {
        id: "magmoros",
        sep: "→"
      },
      {
        id: "golden_phoenix",
        sep: "или"
      }
    ]
  },
  {
    key: "sky",
    title: "Небесные клинки",
    entries: [
      {
        id: "hyperion",
        sep: ""
      },
      {
        id: "solstice",
        sep: ""
      },
      {
        id: "phantom_guard",
        sep: ""
      }
    ]
  },
  {
    key: "night",
    title: "Небесная ночь",
    entries: [
      {
        id: "stars_edge",
        sep: ""
      },
      {
        id: "solstice",
        sep: "·"
      },
      {
        id: "night_fury",
        sep: "→"
      },
      {
        id: "requiem",
        sep: "→"
      },
      {
        id: "hyperion",
        sep: "·"
      },
      {
        id: "true_excalibur",
        sep: "→"
      },
      {
        id: "phantom_guard",
        sep: "·"
      },
      {
        id: "moonless_guard",
        sep: "→"
      }
    ]
  },
  {
    key: "jungle",
    title: "Ковка в джунглях",
    entries: [
      {
        id: "terra_blade",
        sep: ""
      },
      {
        id: "enigma",
        sep: "→"
      },
      {
        id: "bouquet_of_lies",
        sep: "·"
      }
    ]
  },
  {
    key: "terra",
    title: "Терра-подземелье",
    entries: [
      {
        id: "ancient",
        sep: ""
      }
    ]
  },
  {
    key: "forgotten",
    title: "Только из Забытого мира",
    entries: [
      {
        id: "crimson",
        sep: ""
      },
      {
        id: "celestial",
        sep: "·"
      },
      {
        id: "architect",
        sep: "·"
      }
    ]
  },
  {
    key: "sparda",
    title: "Спарда: гарда, рукоять и лезвие",
    entries: [
      {
        id: "sparda",
        sep: ""
      }
    ]
  },
  {
    key: "rebel",
    title: "Мятежник: Погибель просыпается",
    entries: [
      {
        id: "doom",
        sep: ""
      },
      {
        id: "rebel",
        sep: "→"
      }
    ]
  },
  {
    key: "techno",
    title: "Техноорганическая кровь",
    entries: [
      {
        id: "encephalo_sword",
        sep: ""
      },
      {
        id: "encephalo_blade",
        sep: "→"
      },
      {
        id: "antichrist",
        sep: "→"
      },
      {
        id: "x_calibre",
        sep: "·"
      }
    ]
  },
  {
    key: "abyss",
    title: "Бездна: корона своей крови + Чёрная душа",
    entries: [
      {
        id: "imperium",
        sep: ""
      },
      {
        id: "lucifer",
        sep: "или"
      },
      {
        id: "enigma",
        sep: "или"
      },
      {
        id: "true_excalibur",
        sep: "или"
      },
      {
        id: "antichrist",
        sep: "или"
      },
      {
        id: "all_black",
        sep: "→"
      }
    ]
  }
];
const hotbar = [
  "all_black",
  "lucifer",
  "enigma",
  "solstice",
  "night_fury",
  "golden_phoenix",
  "terra_blade",
  "phantom_guard",
  "hyperion"
];
const achievements = [
  {
    title: "",
    cards: [
      {
        key: "gaze",
        title: "Взгляд",
        description: "Ещё один скиталец поднял то, что лежало не для него.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Взять в руки любой из особых клинков",
        icon: "images/other/b8d1f1cd53.png",
        caption: "Все-Чёрный"
      },
      {
        key: "cold_steel",
        title: "Холодная сталь",
        description: "В ней нет ничего, кроме холода. Пока что.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Получить Погибель",
        icon: "images/other/c0bc28b533.png",
        caption: "Погибель"
      },
      {
        key: "it_blinks",
        title: "Оно моргает",
        description: "Твоя жизнь никогда не станет прежней.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Получить Душу демона",
        icon: "images/icons/demon_soul.webp",
        caption: "Душа демона"
      },
      {
        key: "two_hearts",
        title: "Два сердца",
        description: "Одно из них твоё. Второе бьётся быстрее и терпения не имеет.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Создать Бедствие",
        icon: "images/other/63b7d512ee.png",
        caption: "Бедствие"
      },
      {
        key: "debt_paid",
        title: "Долг не уплачен",
        description: "Король прислал за своим войско. Оно не вернулось.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Отразить рейд пиглинов",
        icon: "images/guide/crying_obsidian.png",
        caption: "minecraft:crying_obsidian"
      },
      {
        key: "wither_legacy",
        title: "Наследство Иссушителя",
        description: "Он не умер. Его переложили — в то, что ты теперь носишь.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Забрать Душу Иссушителя",
        icon: "images/icons/wither_soul.webp",
        caption: "Душа Иссушителя"
      },
      {
        key: "genocide",
        title: "Геноцид",
        description: "Но никто не пришёл",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Выковать Все-Чёрный",
        icon: "images/guide/minecraft:wither_skeleton_skull.png",
        caption: "Череп скелета-иссушителя"
      },
      {
        key: "death_knocked",
        title: "Смерть постучалась",
        description: "Она приходила. Ты был занят.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Пережить смертельный удар, держа Все-Чёрный",
        icon: "images/guide/totem_of_undying.png",
        caption: "Тотем бессмертия"
      },
      {
        key: "harmless_pet",
        title: "Безобидная зверюшка",
        description: "Слепое, сильное, безупречное. И всё-таки кончилось.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Убить Вардена",
        icon: "images/guide/sculk_shrieker.png",
        caption: "Скалк-крикун"
      },
      {
        key: "butcher",
        title: "Инструмент мясника",
        description: "Кто-то унёс его под землю и не вернулся. Ты вернулся.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Получить Резак",
        icon: "images/icons/cutter.png",
        caption: "Резак"
      },
      {
        key: "wider",
        title: "Шире",
        description: "Лезвие потемнело. Теперь оно берёт то, до чего раньше не доставало.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Создать Демонический резак",
        icon: "images/other/95cfb67a88.png",
        caption: "Демонический резак"
      },
      {
        key: "green_metal",
        title: "Зелёный металл",
        description: "Он не тупится. В отличие от того, кто его держит.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Получить терра-слиток",
        icon: "images/icons/terra_ingot.webp",
        caption: "Терра-слиток"
      },
      {
        key: "tireless_harvest",
        title: "Жатва без устали",
        description: "Он не спросит, что именно ты им режешь. Никогда не спрашивал.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Создать Терра-резак",
        icon: "images/other/2e90025b93.png",
        caption: "Терра-резак"
      },
      {
        key: "vein",
        title: "Жила",
        description: "Из мёртвых сыплются камни. Мир находит это справедливым.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Выбить Терра-резаком 100 изумрудов",
        icon: "images/guide/emerald.png",
        caption: "Изумруд"
      },
      {
        key: "starfall",
        title: "Звездопад",
        description: "Звёзды упали. Загадывай желания.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Выковать Звёздную грань",
        icon: "images/other/d94c8a111d.png",
        caption: "Звёздная грань"
      },
      {
        key: "ninth_circle",
        title: "Девятое небо",
        description: "Туда не поднимаются дважды.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Получить Реквием девятого неба",
        icon: "images/other/6131db9961.png",
        caption: "Реквием девятого неба"
      },
      {
        key: "sleepless",
        title: "Бессонница",
        description: "Фантомы приходят к тем, кто не спит. Теперь — по твоему взгляду.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "",
        icon: "images/other/4250306ab2.png",
        caption: "Страж безлунья"
      },
      {
        key: "worthy",
        title: "Достойный",
        description: "Меч выбрал руку. Постарайся, чтобы он не пожалел.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Получить Истинный Экскалибур",
        icon: "images/other/d69fca03b5.png",
        caption: "Истинный Экскалибур"
      },
      {
        key: "forest_breath",
        title: "Дыхание леса",
        description: "Лес вырастил клинок и отдал его тебе. Лес ничего не отдаёт даром.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Выковать Терра-блейд",
        icon: "images/other/765e686369.png",
        caption: "Терра-блейд"
      },
      {
        key: "riddle",
        title: "Загадка предков",
        description: "Они не оставили ответа. Только вопрос — и тебя, чтобы его нести.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Выковать Энигму",
        icon: "images/other/5e5218c8bc.png",
        caption: "Энигма"
      },
      {
        key: "one_of_them",
        title: "Свой среди чужих",
        description: "Восьминогие узнали в тебе своего.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Получить Арахнид",
        icon: "images/icons/arachnid.png",
        caption: "Арахнид"
      },
      {
        key: "leukemia",
        title: "Лейкемия",
        description: "Сталь запомнила вкус и теперь просит каждый раз.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Создать Убийцу демонов",
        icon: "images/icons/demon_slayer.png",
        caption: "Убийца демонов"
      },
      {
        key: "made_in_nether",
        title: "Made in Nether",
        description: "Тридцать блоков, где правишь ты.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Поднять купол Люцифера",
        icon: "images/other/08c5999cab.png",
        caption: "Люцифер"
      },
      {
        key: "distance",
        title: "Расстояние",
        description: "Оно больше ничего не значит.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Первый раз совершить Странствие с Hyperion",
        icon: "images/icons/hyperion.png",
        caption: "Hyperion"
      },
      {
        key: "temporary_inconvenience",
        title: "Временное неудобство",
        description: "Десять раз. Для полубога — десять неудобств.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Умереть 10 раз",
        icon: "images/guide/minecraft:skeleton_skull.png",
        caption: "Череп скелета"
      },
      {
        key: "forge_cold",
        title: "Горн остыл",
        description: "Он ковал дольше, чем ты живёшь. Ты оборвал это за один миг.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Победить Горнило",
        icon: "images/icons/forge_heart.webp",
        caption: "Сердце кузни"
      },
      {
        key: "dawn_without_angel",
        title: "Рассвет без ангела",
        description: "Он ждал рассвета тысячу лет. Теперь ждать некому.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Победить Серафима",
        icon: "images/icons/seraph_feather.webp",
        caption: "Перо серафима"
      },
      {
        key: "roots_let_go",
        title: "Корни разжали хватку",
        description: "Лес держал его так долго, что забыл, зачем.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Победить Древнего стража",
        icon: "images/icons/jungle_heart.webp",
        caption: "Сердце джунглей"
      },
      {
        key: "machines_fell_silent",
        title: "Машины замолчали",
        description: "Что-то замолчало, а что-то проснулось.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Победить Предвестника",
        icon: "images/icons/harbinger_core.webp",
        caption: "Ядро Предвестника"
      },
      {
        key: "again_and_again",
        title: "Снова и снова",
        description: "Мёртвые возвращаются. Ты тоже. Кто из вас устанет первым?",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Пройти испытание святилища или рейд фабрики",
        icon: "images/guide/minecraft:crossbow.png",
        caption: "Арбалет"
      },
      {
        key: "fifth_star",
        title: "Пятая звезда",
        description: "Сталь приняла всё, что ты мог ей дать.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Заточить клинок до ★5",
        icon: "images/guide/nether_star.png",
        caption: "Звезда Незера"
      },
      {
        key: "eyes_open",
        title: "Пробуждение",
        description: "Он проснулся. Надеюсь, ты не пожалеешь о том, что увидел.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Пробудить клинок",
        icon: "images/guide/minecraft:ender_eye.png",
        caption: "Око Края"
      },
      {
        key: "blood_remembers",
        title: "Кровь помнит всё",
        description: "Король у твоих ног, Чёрная душа в руках машины, Серафим повержен, Забытый мир пройден — и твоя кровь вспомнила всё.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Поднять кровь до четвёртой формы",
        icon: "images/guide/minecraft:red_dye.png",
        caption: "Красный краситель"
      },
      {
        key: "night_let_in",
        title: "Ночь впущена",
        description: "Ты сломал печать и низверг Небесного Трибунала.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Сломать Печать ночи и низвергнуть Небесного Трибунала",
        icon: "images/icons/night_seal.webp",
        caption: "Печать ночи"
      },
      {
        key: "death_list",
        title: "Список смертников",
        description: "Все имена вычеркнуты одной рукой. Теперь кто-то пишет твоё.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Победить в одиночку каждого босса из Списка смертников",
        icon: "images/guide/minecraft:writable_book.png",
        caption: "minecraft:writable_book"
      },
      {
        key: "empire_strikes_back",
        title: "Империя наносит ответный удар",
        description: "Он ударил в ответ. Ты ударил последним.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Победить Проклятого короля",
        icon: "images/icons/lord_soul.webp",
        caption: "Душа лорда"
      },
      {
        key: "out_of_time",
        title: "Время вышло",
        description: "Он держал в руках всё время мира. Ему не хватило ровно одного мгновения.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Победить Хронарха",
        icon: "images/icons/royal_clock.png",
        caption: "Королевские часы"
      },
      {
        key: "empty_sky",
        title: "Пустое небо",
        description: "Страж Забытого мира пал. Теперь его небо сторожит только ветер.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Победить Целестиала, стража Забытого мира",
        icon: "images/icons/celestial_shard.png",
        caption: "Небесный осколок"
      },
      {
        key: "void_turned_away",
        title: "Пустота отвернулась",
        description: "Ты посмотрел в неё слишком долго. Она моргнула первой.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Победить Пустотного Серафима",
        icon: "images/icons/night_king_helmet.png",
        caption: ""
      },
      {
        key: "stone_heart",
        title: "Каменное сердце",
        description: "Лес собрал его из камня и мха, чтобы тот стоял вечно. Вечность вышла короткой.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Победить Джунглевого голема",
        icon: "images/icons/jungle_shard.png",
        caption: "Реликтовый осколок"
      },
      {
        key: "the_real_one",
        title: "Тот самый",
        description: "Первый был копией. Этот — нет. Это ничего не изменило.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Победить Истинного Джунглевого голема",
        icon: "images/icons/terra_essence.png",
        caption: "Терра-сущность"
      },
      {
        key: "last_wave",
        title: "Последняя волна",
        description: "Фабрика бросила на тебя всё, что у неё было. Этого оказалось мало.",
        frame: "challenge",
        frameLabel: "Испытание",
        condition: "Пройти рейд фабрики третьего уровня",
        icon: "images/other/897fc1caae.png",
        caption: "Призывной малый Предвестник"
      },
      {
        key: "second_coming",
        title: "Второе пришествие",
        description: "Его ждали иначе. С неба — да. С твоей руки — никто.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Получить Антихрист",
        icon: "images/other/9c859cd09e.png",
        caption: "Антихрист"
      },
      {
        key: "son_of_sparda",
        title: "Сын Спарды",
        description: "Гарда, рукоять и лезвие отцовского меча снова вместе. Осталось найти красный плащ.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "",
        icon: "images/other/444b2d32b7.png",
        caption: "Спарда"
      },
      {
        key: "rebel_spirit",
        title: "Мятежный дух",
        description: "Не знаю, как ты это сделал. Эта сталь со мной не разговаривает — и, кажется, презирает.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Получить Мятежник",
        icon: "images/other/2a46e61749.png",
        caption: "Мятежник"
      },
      {
        key: "x_marks",
        title: "Икс отмечает место",
        description: "Меч из камня, что слушается только своих. Чужих он бьёт током.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "",
        icon: "images/other/7a384c9724.png",
        caption: "X-Calibre"
      },
      {
        key: "sharp_mind",
        title: "Острый ум",
        description: "Мысль режет глубже стали. Теперь у мысли есть рукоять.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Получить Энцефало-меч",
        icon: "images/other/ca1c321e43.png",
        caption: "Энцефало-меч"
      },
      {
        key: "empire",
        title: "Империя",
        description: "Корона не нужна. Достаточно того, что в руке.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Получить Империум",
        icon: "images/other/4290e3a7d5.png",
        caption: "Империум"
      },
      {
        key: "heavenly",
        title: "Небесный",
        description: "Небо отдало своё лучшее. Небо об этом пожалеет.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Получить Целестиал",
        icon: "images/icons/celestial.png",
        caption: "Целестиал"
      },
      {
        key: "blueprint",
        title: "Чертёж",
        description: "Всё построенное можно перестроить. Начни с врагов.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Получить Архитектор",
        icon: "images/icons/architect.png",
        caption: "Архитектор"
      },
      {
        key: "sweet_lies",
        title: "Сладкая ложь",
        description: "Цветы пахнут правдой. Шипы — тем, что под ней.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Получить Букет лжи",
        icon: "images/icons/bouquet_of_lies.png",
        caption: "Букет лжи"
      },
      {
        key: "soul_tax",
        title: "Налог на души",
        description: "Каждый, кто падает рядом, платит. Ты собираешь.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Получить Сборщик душ",
        icon: "images/icons/soul_collector.png",
        caption: "Сборщик душ"
      },
      {
        key: "dawn_song",
        title: "Песнь рассвета",
        description: "Струны помнят утро, которого здесь никогда не было.",
        frame: "task",
        frameLabel: "Задача",
        condition: "Получить Небесную арфу",
        icon: "images/other/9a8322215a.png",
        caption: "Небесная арфа"
      },
      {
        key: "loyal_guard",
        title: "Свой сторож",
        description: "Тот же слепой зверь. Только теперь он ищет не тебя.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Призвать Вардена-стража Улучшенным крикуном",
        icon: "images/other/44a3894fbb.png",
        caption: "Улучшенный крикун"
      },
      {
        key: "bottom_line",
        title: "Дна нет",
        description: "То, что мир положил навсегда, ушло за пару секунд.",
        frame: "goal",
        frameLabel: "Цель",
        condition: "Пробить бедрок Материальным разрушителем",
        icon: "images/other/fb4e721ad2.png",
        caption: "Материальный разрушитель"
      }
    ]
  }
];
const blood = [
  {
    id: "ember",
    title: "Пепельная кровь",
    colour: "#FF7A2E",
    motto: "Кровь горнов Преисподней. Огонь ей родня, Незер — дом.",
    perks: [
      "Огнестойкость: огонь, лава и магма не ранят.",
      "Ходит по лаве, как по камню, а с Shift ныряет в неё; в Незере бьёт сильнее.",
      "Удар поджигает цель, а по горящим и по рождённым в огне бьёт на 10% сильнее; кто ударит вас, загорится сам.",
      "Смертельный удар не убивает, как тотем: 30 секунд пламени — сопротивление, пять огненных шаров кружат вокруг и бьют всех вокруг, Империум бьёт всех, кроме союзников. Раз в 10 минут."
    ],
    formless: false,
    sanctum: "Незеритовая кузня",
    secondPrice: [],
    thirdPrice: [],
    weapons: [
      {
        id: "imperium",
        name: "Империум",
        icon: "images/other/4290e3a7d5.png",
        form: 4,
        crown: true
      },
      {
        id: "lucifer",
        name: "Люцифер",
        icon: "images/other/08c5999cab.png",
        form: 3,
        crown: true
      },
      {
        id: "sparda",
        name: "Спарда",
        icon: "images/other/444b2d32b7.png",
        form: 3,
        crown: false
      },
      {
        id: "demon_will",
        name: "Воля Демона",
        icon: "images/other/bc91d43701.png",
        form: 3,
        crown: false
      },
      {
        id: "crimson",
        name: "Кримсон",
        icon: "images/icons/crimson.png",
        form: 3,
        crown: false
      },
      {
        id: "calamity",
        name: "Бедствие",
        icon: "images/other/63b7d512ee.png",
        form: 2,
        crown: false
      },
      {
        id: "magmoros",
        name: "Магморос",
        icon: "images/other/34ffeb13e6.png",
        form: 2,
        crown: false
      },
      {
        id: "demon_slayer",
        name: "Убийца демонов",
        icon: "images/icons/demon_slayer.png",
        form: 1,
        crown: false
      },
      {
        id: "soul_collector",
        name: "Сборщик душ",
        icon: "images/icons/soul_collector.png",
        form: 2,
        crown: false
      },
      {
        id: "berserker_axe",
        name: "Секира берсерка",
        icon: "images/icons/berserker_axe.png",
        form: 1,
        crown: false
      }
    ]
  },
  {
    id: "sky",
    title: "Небесная кровь",
    colour: "#A8E2FF",
    motto: "Кровь тех, кто первым поднялся к облакам. Земля ей тесна.",
    perks: [
      "Падения ранят вдвое слабее, снаряды — на 30% слабее.",
      "Двойной прыжок: ещё раз в воздухе, падение после него не ранит. Днём под открытым небом — скорость. Разбег по земле — до 1,75× скорости.",
      "Полёт: прыжок в воздухе и удержание — полёт рывками. Заряд полёта восстанавливается всегда, кроме мгновений, когда тратится."
    ],
    formless: false,
    sanctum: "Небесный храм",
    secondPrice: [],
    thirdPrice: [],
    weapons: [
      {
        id: "hyperion",
        name: "Hyperion",
        icon: "images/icons/hyperion.png",
        form: 3,
        crown: false
      },
      {
        id: "solstice",
        name: "Солнцестояние",
        icon: "images/icons/solstice.png",
        form: 2,
        crown: false
      },
      {
        id: "golden_phoenix",
        name: "Золотой феникс",
        icon: "images/icons/golden_phoenix.png",
        form: 1,
        crown: false
      },
      {
        id: "phantom_guard",
        name: "Призрачный страж",
        icon: "images/icons/phantom_guard.png",
        form: 2,
        crown: false
      }
    ]
  },
  {
    id: "night",
    title: "Ночная небесная кровь",
    colour: "#5C7CFF",
    motto: "Небо, отданное ночи. Звёзды ей ближе солнца.",
    perks: [
      "Падения ранят вдвое слабее, снаряды — на 30% слабее.",
      "Двойной прыжок: ещё раз в воздухе, падение после него не ранит. Разбег: бег по земле разгоняет до 1,75× скорости.",
      "Полёт, как у небесной крови; ночью под небом — ночное зрение. Восходящий поток: смертельный удар подбрасывает в небо с тремя сердцами, раз в 10 минут.",
      "Восходящий поток пробуждён: смертельный удар не убивает — 30 с полёта без счёта, регенерация и три падших серафима. Раз в 10 минут."
    ],
    formless: false,
    sanctum: "Тёмный храм",
    secondPrice: [],
    thirdPrice: [],
    weapons: [
      {
        id: "true_excalibur",
        name: "Истинный Экскалибур",
        icon: "images/other/d69fca03b5.png",
        form: 4,
        crown: true
      },
      {
        id: "stars_edge",
        name: "Звёздная грань",
        icon: "images/other/d94c8a111d.png",
        form: 1,
        crown: false
      },
      {
        id: "requiem",
        name: "Реквием девятого неба",
        icon: "images/other/6131db9961.png",
        form: 1,
        crown: false
      },
      {
        id: "night_fury",
        name: "Ночная фурия",
        icon: "images/icons/night_fury.png",
        form: 1,
        crown: false
      },
      {
        id: "moonless_guard",
        name: "Страж безлунья",
        icon: "images/other/4250306ab2.png",
        form: 1,
        crown: false
      }
    ]
  },
  {
    id: "abyss",
    title: "Кровь бездны",
    colour: "#7A4AD0",
    motto: "Кровь, что видит в темноте. Ночь ей мать, тень — укрытие.",
    perks: [
      "Зажмите ПКМ с мечом, топором или Все-Чёрным: на 10 секунд вы — тень, невидимая и неуязвимая, а враги рядом иссыхают.",
      "Смертельный удар не убивает, а все, кого коснулась бездна Все-Чёрного, становятся её жертвами: бездна терзает их и взрывает. Раз в 10 минут."
    ],
    formless: true,
    sanctum: "Незеритовая кузня",
    secondPrice: [],
    thirdPrice: [],
    weapons: [
      {
        id: "all_black",
        name: "Все-Чёрный",
        icon: "images/other/b8d1f1cd53.png",
        form: 1,
        crown: true
      }
    ]
  },
  {
    id: "steel",
    title: "Терра кровь",
    colour: "#8EE83B",
    motto: "Кровь самой земли: зелёная, как первый лес. Её не сдвинуть.",
    perks: [
      "Не отбрасывается; яд и иссушение не действуют.",
      "+6 к броне; полсердца каждые 10 секунд.",
      "Двойной прыжок без урона от падения; удар в прыжке стягивает врагов к цели.",
      "Ниже половины здоровья — щит на 20 ударов, раз в 10 минут.",
      "Отвечают Целестиал и Архитектор; Целестиальный доспех целиком — крылья за спиной."
    ],
    formless: false,
    sanctum: "Храм джунглей",
    secondPrice: [],
    thirdPrice: [],
    weapons: [
      {
        id: "celestial",
        name: "Целестиал",
        icon: "images/icons/celestial.png",
        form: 5,
        crown: true
      },
      {
        id: "architect",
        name: "Архитектор",
        icon: "images/icons/architect.png",
        form: 5,
        crown: false
      },
      {
        id: "enigma",
        name: "Энигма",
        icon: "images/other/5e5218c8bc.png",
        form: 3,
        crown: false
      },
      {
        id: "bouquet_of_lies",
        name: "Букет лжи",
        icon: "images/icons/bouquet_of_lies.png",
        form: 3,
        crown: false
      },
      {
        id: "terra_cutter",
        name: "Терра-резак",
        icon: "images/other/2e90025b93.png",
        form: 1,
        crown: false
      },
      {
        id: "terra_blade",
        name: "Терра-блейд",
        icon: "images/other/765e686369.png",
        form: 2,
        crown: false
      },
      {
        id: "ancient",
        name: "Шёпот Древнего Леса",
        icon: "images/icons/ancient.png",
        form: 2,
        crown: false
      }
    ]
  },
  {
    id: "techno",
    title: "Техноорганическая кровь",
    colour: "#3FD9C0",
    motto: "В ней течёт ток. Металл ей родня.",
    perks: [
      "Яд не действует; падение ранит вдвое слабее.",
      "+4 брони; клинки фабрики в ваших руках бьют на 2 сильнее.",
      "Удар показывает здоровье цели; реактивные сапоги на 2,5 с.",
      "Режим убийцы ниже половины здоровья: скорость III, таран с взрывом."
    ],
    formless: false,
    sanctum: "Древняя фабрика",
    secondPrice: [
      "24 древних деталей"
    ],
    thirdPrice: [
      "64 древних деталей",
      "Ядро Предвестника"
    ],
    weapons: [
      {
        id: "antichrist",
        name: "Антихрист",
        icon: "images/other/9c859cd09e.png",
        form: 4,
        crown: true
      },
      {
        id: "x_calibre",
        name: "X-Calibre",
        icon: "images/other/7a384c9724.png",
        form: 4,
        crown: false
      },
      {
        id: "encephalo_blade",
        name: "Энцефало-клинок",
        icon: "images/other/e3b8ab68d3.png",
        form: 2,
        crown: false
      },
      {
        id: "encephalo_sword",
        name: "Энцефало-меч",
        icon: "images/other/ca1c321e43.png",
        form: 1,
        crown: false
      }
    ]
  }
];
const mastery = [
  {
    level: 10,
    total: "475",
    bonus: "+1%",
    note: ""
  },
  {
    level: 15,
    total: "900",
    bonus: "+1,5%",
    note: "можно ★1"
  },
  {
    level: 30,
    total: "2 925",
    bonus: "+3%",
    note: "★2"
  },
  {
    level: 45,
    total: "6 075",
    bonus: "+4,5%",
    note: "★3"
  },
  {
    level: 50,
    total: "7 375",
    bonus: "+5%",
    note: "пробуждение клинка"
  },
  {
    level: 60,
    total: "10 350",
    bonus: "+6%",
    note: "★4"
  },
  {
    level: 75,
    total: "15 750",
    bonus: "+7,5%",
    note: "★5"
  },
  {
    level: 100,
    total: "27 250",
    bonus: "+10%",
    note: "предел"
  }
];
const recipes = [
  {
    result: "terra_ingot",
    grid: [
      "v:emerald",
      "v:emerald",
      "v:emerald",
      "v:emerald",
      "v:diamond",
      "v:emerald",
      "v:emerald",
      "v:emerald",
      "v:emerald"
    ]
  },
  {
    result: "demonic_cutter",
    grid: [
      "cutter",
      "demon_soul",
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    shapeless: true
  },
  {
    result: "terra_cutter",
    grid: [
      "terra_ingot",
      "terra_ingot",
      "terra_ingot",
      "terra_ingot",
      "demonic_cutter",
      "terra_ingot",
      "terra_ingot",
      "terra_ingot",
      "terra_ingot"
    ]
  },
  {
    result: "wanderer_cube",
    grid: [
      "v:crying_obsidian",
      "v:crying_obsidian",
      "v:crying_obsidian",
      "terra_essence",
      "v:nether_star",
      "hell_essence",
      "v:crying_obsidian",
      "v:crying_obsidian",
      "v:crying_obsidian"
    ],
    note: "Сущности можно поменять местами."
  },
  {
    result: "g:air_compass",
    grid: [
      null,
      "v:wind_charge",
      null,
      "v:wind_charge",
      "v:compass",
      "v:wind_charge",
      null,
      "v:wind_charge",
      null
    ]
  },
  {
    result: "g:forge_compass",
    grid: [
      null,
      "v:nether_brick",
      null,
      "v:nether_brick",
      "v:compass",
      "v:nether_brick",
      null,
      "v:nether_brick",
      null
    ]
  },
  {
    result: "g:jungle_compass",
    grid: [
      null,
      "v:emerald",
      null,
      "v:emerald",
      "v:compass",
      "v:emerald",
      null,
      "v:emerald",
      null
    ]
  },
  {
    result: "g:night_compass",
    grid: [
      "g:air_compass",
      "v:nether_star",
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    shapeless: true
  }
];
const vanillaNames = {
  emerald_block: "Изумрудный блок",
  diamond: "Алмаз",
  crying_obsidian: "Плачущий обсидиан",
  nether_star: "Звезда Незера",
  compass: "Компас",
  wind_charge: "Заряд ветра",
  nether_brick: "Незерский кирпич",
  emerald: "Изумруд",
  lapis_block: "Лазуритовый блок",
  diamond_block: "Алмазный блок",
  gold_block: "Золотой блок",
  copper_block: "Медный блок",
  iron_block: "Железный блок",
  redstone_block: "Блок редстоуна",
  ender_pearl: "Жемчуг Края",
  netherite_ingot: "Незеритовый слиток",
  amethyst_shard: "Осколок аметиста",
  paper: "Бумага",
  light_blue_dye: "Голубой краситель",
  black_dye: "Чёрный краситель",
  quartz: "Кварц",
  totem_of_undying: "Тотем бессмертия",
  phantom_membrane: "Мембрана фантома",
  red_mushroom: "Мухомор",
  brown_mushroom: "Коричневый гриб",
  gunpowder: "Порох",
  blaze_powder: "Огненный порошок",
  netherite_scrap: "Незеритовый лом",
  sculk_shrieker: "Скалковый крикун",
  ancient_debris: "Древние обломки"
};
const guideNames = {
  air_compass: "Компас воздуха",
  forge_compass: "Компас кузни",
  jungle_compass: "Компас джунглей",
  night_compass: "Ночной компас"
};
const data = {
  counts,
  built,
  words,
  icons,
  guideIcons,
  stills,
  images,
  rarities,
  items,
  altar,
  chains,
  hotbar,
  achievements,
  blood,
  mastery,
  recipes,
  vanillaNames,
  guideNames
};
export {
  data as d
};
