import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./Sites.js";
import { F as dungeonOrder } from "./index.js";
import { c as createElementBlock, B as createVNode, G as withCtx, u as unref, a as openBlock, b as createBaseVNode } from "./vue.js";
import "./Lamps.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _sfc_main = {
  __name: "Dungeons",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Подземелья",
          arts: ["crowd"]
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Туда ходят за сущностями, душами и коронами. Опустевшее подземелье через пять минут уходит, а потом встаёт в новом месте.", -1)
          ])]),
          _: 1
        }),
        createVNode(_sfc_main$2, { ids: unref(dungeonOrder) }, null, 8, ["ids"])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
