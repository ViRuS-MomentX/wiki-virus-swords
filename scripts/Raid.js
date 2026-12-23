import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./T.js";
import { r as raid } from "./index.js";
import { c as createElementBlock, B as createVNode, C as withCtx, b as createBaseVNode, F as Fragment, e as renderList, u as unref, a as openBlock, t as toDisplayString } from "./vue.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part" };
const _hoisted_3 = { class: "steps" };
const _hoisted_4 = { class: "part" };
const _hoisted_5 = { class: "scroll" };
const _hoisted_6 = { class: "traits" };
const _hoisted_7 = { scope: "row" };
const _hoisted_8 = { "data-l": "Здоровье" };
const _hoisted_9 = { "data-l": "Вы видите" };
const _hoisted_10 = { "data-l": "Вы делаете" };
const _hoisted_11 = { class: "part" };
const _hoisted_12 = { scope: "row" };
const _hoisted_13 = { class: "part" };
const _hoisted_14 = { class: "dict" };
const _sfc_main = {
  __name: "Raid",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Рейд пиглинов",
          up: ["world/", "Мир"]
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Пиглины приходят к вам домой. Пять игровых суток на подготовку, потом штурм. Отобьётесь — получите Огненные мешочки.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Как это идёт", -1)),
          createBaseVNode("ol", _hoisted_3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(raid).steps, (s) => {
              return openBlock(), createElementBlock("li", {
                key: s.t
              }, [
                createBaseVNode("div", null, [
                  createBaseVNode("h3", null, toDisplayString(s.t), 1),
                  createVNode(_sfc_main$2, {
                    as: "p",
                    t: s.d
                  }, null, 8, ["t"])
                ])
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_4, [
          _cache[3] || (_cache[3] = createBaseVNode("h2", null, "Капитаны: что видите и что делать", -1)),
          createBaseVNode("div", _hoisted_5, [
            createBaseVNode("table", _hoisted_6, [
              _cache[2] || (_cache[2] = createBaseVNode("thead", null, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", null, "Кто"),
                  createBaseVNode("th", null, "Здоровье"),
                  createBaseVNode("th", null, "Вы видите"),
                  createBaseVNode("th", null, "Вы делаете")
                ])
              ], -1)),
              createBaseVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(raid).captains, (c) => {
                  return openBlock(), createElementBlock("tr", {
                    key: c.name
                  }, [
                    createBaseVNode("th", _hoisted_7, toDisplayString(c.name), 1),
                    createBaseVNode("td", _hoisted_8, toDisplayString(c.hp), 1),
                    createBaseVNode("td", _hoisted_9, toDisplayString(c.see), 1),
                    createBaseVNode("td", _hoisted_10, toDisplayString(c.act), 1)
                  ]);
                }), 128))
              ])
            ])
          ])
        ]),
        createBaseVNode("section", _hoisted_11, [
          _cache[5] || (_cache[5] = createBaseVNode("h2", null, "Размер рейда", -1)),
          createBaseVNode("table", null, [
            _cache[4] || (_cache[4] = createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                createBaseVNode("th", null, "Уровень"),
                createBaseVNode("th", null, "Кто придёт"),
                createBaseVNode("th", null, "Мешочков каждому")
              ])
            ], -1)),
            createBaseVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(raid).levels, ([n, who, bags]) => {
                return openBlock(), createElementBlock("tr", { key: n }, [
                  createBaseVNode("th", _hoisted_12, toDisplayString(n), 1),
                  createBaseVNode("td", null, toDisplayString(who), 1),
                  createBaseVNode("td", null, toDisplayString(bags), 1)
                ]);
              }), 128))
            ])
          ])
        ]),
        createBaseVNode("section", _hoisted_13, [
          _cache[6] || (_cache[6] = createBaseVNode("h2", null, "Что ещё важно", -1)),
          createBaseVNode("dl", _hoisted_14, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(raid).facts, ([k, v]) => {
              return openBlock(), createElementBlock("div", { key: k }, [
                createBaseVNode("dt", null, toDisplayString(k), 1),
                createVNode(_sfc_main$2, {
                  as: "dd",
                  t: v
                }, null, 8, ["t"])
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
