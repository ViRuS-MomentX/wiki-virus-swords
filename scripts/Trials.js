import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./T.js";
import { t as trials } from "./index.js";
import { c as createElementBlock, B as createVNode, C as withCtx, b as createBaseVNode, F as Fragment, e as renderList, u as unref, i as createTextVNode, a as openBlock, t as toDisplayString } from "./vue.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part" };
const _hoisted_3 = { class: "levels" };
const _hoisted_4 = { class: "levels-n" };
const _hoisted_5 = { class: "part" };
const _hoisted_6 = { class: "tips-plain" };
const _sfc_main = {
  __name: "Trials",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Испытания",
          up: ["world/", "Мир"]
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Здесь кровь растёт. Правый клик по алтарю своего храма, кнопка «Испытания», и через пять секунд выйдет первая волна.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Три уровня", -1)),
          createBaseVNode("ol", _hoisted_3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(trials).levels, (l) => {
              return openBlock(), createElementBlock("li", {
                key: l.n
              }, [
                createBaseVNode("b", _hoisted_4, toDisplayString(l.n), 1),
                createBaseVNode("div", null, [
                  createBaseVNode("h3", null, toDisplayString(l.gives), 1),
                  createBaseVNode("p", null, toDisplayString(l.price) + ". " + toDisplayString(l.guard) + ". Реликвия: " + toDisplayString(l.chance) + ".", 1)
                ])
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_5, [
          _cache[2] || (_cache[2] = createBaseVNode("h2", null, "Правила", -1)),
          createBaseVNode("ul", _hoisted_6, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(trials).rules, (r) => {
              return openBlock(), createElementBlock("li", { key: r }, [
                createVNode(_sfc_main$2, { t: r }, null, 8, ["t"])
              ]);
            }), 128))
          ])
        ]),
        _cache[3] || (_cache[3] = createBaseVNode("section", { class: "part" }, [
          createBaseVNode("h2", null, "Кто выйдет в пятой волне"),
          createBaseVNode("p", null, [
            createBaseVNode("a", { href: "bosses/forge/" }, "Горнило"),
            createTextVNode(" в кузне, "),
            createBaseVNode("a", { href: "bosses/seraph/" }, "Серафим"),
            createTextVNode(" в Небесном храме, "),
            createBaseVNode("a", { href: "bosses/guardian/" }, "Древний страж"),
            createTextVNode(" в джунглях. Прочитайте про своего заранее: это минута, а бой станет вдвое легче.")
          ])
        ], -1))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
