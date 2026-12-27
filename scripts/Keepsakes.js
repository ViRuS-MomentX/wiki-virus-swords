import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./T.js";
import { l as plural, L as wearing, M as bettering, k as item, N as tiers, P as elsewhere, Q as chests } from "./index.js";
import { c as codex } from "./codex.js";
import { c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, F as Fragment, f as renderList, u as unref, t as toDisplayString, k as ref, a as openBlock, e as createTextVNode } from "./vue.js";
import "./Lamps.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part half" };
const _hoisted_3 = { class: "steps" };
const _hoisted_4 = { class: "steps" };
const _hoisted_5 = { class: "part" };
const _hoisted_6 = { class: "kept-bar" };
const _hoisted_7 = {
  class: "picks",
  role: "group",
  "aria-label": "Ступень реликвии"
};
const _hoisted_8 = ["aria-pressed", "onClick"];
const _hoisted_9 = {
  class: "mute",
  role: "status"
};
const _hoisted_10 = { class: "kept-from" };
const _hoisted_11 = { class: "kept" };
const _hoisted_12 = ["href"];
const _hoisted_13 = ["src"];
const _hoisted_14 = { class: "kept-name" };
const _hoisted_15 = { class: "kept-n" };
const _hoisted_16 = { class: "part half" };
const _hoisted_17 = { class: "notes" };
const _hoisted_18 = { class: "kept-odds" };
const _hoisted_19 = { scope: "row" };
const _sfc_main = {
  __name: "Keepsakes",
  setup(__props) {
    const STEPS = ["I", "II", "III"];
    const step = ref(0);
    const said = (k, n) => {
      const [a, b] = k.words.split("#"), per = b.startsWith("%") ? "%" : "";
      return [a, k.shown[n] + per, b.slice(per.length)];
    };
    const needs = (n) => `${codex.sparks[n]} ${plural(codex.sparks[n], "искра", "искры", "искр")}`;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Забытые реликвии",
          up: ["arsenal/", "Арсенал"]
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, [
              createTextVNode("Мелочи из домов, которых больше нет. Каждая чуть-чуть помогает, и любой крови одинаково. Лежат они в "),
              createBaseVNode("a", { href: "dungeons/forgotten/" }, "Забытом мире"),
              createTextVNode(".")
            ], -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          createBaseVNode("div", null, [
            _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Как носить", -1)),
            createBaseVNode("ol", _hoisted_3, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(wearing), (s) => {
                return openBlock(), createElementBlock("li", { key: s }, [
                  createVNode(_sfc_main$2, {
                    as: "p",
                    t: s
                  }, null, 8, ["t"])
                ]);
              }), 128))
            ])
          ]),
          createBaseVNode("div", null, [
            _cache[2] || (_cache[2] = createBaseVNode("h2", null, "Как улучшить", -1)),
            createBaseVNode("ol", _hoisted_4, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(bettering), (s) => {
                return openBlock(), createElementBlock("li", { key: s }, [
                  createVNode(_sfc_main$2, {
                    as: "p",
                    t: s
                  }, null, 8, ["t"])
                ]);
              }), 128))
            ])
          ])
        ]),
        createBaseVNode("section", _hoisted_5, [
          _cache[3] || (_cache[3] = createBaseVNode("h2", null, "Что они умеют", -1)),
          createBaseVNode("div", _hoisted_6, [
            createBaseVNode("div", _hoisted_7, [
              (openBlock(), createElementBlock(Fragment, null, renderList(STEPS, (s, n) => {
                return createBaseVNode("button", {
                  key: s,
                  type: "button",
                  class: "pick",
                  "aria-pressed": step.value === n,
                  onClick: ($event) => step.value = n
                }, "Ступень " + toDisplayString(s), 9, _hoisted_8);
              }), 64))
            ]),
            createBaseVNode("p", _hoisted_9, toDisplayString(step.value ? `Нужно: ${needs(step.value)}.` : "Такой её находят."), 1)
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(tiers), (name, t) => {
            return openBlock(), createElementBlock(Fragment, { key: name }, [
              createBaseVNode("h3", _hoisted_10, toDisplayString(name), 1),
              createBaseVNode("ul", _hoisted_11, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(codex).keepsakes.filter((k) => k.tier === t + 1), (k) => {
                  return openBlock(), createElementBlock("li", {
                    key: k.id
                  }, [
                    createBaseVNode("a", {
                      href: `item/${k.id}/`
                    }, [
                      createBaseVNode("img", {
                        class: "pixel",
                        src: unref(item)(k.id).icon,
                        alt: "",
                        width: "96",
                        height: "96",
                        loading: "lazy"
                      }, null, 8, _hoisted_13),
                      createBaseVNode("span", null, [
                        createBaseVNode("b", _hoisted_14, toDisplayString(unref(item)(k.id).name), 1),
                        createBaseVNode("span", null, [
                          createTextVNode(toDisplayString(said(k, step.value)[0]), 1),
                          createBaseVNode("b", _hoisted_15, toDisplayString(said(k, step.value)[1]), 1),
                          createTextVNode(toDisplayString(said(k, step.value)[2]), 1)
                        ])
                      ])
                    ], 8, _hoisted_12)
                  ]);
                }), 128))
              ])
            ], 64);
          }), 128))
        ]),
        createBaseVNode("section", _hoisted_16, [
          createBaseVNode("div", null, [
            _cache[4] || (_cache[4] = createBaseVNode("h2", null, "Где искать", -1)),
            createBaseVNode("ul", _hoisted_17, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(elsewhere), (s) => {
                return openBlock(), createElementBlock("li", { key: s }, [
                  createVNode(_sfc_main$2, { t: s }, null, 8, ["t"])
                ]);
              }), 128))
            ])
          ]),
          createBaseVNode("div", null, [
            _cache[6] || (_cache[6] = createBaseVNode("h2", null, "В сундуках стражей", -1)),
            createBaseVNode("table", _hoisted_18, [
              _cache[5] || (_cache[5] = createBaseVNode("thead", null, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", null, "Сундук"),
                  createBaseVNode("th", null, "Реликвия"),
                  createBaseVNode("th", null, "Забытое имя")
                ])
              ], -1)),
              createBaseVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(chests), ([chest, relic, name]) => {
                  return openBlock(), createElementBlock("tr", { key: chest }, [
                    createBaseVNode("th", _hoisted_19, toDisplayString(chest), 1),
                    createBaseVNode("td", null, toDisplayString(relic), 1),
                    createBaseVNode("td", null, toDisplayString(name || "нет"), 1)
                  ]);
                }), 128))
              ])
            ])
          ])
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
