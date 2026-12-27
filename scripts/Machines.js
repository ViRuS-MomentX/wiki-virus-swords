import { _ as _sfc_main$3 } from "./Grid.js";
import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$4 } from "./Slot.js";
import { _ as _sfc_main$2 } from "./T.js";
import { d as devices, a as yardRules, y as yard, t as techno } from "./machines2.js";
import { k as item, D as recipeOf, l as plural, E as altarOf } from "./index.js";
import { c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, F as Fragment, f as renderList, u as unref, e as createTextVNode, a as openBlock, t as toDisplayString, g as createBlock, i as createCommentVNode } from "./vue.js";
import "./Lamps.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part" };
const _hoisted_3 = { class: "kit" };
const _hoisted_4 = ["id"];
const _hoisted_5 = ["src"];
const _hoisted_6 = ["href"];
const _hoisted_7 = { class: "kit-does" };
const _hoisted_8 = { class: "notes" };
const _hoisted_9 = { class: "kit-cost" };
const _hoisted_10 = {
  key: 1,
  class: "price"
};
const _hoisted_11 = { class: "part" };
const _hoisted_12 = { class: "notes yard-rules" };
const _hoisted_13 = { class: "yard" };
const _hoisted_14 = { class: "yard-n" };
const _hoisted_15 = { class: "mute" };
const _hoisted_16 = {
  key: 0,
  class: "notes"
};
const _hoisted_17 = { class: "part" };
const _hoisted_18 = { class: "rows" };
const _hoisted_19 = ["href"];
const _hoisted_20 = ["src"];
const _sfc_main = {
  __name: "Machines",
  setup(__props) {
    const ANCHOR = [{ key: "v:obsidian", n: 10 }, { key: "ancient_part", n: 16 }];
    const cost = (id) => {
      var _a;
      return id === "portal_anchor" ? ANCHOR : (_a = altarOf(id)[0]) == null ? void 0 : _a.costs;
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Механизмы фабрики",
          up: ["sanctums/", "Святилища"],
          pic: "factory",
          inside: "",
          alt: "Цех Древней фабрики"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Фабрика — дом технокрови, но многое в ней работает на всех. Начните с Материального разрушителя: без него не попасть на крышу Незера.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Для любой крови", -1)),
          createBaseVNode("ul", _hoisted_3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(devices), (d) => {
              return openBlock(), createElementBlock("li", {
                id: d.id,
                key: d.id
              }, [
                createBaseVNode("img", {
                  class: "pixel",
                  src: unref(item)(d.id).icon,
                  alt: "",
                  width: "144",
                  height: "144",
                  loading: "lazy"
                }, null, 8, _hoisted_5),
                createBaseVNode("div", null, [
                  createBaseVNode("h3", null, [
                    createBaseVNode("a", {
                      href: `item/${d.id}/`
                    }, toDisplayString(unref(item)(d.id).name), 9, _hoisted_6)
                  ]),
                  createBaseVNode("p", _hoisted_7, toDisplayString(d.title), 1),
                  createVNode(_sfc_main$2, {
                    as: "p",
                    t: d.text
                  }, null, 8, ["t"]),
                  createVNode(_sfc_main$2, {
                    as: "p",
                    class: "mute",
                    t: d.when
                  }, null, 8, ["t"]),
                  createBaseVNode("ul", _hoisted_8, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(d.notes, (n) => {
                      return openBlock(), createElementBlock("li", { key: n }, [
                        createVNode(_sfc_main$2, { t: n }, null, 8, ["t"])
                      ]);
                    }), 128))
                  ])
                ]),
                createBaseVNode("div", _hoisted_9, [
                  unref(recipeOf)(d.id) ? (openBlock(), createBlock(_sfc_main$3, {
                    key: 0,
                    recipe: unref(recipeOf)(d.id)
                  }, null, 8, ["recipe"])) : (openBlock(), createElementBlock("ul", _hoisted_10, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(cost(d.id), (c) => {
                      return openBlock(), createElementBlock("li", {
                        key: c.key
                      }, [
                        createVNode(_sfc_main$4, {
                          k: c.key,
                          n: c.n
                        }, null, 8, ["k", "n"])
                      ]);
                    }), 128))
                  ]))
                ])
              ], 8, _hoisted_4);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_11, [
          _cache[2] || (_cache[2] = createBaseVNode("h2", null, "Что строят всем сервером", -1)),
          _cache[3] || (_cache[3] = createBaseVNode("p", null, "На фабрике стоят три недостроенные машины: две во дворе, одна внутри. Детали на них несут все вместе.", -1)),
          createBaseVNode("ul", _hoisted_12, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(yardRules), (r) => {
              return openBlock(), createElementBlock("li", { key: r }, [
                createVNode(_sfc_main$2, { t: r }, null, 8, ["t"])
              ]);
            }), 128))
          ]),
          createBaseVNode("ol", _hoisted_13, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(yard), (y) => {
              return openBlock(), createElementBlock("li", {
                key: y.name
              }, [
                createBaseVNode("div", null, [
                  createBaseVNode("h3", null, toDisplayString(y.name), 1),
                  createBaseVNode("p", _hoisted_14, [
                    createBaseVNode("b", null, toDisplayString(y.parts), 1),
                    createTextVNode(" " + toDisplayString(unref(plural)(y.parts, "деталь", "детали", "деталей")), 1)
                  ]),
                  createBaseVNode("p", _hoisted_15, toDisplayString(y.after ? "После Портала. " : "Строят первым. ") + "Хозяин — " + toDisplayString(y.who) + ".", 1)
                ]),
                createBaseVNode("div", null, [
                  createVNode(_sfc_main$2, {
                    as: "p",
                    t: y.text
                  }, null, 8, ["t"]),
                  y.notes ? (openBlock(), createElementBlock("ul", _hoisted_16, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(y.notes, (n) => {
                      return openBlock(), createElementBlock("li", { key: n }, [
                        createVNode(_sfc_main$2, { t: n }, null, 8, ["t"])
                      ]);
                    }), 128))
                  ])) : createCommentVNode("", true)
                ])
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_17, [
          _cache[4] || (_cache[4] = createBaseVNode("h2", null, "Только для технокрови", -1)),
          createBaseVNode("ul", _hoisted_18, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(techno), (t) => {
              return openBlock(), createElementBlock("li", {
                key: t.id
              }, [
                createBaseVNode("a", {
                  class: "name kit-own",
                  href: `item/${t.id}/`
                }, [
                  createBaseVNode("img", {
                    class: "pixel",
                    src: unref(item)(t.id).icon,
                    alt: "",
                    width: "44",
                    height: "44",
                    loading: "lazy"
                  }, null, 8, _hoisted_20),
                  createTextVNode(toDisplayString(unref(item)(t.id).name), 1)
                ], 8, _hoisted_19),
                createVNode(_sfc_main$2, {
                  t: t.text
                }, null, 8, ["t"])
              ]);
            }), 128))
          ]),
          _cache[5] || (_cache[5] = createBaseVNode("p", { class: "kit-more" }, [
            createTextVNode("Костюм, чипы и симуляции — на странице "),
            createBaseVNode("a", { href: "blood/techno/" }, "Технокрови"),
            createTextVNode(".")
          ], -1))
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
