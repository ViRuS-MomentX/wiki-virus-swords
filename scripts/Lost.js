import { _ as _sfc_main$1 } from "./PageHead.js";
import { c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, a as openBlock } from "./vue.js";
import "./Lamps.js";
const _hoisted_1 = { class: "page" };
const _sfc_main = {
  __name: "Lost",
  setup(__props) {
    const search = () => dispatchEvent(new Event("open-search"));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, { title: "Здесь пусто" }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Такой страницы нет, или её адрес изменился. Поищите по слову или начните с главной.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("p", { class: "lost" }, [
          createBaseVNode("button", {
            type: "button",
            class: "btn lit",
            onClick: search
          }, "Найти"),
          _cache[1] || (_cache[1] = createBaseVNode("a", {
            class: "btn",
            href: "./"
          }, "На главную", -1))
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
