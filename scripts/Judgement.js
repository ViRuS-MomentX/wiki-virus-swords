import { _ as _sfc_main$1 } from "./PageHead.js";
import { j as judgement } from "./events2.js";
import { c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, F as Fragment, f as renderList, u as unref, e as createTextVNode, a as openBlock, t as toDisplayString } from "./vue.js";
import "./Lamps.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part" };
const _hoisted_3 = { class: "steps" };
const _hoisted_4 = { class: "part half" };
const _hoisted_5 = { class: "notes" };
const _hoisted_6 = { class: "notes" };
const _sfc_main = {
  __name: "Judgement",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Суд Трибунала",
          up: ["events/", "События"],
          pic: "court",
          alt: "Площадь Небесного Трибунала"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Небо судит редко, но всех сразу. Как начинается суд — ???.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Если суд начался", -1)),
          createBaseVNode("ol", _hoisted_3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(judgement).steps, (s) => {
              return openBlock(), createElementBlock("li", { key: s }, [
                createBaseVNode("p", null, toDisplayString(s), 1)
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_4, [
          createBaseVNode("div", null, [
            _cache[2] || (_cache[2] = createBaseVNode("h2", null, "Осторожно", -1)),
            createBaseVNode("ul", _hoisted_5, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(judgement).bad, (s) => {
                return openBlock(), createElementBlock("li", { key: s }, toDisplayString(s), 1);
              }), 128))
            ])
          ]),
          createBaseVNode("div", null, [
            _cache[3] || (_cache[3] = createBaseVNode("h2", null, "Полезно знать", -1)),
            createBaseVNode("ul", _hoisted_6, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(judgement).good, (s) => {
                return openBlock(), createElementBlock("li", { key: s }, toDisplayString(s), 1);
              }), 128))
            ])
          ])
        ]),
        _cache[4] || (_cache[4] = createBaseVNode("p", { class: "part" }, [
          createTextVNode("Приёмы разобраны на странице "),
          createBaseVNode("a", { href: "bosses/tribunal/" }, "Небесного Трибунала"),
          createTextVNode(", а намёк на причину лежит среди "),
          createBaseVNode("a", { href: "secrets/" }, "тайн"),
          createTextVNode(".")
        ], -1))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
