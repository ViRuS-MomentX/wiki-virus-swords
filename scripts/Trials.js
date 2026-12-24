import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./T.js";
import { t as trials } from "./index.js";
import { c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, F as Fragment, f as renderList, u as unref, a as openBlock, t as toDisplayString } from "./vue.js";
import "./Lamps.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part" };
const _hoisted_3 = { class: "levels" };
const _hoisted_4 = ["aria-label"];
const _hoisted_5 = { class: "levels-cost" };
const _hoisted_6 = { class: "part" };
const _hoisted_7 = { class: "notes levels-rules" };
const _hoisted_8 = { class: "part" };
const _hoisted_9 = { class: "levels-who" };
const _hoisted_10 = ["data-tint"];
const _hoisted_11 = ["href"];
const _hoisted_12 = ["src"];
const _hoisted_13 = { class: "name" };
const _hoisted_14 = { class: "mute" };
const _sfc_main = {
  __name: "Trials",
  setup(__props) {
    const guards = [["ember", "forge", "Горнило", "Незеритовая кузня"], ["sky", "seraph", "Серафим", "Небесный храм"], ["steel", "guardian", "Древний страж", "Храм джунглей"]];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Испытания",
          up: ["sanctums/", "Святилища"]
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Здесь кровь растёт. Правый клик по алтарю своего храма, кнопка «Испытания», и через пять секунд выйдет первая волна.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Три уровня", -1)),
          createBaseVNode("ol", _hoisted_3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(trials).levels, (l, i) => {
              return openBlock(), createElementBlock("li", {
                key: l.n
              }, [
                createBaseVNode("b", {
                  class: "levels-n",
                  "aria-label": `Уровень ${i + 1}`
                }, toDisplayString(l.n), 9, _hoisted_4),
                createBaseVNode("div", null, [
                  createBaseVNode("h3", null, toDisplayString(l.gives), 1),
                  createBaseVNode("p", null, toDisplayString(l.guard) + ".", 1),
                  createBaseVNode("p", null, "Шанс на реликвию: " + toDisplayString(l.chance) + ".", 1)
                ]),
                createBaseVNode("p", _hoisted_5, toDisplayString(l.price), 1)
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_6, [
          _cache[2] || (_cache[2] = createBaseVNode("h2", null, "Правила", -1)),
          createBaseVNode("ul", _hoisted_7, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(trials).rules, (r) => {
              return openBlock(), createElementBlock("li", { key: r }, [
                createVNode(_sfc_main$2, { t: r }, null, 8, ["t"])
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_8, [
          _cache[3] || (_cache[3] = createBaseVNode("h2", null, "Кто выйдет в пятой волне", -1)),
          _cache[4] || (_cache[4] = createBaseVNode("p", null, "Прочитайте про своего стража заранее. Это минута, а бой станет вдвое легче.", -1)),
          createBaseVNode("ul", _hoisted_9, [
            (openBlock(), createElementBlock(Fragment, null, renderList(guards, ([b, id, name, at]) => {
              return createBaseVNode("li", {
                key: id,
                "data-tint": b
              }, [
                createBaseVNode("a", {
                  href: `bosses/${id}/`
                }, [
                  createBaseVNode("img", {
                    src: `banners/${b}-mark.webp`,
                    alt: "",
                    width: "96",
                    height: "96",
                    loading: "lazy"
                  }, null, 8, _hoisted_12),
                  createBaseVNode("b", _hoisted_13, toDisplayString(name), 1),
                  createBaseVNode("span", _hoisted_14, toDisplayString(at), 1)
                ], 8, _hoisted_11)
              ], 8, _hoisted_10);
            }), 64))
          ])
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
