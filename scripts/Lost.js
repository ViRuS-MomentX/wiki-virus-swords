import { _ as _sfc_main$1 } from "./Star.js";
import { c as createElementBlock, b as createBaseVNode, B as createVNode, i as createTextVNode, a as openBlock } from "./vue.js";
import "./stars.js";
import "./index.js";
import "./codex.js";
const _hoisted_1 = { class: "page alone" };
const _sfc_main = {
  __name: "Lost",
  setup(__props) {
    const search = () => dispatchEvent(new Event("open-search"));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[2] || (_cache[2] = createBaseVNode("h1", null, "Здесь ничего нет", -1)),
        _cache[3] || (_cache[3] = createBaseVNode("p", { class: "voice" }, "Почти ничего.", -1)),
        createVNode(_sfc_main$1, { id: "lost" }),
        _cache[4] || (_cache[4] = createBaseVNode("p", null, "Такой страницы не существует, или её адрес изменился. Поищите по слову или начните сначала.", -1)),
        createBaseVNode("p", null, [
          createBaseVNode("button", {
            type: "button",
            class: "tag",
            onClick: search
          }, "Найти"),
          _cache[0] || (_cache[0] = createTextVNode()),
          _cache[1] || (_cache[1] = createBaseVNode("a", {
            class: "tag quiet",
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
