import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./Star.js";
import { H as placeOrder, p as places } from "./index.js";
import { c as createElementBlock, B as createVNode, C as withCtx, b as createBaseVNode, F as Fragment, e as renderList, u as unref, a as openBlock, f as normalizeClass, t as toDisplayString, j as createCommentVNode } from "./vue.js";
import "./stars.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "cut" };
const _hoisted_3 = ["href"];
const _hoisted_4 = ["src"];
const _hoisted_5 = {
  key: 0,
  class: "layer-star"
};
const _hoisted_6 = { class: "part" };
const _hoisted_7 = { class: "index" };
const _hoisted_8 = ["href"];
const _sfc_main = {
  __name: "World",
  setup(__props) {
    const layers = [
      ["beyond", "За небом"],
      ["sky", "Небо"],
      ["ground", "Земля"],
      ["deep", "Под землёй"],
      ["nether", "Незер"],
      ["end", "Край"]
    ].map(([id, name]) => ({ id, name, places: placeOrder.filter((p) => places[p].layer === id) }));
    const events = [
      ["world/trials/", "Испытания храмов", "Пять волн и новая форма крови"],
      ["world/raid/", "Рейд пиглинов", "Вас ждёт осада на пять дней"],
      ["world/fading/", "Угасание", "Когда темнеет солнце"]
    ];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, { title: "Мир" }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Мир в разрезе, сверху вниз. Нажмите на место: там написано, как его найти и что делать внутри.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(layers), (l) => {
            return openBlock(), createElementBlock("section", {
              key: l.id,
              class: normalizeClass(["layer", `layer-${l.id}`])
            }, [
              createBaseVNode("h2", null, toDisplayString(l.name), 1),
              createBaseVNode("ul", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(l.places, (p) => {
                  return openBlock(), createElementBlock("li", { key: p }, [
                    createBaseVNode("a", {
                      href: `world/${p}/`
                    }, [
                      createBaseVNode("img", {
                        src: `pictures/${unref(places)[p].pic}-s.webp`,
                        alt: "",
                        width: "720",
                        height: "405",
                        loading: "lazy"
                      }, null, 8, _hoisted_4),
                      createBaseVNode("b", null, toDisplayString(unref(places)[p].name), 1),
                      createBaseVNode("span", null, toDisplayString(unref(places)[p].short), 1)
                    ], 8, _hoisted_3)
                  ]);
                }), 128))
              ]),
              l.id === "beyond" ? (openBlock(), createElementBlock("div", _hoisted_5, [
                createVNode(_sfc_main$2, { id: "map" })
              ])) : createCommentVNode("", true)
            ], 2);
          }), 128))
        ]),
        createBaseVNode("section", _hoisted_6, [
          _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Что здесь случается", -1)),
          createBaseVNode("ul", _hoisted_7, [
            (openBlock(), createElementBlock(Fragment, null, renderList(events, ([href, name, about]) => {
              return createBaseVNode("li", { key: href }, [
                createBaseVNode("a", { href }, [
                  createBaseVNode("b", null, toDisplayString(name), 1),
                  createBaseVNode("span", null, toDisplayString(about), 1)
                ], 8, _hoisted_8)
              ]);
            }), 64))
          ])
        ]),
        _cache[2] || (_cache[2] = createBaseVNode("section", { class: "part" }, [
          createBaseVNode("h2", null, "Почему данж пропал"),
          createBaseVNode("p", null, "Если 5 минут рядом никого нет и он уже пройден или брошен, данж исчезает и появляется в другом месте. Соберите новый компас или бросьте новую душу. Фабрика не уходит никогда.")
        ], -1))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
