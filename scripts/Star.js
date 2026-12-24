import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./T.js";
import { s as star } from "./events2.js";
import { k as item } from "./index.js";
import { c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, u as unref, t as toDisplayString, F as Fragment, f as renderList, e as createTextVNode, a as openBlock } from "./vue.js";
import "./Lamps.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part star-who" };
const _hoisted_3 = ["src"];
const _hoisted_4 = { class: "lead" };
const _hoisted_5 = { class: "part" };
const _hoisted_6 = { class: "steps" };
const _hoisted_7 = { class: "part" };
const _hoisted_8 = { class: "notes" };
const _sfc_main = {
  __name: "Star",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Падение чёрной звезды",
          up: ["events/", "События"]
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Дорога небесной крови к четвёртой форме. Днём здесь свет, ночью — звёзды, и одна из них чёрная.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          createBaseVNode("img", {
            class: "pixel",
            src: unref(item)("black_feather").icon,
            alt: "Чёрное перо",
            width: "160",
            height: "160"
          }, null, 8, _hoisted_3),
          createBaseVNode("div", null, [
            _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Кто её зовёт", -1)),
            createBaseVNode("p", _hoisted_4, toDisplayString(unref(star).who), 1)
          ])
        ]),
        createBaseVNode("section", _hoisted_5, [
          _cache[2] || (_cache[2] = createBaseVNode("h2", null, "Что делать", -1)),
          createBaseVNode("ol", _hoisted_6, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(star).steps, (s) => {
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
        createBaseVNode("section", _hoisted_7, [
          _cache[3] || (_cache[3] = createBaseVNode("h2", null, "Про перо", -1)),
          createBaseVNode("ul", _hoisted_8, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(star).notes, (n) => {
              return openBlock(), createElementBlock("li", { key: n }, [
                createVNode(_sfc_main$2, { t: n }, null, 8, ["t"])
              ]);
            }), 128))
          ])
        ]),
        _cache[4] || (_cache[4] = createBaseVNode("p", { class: "part" }, [
          createTextVNode("Весь путь по шагам — на странице "),
          createBaseVNode("a", { href: "blood/sky/#path" }, "Небесной крови"),
          createTextVNode(".")
        ], -1))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
