import { c as createElementBlock, B as createVNode, C as withCtx, b as createBaseVNode, F as Fragment, e as renderList, i as createTextVNode, x as withDirectives, G as vModelSelect, u as unref, t as toDisplayString, g as createBlock, j as createCommentVNode, k as ref, p as computed, a as openBlock, f as normalizeClass } from "./vue.js";
import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./Slot.js";
import { _ as _sfc_main$3 } from "./T.js";
import { s as smithies, t as traits, p as pvp, a as sharpening } from "./forge2.js";
import { z as plural, p as places } from "./index.js";
import { c as codex } from "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part" };
const _hoisted_3 = { class: "doors" };
const _hoisted_4 = ["href"];
const _hoisted_5 = {
  id: "sharpen",
  class: "part cloth calc",
  tabindex: "-1"
};
const _hoisted_6 = { class: "calc-row" };
const _hoisted_7 = ["value"];
const _hoisted_8 = ["value"];
const _hoisted_9 = {
  class: "stars",
  role: "group",
  "aria-label": "Сколько звёзд нужно"
};
const _hoisted_10 = ["aria-pressed", "aria-label", "onClick"];
const _hoisted_11 = {
  class: "calc-out",
  role: "status"
};
const _hoisted_12 = { class: "big" };
const _hoisted_13 = { class: "big" };
const _hoisted_14 = ["href"];
const _hoisted_15 = { class: "part two" };
const _hoisted_16 = { scope: "row" };
const _hoisted_17 = { class: "part" };
const _hoisted_18 = { class: "scroll" };
const _hoisted_19 = { class: "traits" };
const _hoisted_20 = { scope: "row" };
const _hoisted_21 = { "data-l": "Первая" };
const _hoisted_22 = { "data-l": "Вторая" };
const _hoisted_23 = {
  id: "pvp",
  class: "part",
  tabindex: "-1"
};
const _hoisted_24 = { class: "tips-plain" };
const _sfc_main = {
  __name: "Forge",
  setup(__props) {
    const from = ref(0), to = ref(3), line = ref("ember");
    const smith = computed(() => smithies.find((s) => s.id === line.value));
    const need = computed(() => sharpening.filter((s) => s.star > from.value && s.star <= to.value).reduce((n, s) => ({ shards: n.shards + s.shards, catalyst: n.catalyst + s.catalyst, relic: n.relic + s.relic, mastery: Math.max(n.mastery, s.mastery) }), { shards: 0, catalyst: 0, relic: 0, mastery: 0 }));
    const star = (n) => {
      if (n <= from.value) {
        from.value = n - 1;
      }
      to.value = n;
    };
    const doors = [
      ["forge/altar/", "Алтарь", "Что куют и во что растут клинки"],
      ["forge/bench/", "Верстак", "Компасы, слиток, резаки"],
      ["forge/tarot/", "Карты таро", "Одиннадцать карт неба и ночи"],
      ["forge/beacon/", "Маяк", "Усиления для базы клана"]
    ];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Кузница",
          pic: "forge",
          alt: "Незеритовая кузня: горн и алтарь"
        }, {
          default: withCtx(() => [..._cache[3] || (_cache[3] = [
            createBaseVNode("p", null, "Клинок растёт вместе с вами. Бейте им — копится мастерство. У алтаря точите звёзды. На третьей разбудите его.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          createBaseVNode("ul", _hoisted_3, [
            (openBlock(), createElementBlock(Fragment, null, renderList(doors, ([href, name, about]) => {
              return createBaseVNode("li", { key: href }, [
                createBaseVNode("a", { href }, [
                  createBaseVNode("b", null, toDisplayString(name), 1),
                  createBaseVNode("span", null, toDisplayString(about), 1)
                ], 8, _hoisted_4)
              ]);
            }), 64))
          ])
        ]),
        createBaseVNode("section", _hoisted_5, [
          _cache[9] || (_cache[9] = createBaseVNode("h2", null, "Сколько стоит заточить", -1)),
          createBaseVNode("div", _hoisted_6, [
            createBaseVNode("label", null, [
              _cache[4] || (_cache[4] = createTextVNode("Клинок ", -1)),
              withDirectives(createBaseVNode("select", {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => line.value = $event)
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(smithies), (s) => {
                  return openBlock(), createElementBlock("option", {
                    key: s.id,
                    value: s.id
                  }, toDisplayString(s.name.toLowerCase()), 9, _hoisted_7);
                }), 128))
              ], 512), [
                [vModelSelect, line.value]
              ])
            ]),
            createBaseVNode("label", null, [
              _cache[5] || (_cache[5] = createTextVNode("сейчас ", -1)),
              withDirectives(createBaseVNode("select", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => from.value = $event),
                onChange: _cache[2] || (_cache[2] = ($event) => to.value <= from.value && (to.value = from.value + 1))
              }, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createBaseVNode("option", {
                    key: n,
                    value: n - 1
                  }, toDisplayString(n - 1 ? "★" + (n - 1) : "без звёзд"), 9, _hoisted_8);
                }), 64))
              ], 544), [
                [
                  vModelSelect,
                  from.value,
                  void 0,
                  { number: true }
                ]
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_9, [
            (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
              return createBaseVNode("button", {
                key: n,
                type: "button",
                class: normalizeClass({ had: n <= from.value, on: n <= to.value }),
                "aria-pressed": n === to.value,
                "aria-label": `${n} ${unref(plural)(n, "звезда", "звезды", "звёзд")}`,
                onClick: ($event) => star(n)
              }, [..._cache[6] || (_cache[6] = [
                createBaseVNode("svg", {
                  viewBox: "0 0 11 11",
                  "shape-rendering": "crispEdges",
                  "aria-hidden": "true"
                }, [
                  createBaseVNode("path", {
                    d: "M5 0h1v2h1v2h4v1H9v1H8v2h1v2H8v1H7v-1H6V9H5v1H4v1H3v-1H2V8h1V6H2V5H0V4h4V2h1z",
                    fill: "currentColor"
                  })
                ], -1)
              ])], 10, _hoisted_10);
            }), 64))
          ]),
          createBaseVNode("div", _hoisted_11, [
            createVNode(_sfc_main$2, {
              k: smith.value.shard,
              n: need.value.shards
            }, null, 8, ["k", "n"]),
            createBaseVNode("p", null, [
              createBaseVNode("b", _hoisted_12, toDisplayString(need.value.catalyst), 1),
              createTextVNode(" " + toDisplayString(unref(plural)(need.value.catalyst, ...smith.value.catalyst)), 1)
            ]),
            need.value.relic ? (openBlock(), createBlock(_sfc_main$2, {
              key: 0,
              k: smith.value.relic,
              n: need.value.relic
            }, null, 8, ["k", "n"])) : createCommentVNode("", true),
            createBaseVNode("p", null, [
              createBaseVNode("b", _hoisted_13, toDisplayString(need.value.mastery), 1),
              _cache[7] || (_cache[7] = createTextVNode(" мастерства клинка", -1))
            ])
          ]),
          createBaseVNode("p", null, [
            createTextVNode("Урон станет выше на " + toDisplayString(to.value * 4) + "%. Точат здесь: ", 1),
            createBaseVNode("a", {
              href: `world/${smith.value.place}/`
            }, toDisplayString(unref(places)[smith.value.place].name), 9, _hoisted_14),
            _cache[8] || (_cache[8] = createTextVNode(", правый клик по алтарю — «Заточка».", -1))
          ])
        ]),
        createBaseVNode("section", _hoisted_15, [
          createBaseVNode("div", null, [
            _cache[11] || (_cache[11] = createBaseVNode("h2", null, "Мастерство", -1)),
            _cache[12] || (_cache[12] = createBaseVNode("p", null, "Растёт, когда вы бьёте этим клинком. Чем выше, тем больше урон и тем больше звёзд можно наточить.", -1)),
            createBaseVNode("table", null, [
              _cache[10] || (_cache[10] = createBaseVNode("thead", null, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", null, "Уровень"),
                  createBaseVNode("th", null, "Урон"),
                  createBaseVNode("th", null, "Открывает")
                ])
              ], -1)),
              createBaseVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(codex).mastery, (m) => {
                  return openBlock(), createElementBlock("tr", {
                    key: m.level
                  }, [
                    createBaseVNode("th", _hoisted_16, toDisplayString(m.level), 1),
                    createBaseVNode("td", null, toDisplayString(m.bonus), 1),
                    createBaseVNode("td", null, toDisplayString(m.note), 1)
                  ]);
                }), 128))
              ])
            ])
          ]),
          _cache[13] || (_cache[13] = createBaseVNode("div", null, [
            createBaseVNode("h2", null, "Пробуждение"),
            createBaseVNode("p", null, "Один раз за жизнь клинка. Нужны третья звезда и 50 мастерства. Клинок получит:"),
            createBaseVNode("ul", { class: "tips-plain" }, [
              createBaseVNode("li", null, "способность на 15% быстрее;"),
              createBaseVNode("li", null, "ещё немного урона;"),
              createBaseVNode("li", null, "одну особенность на выбор, их список ниже.")
            ]),
            createBaseVNode("p", null, "Делается у того же алтаря, что и заточка.")
          ], -1))
        ]),
        createBaseVNode("section", _hoisted_17, [
          _cache[15] || (_cache[15] = createBaseVNode("h2", null, "Особенности клинков", -1)),
          _cache[16] || (_cache[16] = createBaseVNode("p", null, "Первая есть у клинка всегда. Вторую можно взять, когда он пробудится.", -1)),
          createBaseVNode("div", _hoisted_18, [
            createBaseVNode("table", _hoisted_19, [
              _cache[14] || (_cache[14] = createBaseVNode("thead", null, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", null, "Клинки"),
                  createBaseVNode("th", null, "Первая"),
                  createBaseVNode("th", null, "Вторая")
                ])
              ], -1)),
              createBaseVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(traits), ([who, a, ad, b, bd]) => {
                  return openBlock(), createElementBlock("tr", { key: who }, [
                    createBaseVNode("th", _hoisted_20, toDisplayString(who), 1),
                    createBaseVNode("td", _hoisted_21, [
                      createBaseVNode("b", null, toDisplayString(a), 1),
                      createTextVNode(": " + toDisplayString(ad), 1)
                    ]),
                    createBaseVNode("td", _hoisted_22, [
                      createBaseVNode("b", null, toDisplayString(b), 1),
                      createTextVNode(": " + toDisplayString(bd), 1)
                    ])
                  ]);
                }), 128))
              ])
            ])
          ])
        ]),
        createBaseVNode("section", _hoisted_23, [
          _cache[17] || (_cache[17] = createBaseVNode("h2", null, "В бою с игроками", -1)),
          createBaseVNode("ul", _hoisted_24, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(pvp), (p) => {
              return openBlock(), createElementBlock("li", { key: p }, [
                createVNode(_sfc_main$3, { t: p }, null, 8, ["t"])
              ]);
            }), 128))
          ])
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
