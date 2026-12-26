import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./T.js";
import { f as fading, g as garden } from "./events2.js";
import { c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, u as unref, F as Fragment, f as renderList, t as toDisplayString, a as openBlock } from "./vue.js";
import "./Lamps.js";
import "./index.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part" };
const _hoisted_3 = { class: "steps fading-needs" };
const _hoisted_4 = { class: "part" };
const _hoisted_5 = { class: "suns" };
const _hoisted_6 = {
  viewBox: "3 3 34 34",
  "aria-hidden": "true"
};
const _hoisted_7 = ["d", "fill"];
const _hoisted_8 = { class: "mute" };
const _hoisted_9 = { class: "part half" };
const _hoisted_10 = { class: "steps garden-steps" };
const _hoisted_11 = { class: "notes" };
const _hoisted_12 = { class: "part" };
const SUN = "#ffd763", FIRE = "#ff8a3c";
const _sfc_main = {
  __name: "Fading",
  setup(__props) {
    const SUNS = [
      [["M4 4H26V16H36V36H4z", SUN]],
      [["M4 4H16V30H36V36H4z", SUN]],
      [["M4 4H11V36H4z", SUN]],
      [["M3 3H37V37H3zM5 5V35H35V5z", FIRE], ["M5 5H35V35H5zM5.6 5.6V34.4H34.4V5.6z", SUN]],
      [["M3.5 3.5H36.5V36.5H3.5zM4.3 4.3V35.7H35.7V4.3z", FIRE]]
    ];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Угасание",
          up: ["events/", "События"],
          pic: "garden",
          alt: "Сад погасших звёзд: великан лежит на острове в Краю"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Солнце гаснет понемногу, семнадцать игровых суток. Мир не сломается, но станет страшно.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Отчего оно начинается", -1)),
          createVNode(_sfc_main$2, {
            as: "p",
            class: "lead",
            t: unref(fading).start
          }, null, 8, ["t"]),
          createBaseVNode("ol", _hoisted_3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(fading).needs, (n) => {
              return openBlock(), createElementBlock("li", {
                key: n.t
              }, [
                createBaseVNode("div", null, [
                  createBaseVNode("h3", null, toDisplayString(n.t), 1),
                  createVNode(_sfc_main$2, {
                    as: "p",
                    t: n.d
                  }, null, 8, ["t"])
                ])
              ]);
            }), 128))
          ]),
          createVNode(_sfc_main$2, {
            as: "p",
            t: unref(fading).then
          }, null, 8, ["t"])
        ]),
        createBaseVNode("section", _hoisted_4, [
          _cache[2] || (_cache[2] = createBaseVNode("h2", null, "День за днём", -1)),
          createBaseVNode("ol", _hoisted_5, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(fading).stages, (s, i) => {
              return openBlock(), createElementBlock("li", {
                key: s.days
              }, [
                (openBlock(), createElementBlock("svg", _hoisted_6, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(SUNS[i], ([d, c]) => {
                    return openBlock(), createElementBlock("path", {
                      key: d,
                      d,
                      fill: c,
                      "fill-rule": "evenodd"
                    }, null, 8, _hoisted_7);
                  }), 128))
                ])),
                createBaseVNode("p", _hoisted_8, "Сутки " + toDisplayString(s.days), 1),
                createBaseVNode("h3", null, toDisplayString(s.name), 1),
                createBaseVNode("p", null, toDisplayString(s.see), 1)
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_9, [
          createBaseVNode("div", null, [
            _cache[3] || (_cache[3] = createBaseVNode("h2", null, "Сад погасших звёзд", -1)),
            createBaseVNode("p", null, toDisplayString(unref(garden).find), 1),
            createBaseVNode("ol", _hoisted_10, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(garden).steps, (s) => {
                return openBlock(), createElementBlock("li", { key: s }, [
                  createBaseVNode("p", null, toDisplayString(s), 1)
                ]);
              }), 128))
            ])
          ]),
          createBaseVNode("div", null, [
            _cache[4] || (_cache[4] = createBaseVNode("h2", null, "Как это закончить", -1)),
            createBaseVNode("ul", _hoisted_11, [
              (openBlock(true), createElementBlock(Fragment, null, renderList([...unref(fading).end, ...unref(garden).notes], (e) => {
                return openBlock(), createElementBlock("li", { key: e }, toDisplayString(e), 1);
              }), 128))
            ])
          ])
        ]),
        createBaseVNode("section", _hoisted_12, [
          _cache[5] || (_cache[5] = createBaseVNode("h2", null, "Что будет потом", -1)),
          createVNode(_sfc_main$2, {
            as: "p",
            t: unref(fading).after
          }, null, 8, ["t"])
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
