import { _ as _sfc_main$3 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./Star.js";
import { H as useModel, a as openBlock, c as createElementBlock, b as createBaseVNode, g as createBlock, j as createCommentVNode, E as normalizeStyle, F as Fragment, e as renderList, f as normalizeClass, t as toDisplayString, p as computed, B as createVNode, C as withCtx, u as unref, i as createTextVNode, k as ref } from "./vue.js";
import { _ as _sfc_main$4 } from "./T.js";
import { b as beacon } from "./forge2.js";
import { z as plural } from "./index.js";
import "./stars.js";
import "./codex.js";
const _hoisted_1$1 = { class: "pyr" };
const _hoisted_2$1 = { class: "pyr-top" };
const _hoisted_3$1 = ["aria-pressed", "onClick"];
const _sfc_main$1 = {
  __name: "Beacon3",
  props: {
    "modelValue": { type: Number },
    "modelModifiers": {}
  },
  emits: ["update:modelValue"],
  setup(__props) {
    const layers = useModel(__props, "modelValue");
    const rows = computed(() => [1, 2, 3, 4].map((n) => ({ n, w: 1 + n * 2 })));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2$1, [
          layers.value === 4 ? (openBlock(), createBlock(_sfc_main$2, {
            key: 0,
            id: "beacon"
          })) : createCommentVNode("", true),
          createBaseVNode("span", {
            class: "pyr-light",
            style: normalizeStyle({ height: 26 + layers.value * 16 + "px" })
          }, null, 4),
          _cache[0] || (_cache[0] = createBaseVNode("span", { class: "pyr-beacon" }, null, -1))
        ]),
        (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (r) => {
          return openBlock(), createElementBlock("button", {
            key: r.n,
            type: "button",
            class: normalizeClass(["pyr-row", { on: r.n <= layers.value }]),
            style: normalizeStyle({ width: r.w * 100 / 9 + "%" }),
            "aria-pressed": layers.value === r.n,
            onClick: ($event) => layers.value = r.n
          }, [
            createBaseVNode("span", null, toDisplayString(r.n) + " " + toDisplayString(r.n === 1 ? "слой" : r.n < 5 ? "слоя" : "слоёв"), 1)
          ], 14, _hoisted_3$1);
        }), 128))
      ]);
    };
  }
};
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part beacon" };
const _hoisted_3 = {
  class: "deep",
  role: "status"
};
const _hoisted_4 = { class: "powers" };
const _sfc_main = {
  __name: "Beacon",
  setup(__props) {
    const layers = ref(1);
    const slots = computed(() => beacon.slots[layers.value - 1]);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$3, {
          title: "Маяк",
          up: ["forge/", "Кузница"]
        }, {
          default: withCtx(() => [..._cache[1] || (_cache[1] = [
            createBaseVNode("p", null, "Маяк на базе клана помогает своим и мешает чужим. Чем выше пирамида, тем дальше и сильнее. Нажимайте на слои.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          createVNode(_sfc_main$1, {
            modelValue: layers.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => layers.value = $event)
          }, null, 8, ["modelValue"]),
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("h2", null, toDisplayString(unref(beacon).radius[layers.value - 1]) + " блоков вокруг", 1),
            createBaseVNode("p", null, toDisplayString(unref(beacon).always), 1),
            createBaseVNode("p", null, "И ещё " + toDisplayString(slots.value) + " " + toDisplayString(unref(plural)(slots.value, "усиление", "усиления", "усилений")) + " на выбор:", 1),
            createBaseVNode("ul", _hoisted_4, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(beacon).powers, (p) => {
                return openBlock(), createElementBlock("li", {
                  key: p.name,
                  class: normalizeClass({ off: p.from > layers.value })
                }, [
                  createBaseVNode("b", null, toDisplayString(p.name), 1),
                  createBaseVNode("span", null, [
                    createTextVNode(toDisplayString(p.d) + " ", 1),
                    p.from > layers.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createTextVNode("С " + toDisplayString(p.from) + "-го слоя.", 1)
                    ], 64)) : createCommentVNode("", true),
                    p.price ? (openBlock(), createBlock(_sfc_main$4, {
                      key: 1,
                      t: ` Один раз отдайте {${p.price}|Душу Иссушителя}.`
                    }, null, 8, ["t"])) : createCommentVNode("", true)
                  ])
                ], 2);
              }), 128))
            ])
          ])
        ]),
        _cache[2] || (_cache[2] = createBaseVNode("section", { class: "part" }, [
          createBaseVNode("h2", null, "Как включить"),
          createBaseVNode("ol", { class: "steps" }, [
            createBaseVNode("li", null, [
              createBaseVNode("p", null, "Постройте пирамиду из железа, золота, изумрудов, алмазов или незерита и поставьте маяк.")
            ]),
            createBaseVNode("li", null, [
              createBaseVNode("p", null, "Нажмите по маяку ПКМ. Менять усиления может хозяин и глава клана.")
            ]),
            createBaseVNode("li", null, [
              createBaseVNode("p", null, "Стойте в радиусе: работает только у маяка.")
            ])
          ]),
          createBaseVNode("p", null, [
            createTextVNode("Сверху на маяк можно поставить "),
            createBaseVNode("a", { href: "item/energy_turret/" }, "Энергетическую турель"),
            createTextVNode(": она стреляет по чужим.")
          ])
        ], -1))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
