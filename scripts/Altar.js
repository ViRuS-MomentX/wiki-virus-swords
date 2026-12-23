import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./Slot.js";
import { p as places, B as thing, C as called, u as item } from "./index.js";
import { c as codex } from "./codex.js";
import { c as createElementBlock, B as createVNode, C as withCtx, b as createBaseVNode, F as Fragment, e as renderList, i as createTextVNode, t as toDisplayString, u as unref, j as createCommentVNode, p as computed, k as ref, a as openBlock } from "./vue.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = {
  class: "rack-tabs",
  role: "group",
  "aria-label": "Чей алтарь"
};
const _hoisted_3 = ["aria-pressed", "onClick"];
const _hoisted_4 = ["href"];
const _hoisted_5 = { class: "deals" };
const _hoisted_6 = ["href"];
const _hoisted_7 = ["src"];
const _hoisted_8 = { key: 0 };
const _hoisted_9 = { class: "price wide" };
const _hoisted_10 = { key: 0 };
const _hoisted_11 = {
  key: 0,
  class: "part"
};
const _sfc_main = {
  __name: "Altar",
  setup(__props) {
    const order = ["Незеритовая кузня", "Небесный храм", "Тёмный храм", "Храм джунглей", "Древняя фабрика"];
    const at = ref(order[0]);
    const list = computed(() => codex.altar.filter((a) => a.at === at.value && !a.result.startsWith("tarot_")));
    const id = computed(() => Object.keys(places).find((k) => places[k].name === at.value));
    const groups = computed(() => [["Клинки", list.value.filter((a) => {
      var _a;
      return ((_a = item(a.result)) == null ? void 0 : _a.kind) === "weapon";
    })], ["Вещи и доспехи", list.value.filter((a) => {
      var _a;
      return ((_a = item(a.result)) == null ? void 0 : _a.kind) !== "weapon";
    })]].filter((g) => g[1].length));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Алтарь",
          up: ["forge/", "Кузница"]
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "В каждом храме стоит алтарь. Правый клик — и можно выковать новое или вырастить один клинок в другой. Сначала перебейте стражу храма: без этого алтарь закрыт.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_2, [
          (openBlock(), createElementBlock(Fragment, null, renderList(order, (o) => {
            return createBaseVNode("button", {
              key: o,
              type: "button",
              class: "pick",
              "aria-pressed": at.value === o,
              onClick: ($event) => at.value = o
            }, toDisplayString(o), 9, _hoisted_3);
          }), 64))
        ]),
        createBaseVNode("p", null, [
          createTextVNode(toDisplayString(unref(places)[id.value].short) + " ", 1),
          createBaseVNode("a", {
            href: `world/${id.value}/`
          }, "Как туда попасть", 8, _hoisted_4)
        ]),
        (openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, ([name, rows]) => {
          return openBlock(), createElementBlock("section", {
            key: name,
            class: "part"
          }, [
            createBaseVNode("h2", null, toDisplayString(name), 1),
            createBaseVNode("ul", _hoisted_5, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(rows, (a, i) => {
                return openBlock(), createElementBlock("li", {
                  key: a.result + i
                }, [
                  createBaseVNode("a", {
                    class: "deal-out",
                    href: `item/${a.result}/`
                  }, [
                    createBaseVNode("img", {
                      class: "pixel",
                      src: unref(thing)(a.result).icon,
                      alt: "",
                      width: "64",
                      height: "64",
                      loading: "lazy"
                    }, null, 8, _hoisted_7),
                    createBaseVNode("b", null, toDisplayString(unref(thing)(a.result).name), 1),
                    a.blood ? (openBlock(), createElementBlock("span", _hoisted_8, [
                      createTextVNode(toDisplayString(unref(called)(a.blood)), 1),
                      a.form > 1 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        createTextVNode(", " + toDisplayString(a.form) + "-я форма", 1)
                      ], 64)) : createCommentVNode("", true)
                    ])) : createCommentVNode("", true)
                  ], 8, _hoisted_6),
                  createBaseVNode("ul", _hoisted_9, [
                    a.from ? (openBlock(), createElementBlock("li", _hoisted_10, [
                      createVNode(_sfc_main$2, {
                        k: a.from
                      }, null, 8, ["k"])
                    ])) : createCommentVNode("", true),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(a.costs, (c) => {
                      return openBlock(), createElementBlock("li", {
                        key: c.key
                      }, [
                        createVNode(_sfc_main$2, {
                          k: c.key,
                          n: c.n
                        }, null, 8, ["k", "n"])
                      ]);
                    }), 128))
                  ])
                ]);
              }), 128))
            ])
          ]);
        }), 128)),
        at.value.endsWith("храм") ? (openBlock(), createElementBlock("p", _hoisted_11, [..._cache[1] || (_cache[1] = [
          createTextVNode("Здесь же куют ", -1),
          createBaseVNode("a", { href: "forge/tarot/" }, "карты таро", -1),
          createTextVNode(".", -1)
        ])])) : createCommentVNode("", true)
      ]);
    };
  }
};
export {
  _sfc_main as default
};
