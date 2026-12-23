import { O as ORDER, b as bloods } from "./index.js";
import { a as openBlock, c as createElementBlock, F as Fragment, e as renderList, b as createBaseVNode, t as toDisplayString, u as unref } from "./vue.js";
const _hoisted_1 = { class: "hall" };
const _hoisted_2 = { class: "hall-title" };
const _hoisted_3 = { class: "hall-rod" };
const _hoisted_4 = ["href", "data-field"];
const _hoisted_5 = ["src"];
const _sfc_main = {
  __name: "Banners",
  setup(__props) {
    const groups = [
      { title: "Выбирают при входе", ids: ORDER.filter((id) => bloods[id].start) },
      { title: "Получают в игре", ids: ORDER.filter((id) => !bloods[id].start) }
    ];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        (openBlock(), createElementBlock(Fragment, null, renderList(groups, (g) => {
          return createBaseVNode("section", {
            key: g.title,
            class: "hall-side"
          }, [
            createBaseVNode("h3", _hoisted_2, toDisplayString(g.title), 1),
            createBaseVNode("div", _hoisted_3, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(g.ids, (id) => {
                return openBlock(), createElementBlock("a", {
                  key: id,
                  href: `blood/${id}/`,
                  class: "banner",
                  "data-field": `blood-${id}`
                }, [
                  createBaseVNode("img", {
                    class: "pixel",
                    src: `images/crests/${id}.png`,
                    alt: "",
                    width: "96",
                    height: "96"
                  }, null, 8, _hoisted_5),
                  createBaseVNode("b", null, toDisplayString(unref(bloods)[id].name), 1),
                  createBaseVNode("span", null, toDisplayString(unref(bloods)[id].short), 1)
                ], 8, _hoisted_4);
              }), 128))
            ])
          ]);
        }), 64))
      ]);
    };
  }
};
export {
  _sfc_main as _
};
