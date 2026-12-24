import { p as places, b as bloods } from "./index.js";
import { a as openBlock, c as createElementBlock, F as Fragment, f as renderList, u as unref, b as createBaseVNode, t as toDisplayString, e as createTextVNode, i as createCommentVNode, j as normalizeClass } from "./vue.js";
const _hoisted_1 = { class: "sites" };
const _hoisted_2 = ["data-tint"];
const _hoisted_3 = ["href"];
const _hoisted_4 = ["src", "srcset"];
const _hoisted_5 = { class: "lead" };
const _hoisted_6 = { class: "mute" };
const _hoisted_7 = {
  key: 0,
  class: "sites-blood"
};
const _hoisted_8 = ["src"];
const _sfc_main = {
  __name: "Sites",
  props: { ids: Array },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("ul", _hoisted_1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.ids, (id) => {
          return openBlock(), createElementBlock("li", {
            key: id,
            "data-tint": unref(places)[id].blood || (id === "castle" ? null : "steel")
          }, [
            createBaseVNode("a", {
              href: `${unref(places)[id].kind}/${id}/`,
              class: normalizeClass({ window: unref(places)[id].inside })
            }, [
              createBaseVNode("img", {
                src: `pictures/${unref(places)[id].pic}.webp`,
                srcset: `pictures/${unref(places)[id].pic}-s.webp ${unref(places)[id].inside ? 720 : 800}w, pictures/${unref(places)[id].pic}.webp 1600w`,
                sizes: "(max-width: 1000px) 100vw, 680px",
                alt: "",
                loading: "lazy"
              }, null, 8, _hoisted_4),
              createBaseVNode("div", null, [
                createBaseVNode("h2", null, toDisplayString(unref(places)[id].name), 1),
                createBaseVNode("p", _hoisted_5, toDisplayString(unref(places)[id].short), 1),
                createBaseVNode("p", _hoisted_6, toDisplayString(unref(places)[id].at), 1),
                unref(places)[id].blood ? (openBlock(), createElementBlock("p", _hoisted_7, [
                  createBaseVNode("img", {
                    src: `banners/${unref(places)[id].blood}-mark.webp`,
                    alt: "",
                    width: "34",
                    height: "34"
                  }, null, 8, _hoisted_8),
                  createTextVNode(toDisplayString(unref(bloods)[unref(places)[id].blood].full), 1)
                ])) : createCommentVNode("", true)
              ])
            ], 10, _hoisted_3)
          ], 8, _hoisted_2);
        }), 128))
      ]);
    };
  }
};
export {
  _sfc_main as _
};
