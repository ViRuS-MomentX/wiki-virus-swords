import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./Grid.js";
import { B as thing } from "./index.js";
import { c as codex } from "./codex.js";
import { c as createElementBlock, B as createVNode, C as withCtx, F as Fragment, e as renderList, u as unref, a as openBlock, b as createBaseVNode, i as createTextVNode, t as toDisplayString, j as createCommentVNode } from "./vue.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "crafts" };
const _hoisted_3 = ["src"];
const _hoisted_4 = ["href"];
const _hoisted_5 = {
  key: 0,
  class: "soft"
};
const _hoisted_6 = { key: 1 };
const _hoisted_7 = ["href"];
const _sfc_main = {
  __name: "Bench",
  setup(__props) {
    const guides = codex.recipes.filter((r) => r.result.startsWith("g:")), rest = codex.recipes.filter((r) => !r.result.startsWith("g:"));
    const to = { forge: "world/forge/", temple: "world/temple/", jungle: "world/jungle/" };
    const where = (k) => {
      var _a;
      return (_a = Object.entries(to).find(([p]) => k.includes(p))) == null ? void 0 : _a[1];
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Верстак",
          up: ["forge/", "Кузница"]
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, [
              createTextVNode("Это собирают на обычном верстаке. Всё, что можно сделать прямо сейчас из вашего инвентаря, покажет команда "),
              createBaseVNode("code", null, "/crafts"),
              createTextVNode(".")
            ], -1)
          ])]),
          _: 1
        }),
        (openBlock(true), createElementBlock(Fragment, null, renderList([["Компасы храмов", unref(guides)], ["Остальное", unref(rest)]], ([name, list]) => {
          return openBlock(), createElementBlock("section", {
            key: name,
            class: "part"
          }, [
            createBaseVNode("h2", null, toDisplayString(name), 1),
            createBaseVNode("ul", _hoisted_2, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(list, (r) => {
                return openBlock(), createElementBlock("li", {
                  key: r.result,
                  class: "deep"
                }, [
                  createBaseVNode("h3", null, [
                    createBaseVNode("img", {
                      class: "pixel",
                      src: unref(thing)(r.result).icon,
                      alt: "",
                      width: "40",
                      height: "40"
                    }, null, 8, _hoisted_3),
                    unref(thing)(r.result).id ? (openBlock(), createElementBlock("a", {
                      key: 0,
                      href: `item/${r.result}/`
                    }, toDisplayString(unref(thing)(r.result).name), 9, _hoisted_4)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createTextVNode(toDisplayString(unref(thing)(r.result).name), 1)
                    ], 64))
                  ]),
                  createVNode(_sfc_main$2, { recipe: r }, null, 8, ["recipe"]),
                  r.shapeless ? (openBlock(), createElementBlock("p", _hoisted_5, "Сложите в любом порядке.")) : createCommentVNode("", true),
                  where(r.result) ? (openBlock(), createElementBlock("p", _hoisted_6, [
                    createBaseVNode("a", {
                      href: where(r.result)
                    }, "Куда он ведёт", 8, _hoisted_7)
                  ])) : createCommentVNode("", true)
                ]);
              }), 128))
            ])
          ]);
        }), 128))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
