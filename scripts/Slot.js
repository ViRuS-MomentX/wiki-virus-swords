import { B as thing } from "./index.js";
import { a as openBlock, g as createBlock, G as withCtx, b as createBaseVNode, e as createTextVNode, t as toDisplayString, c as createElementBlock, i as createCommentVNode, h as resolveDynamicComponent, p as computed } from "./vue.js";
const _hoisted_1 = { class: "slot-pic" };
const _hoisted_2 = ["src"];
const _hoisted_3 = { class: "slot-name" };
const _hoisted_4 = {
  key: 0,
  class: "slot-n"
};
const _sfc_main = {
  __name: "Slot",
  props: { k: String, n: Number },
  setup(__props) {
    const props = __props;
    const t = computed(() => thing(props.k));
    return (_ctx, _cache) => {
      return openBlock(), createBlock(resolveDynamicComponent(t.value.id ? "a" : "span"), {
        class: "slot",
        href: t.value.id ? `item/${t.value.id}/` : null
      }, {
        default: withCtx(() => [
          createBaseVNode("span", _hoisted_1, [
            createBaseVNode("img", {
              class: "pixel",
              src: t.value.icon,
              alt: "",
              width: "36",
              height: "36",
              loading: "lazy"
            }, null, 8, _hoisted_2)
          ]),
          createBaseVNode("span", _hoisted_3, [
            createTextVNode(toDisplayString(t.value.name), 1),
            __props.n && __props.n > 1 ? (openBlock(), createElementBlock("b", _hoisted_4, " ×" + toDisplayString(__props.n), 1)) : createCommentVNode("", true)
          ])
        ]),
        _: 1
      }, 8, ["href"]);
    };
  }
};
export {
  _sfc_main as _
};
