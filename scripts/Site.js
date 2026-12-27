import { _ as _sfc_main$2 } from "./Slot.js";
import { B as thing, C as called, k as item, D as recipeOf, e as bosses, b as bloods, p as places } from "./index.js";
import { c as codex } from "./codex.js";
import { a as openBlock, c as createElementBlock, F as Fragment, f as renderList, b as createBaseVNode, t as toDisplayString, u as unref, e as createTextVNode, i as createCommentVNode, B as createVNode, p as computed, G as withCtx, g as createBlock, j as normalizeClass } from "./vue.js";
import { _ as _sfc_main$5 } from "./Grid.js";
import { _ as _sfc_main$3 } from "./PageHead.js";
import { _ as _sfc_main$4 } from "./T.js";
import "./Lamps.js";
const _hoisted_1$1 = { class: "deals" };
const _hoisted_2$1 = ["href"];
const _hoisted_3$1 = ["src"];
const _hoisted_4$1 = { class: "mute" };
const _hoisted_5$1 = { class: "price wide" };
const _hoisted_6$1 = { key: 0 };
const _sfc_main$1 = {
  __name: "Deals",
  props: { at: String },
  setup(__props) {
    const props = __props;
    const list = computed(() => codex.altar.filter((a) => a.at === props.at && !a.result.startsWith("tarot_") && a.result !== "all_black"));
    const groups = computed(() => [["Клинки", list.value.filter((a) => {
      var _a;
      return ((_a = item(a.result)) == null ? void 0 : _a.kind) === "weapon";
    })], ["Вещи и доспехи", list.value.filter((a) => {
      var _a;
      return ((_a = item(a.result)) == null ? void 0 : _a.kind) !== "weapon";
    })]].filter((g) => g[1].length));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, ([name, rows]) => {
          return openBlock(), createElementBlock("div", {
            key: name,
            class: "deals-of"
          }, [
            createBaseVNode("h3", null, toDisplayString(name), 1),
            createBaseVNode("ul", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(rows, (a, i) => {
                return openBlock(), createElementBlock("li", {
                  key: a.result + i
                }, [
                  createBaseVNode("a", {
                    class: "deal",
                    href: `item/${a.result}/`
                  }, [
                    createBaseVNode("img", {
                      class: "pixel",
                      src: unref(thing)(a.result).icon,
                      alt: "",
                      width: "56",
                      height: "56",
                      loading: "lazy"
                    }, null, 8, _hoisted_3$1),
                    createBaseVNode("b", null, toDisplayString(unref(thing)(a.result).name), 1),
                    createBaseVNode("span", _hoisted_4$1, [
                      createTextVNode(toDisplayString(a.blood ? unref(called)(a.blood) : __props.at === "Тёмный храм" ? "ночная кровь" : "делает любая кровь"), 1),
                      a.form > 1 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        createTextVNode(", " + toDisplayString(a.form) + "-я форма", 1)
                      ], 64)) : createCommentVNode("", true),
                      a.time ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        createTextVNode(", " + toDisplayString(a.time), 1)
                      ], 64)) : createCommentVNode("", true)
                    ])
                  ], 8, _hoisted_2$1),
                  createBaseVNode("ul", _hoisted_5$1, [
                    a.from ? (openBlock(), createElementBlock("li", _hoisted_6$1, [
                      createVNode(_sfc_main$2, {
                        k: a.from
                      }, null, 8, ["k"])
                    ])) : createCommentVNode("", true),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(a.costs, (c) => {
                      return openBlock(), createElementBlock("li", {
                        key: c.key
                      }, [
                        createVNode(_sfc_main$2, {
                          k: c.key,
                          n: c.n
                        }, null, 8, ["k", "n"])
                      ]);
                    }), 128))
                  ])
                ]);
              }), 128))
            ])
          ]);
        }), 128))
      ]);
    };
  }
};
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part half" };
const _hoisted_3 = { class: "steps" };
const _hoisted_4 = { key: 0 };
const _hoisted_5 = { class: "notes" };
const _hoisted_6 = {
  key: 2,
  class: "notes"
};
const _hoisted_7 = ["id"];
const _hoisted_8 = {
  key: 1,
  class: "fold"
};
const _hoisted_9 = { scope: "row" };
const _hoisted_10 = {
  key: 0,
  class: "site-level"
};
const _hoisted_11 = ["data-l"];
const _hoisted_12 = {
  key: 2,
  class: "rows"
};
const _hoisted_13 = {
  key: 0,
  class: "part"
};
const _hoisted_14 = { class: "rows" };
const _hoisted_15 = ["href"];
const _hoisted_16 = {
  key: 1,
  class: "part"
};
const _hoisted_17 = { key: 0 };
const _hoisted_18 = {
  key: 2,
  class: "part"
};
const _hoisted_19 = ["href"];
const _sfc_main = {
  __name: "Site",
  props: { id: String },
  setup(__props) {
    const props = __props;
    const p = computed(() => places[props.id]);
    const at = computed(() => /^(Незер|Край)/.test(p.value.at) ? p.value.at : p.value.at.replace(/^./, (c) => c.toLowerCase()));
    const sanctum = computed(() => p.value.kind === "sanctums");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$3, {
          title: p.value.name,
          up: sanctum.value ? ["sanctums/", "Святилища"] : ["dungeons/", "Подземелья"],
          pic: p.value.pic,
          inside: p.value.inside,
          alt: p.value.name
        }, {
          default: withCtx(() => [
            createBaseVNode("p", null, toDisplayString(p.value.short), 1),
            createBaseVNode("p", null, "Где: " + toDisplayString(at.value), 1)
          ]),
          _: 1
        }, 8, ["title", "up", "pic", "inside", "alt"]),
        createBaseVNode("section", {
          class: normalizeClass(["part site-find", { bare: !p.value.compass }])
        }, [
          createBaseVNode("div", null, [
            _cache[0] || (_cache[0] = createBaseVNode("h2", null, "Как найти", -1)),
            createVNode(_sfc_main$4, {
              as: "p",
              class: "lead",
              t: p.value.find
            }, null, 8, ["t"]),
            p.value.where ? (openBlock(), createBlock(_sfc_main$4, {
              key: 0,
              as: "p",
              class: "mute",
              t: p.value.where
            }, null, 8, ["t"])) : createCommentVNode("", true)
          ]),
          p.value.compass ? (openBlock(), createBlock(_sfc_main$5, {
            key: 0,
            recipe: unref(recipeOf)(p.value.compass)
          }, null, 8, ["recipe"])) : createCommentVNode("", true)
        ], 2),
        createBaseVNode("section", _hoisted_2, [
          createBaseVNode("div", null, [
            _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Что делать внутри", -1)),
            createBaseVNode("ol", _hoisted_3, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(p.value.steps, (s) => {
                return openBlock(), createElementBlock("li", { key: s }, [
                  createVNode(_sfc_main$4, {
                    as: "p",
                    t: s
                  }, null, 8, ["t"])
                ]);
              }), 128))
            ])
          ]),
          p.value.good.length || p.value.bad.length ? (openBlock(), createElementBlock("div", _hoisted_4, [
            p.value.bad.length ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              _cache[2] || (_cache[2] = createBaseVNode("h2", null, "Осторожно", -1)),
              createBaseVNode("ul", _hoisted_5, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(p.value.bad, (s) => {
                  return openBlock(), createElementBlock("li", { key: s }, [
                    createVNode(_sfc_main$4, { t: s }, null, 8, ["t"])
                  ]);
                }), 128))
              ])
            ], 64)) : createCommentVNode("", true),
            p.value.good.length ? (openBlock(), createElementBlock("h2", {
              key: 1,
              class: normalizeClass({ "site-good": p.value.bad.length })
            }, "Полезно знать", 2)) : createCommentVNode("", true),
            p.value.good.length ? (openBlock(), createElementBlock("ul", _hoisted_6, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(p.value.good, (s) => {
                return openBlock(), createElementBlock("li", { key: s }, [
                  createVNode(_sfc_main$4, { t: s }, null, 8, ["t"])
                ]);
              }), 128))
            ])) : createCommentVNode("", true)
          ])) : createCommentVNode("", true)
        ]),
        (openBlock(true), createElementBlock(Fragment, null, renderList(p.value.more || [], (m) => {
          return openBlock(), createElementBlock("section", {
            id: m.id,
            key: m.t,
            class: "part",
            tabindex: "-1"
          }, [
            createBaseVNode("h2", null, toDisplayString(m.t), 1),
            m.about ? (openBlock(), createBlock(_sfc_main$4, {
              key: 0,
              as: "p",
              t: m.about
            }, null, 8, ["t"])) : createCommentVNode("", true),
            m.head ? (openBlock(), createElementBlock("table", _hoisted_8, [
              createBaseVNode("thead", null, [
                createBaseVNode("tr", null, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(m.head, (h) => {
                    return openBlock(), createElementBlock("th", { key: h }, toDisplayString(h), 1);
                  }), 128))
                ])
              ]),
              createBaseVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(m.rows, (r) => {
                  return openBlock(), createElementBlock("tr", {
                    key: r[0]
                  }, [
                    createBaseVNode("th", _hoisted_9, [
                      createTextVNode(toDisplayString(r[0]), 1),
                      m.unit ? (openBlock(), createElementBlock("span", _hoisted_10, " " + toDisplayString(m.unit), 1)) : createCommentVNode("", true)
                    ]),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(r.slice(1), (c, i) => {
                      return openBlock(), createElementBlock("td", {
                        key: i,
                        "data-l": m.head[i + 1]
                      }, [
                        createVNode(_sfc_main$4, { t: c }, null, 8, ["t"])
                      ], 8, _hoisted_11);
                    }), 128))
                  ]);
                }), 128))
              ])
            ])) : (openBlock(), createElementBlock("dl", _hoisted_12, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(m.rows, ([k, v]) => {
                return openBlock(), createElementBlock("div", { key: k }, [
                  createVNode(_sfc_main$4, {
                    as: "dt",
                    t: k
                  }, null, 8, ["t"]),
                  createVNode(_sfc_main$4, {
                    as: "dd",
                    t: v
                  }, null, 8, ["t"])
                ]);
              }), 128))
            ]))
          ], 8, _hoisted_7);
        }), 128)),
        p.value.bosses.length ? (openBlock(), createElementBlock("section", _hoisted_13, [
          _cache[3] || (_cache[3] = createBaseVNode("h2", null, "Кто здесь ждёт", -1)),
          createBaseVNode("ul", _hoisted_14, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(p.value.bosses, (b) => {
              return openBlock(), createElementBlock("li", { key: b }, [
                createBaseVNode("a", {
                  class: "name",
                  href: `bosses/${b}/`
                }, toDisplayString(unref(bosses)[b].name), 9, _hoisted_15),
                createVNode(_sfc_main$4, {
                  t: unref(bosses)[b].key
                }, null, 8, ["t"])
              ]);
            }), 128))
          ])
        ])) : createCommentVNode("", true),
        sanctum.value ? (openBlock(), createElementBlock("section", _hoisted_16, [
          createBaseVNode("h2", null, "Что " + toDisplayString(__props.id === "factory" ? "собирает терминал" : "куёт алтарь"), 1),
          __props.id === "temple" || __props.id === "night" ? (openBlock(), createElementBlock("p", _hoisted_17, [..._cache[4] || (_cache[4] = [
            createTextVNode("Ещё здесь делают ", -1),
            createBaseVNode("a", { href: "arsenal/tarot/" }, "карты таро", -1),
            createTextVNode(".", -1)
          ])])) : createCommentVNode("", true),
          createVNode(_sfc_main$1, {
            at: p.value.name
          }, null, 8, ["at"])
        ])) : createCommentVNode("", true),
        p.value.blood ? (openBlock(), createElementBlock("p", _hoisted_18, [
          _cache[5] || (_cache[5] = createTextVNode("Чей это дом: ", -1)),
          createBaseVNode("a", {
            href: `blood/${p.value.blood}/`
          }, toDisplayString(unref(bloods)[p.value.blood].full), 9, _hoisted_19),
          _cache[6] || (_cache[6] = createTextVNode(".", -1))
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
export {
  _sfc_main as default
};
