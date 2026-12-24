import { _ as _sfc_main$1 } from "./Blades.js";
import { _ as _sfc_main$2 } from "./T.js";
import { h as chips, s as sims, r as simRules, u as chipRarities, v as chipPrices, k as item, b as bloods, x as bladesOf, q as accordOf, O as ORDER, y as freeBlades } from "./index.js";
import { c as codex } from "./codex.js";
import { c as createElementBlock, b as createBaseVNode, e as createTextVNode, t as toDisplayString, i as createCommentVNode, F as Fragment, f as renderList, B as createVNode, u as unref, p as computed, a as openBlock, j as normalizeClass, g as createBlock, E as normalizeStyle } from "./vue.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "crest-head" };
const _hoisted_3 = ["src"];
const _hoisted_4 = { class: "lead crest-lead" };
const _hoisted_5 = {
  key: 0,
  class: "crest-facts"
};
const _hoisted_6 = ["href"];
const _hoisted_7 = {
  key: 0,
  id: "forms",
  class: "part",
  tabindex: "-1"
};
const _hoisted_8 = { class: "forms" };
const _hoisted_9 = ["aria-label"];
const _hoisted_10 = { class: "forms-is" };
const _hoisted_11 = { class: "forms-arms" };
const _hoisted_12 = {
  key: 1,
  class: "mute"
};
const _hoisted_13 = { class: "forms-free" };
const _hoisted_14 = {
  key: 1,
  class: "part"
};
const _hoisted_15 = { class: "notes" };
const _hoisted_16 = {
  id: "path",
  class: "part",
  tabindex: "-1"
};
const _hoisted_17 = { class: "road" };
const _hoisted_18 = { class: "road-to" };
const _hoisted_19 = {
  key: 0,
  class: "steps"
};
const _hoisted_20 = {
  key: 1,
  class: "riddle",
  "aria-label": "Тайна"
};
const _hoisted_21 = { class: "road-end" };
const _hoisted_22 = {
  id: "sims",
  class: "part",
  tabindex: "-1"
};
const _hoisted_23 = { class: "rows" };
const _hoisted_24 = { class: "name" };
const _hoisted_25 = { class: "mute" };
const _hoisted_26 = { class: "notes sims-rules" };
const _hoisted_27 = {
  id: "chips",
  class: "part",
  tabindex: "-1"
};
const _hoisted_28 = { class: "scroll" };
const _hoisted_29 = { class: "chips" };
const _hoisted_30 = { scope: "row" };
const _hoisted_31 = { class: "mute" };
const _hoisted_32 = { class: "scroll" };
const _hoisted_33 = { class: "chips" };
const _hoisted_34 = { scope: "row" };
const _hoisted_35 = {
  key: 3,
  class: "part"
};
const _hoisted_36 = { class: "kins" };
const _hoisted_37 = { class: "mute" };
const _hoisted_38 = ["href"];
const _hoisted_39 = ["src"];
const _hoisted_40 = {
  key: 4,
  class: "part"
};
const _hoisted_41 = { class: "part half" };
const _hoisted_42 = { class: "notes" };
const _hoisted_43 = { class: "pals" };
const _hoisted_44 = ["src"];
const _sfc_main = {
  __name: "Blood",
  props: { id: String },
  setup(__props) {
    const props = __props;
    const b = computed(() => bloods[props.id]), own = computed(() => codex.blood.find((x) => x.id === props.id));
    const forms = computed(() => own.value.formless ? [] : own.value.perks.map((gives, i) => ({ n: i + 1, way: b.value.ways[i], gives, blades: bladesOf(props.id, i + 1).map((w) => w.id) })));
    const others = computed(() => ["techno", "abyss"].includes(props.id) ? [{ id: props.id, any: true, ...accordOf(props.id, "ember") }] : ORDER.filter((x) => x !== props.id).map((x) => ({ id: x, ...accordOf(props.id, x) })));
    const free = computed(() => freeBlades(props.id).map((w) => w.id));
    const groups = [...new Set(chips.map((c) => c.group))];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("img", {
            class: "crest",
            src: `banners/${__props.id}.webp`,
            alt: "",
            width: "640",
            height: "1007"
          }, null, 8, _hoisted_3),
          createBaseVNode("div", null, [
            _cache[1] || (_cache[1] = createBaseVNode("a", {
              class: "head-up",
              href: "blood/"
            }, [
              createBaseVNode("svg", {
                viewBox: "0 0 16 16",
                width: "16",
                height: "16",
                "aria-hidden": "true",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round"
              }, [
                createBaseVNode("path", { d: "M10 3 5 8l5 5" })
              ]),
              createTextVNode("Все крови")
            ], -1)),
            createBaseVNode("h1", null, toDisplayString(b.value.full), 1),
            createBaseVNode("p", _hoisted_4, toDisplayString(b.value.short), 1),
            b.value.home ? (openBlock(), createElementBlock("dl", _hoisted_5, [
              createBaseVNode("div", null, [
                _cache[0] || (_cache[0] = createBaseVNode("dt", null, "Дом", -1)),
                createBaseVNode("dd", null, [
                  createBaseVNode("a", {
                    href: `sanctums/${b.value.home}/`
                  }, toDisplayString(b.value.homeName), 9, _hoisted_6)
                ])
              ])
            ])) : createCommentVNode("", true)
          ])
        ]),
        forms.value.length ? (openBlock(), createElementBlock("section", _hoisted_7, [
          _cache[6] || (_cache[6] = createBaseVNode("h2", null, "Формы", -1)),
          createBaseVNode("ol", _hoisted_8, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(forms.value, (f) => {
              return openBlock(), createElementBlock("li", {
                key: f.n
              }, [
                createBaseVNode("b", {
                  class: "forms-n",
                  "aria-label": `Форма ${f.n}`
                }, toDisplayString(f.n), 9, _hoisted_9),
                createBaseVNode("div", _hoisted_10, [
                  _cache[2] || (_cache[2] = createBaseVNode("h3", null, "Как получить", -1)),
                  createVNode(_sfc_main$2, {
                    as: "p",
                    t: f.way,
                    class: normalizeClass({ riddle: f.way === "???" })
                  }, null, 8, ["t", "class"]),
                  _cache[3] || (_cache[3] = createBaseVNode("h3", null, "Что даёт", -1)),
                  createBaseVNode("p", null, toDisplayString(f.gives), 1)
                ]),
                createBaseVNode("div", _hoisted_11, [
                  createBaseVNode("h3", null, toDisplayString(f.n === 1 || __props.id === "night" && f.n === 3 ? "Клинки" : "Новые клинки"), 1),
                  f.blades.length ? (openBlock(), createBlock(_sfc_main$1, {
                    key: 0,
                    ids: f.blades,
                    size: 64
                  }, null, 8, ["ids"])) : (openBlock(), createElementBlock("p", _hoisted_12, toDisplayString(__props.id === "night" && f.n < 3 ? "Клинки открывает третья форма." : "Новых нет. Растут дары."), 1))
                ])
              ]);
            }), 128))
          ]),
          createBaseVNode("p", _hoisted_13, [
            _cache[4] || (_cache[4] = createTextVNode("Ещё вам отвечают ничьи клинки: ", -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(free.value, (w, i) => {
              return openBlock(), createElementBlock(Fragment, { key: w }, [
                createVNode(_sfc_main$2, {
                  t: `{${w}}`
                }, null, 8, ["t"]),
                createTextVNode(toDisplayString(i < free.value.length - 1 ? ", " : "."), 1)
              ], 64);
            }), 128)),
            _cache[5] || (_cache[5] = createTextVNode(" С третьей формы свои клинки бьют на 10% сильнее.", -1))
          ])
        ])) : (openBlock(), createElementBlock("section", _hoisted_14, [
          _cache[8] || (_cache[8] = createBaseVNode("h2", null, "Что даёт", -1)),
          createBaseVNode("ul", _hoisted_15, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(own.value.perks, (p) => {
              return openBlock(), createElementBlock("li", { key: p }, toDisplayString(p), 1);
            }), 128))
          ]),
          _cache[9] || (_cache[9] = createBaseVNode("h3", { class: "abyss-arm" }, "Свой клинок", -1)),
          createVNode(_sfc_main$1, {
            ids: ["all_black"],
            size: 140,
            class: "alone"
          }),
          createBaseVNode("p", null, [
            _cache[7] || (_cache[7] = createTextVNode("Клинки других кровей молчат. Отвечают ещё только ничьи: ", -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(free.value, (w, i) => {
              return openBlock(), createElementBlock(Fragment, { key: w }, [
                createVNode(_sfc_main$2, {
                  t: `{${w}}`
                }, null, 8, ["t"]),
                createTextVNode(toDisplayString(i < free.value.length - 1 ? ", " : "."), 1)
              ], 64);
            }), 128))
          ])
        ])),
        createBaseVNode("section", _hoisted_16, [
          _cache[10] || (_cache[10] = createBaseVNode("h2", null, "Путь крови", -1)),
          createBaseVNode("div", _hoisted_17, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(b.value.path, (p) => {
              return openBlock(), createElementBlock("div", {
                key: p.to,
                class: "road-leg"
              }, [
                createBaseVNode("div", _hoisted_18, [
                  createBaseVNode("h3", null, toDisplayString(p.to), 1),
                  p.about ? (openBlock(), createBlock(_sfc_main$2, {
                    key: 0,
                    as: "p",
                    class: "mute",
                    t: p.about
                  }, null, 8, ["t"])) : createCommentVNode("", true)
                ]),
                p.steps.length ? (openBlock(), createElementBlock("ol", _hoisted_19, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(p.steps, (s) => {
                    return openBlock(), createElementBlock("li", { key: s }, [
                      createVNode(_sfc_main$2, {
                        as: "p",
                        t: s
                      }, null, 8, ["t"])
                    ]);
                  }), 128))
                ])) : (openBlock(), createElementBlock("p", _hoisted_20, "???"))
              ]);
            }), 128))
          ]),
          createBaseVNode("p", _hoisted_21, toDisplayString(b.value.last), 1)
        ]),
        __props.id === "techno" ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
          createBaseVNode("section", _hoisted_22, [
            _cache[13] || (_cache[13] = createBaseVNode("h2", null, "Симуляции", -1)),
            createBaseVNode("ul", _hoisted_23, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(sims), (s) => {
                return openBlock(), createElementBlock("li", {
                  key: s.name
                }, [
                  createBaseVNode("div", null, [
                    createBaseVNode("b", _hoisted_24, "«" + toDisplayString(s.name) + "»", 1),
                    createBaseVNode("p", _hoisted_25, toDisplayString(s.gives), 1)
                  ]),
                  createBaseVNode("div", null, [
                    createBaseVNode("p", null, toDisplayString(s.d), 1),
                    createBaseVNode("p", null, [
                      _cache[11] || (_cache[11] = createTextVNode("Открывает: ", -1)),
                      createVNode(_sfc_main$2, {
                        t: s.opens
                      }, null, 8, ["t"]),
                      _cache[12] || (_cache[12] = createTextVNode(".", -1))
                    ])
                  ])
                ]);
              }), 128))
            ]),
            createBaseVNode("ul", _hoisted_26, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(simRules), (r) => {
                return openBlock(), createElementBlock("li", { key: r }, [
                  createVNode(_sfc_main$2, { t: r }, null, 8, ["t"])
                ]);
              }), 128))
            ])
          ]),
          createBaseVNode("section", _hoisted_27, [
            _cache[16] || (_cache[16] = createBaseVNode("h2", null, "Чипы костюма", -1)),
            _cache[17] || (_cache[17] = createBaseVNode("p", null, "Чипы вставляют в нагрудник Боевого костюма. Гнёзд три, у «+1» — четыре, у «+2» — пять. Чем реже чип, тем он сильнее.", -1)),
            createBaseVNode("div", _hoisted_28, [
              createBaseVNode("table", _hoisted_29, [
                createBaseVNode("thead", null, [
                  createBaseVNode("tr", null, [
                    _cache[14] || (_cache[14] = createBaseVNode("th", null, "Чип", -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(chipRarities), ([r, c]) => {
                      return openBlock(), createElementBlock("th", { key: r }, [
                        createBaseVNode("i", {
                          style: normalizeStyle({ background: c })
                        }, null, 4),
                        createTextVNode(toDisplayString(r), 1)
                      ]);
                    }), 128))
                  ])
                ]),
                (openBlock(), createElementBlock(Fragment, null, renderList(groups, (g) => {
                  return createBaseVNode("tbody", { key: g }, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(chips).filter((x) => x.group === g), (c) => {
                      return openBlock(), createElementBlock("tr", {
                        key: c.name
                      }, [
                        createBaseVNode("th", _hoisted_30, [
                          createTextVNode(toDisplayString(c.name), 1),
                          createBaseVNode("span", _hoisted_31, toDisplayString(g.toLowerCase()), 1)
                        ]),
                        (openBlock(), createElementBlock(Fragment, null, renderList(5, (i) => {
                          return createBaseVNode("td", { key: i }, toDisplayString(c.gives[i - 1 - c.from] || ""), 1);
                        }), 64))
                      ]);
                    }), 128))
                  ]);
                }), 64))
              ])
            ]),
            _cache[18] || (_cache[18] = createBaseVNode("h3", { class: "chips-cost" }, "Цена чипа", -1)),
            createBaseVNode("div", _hoisted_32, [
              createBaseVNode("table", _hoisted_33, [
                _cache[15] || (_cache[15] = createBaseVNode("thead", null, [
                  createBaseVNode("tr", null, [
                    createBaseVNode("th", null, "Редкость"),
                    createBaseVNode("th", null, "Атака"),
                    createBaseVNode("th", null, "Защита"),
                    createBaseVNode("th", null, "Способность")
                  ])
                ], -1)),
                createBaseVNode("tbody", null, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(chipPrices), (r) => {
                    return openBlock(), createElementBlock("tr", {
                      key: r[0]
                    }, [
                      createBaseVNode("th", _hoisted_34, toDisplayString(r[0]), 1),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(r.slice(1), (x) => {
                        return openBlock(), createElementBlock("td", { key: x }, toDisplayString(x), 1);
                      }), 128))
                    ]);
                  }), 128))
                ])
              ])
            ])
          ])
        ], 64)) : createCommentVNode("", true),
        b.value.families.length ? (openBlock(), createElementBlock("section", _hoisted_35, [
          _cache[19] || (_cache[19] = createBaseVNode("h2", null, "Во что растут клинки", -1)),
          createBaseVNode("div", _hoisted_36, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(b.value.families, (f) => {
              return openBlock(), createElementBlock("div", {
                key: f.title,
                class: "kins-one"
              }, [
                createBaseVNode("div", null, [
                  createBaseVNode("h3", null, toDisplayString(f.title), 1),
                  createBaseVNode("p", _hoisted_37, toDisplayString(f.note), 1)
                ]),
                createBaseVNode("ol", null, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(f.ids, (w) => {
                    return openBlock(), createElementBlock("li", { key: w }, [
                      createBaseVNode("a", {
                        href: `item/${w}/`
                      }, [
                        createBaseVNode("img", {
                          class: "pixel",
                          src: unref(item)(w).icon,
                          alt: "",
                          width: "96",
                          height: "96",
                          loading: "lazy"
                        }, null, 8, _hoisted_39),
                        createBaseVNode("b", null, toDisplayString(unref(item)(w).name), 1)
                      ], 8, _hoisted_38)
                    ]);
                  }), 128))
                ])
              ]);
            }), 128))
          ])
        ])) : createCommentVNode("", true),
        b.value.gear.length ? (openBlock(), createElementBlock("section", _hoisted_40, [
          _cache[20] || (_cache[20] = createBaseVNode("h2", null, "Снаряжение", -1)),
          createVNode(_sfc_main$1, {
            ids: b.value.gear,
            size: 96
          }, null, 8, ["ids"])
        ])) : createCommentVNode("", true),
        createBaseVNode("section", _hoisted_41, [
          createBaseVNode("div", null, [
            _cache[21] || (_cache[21] = createBaseVNode("h2", null, "Советы", -1)),
            createBaseVNode("ul", _hoisted_42, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(b.value.tips, (t) => {
                return openBlock(), createElementBlock("li", { key: t }, [
                  createVNode(_sfc_main$2, { t }, null, 8, ["t"])
                ]);
              }), 128))
            ])
          ]),
          createBaseVNode("div", null, [
            _cache[22] || (_cache[22] = createBaseVNode("h2", null, "Созвучие с союзником", -1)),
            createBaseVNode("ul", _hoisted_43, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(others.value, (o) => {
                return openBlock(), createElementBlock("li", {
                  key: o.id
                }, [
                  createBaseVNode("img", {
                    src: `banners/${o.id}-mark.webp`,
                    alt: "",
                    width: "36",
                    height: "36"
                  }, null, 8, _hoisted_44),
                  createBaseVNode("p", null, [
                    createBaseVNode("b", null, toDisplayString(o.any ? "С любой другой кровью" : unref(bloods)[o.id].name) + ": " + toDisplayString(o.name.replace(/^./, (c) => c.toLowerCase())) + ".", 1),
                    createTextVNode(" " + toDisplayString(o.gives), 1)
                  ])
                ]);
              }), 128))
            ]),
            _cache[23] || (_cache[23] = createBaseVNode("p", null, [
              createBaseVNode("a", { href: "blood/#accord" }, "Как оно работает")
            ], -1))
          ])
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
