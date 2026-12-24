import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./T.js";
import { r as raid } from "./events2.js";
import { c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, F as Fragment, f as renderList, u as unref, a as openBlock, t as toDisplayString, e as createTextVNode } from "./vue.js";
import "./Lamps.js";
import "./index.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part" };
const _hoisted_3 = { class: "steps" };
const _hoisted_4 = { class: "part" };
const _hoisted_5 = { class: "fold" };
const _hoisted_6 = { scope: "row" };
const _hoisted_7 = { "data-l": "Здоровье" };
const _hoisted_8 = { "data-l": "Вы видите" };
const _hoisted_9 = { "data-l": "Вы делаете" };
const _hoisted_10 = { class: "part" };
const _hoisted_11 = { class: "fold" };
const _hoisted_12 = { scope: "row" };
const _hoisted_13 = { "data-l": "Кто придёт" };
const _hoisted_14 = { "data-l": "Мешочков каждому" };
const _hoisted_15 = { class: "part" };
const _hoisted_16 = { class: "rows" };
const _sfc_main = {
  __name: "Raid",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Рейд пиглинов",
          up: ["events/", "События"]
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
          _cache[3] || (_cache[3] = createBaseVNode("h2", null, "Капитаны", -1)),
          createBaseVNode("table", _hoisted_5, [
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
                  createBaseVNode("th", _hoisted_6, toDisplayString(c.name), 1),
                  createBaseVNode("td", _hoisted_7, toDisplayString(c.hp), 1),
                  createBaseVNode("td", _hoisted_8, toDisplayString(c.see), 1),
                  createBaseVNode("td", _hoisted_9, toDisplayString(c.act), 1)
                ]);
              }), 128))
            ])
          ])
        ]),
        createBaseVNode("section", _hoisted_10, [
          _cache[6] || (_cache[6] = createBaseVNode("h2", null, "Размер рейда", -1)),
          createBaseVNode("table", _hoisted_11, [
            _cache[5] || (_cache[5] = createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                createBaseVNode("th", null, "Уровень"),
                createBaseVNode("th", null, "Кто придёт"),
                createBaseVNode("th", null, "Мешочков каждому")
              ])
            ], -1)),
            createBaseVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(raid).levels, ([n, who, bags]) => {
                return openBlock(), createElementBlock("tr", { key: n }, [
                  createBaseVNode("th", _hoisted_12, [
                    createTextVNode(toDisplayString(n), 1),
                    _cache[4] || (_cache[4] = createBaseVNode("span", { class: "site-level" }, " уровень", -1))
                  ]),
                  createBaseVNode("td", _hoisted_13, toDisplayString(who), 1),
                  createBaseVNode("td", _hoisted_14, toDisplayString(bags), 1)
                ]);
              }), 128))
            ])
          ])
        ]),
        createBaseVNode("section", _hoisted_15, [
          _cache[7] || (_cache[7] = createBaseVNode("h2", null, "Что ещё важно", -1)),
          createBaseVNode("dl", _hoisted_16, [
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
