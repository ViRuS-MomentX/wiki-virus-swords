import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./T.js";
import { I as signs, e as bosses, p as places, J as bossOrder, g as bossRules } from "./index.js";
import { c as createElementBlock, B as createVNode, C as withCtx, b as createBaseVNode, F as Fragment, e as renderList, u as unref, i as createTextVNode, a as openBlock, E as normalizeStyle, t as toDisplayString } from "./vue.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part" };
const _hoisted_3 = { class: "signs" };
const _hoisted_4 = { class: "part" };
const _hoisted_5 = { class: "foes" };
const _hoisted_6 = ["href"];
const _hoisted_7 = { class: "foes-where" };
const _hoisted_8 = { class: "part" };
const _hoisted_9 = { class: "dict" };
const _sfc_main = {
  __name: "Bosses",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, { title: "Боссы" }, {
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
                createBaseVNode("b", null, toDisplayString(s.name), 1),
                createBaseVNode("span", null, toDisplayString(s.do), 1)
              ], 4);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_4, [
          _cache[3] || (_cache[3] = createBaseVNode("h2", null, "Кто вас ждёт", -1)),
          createBaseVNode("ul", _hoisted_5, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(bossOrder), (id) => {
              return openBlock(), createElementBlock("li", { key: id }, [
                createBaseVNode("a", {
                  href: `bosses/${id}/`
                }, [
                  createBaseVNode("b", null, toDisplayString(unref(bosses)[id].name), 1),
                  createBaseVNode("span", _hoisted_7, toDisplayString(unref(places)[unref(bosses)[id].place].name) + ", здоровье: " + toDisplayString(unref(bosses)[id].hp.split(",")[0]), 1),
                  createVNode(_sfc_main$2, {
                    class: "foes-key",
                    t: unref(bosses)[id].key.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
                  }, null, 8, ["t"])
                ], 8, _hoisted_6)
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_8, [
          _cache[4] || (_cache[4] = createBaseVNode("h2", null, "Правда про любого босса", -1)),
          createBaseVNode("dl", _hoisted_9, [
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
          createBaseVNode("a", { href: "world/fading/" }, "Угасания"),
          createTextVNode(".")
        ], -1))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
