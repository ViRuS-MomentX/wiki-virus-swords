import { _ as _sfc_main$2 } from "./PageHead.js";
import { D as useModel, a as openBlock, c as createElementBlock, b as createBaseVNode, E as normalizeStyle, F as Fragment, f as renderList, t as toDisplayString, j as normalizeClass, B as createVNode, G as withCtx, u as unref, C as createStaticVNode, k as ref, p as computed, e as createTextVNode, i as createCommentVNode, g as createBlock } from "./vue.js";
import { _ as _sfc_main$3 } from "./T.js";
import { b as beacon } from "./growth2.js";
import { l as plural } from "./index.js";
import "./Lamps.js";
import "./codex.js";
const _hoisted_1$1 = { class: "pyr" };
const _hoisted_2$1 = ["aria-pressed", "onClick"];
const _sfc_main$1 = {
  __name: "Pyramid",
  props: {
    "modelValue": { type: Number },
    "modelModifiers": {}
  },
  emits: ["update:modelValue"],
  setup(__props) {
    const layers = useModel(__props, "modelValue");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("span", {
          class: "pyr-light",
          style: normalizeStyle({ height: 30 + layers.value * 22 + "px" })
        }, null, 4),
        _cache[0] || (_cache[0] = createBaseVNode("span", { class: "pyr-beacon" }, null, -1)),
        (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
          return createBaseVNode("button", {
            key: n,
            type: "button",
            class: normalizeClass(["pyr-row", { on: n <= layers.value }]),
            style: normalizeStyle({ width: (1 + n * 2) * 100 / 9 + "%" }),
            "aria-pressed": layers.value === n,
            onClick: ($event) => layers.value = n
          }, toDisplayString(n) + " " + toDisplayString(n === 1 ? "слой" : "слоя"), 15, _hoisted_2$1);
        }), 64))
      ]);
    };
  }
};
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part beacon" };
const _hoisted_3 = { role: "status" };
const _hoisted_4 = { class: "powers" };
const _sfc_main = {
  __name: "Base",
  setup(__props) {
    const layers = ref(1);
    const slots = computed(() => beacon.slots[layers.value - 1]);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$2, {
          title: "База клана",
          up: ["sanctums/", "Святилища"]
        }, {
          default: withCtx(() => [..._cache[1] || (_cache[1] = [
            createBaseVNode("p", null, "Маяк на базе помогает своим и мешает чужим. Чем выше пирамида, тем дальше он достаёт. Нажимайте на слои.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          createVNode(_sfc_main$1, {
            modelValue: layers.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => layers.value = $event)
          }, null, 8, ["modelValue"]),
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("h2", null, toDisplayString(unref(beacon).radius[layers.value - 1]) + " " + toDisplayString(unref(plural)(unref(beacon).radius[layers.value - 1], "блок", "блока", "блоков")) + " вокруг", 1),
            createBaseVNode("p", null, toDisplayString(unref(beacon).always), 1),
            createBaseVNode("p", null, toDisplayString(unref(beacon).afloat), 1),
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
                    p.price ? (openBlock(), createBlock(_sfc_main$3, {
                      key: 1,
                      t: ` Один раз отдайте {${p.price}|Душу иссушителя}.`
                    }, null, 8, ["t"])) : createCommentVNode("", true)
                  ])
                ], 2);
              }), 128))
            ])
          ])
        ]),
        _cache[2] || (_cache[2] = createStaticVNode('<section class="part"><h2>Как включить</h2><ol class="steps"><li><p>Основатель клана выбирает место базы в обычном мире. До чужой базы должно быть не меньше 400 блоков.</p></li><li><p>Постройте на базе пирамиду из железа, золота, изумрудов, алмазов или незерита и поставьте маяк. Вне базы клана он молчит.</p></li><li><p>Нажмите по маяку ПКМ и выберите усиления. Менять их может только тот, кто поставил маяк.</p></li></ol></section><section class="part"><h2>Полезно знать</h2><ul class="notes"><li>Купленное остаётся за маяком навсегда. Сломали и поставили снова — он всё помнит.</li><li>На маяк ставится <a href="item/energy_turret/">Энерготурель</a>: она бьёт по мобам в 32 блоках.</li><li>Стены под рейд пиглинов стройте с запасом: <a href="events/raid/">они приходят именно сюда</a>.</li></ul></section>', 2))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
