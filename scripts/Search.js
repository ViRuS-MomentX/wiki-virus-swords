var _a, _b;
import { w as watch, o as onMounted, n as nextTick, v as onBeforeUnmount, a as openBlock, c as createElementBlock, b as createBaseVNode, x as withDirectives, y as vModelText, z as withKeys, d as withModifiers, F as Fragment, f as renderList, t as toDisplayString, i as createCommentVNode, A as vShow, e as createTextVNode, k as ref, p as computed } from "./vue.js";
import { n as nav, O as ORDER, b as bloods, f as flat, a as accords, w as weapons, c as armour, m as materials, d as brief, p as places, s as sims, e as bosses, g as bossRules, t as trials, h as chips, i as go } from "./index.js";
import { a as answers } from "./answers.js";
import { d as dreams } from "./dreams2.js";
import { f as fading, r as raid } from "./events2.js";
import { b as beacon, p as pvp, t as traits } from "./growth2.js";
import { h as howto } from "./howto.js";
import { d as devices, y as yard } from "./machines2.js";
import { c as cases } from "./secrets2.js";
import { p as plain, m as meets } from "./words.js";
import "./codex.js";
const list = [];
const add = (kind, name, to, about, more = "", icon = "") => {
  about = flat(about);
  list.push({ kind, name, to, about, icon, n: plain(name).split(" "), k: plain(more).split(" "), t: plain(about).split(" ") });
};
for (const a of answers) add("Ответ", a.q, a.to, a.a, a.words);
for (const n of nav) add("Раздел", n.name, n.path, n.about);
add("Раздел", "Испытания", "sanctums/trials/", "Пять волн и новая форма крови", "форма уровень волны");
add("Раздел", "Заточка и мастерство", "sanctums/growth/", "Сколько стоит каждая звезда", "звезды заточить точить урон пробуждение разбудить калькулятор усилить кузница");
add("Раздел", "Механизмы фабрики", "sanctums/machines/", "Разрушитель, крикун, порталы, медные шахтёры", "устройства машины терминал детали");
add("Раздел", "Сны Морфея", "sanctums/dreams/", "Что взять в сон и что делать в каждой главе", "сон уснуть главы свечи ночь");
add("Раздел", "Рейд пиглинов", "events/raid/", "Как вызвать, подготовиться и отбиться", "осада мешочки иссушитель врата капитан");
add("Раздел", "Угасание", "events/fading/", fading.start, "солнце темнеет звезды гаснут конец света колодец столп апокалипсис сад");
add("Раздел", "Падение чёрной звезды", "events/star/", "Как позвать звезду и найти Чёрное перо", "перо архонт кратер небо");
add("Раздел", "Суд Трибунала", "events/tribunal/", "Что делать, если храм рушится", "суд трибунал трезубец клетка");
add("Раздел", "Карты таро", "arsenal/tarot/", "Одиннадцать карт неба и ночи", "колода шут");
add("Раздел", "Забытые реликвии", "arsenal/keepsakes/", "Двенадцать мелочей из Забытого мира. Надеть можно одну, для любой крови", "реликвия надеть носить слот искры улучшить ступень талисман амулет аксессуар");
add("Раздел", "Чипы костюма", "blood/techno/#chips", "Что даёт каждый чип и сколько стоит", "чип модули улучшения костюм цена");
add("Раздел", "База клана и маяк", "sanctums/base/", beacon.always, "клан база маяк пирамида усиления " + beacon.powers.map((p) => p.name).join(" "));
add("Раздел", "Бой с игроками", "sanctums/growth/#pvp", pvp.join(" "), "пвп pvp игроки");
add("Раздел", "Созвучие", "blood/#accord", "Общий дар двух союзников разной крови", "союзник друг вместе рядом");
for (const id of ORDER) {
  add("Кровь", bloods[id].full, `blood/${id}/`, bloods[id].short, bloods[id].name + " кровь класс формы " + bloods[id].ways.map(flat).join(" "), `banners/${id}-mark.webp`);
  for (const p of bloods[id].path) if (p.steps.length) add("Путь крови", `${bloods[id].full}: ${p.to[0].toLowerCase()}${p.to.slice(1)}`, `blood/${id}/#path`, p.steps.join(" "), "форма путь поднять " + p.about, `banners/${id}-mark.webp`);
}
for (const a of accords) add("Созвучие", a.name, "blood/#accord", a.gives, a.who.map((x) => {
  var _a2;
  return ((_a2 = bloods[x]) == null ? void 0 : _a2.name) || "";
}).join(" "));
for (const i of [...weapons, ...armour, ...materials])
  add(
    { weapon: "Клинок", armour: "Доспех", material: "Вещь" }[i.kind],
    i.name,
    `item/${i.id}/`,
    ((_a = brief[i.id]) == null ? void 0 : _a[1]) || ((_b = i.abilities[0]) == null ? void 0 : _b.text) || i.lore.filter(Boolean).join(" "),
    i.id.replace(/_/g, " ") + " " + i.abilities.map((a) => a.name).join(" ") + " " + (howto[i.id] || []).map(flat).join(" "),
    i.icon
  );
