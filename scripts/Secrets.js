import { _ as _sfc_main$1 } from "./PageHead.js";
import { c as cases } from "./secrets2.js";
import { k as item } from "./index.js";
import { c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, F as Fragment, f as renderList, u as unref, a as openBlock, t as toDisplayString } from "./vue.js";
import "./Lamps.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "riddles" };
const _hoisted_3 = ["id", "data-tint"];
const _hoisted_4 = ["src"];
const _hoisted_5 = { class: "mute" };
const _hoisted_6 = { class: "riddles-say" };
const _hoisted_7 = { class: "riddles-prize" };
const _sfc_main = {
  __name: "Secrets",
  setup(__props) {
    const TINT = { contract: "ember", dream: "sky", stars: "techno", protocol: "techno" };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Тайны",
          arts: ["lab"]
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Пять квестов, про которые сервер молчит. Ответов здесь нет: только загадки и то, кому они адресованы.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("ol", _hoisted_2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(cases), (c) => {
            return openBlock(), createElementBlock("li", {
              id: c.id,
              key: c.id,
              "data-tint": TINT[c.id] || null,
              tabindex: "-1"
            }, [
              createBaseVNode("img", {
                class: "pixel",
                src: unref(item)(c.icon).icon,
                alt: "",
                width: "128",
                height: "128",
                loading: "lazy"
              }, null, 8, _hoisted_4),
              createBaseVNode("div", null, [
                createBaseVNode("h2", null, toDisplayString(c.name), 1),
                createBaseVNode("p", _hoisted_5, toDisplayString(c.who), 1)
              ]),
              createBaseVNode("div", _hoisted_6, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(c.riddle, (l) => {
                  return openBlock(), createElementBlock("p", { key: l }, toDisplayString(l), 1);
                }), 128)),
                createBaseVNode("p", _hoisted_7, "Награда: " + toDisplayString(c.prize.replace(/^[А-ЯЁ]/, (x) => x.toLowerCase())), 1)
              ])
            ], 8, _hoisted_3);
          }), 128))
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
