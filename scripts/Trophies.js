import { c as createElementBlock, B as createVNode, C as withCtx, b as createBaseVNode, t as toDisplayString, i as createTextVNode, u as unref, j as createCommentVNode, F as Fragment, e as renderList, p as computed, k as ref, a as openBlock, f as normalizeClass, x as withDirectives, D as vModelCheckbox } from "./vue.js";
import { _ as _sfc_main$1 } from "./PageHead.js";
import { t as trophies } from "./trophies2.js";
import { z as plural, k as memory } from "./index.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "shelf-top" };
const _hoisted_3 = {
  class: "shelf-n",
  role: "status"
};
const _hoisted_4 = ["value", "max"];
const _hoisted_5 = ["aria-pressed"];
const _hoisted_6 = {
  key: 0,
  class: "deep"
};
const _hoisted_7 = { class: "cups" };
const _hoisted_8 = ["onUpdate:modelValue"];
const _hoisted_9 = { class: "cup" };
const _hoisted_10 = ["src"];
const _hoisted_11 = {
  key: 1,
  viewBox: "0 0 11 11",
  width: "44",
  height: "44",
  "shape-rendering": "crispEdges",
  "aria-hidden": "true"
};
const _hoisted_12 = { class: "cup-how" };
const _sfc_main = {
  __name: "Trophies",
  setup(__props) {
    const left = ref(false);
    const got = computed(() => trophies.filter((t) => memory.trophies[t.key]).length);
    const list = computed(() => left.value ? trophies.filter((t) => !memory.trophies[t.key]) : trophies);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, { title: "Трофеи" }, {
          default: withCtx(() => [..._cache[1] || (_cache[1] = [
            createBaseVNode("p", null, "Достижения сервера. Отмечайте свои: список запомнит этот браузер.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("p", _hoisted_3, [
            createBaseVNode("b", null, toDisplayString(got.value), 1),
            createTextVNode(" из " + toDisplayString(unref(trophies).length), 1)
          ]),
          createBaseVNode("progress", {
            value: got.value,
            max: unref(trophies).length,
            "aria-label": "Собрано трофеев"
          }, null, 8, _hoisted_4),
          createBaseVNode("button", {
            type: "button",
            class: "pick",
            "aria-pressed": left.value,
            onClick: _cache[0] || (_cache[0] = ($event) => left.value = !left.value)
          }, "Только оставшиеся", 8, _hoisted_5)
        ]),
        !list.value.length ? (openBlock(), createElementBlock("p", _hoisted_6, "Полка полна. Все " + toDisplayString(unref(trophies).length) + " " + toDisplayString(unref(plural)(unref(trophies).length, "трофей ваш", "трофея ваши", "трофеев ваши")) + ".", 1)) : createCommentVNode("", true),
        createBaseVNode("ul", _hoisted_7, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (t) => {
            return openBlock(), createElementBlock("li", {
              key: t.key
            }, [
              createBaseVNode("label", {
                class: normalizeClass([t.frame, { got: unref(memory).trophies[t.key] }])
              }, [
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": ($event) => unref(memory).trophies[t.key] = $event,
                  type: "checkbox",
                  class: "hide-box"
                }, null, 8, _hoisted_8), [
                  [vModelCheckbox, unref(memory).trophies[t.key]]
                ]),
                createBaseVNode("span", _hoisted_9, [
                  t.icon ? (openBlock(), createElementBlock("img", {
                    key: 0,
                    class: "pixel",
                    src: t.icon,
                    alt: "",
                    width: "48",
                    height: "48",
                    loading: "lazy"
                  }, null, 8, _hoisted_10)) : (openBlock(), createElementBlock("svg", _hoisted_11, [..._cache[2] || (_cache[2] = [
                    createBaseVNode("path", {
                      d: "M5 0h1v3H5zM5 8h1v3H5zM0 5h3v1H0zM8 5h3v1H8zM4 3h3v1h1v3H7v1H4V7H3V4h1z",
                      fill: "#ffd763"
                    }, null, -1)
                  ])]))
                ]),
                createBaseVNode("span", null, [
                  createBaseVNode("b", null, toDisplayString(t.title), 1),
                  createBaseVNode("span", _hoisted_12, toDisplayString(t.condition || "Условие — тайна"), 1)
                ])
              ], 2)
            ]);
          }), 128))
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
