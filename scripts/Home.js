import { A as ADDRESS, j as copy, b as bloods, O as ORDER, k as item } from "./index.js";
import { a as openBlock, c as createElementBlock, b as createBaseVNode, t as toDisplayString, u as unref, k as ref, B as createVNode, F as Fragment, e as renderList, C as createStaticVNode, i as createCommentVNode } from "./vue.js";
import { _ as _sfc_main$2 } from "./Lamps.js";
import { _ as _sfc_main$3 } from "./T.js";
import { a as answers } from "./answers.js";
import "./codex.js";
const _hoisted_1$1 = { "aria-live": "polite" };
const _sfc_main$1 = {
  __name: "Address",
  setup(__props) {
    const done = ref(false);
    async function take() {
      await copy(ADDRESS);
      done.value = true;
      setTimeout(() => {
        done.value = false;
      }, 2500);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        type: "button",
        class: "address btn lit",
        onClick: take
      }, [
        createBaseVNode("b", null, toDisplayString(unref(ADDRESS)), 1),
        createBaseVNode("span", _hoisted_1$1, toDisplayString(done.value ? "Скопировано" : "Скопировать"), 1)
      ]);
    };
  }
};
const _hoisted_1 = { class: "wall" };
const _hoisted_2 = { class: "wall-words" };
const _hoisted_3 = { class: "wall-line" };
const _hoisted_4 = { class: "page home" };
const _hoisted_5 = { class: "part" };
const _hoisted_6 = { class: "hang" };
const _hoisted_7 = ["data-tint"];
const _hoisted_8 = ["href"];
const _hoisted_9 = ["src", "srcset"];
const _hoisted_10 = { class: "name" };
const _hoisted_11 = { class: "mute" };
const _hoisted_12 = {
  class: "part doors",
  "aria-label": "Разделы"
};
const _hoisted_13 = {
  class: "door wide",
  href: "arsenal/"
};
const _hoisted_14 = { class: "door-swords" };
const _hoisted_15 = ["src"];
const _hoisted_16 = {
  class: "sleep",
  href: "sanctums/dreams/"
};
const _hoisted_17 = { class: "page" };
const _hoisted_18 = { class: "part first" };
const _hoisted_19 = { class: "faq" };
const _hoisted_20 = ["id", "open"];
const _hoisted_21 = { key: 0 };
const _hoisted_22 = ["href"];
const _sfc_main = {
  __name: "Home",
  props: { hash: String },
  setup(__props) {
    const swords = ["lucifer", "true_excalibur", "hyperion_plus", "celestial", "x_calibre"];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createBaseVNode("section", _hoisted_1, [
          createVNode(_sfc_main$2, {
            art: "hall",
            x: 0.42,
            y: 0.2,
            alt: "Тронный зал Проклятого замка: король пиглинов на троне, перед ним игроки"
          }),
          createBaseVNode("div", _hoisted_2, [
            _cache[2] || (_cache[2] = createBaseVNode("h1", null, "VirusSwords", -1)),
            createBaseVNode("div", _hoisted_3, [
              _cache[0] || (_cache[0] = createBaseVNode("p", { class: "lead" }, "Кровь решает, кто вы. Остальное решают клинок и то, как быстро вы читаете знаки на полу.", -1)),
              createVNode(_sfc_main$1),
              _cache[1] || (_cache[1] = createBaseVNode("a", {
                class: "btn",
                href: "blood/"
              }, "Выбрать кровь", -1))
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_4, [
          createBaseVNode("section", _hoisted_5, [
            _cache[3] || (_cache[3] = createBaseVNode("h2", null, "Шесть кровей, выбрать можно одну", -1)),
            createBaseVNode("ul", _hoisted_6, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(ORDER), (id) => {
                return openBlock(), createElementBlock("li", {
                  key: id,
                  "data-tint": id
                }, [
                  createBaseVNode("a", {
                    href: `blood/${id}/`
                  }, [
                    createBaseVNode("img", {
                      src: `banners/${id}-s.webp`,
                      srcset: `banners/${id}-s.webp 320w, banners/${id}.webp 640w`,
                      sizes: "(max-width: 1000px) 45vw, 190px",
                      alt: "",
                      width: "320",
                      height: "503"
                    }, null, 8, _hoisted_9),
                    createBaseVNode("b", _hoisted_10, toDisplayString(unref(bloods)[id].name), 1),
                    createBaseVNode("span", _hoisted_11, toDisplayString(unref(bloods)[id].short), 1)
                  ], 8, _hoisted_8)
                ], 8, _hoisted_7);
              }), 128))
            ])
          ]),
          createBaseVNode("section", _hoisted_12, [
            _cache[6] || (_cache[6] = createStaticVNode('<a class="door wide" href="sanctums/"><img src="pictures/temple.webp" srcset="pictures/temple-s.webp 800w, pictures/temple.webp 1600w" sizes="(max-width: 1000px) 100vw, 740px" alt="" loading="lazy"><b class="name">Святилища</b><span>Четыре храма, фабрика, испытания и сны Морфея. Здесь растёт кровь и точат клинки.</span></a><a class="door" href="dungeons/"><img src="pictures/castle.webp" srcset="pictures/castle-s.webp 800w, pictures/castle.webp 1600w" sizes="(max-width: 1000px) 100vw, 500px" alt="" loading="lazy"><b class="name">Подземелья</b><span>Проклятый замок, Терра-подземелье и Забытый мир.</span></a><a class="door" href="events/"><img src="pictures/garden.webp" srcset="pictures/garden-s.webp 800w, pictures/garden.webp 1600w" sizes="(max-width: 1000px) 100vw, 500px" alt="" loading="lazy"><b class="name">События</b><span>Рейд пиглинов, чёрная звезда и Угасание солнца.</span></a>', 3)),
            createBaseVNode("a", _hoisted_13, [
              createBaseVNode("span", _hoisted_14, [
                (openBlock(), createElementBlock(Fragment, null, renderList(swords, (s) => {
                  return createBaseVNode("img", {
                    key: s,
                    class: "pixel",
                    src: unref(item)(s).icon,
                    alt: "",
                    width: "128",
                    height: "128",
                    loading: "lazy"
                  }, null, 8, _hoisted_15);
                }), 64))
              ]),
              _cache[4] || (_cache[4] = createBaseVNode("b", { class: "name" }, "Арсенал", -1)),
              _cache[5] || (_cache[5] = createBaseVNode("span", null, "Все клинки, доспехи и вещи: что умеют и где взять.", -1))
            ])
          ]),
          _cache[7] || (_cache[7] = createStaticVNode('<section class="part"><ul class="rows"><li><a class="name" href="bosses/">Боссы</a><span>Пять цветных знаков на полу и двенадцать боссов, которые ими говорят.</span></li><li><a class="name" href="secrets/">Тайны</a><span>Пять секретных квестов. Только загадки, без ответов.</span></li><li><a class="name" href="patches/">Патчи</a><span>История обновлений.</span></li></ul></section>', 1))
        ]),
        createBaseVNode("a", _hoisted_16, [
          createVNode(_sfc_main$2, {
            art: "dream",
            y: 0.25,
            alt: "Над маковым полем склонился великан из звёздной ночи с закрытыми глазами"
          }),
          _cache[8] || (_cache[8] = createBaseVNode("span", { class: "sleep-words" }, [
            createBaseVNode("b", { class: "name" }, "Сны Морфея"),
            createBaseVNode("span", { class: "lead" }, "Семь глав, три свечи и одна голова на подушке. Что делать в каждом сне.")
          ], -1))
        ]),
        createBaseVNode("div", _hoisted_17, [
          createBaseVNode("section", _hoisted_18, [
            _cache[9] || (_cache[9] = createBaseVNode("h2", null, "Часто спрашивают", -1)),
            createBaseVNode("div", _hoisted_19, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(answers), (a) => {
                return openBlock(), createElementBlock("details", {
                  id: a.id,
                  key: a.q,
                  open: !!a.id && __props.hash === `#${a.id}`,
                  tabindex: "-1"
                }, [
                  createBaseVNode("summary", null, toDisplayString(a.q), 1),
                  createBaseVNode("div", null, [
                    createVNode(_sfc_main$3, {
                      as: "p",
                      t: a.a
                    }, null, 8, ["t"]),
                    a.more ? (openBlock(), createElementBlock("p", _hoisted_21, [
                      createBaseVNode("a", {
                        href: a.to
                      }, toDisplayString(a.more), 9, _hoisted_22)
                    ])) : createCommentVNode("", true)
                  ])
                ], 8, _hoisted_20);
              }), 128))
            ])
          ])
        ])
      ], 64);
    };
  }
};
export {
  _sfc_main as default
};
