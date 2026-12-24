import { _ as _sfc_main$1 } from "./PageHead.js";
import { k as item } from "./index.js";
import { c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, F as Fragment, f as renderList, a as openBlock, u as unref, t as toDisplayString } from "./vue.js";
import "./Lamps.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "sites" };
const _hoisted_3 = ["href"];
const _hoisted_4 = ["src", "srcset"];
const _hoisted_5 = ["src"];
const _hoisted_6 = { class: "lead" };
const _hoisted_7 = { class: "mute" };
const _sfc_main = {
  __name: "Events",
  setup(__props) {
    const list = [
      { to: "events/raid/", name: "Рейд пиглинов", d: "Бросьте Душу демона в обычном мире — и через пять игровых суток пиглины придут к вам домой.", who: "Вызывает любой игрок", icon: "demon_soul" },
      { to: "events/star/", name: "Падение чёрной звезды", d: "Небесная кровь тратит весь полёт над куполом храма, и небо отвечает.", who: "Вызывает небесная кровь 3-й формы", icon: "black_feather" },
      { to: "events/fading/", name: "Угасание", d: "Семнадцать суток солнце гаснет понемногу. На дне Чёрного колодца ждёт тот, кто его гасит.", who: "Начинается один раз за мир", pic: "garden" },
      { to: "events/tribunal/", name: "Суд Трибунала", d: "Небесный храм рушится, и всех, кто внутри, забирают на суд.", who: "Как он начинается: ???", pic: "court" }
    ];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "События",
          arts: ["rift"]
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "То, что касается не одного игрока, а всех вокруг. Одни события зовут сами, другие приходят без спроса.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("ul", _hoisted_2, [
          (openBlock(), createElementBlock(Fragment, null, renderList(list, (e) => {
            return createBaseVNode("li", {
              key: e.to
            }, [
              createBaseVNode("a", {
                href: e.to
              }, [
                e.pic ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: `pictures/${e.pic}.webp`,
                  srcset: `pictures/${e.pic}-s.webp 800w, pictures/${e.pic}.webp 1600w`,
                  sizes: "(max-width: 1000px) 100vw, 680px",
                  alt: "",
                  loading: "lazy"
                }, null, 8, _hoisted_4)) : (openBlock(), createElementBlock("img", {
                  key: 1,
                  class: "pixel event-icon",
                  src: unref(item)(e.icon).icon,
                  alt: "",
                  width: "256",
                  height: "256"
                }, null, 8, _hoisted_5)),
                createBaseVNode("div", null, [
                  createBaseVNode("h2", null, toDisplayString(e.name), 1),
                  createBaseVNode("p", _hoisted_6, toDisplayString(e.d), 1),
                  createBaseVNode("p", _hoisted_7, toDisplayString(e.who), 1)
                ])
              ], 8, _hoisted_3)
            ]);
          }), 64))
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
