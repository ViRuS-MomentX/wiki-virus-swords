import { a as openBlock, c as createElementBlock, b as createBaseVNode, t as toDisplayString, j as createCommentVNode, I as renderSlot, f as normalizeClass } from "./vue.js";
const _hoisted_1 = { class: "head-cloth" };
const _hoisted_2 = ["href"];
const _hoisted_3 = { class: "head-lead" };
const _hoisted_4 = {
  key: 0,
  class: "head-pic"
};
const _hoisted_5 = ["src", "srcset", "alt"];
const _sfc_main = {
  __name: "PageHead",
  props: { title: String, up: Array, pic: String, alt: { type: String, default: "" } },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["head", { pictured: __props.pic }])
      }, [
        createBaseVNode("div", _hoisted_1, [
          __props.up ? (openBlock(), createElementBlock("a", {
            key: 0,
            class: "head-up",
            href: __props.up[0]
          }, toDisplayString(__props.up[1]), 9, _hoisted_2)) : createCommentVNode("", true),
          createBaseVNode("h1", null, toDisplayString(__props.title), 1),
          createBaseVNode("div", _hoisted_3, [
            renderSlot(_ctx.$slots, "default")
          ])
        ]),
        __props.pic ? (openBlock(), createElementBlock("div", _hoisted_4, [
          createBaseVNode("img", {
            src: `pictures/${__props.pic}.webp`,
            srcset: `pictures/${__props.pic}-s.webp 720w, pictures/${__props.pic}.webp 1600w`,
            sizes: "(max-width: 900px) 100vw, 640px",
            alt: __props.alt,
            width: "1600",
            height: "900"
          }, null, 8, _hoisted_5)
        ])) : createCommentVNode("", true)
      ], 2);
    };
  }
};
export {
  _sfc_main as _
};
