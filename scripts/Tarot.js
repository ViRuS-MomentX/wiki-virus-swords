import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./Slot.js";
import { k as item, E as altarOf } from "./index.js";
import { c as tarot } from "./growth2.js";
import { c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, F as Fragment, f as renderList, u as unref, t as toDisplayString, e as createTextVNode, i as createCommentVNode, p as computed, k as ref, a as openBlock } from "./vue.js";
import "./Lamps.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part tarot" };
const _hoisted_3 = {
  class: "deck",
  role: "group",
  "aria-label": "Колода"
};
const _hoisted_4 = ["aria-pressed", "onClick"];
const _hoisted_5 = ["src"];
const _hoisted_6 = {
  class: "card-is",
  role: "status"
};
const _hoisted_7 = { class: "mute" };
const _hoisted_8 = {
  key: 0,
  class: "mute"
};
const _hoisted_9 = { class: "price" };
const _hoisted_10 = ["href"];
const _sfc_main = {
  __name: "Tarot",
  setup(__props) {
    const now = ref(tarot.order[0]);
    const card = computed(() => item(now.value));
    const price = computed(() => altarOf(now.value)[0]);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Карты таро",
          up: ["arsenal/", "Арсенал"]
        }, {
          default: withCtx(() => [
            createBaseVNode("p", null, toDisplayString(unref(tarot).how.join(" ")), 1)
          ]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(tarot).order, (id) => {
              return openBlock(), createElementBlock("button", {
                key: id,
                type: "button",
                "aria-pressed": now.value === id,
                onClick: ($event) => now.value = id
              }, [
                createBaseVNode("img", {
                  class: "pixel",
                  src: unref(item)(id).icon,
                  alt: "",
                  width: "128",
                  height: "128"
                }, null, 8, _hoisted_5),
                createBaseVNode("span", null, toDisplayString(unref(item)(id).name.replace(/^.*— /, "")), 1)
              ], 8, _hoisted_4);
            }), 128))
          ]),
          createBaseVNode("div", _hoisted_6, [
            createBaseVNode("h2", null, toDisplayString(card.value.name), 1),
            createBaseVNode("p", _hoisted_7, toDisplayString(card.value.lore.filter(Boolean).join(" ")), 1),
            (openBlock(true), createElementBlock(Fragment, null, renderList(card.value.abilities, (a) => {
              return openBlock(), createElementBlock(Fragment, {
                key: a.name
              }, [
                createBaseVNode("h3", null, toDisplayString(a.name), 1),
                createBaseVNode("p", null, toDisplayString(a.text), 1),
                a.rest ? (openBlock(), createElementBlock("p", _hoisted_8, "Перезарядка: " + toDisplayString(a.rest), 1)) : createCommentVNode("", true)
              ], 64);
            }), 128)),
            price.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              _cache[0] || (_cache[0] = createBaseVNode("h3", null, "Цена", -1)),
              createBaseVNode("ul", _hoisted_9, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(price.value.costs, (c) => {
                  return openBlock(), createElementBlock("li", {
                    key: c.key
                  }, [
                    createVNode(_sfc_main$2, {
                      k: c.key,
                      n: c.n
                    }, null, 8, ["k", "n"])
                  ]);
                }), 128))
              ]),
              _cache[1] || (_cache[1] = createBaseVNode("p", { class: "card-at" }, [
                createTextVNode("Делают у алтаря "),
                createBaseVNode("a", { href: "sanctums/temple/" }, "Небесного"),
                createTextVNode(" или "),
                createBaseVNode("a", { href: "sanctums/night/" }, "Тёмного храма"),
                createTextVNode(".")
              ], -1))
            ], 64)) : createCommentVNode("", true),
            createBaseVNode("p", null, [
              createBaseVNode("a", {
                href: `item/${now.value}/`
              }, "Страница карты", 8, _hoisted_10)
            ])
          ])
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
