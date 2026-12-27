import { c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, F as Fragment, f as renderList, u as unref, e as createTextVNode, x as withDirectives, H as vModelSelect, t as toDisplayString, g as createBlock, i as createCommentVNode, k as ref, p as computed, a as openBlock, j as normalizeClass } from "./vue.js";
import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./Slot.js";
import { s as smithies, t as traits, p as pvp, a as sharpening } from "./growth2.js";
import { _ as _sfc_main$3 } from "./T.js";
import { l as plural, p as places } from "./index.js";
import { c as codex } from "./codex.js";
import "./Lamps.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = ["data-tint"];
const _hoisted_3 = {
  class: "picks",
  role: "group",
  "aria-label": "Чей клинок"
};
const _hoisted_4 = ["aria-pressed", "onClick"];
const _hoisted_5 = { class: "calc-line" };
const _hoisted_6 = {
  class: "calc-stars",
  role: "group",
  "aria-label": "Сколько звёзд нужно"
};
const _hoisted_7 = ["aria-pressed", "aria-label", "onClick"];
const _hoisted_8 = ["value"];
const _hoisted_9 = {
  class: "calc-out",
  role: "status"
};
const _hoisted_10 = ["href"];
const _hoisted_11 = { class: "part half" };
const _hoisted_12 = { scope: "row" };
const _hoisted_13 = {
  id: "traits",
  class: "part",
  tabindex: "-1"
};
const _hoisted_14 = { class: "fold" };
const _hoisted_15 = { scope: "row" };
const _hoisted_16 = { "data-l": "Забытая" };
const _hoisted_17 = {
  id: "pvp",
  class: "part",
  tabindex: "-1"
};
const _hoisted_18 = { class: "notes" };
const _sfc_main = {
  __name: "Growth",
  setup(__props) {
    const from = ref(0), to = ref(3), line = ref("ember");
    const smith = computed(() => smithies.find((s) => s.id === line.value));
    const need = computed(() => sharpening.filter((s) => s.star > from.value && s.star <= to.value).reduce((n, s) => ({ shards: n.shards + s.shards, catalyst: n.catalyst + s.catalyst, relic: n.relic + s.relic, mastery: Math.max(n.mastery, s.mastery) }), { shards: 0, catalyst: 0, relic: 0, mastery: 0 }));
    const star = (n) => {
      if (n <= from.value) from.value = n - 1;
      to.value = n;
    };
    const stars = (n) => `${n} ${plural(n, "звезда", "звезды", "звёзд")}`;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Заточка и мастерство",
          up: ["sanctums/", "Святилища"]
        }, {
          default: withCtx(() => [..._cache[2] || (_cache[2] = [
            createBaseVNode("p", null, "Клинок растёт вместе с вами. Бейте им — копится мастерство. У алтаря точите звёзды. На третьей разбудите его.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", {
          id: "sharpen",
          class: "part panel calc",
          "data-tint": line.value,
          tabindex: "-1"
        }, [
          _cache[7] || (_cache[7] = createBaseVNode("h2", null, "Сколько стоит заточить", -1)),
          createBaseVNode("div", _hoisted_3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(smithies), (s) => {
              return openBlock(), createElementBlock("button", {
                key: s.id,
                type: "button",
                class: "pick",
                "aria-pressed": line.value === s.id,
                onClick: ($event) => line.value = s.id
              }, toDisplayString(s.name), 9, _hoisted_4);
            }), 128))
          ]),
          createBaseVNode("div", _hoisted_5, [
            createBaseVNode("div", _hoisted_6, [
              (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                return createBaseVNode("button", {
                  key: n,
                  type: "button",
                  class: normalizeClass({ had: n <= from.value, on: n <= to.value }),
                  "aria-pressed": n === to.value,
                  "aria-label": stars(n),
                  onClick: ($event) => star(n)
                }, [..._cache[3] || (_cache[3] = [
                  createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    "aria-hidden": "true"
                  }, [
                    createBaseVNode("path", {
                      d: "M12 1.8c.6 0 1 .3 1.3.9l2.5 5.2 5.7.8c1.3.2 1.8 1.7.9 2.6l-4.1 4 1 5.7c.2 1.3-1.1 2.2-2.2 1.6L12 19.9l-5.1 2.7c-1.1.6-2.4-.3-2.2-1.6l1-5.7-4.1-4c-.9-.9-.4-2.4.9-2.6l5.7-.8 2.5-5.2c.3-.6.7-.9 1.3-.9z",
                      fill: "currentColor"
                    })
                  ], -1)
                ])], 10, _hoisted_7);
              }), 64))
            ]),
            createBaseVNode("label", null, [
              _cache[4] || (_cache[4] = createTextVNode("Уже есть ", -1)),
              withDirectives(createBaseVNode("select", {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => from.value = $event),
                onChange: _cache[1] || (_cache[1] = ($event) => to.value <= from.value && (to.value = from.value + 1))
              }, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createBaseVNode("option", {
                    key: n,
                    value: n - 1
                  }, toDisplayString(n - 1 ? stars(n - 1) : "ни одной"), 9, _hoisted_8);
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
            createVNode(_sfc_main$2, {
              k: smith.value.shard,
              n: need.value.shards
            }, null, 8, ["k", "n"]),
            createBaseVNode("p", null, [
              createBaseVNode("b", null, toDisplayString(need.value.catalyst), 1),
              createTextVNode(" " + toDisplayString(unref(plural)(need.value.catalyst, ...smith.value.catalyst)), 1)
            ]),
            need.value.relic ? (openBlock(), createBlock(_sfc_main$2, {
              key: 0,
              k: smith.value.relic,
              n: need.value.relic
            }, null, 8, ["k", "n"])) : createCommentVNode("", true),
            createBaseVNode("p", null, [
              createBaseVNode("b", null, toDisplayString(need.value.mastery), 1),
              _cache[5] || (_cache[5] = createTextVNode(" мастерства клинка", -1))
            ])
          ]),
          createBaseVNode("p", null, [
            createTextVNode("Урон станет выше на " + toDisplayString(to.value * 4) + "%. Где точат: ", 1),
            createBaseVNode("a", {
              href: `sanctums/${smith.value.place}/`
            }, toDisplayString(unref(places)[smith.value.place].name), 9, _hoisted_10),
            _cache[6] || (_cache[6] = createTextVNode(", правый клик по алтарю, «Заточка».", -1))
          ])
        ], 8, _hoisted_2),
        createBaseVNode("section", _hoisted_11, [
          createBaseVNode("div", null, [
            _cache[9] || (_cache[9] = createBaseVNode("h2", null, "Мастерство", -1)),
            _cache[10] || (_cache[10] = createBaseVNode("p", null, "Растёт, когда вы бьёте этим клинком. Чем выше, тем больше урон и тем больше звёзд можно наточить.", -1)),
            createBaseVNode("table", null, [
              _cache[8] || (_cache[8] = createBaseVNode("thead", null, [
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
                    createBaseVNode("th", _hoisted_12, toDisplayString(m.level), 1),
                    createBaseVNode("td", null, toDisplayString(m.bonus), 1),
                    createBaseVNode("td", null, toDisplayString(m.note), 1)
                  ]);
                }), 128))
              ])
            ])
          ]),
          _cache[11] || (_cache[11] = createBaseVNode("div", null, [
            createBaseVNode("h2", null, "Пробуждение"),
            createBaseVNode("p", null, "Один раз за жизнь клинка. Нужны третья звезда, 50 мастерства, 32 осколка и реликвия босса. Клинок получит:"),
            createBaseVNode("ul", { class: "notes" }, [
              createBaseVNode("li", null, "способность, которая отдыхает на четверть меньше;"),
              createBaseVNode("li", null, "ещё 5% урона;"),
              createBaseVNode("li", null, "одну особенность, их список ниже.")
            ]),
            createBaseVNode("p", { class: "calc-after" }, "Делается у того же алтаря, что и заточка.")
          ], -1))
        ]),
        createBaseVNode("section", _hoisted_13, [
          _cache[13] || (_cache[13] = createBaseVNode("h2", null, "Особенности клинков", -1)),
          _cache[14] || (_cache[14] = createBaseVNode("p", null, "Пробуждение даёт клинку первую или вторую, какая выпадет. Не та? Нажмите у того же алтаря «Особенность клинка»: за 24 осколка она сменится.", -1)),
          createVNode(_sfc_main$3, {
            as: "p",
            t: "Третья — забытая. Её возвращает {forgotten_name} из [Забытого мира](dungeons/forgotten/): возьмите клинок в руку и нажмите ПКМ по той же кнопке. Смените забытую на обычную — имя вернётся к вам."
          }),
          createBaseVNode("table", _hoisted_14, [
            _cache[12] || (_cache[12] = createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                createBaseVNode("th", null, "Клинки"),
                createBaseVNode("th", null, "Первая"),
                createBaseVNode("th", null, "Вторая"),
                createBaseVNode("th", null, "Забытая")
              ])
            ], -1)),
            createBaseVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(traits), ([who, a, ad, b, bd, c, cd]) => {
                return openBlock(), createElementBlock("tr", { key: who }, [
                  createBaseVNode("th", _hoisted_15, toDisplayString(who), 1),
                  createBaseVNode("td", null, [
                    createBaseVNode("b", null, toDisplayString(a), 1),
                    createTextVNode(": " + toDisplayString(ad), 1)
                  ]),
                  createBaseVNode("td", null, [
                    createBaseVNode("b", null, toDisplayString(b), 1),
                    createTextVNode(": " + toDisplayString(bd), 1)
                  ]),
                  createBaseVNode("td", _hoisted_16, [
                    createBaseVNode("b", null, toDisplayString(c), 1),
                    createTextVNode(": " + toDisplayString(cd), 1)
                  ])
                ]);
              }), 128))
            ])
          ])
        ]),
        createBaseVNode("section", _hoisted_17, [
          _cache[15] || (_cache[15] = createBaseVNode("h2", null, "В бою с игроками", -1)),
          createBaseVNode("ul", _hoisted_18, [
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
