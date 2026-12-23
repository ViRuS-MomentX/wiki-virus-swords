import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./T.js";
import { f as fading } from "./index.js";
import { c as createElementBlock, B as createVNode, C as withCtx, b as createBaseVNode, u as unref, F as Fragment, e as renderList, i as createTextVNode, t as toDisplayString, a as openBlock } from "./vue.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part" };
const _hoisted_3 = { class: "part" };
const _hoisted_4 = { class: "suns" };
const _hoisted_5 = {
  viewBox: "0 0 40 40",
  width: "92",
  height: "92",
  "shape-rendering": "crispEdges",
  "aria-hidden": "true"
};
const _hoisted_6 = ["id"];
const _hoisted_7 = ["fill", "stroke"];
const _hoisted_8 = ["x", "y", "width", "height", "clip-path"];
const _hoisted_9 = { class: "soft" };
const _hoisted_10 = { class: "part" };
const _hoisted_11 = { class: "tips-plain" };
const _hoisted_12 = { class: "part" };
const _sfc_main = {
  __name: "Fading",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Угасание",
          up: ["world/", "Мир"],
          pic: "garden",
          alt: "Сад погасших звёзд: великан лежит на острове в Краю"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Солнце гаснет понемногу, семнадцать игровых суток. Мир не сломается, но станет страшно.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          createVNode(_sfc_main$2, {
            as: "p",
            class: "fade-start",
            t: unref(fading).start
          }, null, 8, ["t"])
        ]),
        createBaseVNode("section", _hoisted_3, [
          _cache[2] || (_cache[2] = createBaseVNode("h2", null, "День за днём", -1)),
          createBaseVNode("ol", _hoisted_4, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(fading).stages, (s, i) => {
              return openBlock(), createElementBlock("li", {
                key: s.days
              }, [
                (openBlock(), createElementBlock("svg", _hoisted_5, [
                  createBaseVNode("defs", null, [
                    createBaseVNode("clipPath", {
                      id: `sun${i}`
                    }, [..._cache[1] || (_cache[1] = [
                      createBaseVNode("rect", {
                        x: "4",
                        y: "4",
                        width: "32",
                        height: "32"
                      }, null, -1)
                    ])], 8, _hoisted_6)
                  ]),
                  createBaseVNode("rect", {
                    x: "4",
                    y: "4",
                    width: "32",
                    height: "32",
                    fill: i > 3 ? "#0a0e28" : "#ffd763",
                    stroke: i > 2 ? "#ff8a3c" : "none",
                    "stroke-width": "2"
                  }, null, 8, _hoisted_7),
                  createBaseVNode("rect", {
                    x: [26, 16, 11, 5.5, 4][i],
                    y: [-4, -2, 2, 5.5, 4][i],
                    width: [20, 30, 32, 29, 32][i],
                    height: [20, 32, 40, 29, 32][i],
                    fill: "#0a0e28",
                    "clip-path": `url(#sun${i})`
                  }, null, 8, _hoisted_8)
                ])),
                createBaseVNode("div", null, [
                  createBaseVNode("p", _hoisted_9, "Сутки " + toDisplayString(s.days), 1),
                  createBaseVNode("h3", null, toDisplayString(s.name), 1),
                  createBaseVNode("p", null, toDisplayString(s.see), 1)
                ])
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_10, [
          _cache[3] || (_cache[3] = createBaseVNode("h2", null, "Как это закончить", -1)),
          _cache[4] || (_cache[4] = createBaseVNode("p", null, [
            createTextVNode("Дорога ведёт в "),
            createBaseVNode("a", { href: "world/garden/" }, "Сад погасших звёзд"),
            createTextVNode(".")
          ], -1)),
          createBaseVNode("ul", _hoisted_11, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(fading).end, (e) => {
              return openBlock(), createElementBlock("li", { key: e }, toDisplayString(e), 1);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_12, [
          _cache[5] || (_cache[5] = createBaseVNode("h2", null, "А если снова?", -1)),
          createBaseVNode("p", null, toDisplayString(unref(fading).second), 1)
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
