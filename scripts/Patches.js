import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./Star.js";
import { c as createElementBlock, B as createVNode, C as withCtx, b as createBaseVNode, a as openBlock } from "./vue.js";
import "./stars.js";
import "./index.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "nothing" };
const _sfc_main = {
  __name: "Patches",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, { title: "Патчи" }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Здесь будет история обновлений. Пока записей нет.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("p", _hoisted_2, [
          createVNode(_sfc_main$2, { id: "patches" })
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
