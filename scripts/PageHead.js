import { a as arts, _ as _sfc_main$1 } from "./Lamps.js";
import { o as onMounted, v as onBeforeUnmount, a as openBlock, c as createElementBlock, j as normalizeClass, u as unref, B as createVNode, F as Fragment, f as renderList, i as createCommentVNode, b as createBaseVNode, e as createTextVNode, t as toDisplayString, I as renderSlot, k as ref } from "./vue.js";
const _hoisted_1 = {
  key: 0,
  class: "head-turn",
  role: "group",
  "aria-label": "Какой арт показать"
};
const _hoisted_2 = ["aria-pressed", "aria-label", "onClick"];
const _hoisted_3 = ["src", "srcset", "sizes", "alt"];
const _hoisted_4 = { class: "head-words" };
const _hoisted_5 = ["href"];
const _hoisted_6 = { class: "head-lead lead" };
const _sfc_main = {
  __name: "PageHead",
  props: { title: String, up: Array, pic: String, inside: Boolean, alt: { type: String, default: "" }, arts: Array },
  setup(__props) {
    const props = __props;
    const now = ref(0), wall = ref(null);
    let timer;
    const pick = (n) => {
      clearInterval(timer);
      now.value = n;
    };
    onMounted(() => {
      var _a;
      if (!(((_a = props.arts) == null ? void 0 : _a.length) > 1) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      timer = setInterval(() => {
        if (!document.hidden && wall.value.getBoundingClientRect().bottom > 120) now.value = (now.value + 1) % props.arts.length;
      }, 9e3);
    });
    onBeforeUnmount(() => clearInterval(timer));
    return (_ctx, _cache) => {
      var _a;
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["head", { pictured: __props.pic, inside: __props.inside, lit: __props.arts, turns: ((_a = __props.arts) == null ? void 0 : _a.length) > 1 }])
      }, [
        __props.arts ? (openBlock(), createElementBlock("div", {
          key: 0,
          ref_key: "wall",
          ref: wall,
          class: normalizeClass(["head-wall", { whole: unref(arts)[__props.arts[now.value]].whole }])
        }, [
          createVNode(_sfc_main$1, {
            art: __props.arts[now.value],
            least: unref(arts)[__props.arts[now.value]].whole ? 2.5 : 3.5
          }, null, 8, ["art", "least"]),
          __props.arts.length > 1 ? (openBlock(), createElementBlock("div", _hoisted_1, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.arts, (a, n) => {
              return openBlock(), createElementBlock("button", {
                key: a,
                type: "button",
                "aria-pressed": n === now.value,
                "aria-label": unref(arts)[a].name,
                onClick: ($event) => pick(n)
              }, null, 8, _hoisted_2);
            }), 128))
          ])) : createCommentVNode("", true)
        ], 2)) : createCommentVNode("", true),
        __props.pic ? (openBlock(), createElementBlock("img", {
          key: 1,
          class: "head-pic",
          src: `pictures/${__props.pic}.webp`,
          srcset: `pictures/${__props.pic}-s.webp ${__props.inside ? 720 : 800}w, pictures/${__props.pic}.webp 1600w`,
          sizes: __props.inside ? "100vw" : "(max-width: 1000px) 100vw, 860px",
          alt: __props.alt
        }, null, 8, _hoisted_3)) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_4, [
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
          ], 8, _hoisted_5)) : createCommentVNode("", true),
          createBaseVNode("h1", null, toDisplayString(__props.title), 1),
          createBaseVNode("div", _hoisted_6, [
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
