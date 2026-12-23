const STARS = [
  { id: "eye", word: "глаз" },
  // the page of the abyss, after the last question
  { id: "map", word: "пустота" },
  // the world's map, between the clouds
  { id: "patches", word: "завтра" },
  // the empty page of patches
  { id: "blade", word: "зеркало" },
  // Все-Чёрный's own page
  { id: "beacon", word: "маяк" },
  // the beacon's page, on top of the pyramid
  { id: "lost", word: "дорога" },
  // the page that does not exist (404)
  { id: "terminal", word: "память" }
  // ZorahM-GPT's terminal, for a command it does not list
];
const eyeLines = [
  "Ты смотришь в ответ. Немногие решаются.",
  "На этом сайте погасло семь звёзд. Одна лежит там, где ещё ничего не написано.",
  "Одна висит над миром, между облаками и пустотой.",
  "Одну сторожит тот, кто отвечает на вопросы. Дослушай его до конца.",
  "Одну найдёт тот, кто заблудится.",
  "Одну видно только с вершины пирамиды. Четыре слоя, не меньше.",
  "Одна отражается в самом чёрном клинке.",
  "Последнюю помнит машина. Попроси её о том, чего нет в списке. Например, о звёздах."
];
export {
  STARS as S,
  eyeLines as e
};
