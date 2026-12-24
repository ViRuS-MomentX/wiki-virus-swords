import { j as item } from "./index.js";
import { a as openBlock, c as createElementBlock, F as Fragment, e as renderList, b as createBaseVNode, u as unref, t as toDisplayString, i as createCommentVNode, H as normalizeStyle } from "./vue.js";
const _hoisted_1 = ["href"];
const _hoisted_2 = ["src", "width", "height"];
const _hoisted_3 = {
  key: 0,
  class: "mute"
};
const _sfc_main = {
  __name: "Blades",
  props: { ids: Array, size: { type: Number, default: 80 }, form: Boolean },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("ul", {
        class: "blades",
        style: normalizeStyle({ "--size": __props.size + "px" })
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.ids, (id) => {
          return openBlock(), createElementBlock("li", { key: id }, [
            createBaseVNode("a", {
              href: `item/${id}/`
            }, [
              createBaseVNode("img", {
                class: "pixel",
                src: unref(item)(id).icon,
                alt: "",
                width: __props.size,
                height: __props.size,
                loading: "lazy"
              }, null, 8, _hoisted_2),
              createBaseVNode("b", null, toDisplayString(unref(item)(id).name), 1),
              __props.form && unref(item)(id).form > 1 ? (openBlock(), createElementBlock("span", _hoisted_3, "с " + toDisplayString(unref(item)(id).form) + "-й формы", 1)) : createCommentVNode("", true)
            ], 8, _hoisted_1)
          ]);
        }), 128))
      ], 4);
    };
  }
};
export {
  _sfc_main as _
};
