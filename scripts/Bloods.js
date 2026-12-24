import { O as ORDER, b as bloods, o as accordRules, q as accordOf } from "./index.js";
import { k as ref, a as openBlock, c as createElementBlock, b as createBaseVNode, F as Fragment, e as renderList, u as unref, E as normalizeStyle, t as toDisplayString, h as createTextVNode, p as computed, B as createVNode, G as withCtx } from "./vue.js";
import { _ as _sfc_main$2 } from "./PageHead.js";
import { _ as _sfc_main$3 } from "./T.js";
import { c as codex } from "./codex.js";
const _hoisted_1$1 = ["data-tint"];
const _hoisted_2$1 = {
  class: "accord-ring",
  role: "group",
  "aria-label": "Ваша кровь"
};
const _hoisted_3$1 = {
  viewBox: "0 0 400 400",
  "aria-hidden": "true"
};
const _hoisted_4$1 = ["id", "x1", "y1", "x2", "y2"];
const _hoisted_5$1 = ["stop-color"];
const _hoisted_6$1 = ["stop-color"];
const _hoisted_7$1 = ["x1", "y1", "x2", "y2", "stroke"];
const _hoisted_8$1 = ["data-tint", "aria-pressed", "onClick"];
const _hoisted_9$1 = ["src"];
const _hoisted_10$1 = {
  class: "accord-gifts",
  "aria-live": "polite"
};
const _hoisted_11$1 = { class: "rows" };
const _hoisted_12$1 = { class: "accord-with" };
const _hoisted_13$1 = ["src"];
const _hoisted_14$1 = { class: "name" };
const _hoisted_15$1 = { class: "notes accord-rules" };
const _sfc_main$1 = {
  __name: "Accords",
  props: { blood: { type: String, default: "" } },
  setup(__props) {
    const props = __props;
    const me = ref(props.blood || "ember");
    const spot = (i) => {
      const a = -Math.PI / 2 + i * Math.PI / 3;
      return [200 + Math.cos(a) * 148, 200 + Math.sin(a) * 148];
    };
    const spots = Object.fromEntries(ORDER.map((id, i) => [id, spot(i)]));
    const pairs = computed(() => ORDER.filter((id) => id !== me.value).map((id) => ({ id, ...accordOf(me.value, id) })));
    const COLOUR = { ember: "#ff8038", sky: "#86c9ff", steel: "#93e060", night: "#a3a8ff", techno: "#45e0cb", abyss: "#bb86ff" };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createBaseVNode("div", {
          class: "accord",
          "data-tint": me.value
        }, [
          createBaseVNode("div", _hoisted_2$1, [
            (openBlock(), createElementBlock("svg", _hoisted_3$1, [
              createBaseVNode("defs", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(pairs.value, (p) => {
                  return openBlock(), createElementBlock("linearGradient", {
                    id: `to-${p.id}`,
                    key: p.id,
                    gradientUnits: "userSpaceOnUse",
                    x1: unref(spots)[me.value][0],
                    y1: unref(spots)[me.value][1],
                    x2: unref(spots)[p.id][0],
                    y2: unref(spots)[p.id][1]
                  }, [
                    createBaseVNode("stop", {
                      "stop-color": COLOUR[me.value]
                    }, null, 8, _hoisted_5$1),
                    createBaseVNode("stop", {
                      offset: "1",
                      "stop-color": COLOUR[p.id]
                    }, null, 8, _hoisted_6$1)
                  ], 8, _hoisted_4$1);
                }), 128))
              ]),
              (openBlock(true), createElementBlock(Fragment, null, renderList(pairs.value, (p) => {
                return openBlock(), createElementBlock("line", {
                  key: p.id,
                  x1: unref(spots)[me.value][0],
                  y1: unref(spots)[me.value][1],
                  x2: unref(spots)[p.id][0],
                  y2: unref(spots)[p.id][1] + 0.01,
                  stroke: `url(#to-${p.id})`,
                  "stroke-width": "3",
                  "stroke-linecap": "round"
                }, null, 8, _hoisted_7$1);
              }), 128))
            ])),
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(ORDER), (id) => {
              return openBlock(), createElementBlock("button", {
                key: id,
                type: "button",
                "data-tint": id,
                "aria-pressed": me.value === id,
                style: normalizeStyle({ left: unref(spots)[id][0] / 4 + "%", top: unref(spots)[id][1] / 4 + "%" }),
                onClick: ($event) => me.value = id
              }, [
                createBaseVNode("img", {
                  src: `banners/${id}-mark.webp`,
                  alt: "",
                  width: "52",
                  height: "52"
                }, null, 8, _hoisted_9$1),
                createBaseVNode("span", null, toDisplayString(unref(bloods)[id].name), 1)
              ], 12, _hoisted_8$1);
            }), 128))
          ]),
          createBaseVNode("div", _hoisted_10$1, [
            createBaseVNode("ul", _hoisted_11$1, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(pairs.value, (p) => {
                return openBlock(), createElementBlock("li", {
                  key: p.id
                }, [
                  createBaseVNode("span", _hoisted_12$1, [
                    createBaseVNode("img", {
                      src: `banners/${p.id}-mark.webp`,
                      alt: "",
                      width: "34",
                      height: "34"
                    }, null, 8, _hoisted_13$1),
                    createTextVNode(toDisplayString(unref(bloods)[p.id].name), 1)
                  ]),
                  createBaseVNode("div", null, [
                    createBaseVNode("b", _hoisted_14$1, toDisplayString(p.name), 1),
                    createBaseVNode("p", null, toDisplayString(p.gives), 1)
                  ])
                ]);
              }), 128))
            ])
          ])
        ], 8, _hoisted_1$1),
        createBaseVNode("ul", _hoisted_15$1, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(accordRules), (r) => {
            return openBlock(), createElementBlock("li", { key: r }, toDisplayString(r), 1);
          }), 128))
        ])
      ], 64);
    };
  }
};
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part" };
const _hoisted_3 = { class: "kin" };
const _hoisted_4 = ["data-tint"];
const _hoisted_5 = ["href"];
const _hoisted_6 = ["src"];
const _hoisted_7 = { class: "name" };
const _hoisted_8 = { class: "mute" };
const _hoisted_9 = { class: "mute" };
const _hoisted_10 = { class: "part" };
const _hoisted_11 = { class: "kin" };
const _hoisted_12 = ["data-tint"];
const _hoisted_13 = ["href"];
const _hoisted_14 = ["src"];
const _hoisted_15 = { class: "name" };
const _hoisted_16 = { class: "mute" };
const _hoisted_17 = { class: "mute" };
const _hoisted_18 = {
  id: "accord",
  class: "part",
  tabindex: "-1"
};
const _hoisted_19 = { class: "part" };
const _sfc_main = {
  __name: "Bloods",
  setup(__props) {
    const start = ORDER.filter((id) => bloods[id].start), later = ORDER.filter((id) => !bloods[id].start);
    const forms = (id) => codex.blood.find((b) => b.id === id).formless ? "без форм" : id === "ember" ? "4 формы" : "5 форм";
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$2, { title: "Кровь" }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Кровь — это ваш класс. От неё зависят дары, храм и клинки, которые вас слушаются. Растёт она формами: каждая даёт новый дар и новое оружие.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Выбирают при первом входе", -1)),
          createBaseVNode("ul", _hoisted_3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(start), (id) => {
              return openBlock(), createElementBlock("li", {
                key: id,
                "data-tint": id
              }, [
                createBaseVNode("a", {
                  href: `blood/${id}/`
                }, [
                  createBaseVNode("img", {
                    src: `banners/${id}.webp`,
                    alt: "",
                    width: "640",
                    height: "1007"
                  }, null, 8, _hoisted_6),
                  createBaseVNode("b", _hoisted_7, toDisplayString(unref(bloods)[id].full), 1),
                  createBaseVNode("p", null, toDisplayString(unref(bloods)[id].short), 1),
                  createBaseVNode("p", _hoisted_8, toDisplayString(unref(bloods)[id].fits), 1),
                  createBaseVNode("p", _hoisted_9, toDisplayString(unref(bloods)[id].homeName) + ", " + toDisplayString(forms(id)), 1)
                ], 8, _hoisted_5)
              ], 8, _hoisted_4);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_10, [
          _cache[2] || (_cache[2] = createBaseVNode("h2", null, "Получают позже", -1)),
          createBaseVNode("ul", _hoisted_11, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(later), (id) => {
              return openBlock(), createElementBlock("li", {
                key: id,
                "data-tint": id
              }, [
                createBaseVNode("a", {
                  href: `blood/${id}/`
                }, [
                  createBaseVNode("img", {
                    src: `banners/${id}.webp`,
                    alt: "",
                    width: "640",
                    height: "1007",
                    loading: "lazy"
                  }, null, 8, _hoisted_14),
                  createBaseVNode("b", _hoisted_15, toDisplayString(unref(bloods)[id].full), 1),
                  createBaseVNode("p", null, toDisplayString(unref(bloods)[id].short), 1),
                  createBaseVNode("p", _hoisted_16, toDisplayString(unref(bloods)[id].fits), 1),
                  createBaseVNode("p", _hoisted_17, toDisplayString(unref(bloods)[id].homeName ? unref(bloods)[id].homeName + ", " : "") + toDisplayString(forms(id)), 1)
                ], 8, _hoisted_13)
              ], 8, _hoisted_12);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_18, [
          _cache[3] || (_cache[3] = createBaseVNode("h2", null, "Созвучие", -1)),
          _cache[4] || (_cache[4] = createBaseVNode("p", { class: "lead mute under" }, "Два союзника разной крови встали рядом — и оба получили общий дар. Нажмите на свою кровь.", -1)),
          createVNode(_sfc_main$1)
        ]),
        createBaseVNode("section", _hoisted_19, [
          _cache[5] || (_cache[5] = createBaseVNode("h2", null, "Можно ли сменить кровь", -1)),
          createVNode(_sfc_main$3, {
            as: "p",
            t: "Да. Пепельную, небесную и Терра кровь меняют у алтаря чужого храма за 20 его осколков. Формы прежней крови при этом пропадут."
          }),
          createVNode(_sfc_main$3, {
            as: "p",
            t: "Технокровь и бездна — дороги в один конец. Назад вернуться нельзя."
          })
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
