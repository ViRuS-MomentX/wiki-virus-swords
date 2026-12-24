import { _ as _sfc_main$1 } from "./Lamps.js";
import { _ as _sfc_main$2 } from "./T.js";
import { e as entry, r as rules, d as dreams, f as faces, a as diary } from "./dreams2.js";
import { c as createElementBlock, b as createBaseVNode, B as createVNode, F as Fragment, e as renderList, u as unref, a as openBlock, t as toDisplayString } from "./vue.js";
import "./index.js";
import "./codex.js";
const _hoisted_1 = { class: "wall dreamer" };
const _hoisted_2 = { class: "page" };
const _hoisted_3 = { class: "part half" };
const _hoisted_4 = { class: "steps" };
const _hoisted_5 = { class: "notes" };
const _hoisted_6 = { class: "dream-need" };
const _hoisted_7 = { class: "chapters" };
const _hoisted_8 = { class: "mute" };
const _hoisted_9 = { class: "notes" };
const _hoisted_10 = { class: "part" };
const _hoisted_11 = { class: "rows" };
const _hoisted_12 = { class: "part" };
const _hoisted_13 = { class: "notes" };
const _sfc_main = {
  __name: "Dreams",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createBaseVNode("div", _hoisted_1, [
          createVNode(_sfc_main$1, {
            art: "dream",
            y: 0.22,
            alt: "Над маковым полем склонился великан из звёздной ночи с закрытыми глазами"
          }),
          _cache[0] || (_cache[0] = createBaseVNode("div", { class: "wall-words" }, [
            createBaseVNode("h1", null, "Сны Морфея")
          ], -1))
        ]),
        createBaseVNode("div", _hoisted_2, [
          _cache[7] || (_cache[7] = createBaseVNode("p", { class: "lead dream-lead" }, "Два сна ведут ночную кровь к четвёртой и пятой форме. Здесь сказано, что делать. Что вы там увидите — увидите сами.", -1)),
          createBaseVNode("section", _hoisted_3, [
            createBaseVNode("div", null, [
              _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Как уснуть", -1)),
              createBaseVNode("ol", _hoisted_4, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(entry), (e) => {
                  return openBlock(), createElementBlock("li", { key: e }, [
                    createVNode(_sfc_main$2, {
                      as: "p",
                      t: e
                    }, null, 8, ["t"])
                  ]);
                }), 128))
              ])
            ]),
            createBaseVNode("div", null, [
              _cache[2] || (_cache[2] = createBaseVNode("h2", null, "Правила сна", -1)),
              createBaseVNode("ul", _hoisted_5, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(rules), (r) => {
                  return openBlock(), createElementBlock("li", { key: r }, toDisplayString(r), 1);
                }), 128))
              ])
            ])
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(dreams), (d) => {
            return openBlock(), createElementBlock("section", {
              key: d.name,
              class: "part"
            }, [
              createBaseVNode("h2", null, toDisplayString(d.name), 1),
              createBaseVNode("dl", _hoisted_6, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(d.needs, ([k, v]) => {
                  return openBlock(), createElementBlock("div", { key: k }, [
                    createBaseVNode("dt", null, toDisplayString(k), 1),
                    createVNode(_sfc_main$2, {
                      as: "dd",
                      t: v
                    }, null, 8, ["t"])
                  ]);
                }), 128)),
                createBaseVNode("div", null, [
                  _cache[3] || (_cache[3] = createBaseVNode("dt", null, "Что даёт", -1)),
                  createBaseVNode("dd", null, toDisplayString(d.gives.toLowerCase()), 1)
                ])
              ]),
              createBaseVNode("ol", _hoisted_7, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(d.chapters, (c) => {
                  return openBlock(), createElementBlock("li", {
                    key: c.name
                  }, [
                    createBaseVNode("div", null, [
                      createBaseVNode("h3", null, toDisplayString(c.name), 1),
                      createBaseVNode("p", _hoisted_8, toDisplayString(c.d), 1)
                    ]),
                    createBaseVNode("ul", _hoisted_9, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(c.do, (s) => {
                        return openBlock(), createElementBlock("li", { key: s }, [
                          createVNode(_sfc_main$2, { t: s }, null, 8, ["t"])
                        ]);
                      }), 128))
                    ])
                  ]);
                }), 128))
              ])
            ]);
          }), 128)),
          createBaseVNode("section", _hoisted_10, [
            _cache[4] || (_cache[4] = createBaseVNode("h2", null, "Семь лиц Морфея", -1)),
            _cache[5] || (_cache[5] = createBaseVNode("p", null, "В последней главе он меняет лица. Каждое просит чего-то своего.", -1)),
            createBaseVNode("dl", _hoisted_11, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(faces), ([k, v]) => {
                return openBlock(), createElementBlock("div", { key: k }, [
                  createBaseVNode("dt", null, toDisplayString(k), 1),
                  createBaseVNode("dd", null, toDisplayString(v), 1)
                ]);
              }), 128))
            ])
          ]),
          createBaseVNode("section", _hoisted_12, [
            _cache[6] || (_cache[6] = createBaseVNode("h2", null, "Дневник снов", -1)),
            createBaseVNode("ul", _hoisted_13, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(diary), (t) => {
                return openBlock(), createElementBlock("li", { key: t }, [
                  createVNode(_sfc_main$2, { t }, null, 8, ["t"])
                ]);
              }), 128))
            ])
          ])
        ])
      ], 64);
    };
  }
};
export {
  _sfc_main as default
};
