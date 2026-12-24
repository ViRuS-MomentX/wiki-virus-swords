import { B as thing } from "./index.js";
import { a as openBlock, c as createElementBlock, F as Fragment, e as renderList, f as createBlock, G as withCtx, u as unref, i as createCommentVNode, g as resolveDynamicComponent, b as createBaseVNode, t as toDisplayString, h as createTextVNode } from "./vue.js";
const _hoisted_1 = { class: "bench" };
const _hoisted_2 = {
  key: 0,
  class: "bench-grid"
};
const _hoisted_3 = ["src", "alt"];
const _hoisted_4 = { class: "bench-list" };
const _hoisted_5 = ["href"];
const _sfc_main = {
  __name: "Grid",
  props: { recipe: Object },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        !__props.recipe.shapeless ? (openBlock(), createElementBlock("div", _hoisted_2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.recipe.grid, (k, i) => {
            return openBlock(), createBlock(resolveDynamicComponent(k && unref(thing)(k).id ? "a" : "span"), {
              key: i,
              class: "bench-cell",
              href: k && unref(thing)(k).id ? `item/${k}/` : null,
              title: k ? unref(thing)(k).name : null
            }, {
              default: withCtx(() => [
                k ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  class: "pixel",
                  src: unref(thing)(k).icon,
                  alt: unref(thing)(k).name,
                  width: "38",
                  height: "38"
                }, null, 8, _hoisted_3)) : createCommentVNode("", true)
              ]),
              _: 2
            }, 1032, ["href", "title"]);
          }), 128))
        ])) : createCommentVNode("", true),
        createBaseVNode("ul", _hoisted_4, [
          (openBlock(true), createElementBlock(Fragment, null, renderList([...new Set(__props.recipe.grid.filter(Boolean))], (k) => {
            return openBlock(), createElementBlock("li", { key: k }, [
              createBaseVNode("b", null, toDisplayString(__props.recipe.grid.filter((x) => x === k).length), 1),
              _cache[0] || (_cache[0] = createTextVNode()),
              unref(thing)(k).id ? (openBlock(), createElementBlock("a", {
                key: 0,
                href: `item/${k}/`
              }, toDisplayString(unref(thing)(k).name), 9, _hoisted_5)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createTextVNode(toDisplayString(unref(thing)(k).name), 1)
              ], 64))
            ]);
          }), 128))
        ])
      ]);
    };
  }
};
export {
  _sfc_main as _
};
