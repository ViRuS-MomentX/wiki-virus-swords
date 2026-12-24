import { a as openBlock, c as createElementBlock, i as createCommentVNode, b as createBaseVNode, h as createTextVNode, t as toDisplayString, J as renderSlot, j as normalizeClass } from "./vue.js";
const _hoisted_1 = ["src", "srcset", "sizes", "alt"];
const _hoisted_2 = { class: "head-words" };
const _hoisted_3 = ["href"];
const _hoisted_4 = { class: "head-lead lead" };
const _sfc_main = {
  __name: "PageHead",
  props: { title: String, up: Array, pic: String, inside: Boolean, alt: { type: String, default: "" } },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["head", { pictured: __props.pic, inside: __props.inside }])
      }, [
        __props.pic ? (openBlock(), createElementBlock("img", {
          key: 0,
          class: "head-pic",
          src: `pictures/${__props.pic}.webp`,
          srcset: `pictures/${__props.pic}-s.webp ${__props.inside ? 720 : 800}w, pictures/${__props.pic}.webp 1600w`,
          sizes: __props.inside ? "100vw" : "(max-width: 1000px) 100vw, 860px",
          alt: __props.alt
        }, null, 8, _hoisted_1)) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_2, [
          __props.up ? (openBlock(), createElementBlock("a", {
            key: 0,
            class: "head-up",
            href: __props.up[0]
          }, [
            _cache[0] || (_cache[0] = createBaseVNode("svg", {
              viewBox: "0 0 16 16",
              width: "16",
              height: "16",
              "aria-hidden": "true",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "round",
              "stroke-linejoin": "round"
            }, [
              createBaseVNode("path", { d: "M10 3 5 8l5 5" })
            ], -1)),
            createTextVNode(toDisplayString(__props.up[1]), 1)
          ], 8, _hoisted_3)) : createCommentVNode("", true),
          createBaseVNode("h1", null, toDisplayString(__props.title), 1),
          createBaseVNode("div", _hoisted_4, [
            renderSlot(_ctx.$slots, "default")
          ])
        ])
      ], 2);
    };
  }
};
export {
  _sfc_main as _
};