for (const [id, p] of Object.entries(places)) add(p.kind === "sanctums" ? "Святилище" : "Подземелье", p.name, `${p.kind}/${id}/`, p.short, "как найти попасть данж храм " + flat(p.find));
for (const d of devices) add("Механизм", d.title, `sanctums/machines/#${d.id}`, d.text, "фабрика устройство " + d.notes.join(" "));
for (const y of yard) add("Механизм", y.name, "sanctums/machines/", y.text, "фабрика двор построить " + y.who + " " + (y.notes || []).join(" "));
for (const s of sims) add("Симуляция", s.name, "blood/techno/#sims", s.d, "симуляция технокровь форма");
for (const d of dreams) for (const c of d.chapters) add("Глава сна", c.name, "sanctums/dreams/", `${c.d} ${c.do[0]}`, `сон ${d.name} ${d.gives} ${c.do.join(" ")}`);
for (const [id, b] of Object.entries(bosses)) {
  add("Босс", b.name, `bosses/${id}/`, b.key, "босс победить убить " + b.who + " " + b.look);
  for (const m of b.phases.flatMap((p) => p.moves)) add("Приём босса", `${m.name} (${b.name})`, `bosses/${id}/`, m.act);
}
for (const c of raid.captains) add("Капитан рейда", c.name, "events/raid/", `${c.see}. ${c.act}`);
for (const r of bossRules) add("Про боссов", r.t, "bosses/", r.d);
for (const l of trials.levels) add("Испытание", `Испытание ${l.n} уровня`, "sanctums/trials/", `${l.gives}. ${l.price}`);
for (const c of cases) add("Тайна", c.name, `secrets/#${c.id}`, c.riddle[0], "тайна секрет секретный квест загадка");
for (const c of chips) add("Чип", c.name, "blood/techno/#chips", c.gives.join(", "), "чип костюм " + c.group);
for (const [who, a, ad, b, bd, c, cd] of traits) {
  add("Особенность", a, "sanctums/growth/#traits", `${who}: ${ad}`);
  add("Особенность", b, "sanctums/growth/#traits", `${who}: ${bd}`);
  add("Особенность", c, "sanctums/growth/#traits", `${who}: ${cd}`, "забытая особенность");
}
list.length;
const EMPTY = new Set("как где что кто чем для в на с у и из или не ли мне мой моя моё мое я а по к до от за это этот можно нужно надо есть его ее её какой какая какие взять получить сделать найти делать достать".split(" "));
const SAME = {
  перчатка: "кулак",
  гиперион: "hyperion",
  хайперион: "hyperion",
  хуперион: "hyperion",
  калибр: "calibre",
  убить: "убейте",
  варден: "хранитель",
  вардена: "хранителя",
  меч: "клинок",
  оружие: "клинок",
  айпи: "адрес",
  ip: "адрес",
  ип: "адрес",
  броня: "доспех",
  данж: "храм",
  визер: "иссушитель",
  визера: "иссушителя",
  уровень: "форма",
  лвл: "форма",
  апнуть: "поднять",
  крафт: "верстак",
  скрафтить: "верстак",
  пвп: "игроками",
  пароль: "пароль",
  поменять: "сменить",
  лук: "лук",
  ад: "незер",
  моб: "мобов",
  эндер: "край",
  энд: "край",
  класс: "кровь",
  раса: "кровь",
  робот: "техно",
  инженер: "техно"
};
function search(ask) {
  var _a2;
  const words = plain(ask).split(" ").filter(Boolean);
  const real = words.filter((w) => !EMPTY.has(w));
  const asked = real.length ? real : words;
  if (!asked.length) return [];
  const whole = plain(ask);
  const out = [];
  for (const e of list) {
    let score = 0, met = 0;
    for (const w of asked) {
      let best = 0;
      for (const v of SAME[w] ? [w, SAME[w]] : [w]) {
        for (const t of e.n) best = Math.max(best, meets(v, t) * 10);
        if (best < 8) for (const t of e.k) best = Math.max(best, meets(v, t) * 5);
        if (best < 4) for (const t of e.t) {
          const m = meets(v, t);
          if (m > 0.5) best = Math.max(best, m * 2.4);
        }
      }
      if (best) met++;
      score += best;
    }
    if (!met) continue;
    score *= (met / asked.length) ** 2;
    if (plain(e.name) === whole) score += 14;
    else if (plain(e.name).startsWith(whole)) score += 6;
    score += { Ответ: 2.2, Раздел: 2, Кровь: 1.6, Клинок: 1, Святилище: 1.2, Подземелье: 1.2, "Путь крови": 0.6, Босс: 1 }[e.kind] || 0;
    out.push([score, e]);
  }
  out.sort((a, b) => b[0] - a[0]);
  const top = ((_a2 = out[0]) == null ? void 0 : _a2[0]) || 0;
  return top < 2.5 ? [] : out.filter(([s]) => s > top * 0.3).slice(0, 12).map(([, e]) => e);
}
const _hoisted_1 = { class: "seek-line" };
const _hoisted_2 = ["aria-activedescendant", "onKeydown"];
const _hoisted_3 = {
  key: 0,
  class: "seek-often"
};
const _hoisted_4 = ["onClick"];
const _hoisted_5 = {
  key: 1,
  class: "seek-none",
  role: "status"
};
const _hoisted_6 = {
  id: "found",
  role: "listbox",
  "aria-label": "Найденное"
};
const _hoisted_7 = ["id", "aria-selected"];
const _hoisted_8 = ["href", "onMousemove"];
const _hoisted_9 = ["src"];
const _hoisted_10 = {
  key: 1,
  class: "seek-dot"
};
const _hoisted_11 = { class: "name" };
const _hoisted_12 = { class: "seek-about" };
const _sfc_main = {
  __name: "Search",
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const ask = ref(""), at = ref(0), input = ref(null), box = ref(null);
    const found = computed(() => search(ask.value));
    const often = ["Какую кровь выбрать", "Компас храма", "Вторая форма", "Материальный разрушитель", "Заточка", "Рейд пиглинов"];
    watch(found, () => {
      at.value = 0;
    });
    let before;
    onMounted(async () => {
      before = document.activeElement;
      document.documentElement.style.overflow = "hidden";
      await nextTick();
      input.value.focus();
    });
    onBeforeUnmount(() => {
      var _a2;
      document.documentElement.style.overflow = "";
      if (document.contains(before)) (_a2 = before == null ? void 0 : before.focus) == null ? void 0 : _a2.call(before, { preventScroll: true });
    });
    function step(n) {
      if (!found.value.length) return;
      at.value = (at.value + n + found.value.length) % found.value.length;
      nextTick(() => {
        var _a2;
        return (_a2 = box.value.querySelector("[aria-selected=true]")) == null ? void 0 : _a2.scrollIntoView({ block: "nearest" });
      });
    }
    function pick() {
      const e = found.value[at.value];
      if (e) {
        emit("close");
        go(e.to);
      }
    }
    function trap(e) {
      if (e.key !== "Tab") return;
      const all = [...box.value.querySelectorAll("input, button, a")], i = all.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        all.at(-1).focus();
      } else if (!e.shiftKey && i === all.length - 1) {
        e.preventDefault();
        all[0].focus();
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "seek",
        onClick: _cache[5] || (_cache[5] = withModifiers(($event) => emit("close"), ["self"])),
        onKeydown: trap
      }, [
        createBaseVNode("div", {
          ref_key: "box",
          ref: box,
          class: "seek-box",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": "Поиск"
        }, [
          createBaseVNode("div", _hoisted_1, [
            withDirectives(createBaseVNode("input", {
              ref_key: "input",
              ref: input,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => ask.value = $event),
              type: "text",
              role: "combobox",
              "aria-expanded": "true",
              "aria-controls": "found",
              "aria-activedescendant": found.value.length ? `f${at.value}` : null,
              "aria-label": "Что найти",
              placeholder: "Например: как поднять форму",
              autocomplete: "off",
              onKeydown: [
                _cache[1] || (_cache[1] = withKeys(withModifiers(($event) => step(1), ["prevent"]), ["down"])),
                _cache[2] || (_cache[2] = withKeys(withModifiers(($event) => step(-1), ["prevent"]), ["up"])),
                withKeys(withModifiers(pick, ["prevent"]), ["enter"])
              ]
            }, null, 40, _hoisted_2), [
              [vModelText, ask.value]
            ]),
            createBaseVNode("button", {
              type: "button",
              class: "seek-close",
              onClick: _cache[3] || (_cache[3] = ($event) => emit("close"))
            }, "Закрыть")
          ]),
          !ask.value.trim() ? (openBlock(), createElementBlock("div", _hoisted_3, [
            _cache[6] || (_cache[6] = createBaseVNode("p", null, "Часто ищут:", -1)),
            (openBlock(), createElementBlock(Fragment, null, renderList(often, (o) => {
              return createBaseVNode("button", {
                key: o,
                type: "button",
                class: "pick",
                onClick: ($event) => {
                  ask.value = o;
                  input.value.focus();
                }
              }, toDisplayString(o), 9, _hoisted_4);
            }), 64))
          ])) : !found.value.length ? (openBlock(), createElementBlock("p", _hoisted_5, "Ничего не нашлось. Попробуйте одно слово, например «компас» или «форма».")) : createCommentVNode("", true),
          withDirectives(createBaseVNode("ul", _hoisted_6, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(found.value, (e, i) => {
              return openBlock(), createElementBlock("li", {
                id: `f${i}`,
                key: e.to + e.name,
                role: "option",
                "aria-selected": i === at.value
              }, [
                createBaseVNode("a", {
                  href: e.to,
                  tabindex: "-1",
                  onClick: _cache[4] || (_cache[4] = ($event) => emit("close")),
                  onMousemove: ($event) => at.value = i
                }, [
                  e.icon ? (openBlock(), createElementBlock("img", {
                    key: 0,
                    class: "pixel",
                    src: e.icon,
                    alt: "",
                    width: "40",
                    height: "40"
                  }, null, 8, _hoisted_9)) : (openBlock(), createElementBlock("span", _hoisted_10)),
                  createBaseVNode("span", null, [
                    createBaseVNode("b", _hoisted_11, toDisplayString(e.name), 1),
                    _cache[7] || (_cache[7] = createTextVNode()),
                    createBaseVNode("i", null, toDisplayString(e.kind), 1),
                    createBaseVNode("span", _hoisted_12, toDisplayString(e.about), 1)
                  ])
                ], 40, _hoisted_8)
              ], 8, _hoisted_7);
            }), 128))
          ], 512), [
            [vShow, found.value.length]
          ])
        ], 512)
      ], 32);
    };
  }
};
export {
  _sfc_main as default
};
