import { _ as _sfc_main$1 } from "./PageHead.js";
import { c as createElementBlock, B as createVNode, G as withCtx, a as openBlock, b as createBaseVNode } from "./vue.js";
import "./Lamps.js";
const _hoisted_1 = { class: "page" };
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
        })
      ]);
    };
  }
};
export {
  _sfc_main as default
};
