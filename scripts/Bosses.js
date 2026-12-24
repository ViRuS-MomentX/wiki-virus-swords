import { _ as _sfc_main$1 } from "./PageHead.js";
import { G as signs, e as bosses, H as placeOf, f as flat, I as bossOrder, g as bossRules } from "./index.js";
import { c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, F as Fragment, f as renderList, u as unref, e as createTextVNode, a as openBlock, E as normalizeStyle, t as toDisplayString } from "./vue.js";
import "./Lamps.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part" };
const _hoisted_3 = { class: "signs" };
const _hoisted_4 = { class: "name" };
const _hoisted_5 = { class: "part" };
const _hoisted_6 = { class: "rows foes" };
const _hoisted_7 = ["href"];
const _hoisted_8 = { class: "name" };
const _hoisted_9 = { class: "mute" };
const _hoisted_10 = { class: "part" };
const _hoisted_11 = { class: "rows" };
const _sfc_main = {
  __name: "Bosses",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Боссы",
          arts: ["throne", "dream"]
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Все боссы говорят на одном языке: цветными знаками на полу. Выучите пять цветов — и половина боя уже понятна.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          _cache[2] || (_cache[2] = createBaseVNode("h2", { class: "hide" }, "Пять цветов", -1)),
          createBaseVNode("ul", _hoisted_3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(signs), (s, id) => {
              return openBlock(), createElementBlock("li", {
                key: id,
                style: normalizeStyle({ "--sign": s.colour })
              }, [
                _cache[1] || (_cache[1] = createBaseVNode("i", { "aria-hidden": "true" }, null, -1)),
                createBaseVNode("b", _hoisted_4, toDisplayString(s.name), 1),
                createBaseVNode("span", null, toDisplayString(s.do), 1)
              ], 4);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_5, [
          _cache[3] || (_cache[3] = createBaseVNode("h2", null, "Кто вас ждёт", -1)),
          createBaseVNode("ul", _hoisted_6, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(bossOrder), (id) => {
              return openBlock(), createElementBlock("li", { key: id }, [
                createBaseVNode("a", {
                  class: "go",
                  href: `bosses/${id}/`
                }, [
                  createBaseVNode("b", _hoisted_8, toDisplayString(unref(bosses)[id].name), 1),
                  createBaseVNode("span", _hoisted_9, toDisplayString(unref(placeOf)(unref(bosses)[id].place).name) + ", здоровье: " + toDisplayString(unref(bosses)[id].hp.split(",")[0]), 1)
                ], 8, _hoisted_7),
                createBaseVNode("p", null, toDisplayString(unref(flat)(unref(bosses)[id].key)), 1)
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_10, [
          _cache[4] || (_cache[4] = createBaseVNode("h2", null, "Правда про любого босса", -1)),
          createBaseVNode("dl", _hoisted_11, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(bossRules), (r) => {
              return openBlock(), createElementBlock("div", {
                key: r.t
              }, [
                createBaseVNode("dt", null, toDisplayString(r.t), 1),
                createBaseVNode("dd", null, toDisplayString(r.d), 1)
              ]);
            }), 128))
          ])
        ]),
        _cache[5] || (_cache[5] = createBaseVNode("p", { class: "part" }, [
          createTextVNode("Есть ещё один, без имени. Он ждёт в конце "),
          createBaseVNode("a", { href: "events/fading/" }, "Угасания"),
          createTextVNode(".")
        ], -1))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
