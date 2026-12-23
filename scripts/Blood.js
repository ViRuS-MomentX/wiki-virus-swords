import { u as item, d as brief, v as terminal, i as chips, x as chipRarities, y as chipPrices, q as questions, b as bloods, O as ORDER } from "./index.js";
import { _ as _sfc_main$4 } from "./T.js";
import { c as codex } from "./codex.js";
import { w as watch, a as openBlock, c as createElementBlock, b as createBaseVNode, t as toDisplayString, F as Fragment, e as renderList, u as unref, i as createTextVNode, j as createCommentVNode, B as createVNode, k as ref, p as computed, o as onMounted, g as createBlock, E as normalizeStyle, d as withModifiers, x as withDirectives, y as vModelText, z as withKeys, n as nextTick, r as reactive, v as onBeforeUnmount, h as resolveDynamicComponent } from "./vue.js";
import { f as find } from "./words.js";
import { _ as _sfc_main$5 } from "./Star.js";
import "./stars.js";
const _hoisted_1$3 = { class: "book" };
const _hoisted_2$3 = { class: "leaf leaf-voice" };
const _hoisted_3$3 = ["src"];
const _hoisted_4$3 = { class: "voice" };
const _hoisted_5$2 = { class: "leaf-short" };
const _hoisted_6$2 = { key: 0 };
const _hoisted_7$2 = ["href"];
const _hoisted_8$2 = { class: "leaf leaf-facts" };
const _hoisted_9$2 = ["id", "aria-selected", "tabindex", "onClick"];
const _hoisted_10$1 = ["aria-labelledby"];
const _hoisted_11$1 = { class: "forms" };
const _hoisted_12$1 = { class: "form-gives" };
const _hoisted_13$1 = { key: 0 };
const _hoisted_14$1 = ["href"];
const _hoisted_15$1 = { class: "chain" };
const _hoisted_16$1 = ["href"];
const _hoisted_17 = ["src"];
const _hoisted_18 = { key: 0 };
const _hoisted_19 = { class: "path" };
const _hoisted_20 = { class: "chain loose" };
const _hoisted_21 = ["href"];
const _hoisted_22 = ["src"];
const _hoisted_23 = { key: 0 };
const _hoisted_24 = {
  key: 2,
  class: "gear"
};
const _hoisted_25 = ["href"];
const _hoisted_26 = ["src"];
const _hoisted_27 = ["href"];
const _hoisted_28 = { class: "tips" };
const _hoisted_29 = { class: "leaf-title" };
const _sfc_main$3 = {
  __name: "Book",
  props: { id: String, blood: Object, hash: String },
  setup(__props) {
    const props = __props;
    const RIBBONS = [["forms", "Формы"], ["blades", "Клинки"], ["gear", "Вещи"], ["tips", "Советы"]];
    const open = ref("forms");
    watch(() => [props.id, props.hash], () => {
      const h = (props.hash || "").slice(1);
      open.value = RIBBONS.some((r) => r[0] === h) ? h : "forms";
    }, { immediate: true });
    const perks = computed(() => codex.blood.find((b) => b.id === props.id).perks);
    const forms = computed(() => props.blood.ways.map((how, i) => ({ how, gives: perks.value[i] })));
    function turn(e) {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const at = (RIBBONS.findIndex((r) => r[0] === open.value) + step + RIBBONS.length) % RIBBONS.length;
      open.value = RIBBONS[at][0];
      e.currentTarget.children[at].focus();
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("article", _hoisted_1$3, [
        createBaseVNode("div", _hoisted_2$3, [
          createBaseVNode("img", {
            class: "pixel",
            src: `images/crests/${__props.id}.png`,
            alt: "",
            width: "128",
            height: "128"
          }, null, 8, _hoisted_3$3),
          createBaseVNode("h1", null, toDisplayString(__props.blood.full), 1),
          createBaseVNode("div", _hoisted_4$3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.blood.voice, (v) => {
              return openBlock(), createElementBlock("p", { key: v }, toDisplayString(v), 1);
            }), 128))
          ]),
          _cache[1] || (_cache[1] = createBaseVNode("p", { class: "leaf-sign" }, "Путеводитель", -1)),
          createBaseVNode("div", _hoisted_5$2, [
            createBaseVNode("p", null, [
              createBaseVNode("b", null, toDisplayString(__props.blood.short), 1)
            ]),
            createBaseVNode("p", null, toDisplayString(__props.blood.fits), 1),
            __props.blood.home ? (openBlock(), createElementBlock("p", _hoisted_6$2, [
              createBaseVNode("a", {
                href: `world/${__props.blood.home}/`
              }, toDisplayString(unref(codex).blood.find((b) => b.id === __props.id).sanctum), 9, _hoisted_7$2),
              _cache[0] || (_cache[0] = createTextVNode(" — её дом.", -1))
            ])) : createCommentVNode("", true)
          ])
        ]),
        createBaseVNode("div", _hoisted_8$2, [
          createBaseVNode("div", {
            class: "ribbons",
            role: "tablist",
            "aria-label": "Страницы книги",
            onKeydown: turn
          }, [
            (openBlock(), createElementBlock(Fragment, null, renderList(RIBBONS, ([r, name]) => {
              return createBaseVNode("button", {
                id: `tab-${r}`,
                key: r,
                type: "button",
                role: "tab",
                "aria-selected": open.value === r,
                tabindex: open.value === r ? 0 : -1,
                "aria-controls": "leaf",
                onClick: ($event) => open.value = r
              }, toDisplayString(name), 9, _hoisted_9$2);
            }), 64))
          ], 32),
          createBaseVNode("div", {
            id: "leaf",
            class: "leaf-in",
            role: "tabpanel",
            "aria-labelledby": `tab-${open.value}`
          }, [
            open.value === "forms" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createBaseVNode("ol", _hoisted_11$1, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(forms.value, (f, i) => {
                  return openBlock(), createElementBlock("li", { key: i }, [
                    createBaseVNode("div", null, [
                      createBaseVNode("p", _hoisted_12$1, toDisplayString(f.gives), 1),
                      createVNode(_sfc_main$4, {
                        as: "p",
                        class: "form-how",
                        t: f.how
                      }, null, 8, ["t"])
                    ])
                  ]);
                }), 128))
              ]),
              __props.blood.ask ? (openBlock(), createElementBlock("p", _hoisted_13$1, [
                createBaseVNode("b", null, toDisplayString(__props.blood.ask.text), 1),
                _cache[2] || (_cache[2] = createTextVNode()),
                createBaseVNode("a", {
                  href: __props.blood.ask.href
                }, "Открыть дело", 8, _hoisted_14$1)
              ])) : createCommentVNode("", true),
              createBaseVNode("p", null, toDisplayString(__props.blood.last), 1)
            ], 64)) : open.value === "blades" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(__props.blood.paths, (p) => {
                return openBlock(), createElementBlock("section", {
                  key: p.title,
                  class: "path"
                }, [
                  createBaseVNode("h3", null, toDisplayString(p.title), 1),
                  createBaseVNode("p", null, toDisplayString(p.note), 1),
                  createBaseVNode("div", _hoisted_15$1, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(p.ids, (b) => {
                      return openBlock(), createElementBlock("a", {
                        key: b,
                        href: `item/${b}/`
                      }, [
                        createBaseVNode("img", {
                          class: "pixel",
                          src: unref(item)(b).icon,
                          alt: "",
                          width: "64",
                          height: "64",
                          loading: "lazy"
                        }, null, 8, _hoisted_17),
                        createBaseVNode("b", null, toDisplayString(unref(item)(b).name), 1),
                        unref(item)(b).blood === __props.id && unref(item)(b).form ? (openBlock(), createElementBlock("span", _hoisted_18, toDisplayString(unref(item)(b).form) + "-я форма", 1)) : createCommentVNode("", true)
                      ], 8, _hoisted_16$1);
                    }), 128))
                  ])
                ]);
              }), 128)),
              createBaseVNode("section", _hoisted_19, [
                _cache[3] || (_cache[3] = createBaseVNode("h3", null, "Без родословной", -1)),
                _cache[4] || (_cache[4] = createBaseVNode("p", null, "Эти не вырастают из других: их находят, собирают или заслуживают.", -1)),
                createBaseVNode("div", _hoisted_20, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(__props.blood.loose, (b) => {
                    return openBlock(), createElementBlock("a", {
                      key: b,
                      href: `item/${b}/`
                    }, [
                      createBaseVNode("img", {
                        class: "pixel",
                        src: unref(item)(b).icon,
                        alt: "",
                        width: "64",
                        height: "64",
                        loading: "lazy"
                      }, null, 8, _hoisted_22),
                      createBaseVNode("b", null, toDisplayString(unref(item)(b).name), 1),
                      unref(item)(b).form ? (openBlock(), createElementBlock("span", _hoisted_23, toDisplayString(unref(item)(b).form) + "-я форма", 1)) : createCommentVNode("", true)
                    ], 8, _hoisted_21);
                  }), 128))
                ])
              ])
            ], 64)) : open.value === "gear" ? (openBlock(), createElementBlock("ul", _hoisted_24, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(__props.blood.gear, (g) => {
                var _a, _b;
                return openBlock(), createElementBlock("li", { key: g }, [
                  createBaseVNode("a", {
                    href: `item/${g}/`
                  }, [
                    createBaseVNode("img", {
                      class: "pixel",
                      src: unref(item)(g).icon,
                      alt: "",
                      width: "56",
                      height: "56",
                      loading: "lazy"
                    }, null, 8, _hoisted_26)
                  ], 8, _hoisted_25),
                  createBaseVNode("div", null, [
                    createBaseVNode("h3", null, [
                      createBaseVNode("a", {
                        href: `item/${g}/`
                      }, toDisplayString(unref(item)(g).name), 9, _hoisted_27)
                    ]),
                    createBaseVNode("p", null, toDisplayString(((_a = unref(brief)[g]) == null ? void 0 : _a[1]) || ((_b = unref(item)(g).abilities[0]) == null ? void 0 : _b.text) || unref(item)(g).lore.filter(Boolean).slice(0, 2).join(" ")), 1)
                  ])
                ]);
              }), 128))
            ])) : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
              createBaseVNode("ul", _hoisted_28, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(__props.blood.tips, (t) => {
                  return openBlock(), createElementBlock("li", { key: t }, [
                    createVNode(_sfc_main$4, {
                      as: "p",
                      t
                    }, null, 8, ["t"])
                  ]);
                }), 128))
              ]),
              createBaseVNode("div", _hoisted_29, [
                createBaseVNode("h3", null, "Звание «" + toDisplayString(__props.blood.title.name) + "»", 1),
                createBaseVNode("p", null, toDisplayString(__props.blood.title.how), 1),
                _cache[5] || (_cache[5] = createBaseVNode("p", null, "Оно встанет перед ником навсегда.", -1))
              ])
            ], 64))
          ], 8, _hoisted_10$1)
        ])
      ]);
    };
  }
};
const _hoisted_1$2 = { class: "lab-room" };
const _hoisted_2$2 = { class: "glass" };
const _hoisted_3$2 = { class: "glass-lead" };
const _hoisted_4$2 = { class: "term" };
const _hoisted_5$1 = { class: "term-block" };
const _hoisted_6$1 = { class: "term-ask" };
const _hoisted_7$1 = {
  key: 0,
  class: "term-forms"
};
const _hoisted_8$1 = {
  key: 1,
  class: "term-forms"
};
const _hoisted_9$1 = { class: "scroll" };
const _hoisted_10 = { scope: "row" };
const _hoisted_11 = { class: "scroll" };
const _hoisted_12 = {
  key: 4,
  class: "term-blades"
};
const _hoisted_13 = ["href"];
const _hoisted_14 = ["src"];
const _hoisted_15 = { class: "term-keys" };
const _hoisted_16 = ["onClick"];
const _sfc_main$2 = {
  __name: "Terminal",
  props: { id: String, blood: Object, hash: String },
  setup(__props) {
    const props = __props;
    const shown = terminal.filter((c) => !c.secret);
    const perks = codex.blood.find((b) => b.id === "techno").perks;
    const blades = codex.blood.find((b) => b.id === "techno").weapons;
    const log = reactive([]);
    const typed = ref("");
    const past = [];
    let at = 0;
    const screen = ref(null);
    function answer(text) {
      const ask = text.trim().toLowerCase().replace(/ё/g, "е").replace(/^[>/]+\s*/, "");
      if (!ask) return null;
      const all = (c) => [c.id, c.label, ...c.words || []].filter(Boolean).map((w) => w.toLowerCase().replace(/ё/g, "е"));
      return terminal.find((c) => all(c).includes(ask)) || ask.length > 3 && terminal.find((c) => !c.secret && all(c).some((w) => find(ask, w))) || { id: "?", lines: [`Команда «${text.trim()}» не найдена.`, "Нажмите любую из списка ниже. Я не обижусь."] };
    }
    async function run(text, quiet) {
      var _a;
      const c = answer(text);
      if (!c) return;
      past.push(text);
      at = past.length;
      log.push({ ask: text, c, key: log.length });
      typed.value = "";
      await nextTick();
      if (quiet) return;
      const last = (_a = screen.value) == null ? void 0 : _a.lastElementChild;
      if (last) screen.value.scrollTo({ top: last.offsetTop - 14, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
    function recall(step) {
      if (!past.length) return;
      at = Math.max(0, Math.min(past.length, at + step));
      typed.value = past[at] || "";
    }
    const fromHash = () => {
      const h = decodeURIComponent((props.hash || "").slice(1));
      if (h) run(h);
    };
    onMounted(() => props.hash ? fromHash() : run(shown[0].label, true));
    watch(() => props.hash, fromHash);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("article", _hoisted_1$2, [
        createBaseVNode("div", _hoisted_2$2, [
          createBaseVNode("h1", null, toDisplayString(__props.blood.full), 1),
          createBaseVNode("p", _hoisted_3$2, toDisplayString(__props.blood.short) + " " + toDisplayString(__props.blood.fits) + " Про неё рассказывает ZorahM-GPT, разум Древней фабрики.", 1)
        ]),
        createBaseVNode("div", _hoisted_4$2, [
          createBaseVNode("div", {
            ref_key: "screen",
            ref: screen,
            class: "term-screen",
            role: "log",
            "aria-label": "Терминал",
            tabindex: "0"
          }, [
            createBaseVNode("div", _hoisted_5$1, [
              _cache[4] || (_cache[4] = createBaseVNode("p", null, "ZorahM-GPT, сборка 0000. Веса загружены: 100%.", -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(__props.blood.voice, (v) => {
                return openBlock(), createElementBlock("p", { key: v }, toDisplayString(v), 1);
              }), 128)),
              _cache[5] || (_cache[5] = createBaseVNode("p", null, "Выберите команду внизу или введите свою.", -1))
            ]),
            (openBlock(true), createElementBlock(Fragment, null, renderList(log, (l) => {
              return openBlock(), createElementBlock("div", {
                key: l.key,
                class: "term-block"
              }, [
                createBaseVNode("p", _hoisted_6$1, "> " + toDisplayString(l.ask), 1),
                (openBlock(true), createElementBlock(Fragment, null, renderList(l.c.lines, (t) => {
                  return openBlock(), createBlock(_sfc_main$4, {
                    key: t,
                    as: "p",
                    t
                  }, null, 8, ["t"]);
                }), 128)),
                l.c.table === "ways" ? (openBlock(), createElementBlock("ol", _hoisted_7$1, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(__props.blood.ways, (w, i) => {
                    return openBlock(), createElementBlock("li", { key: i }, [
                      createBaseVNode("b", null, toDisplayString(i + 1), 1),
                      createVNode(_sfc_main$4, {
                        as: "p",
                        t: w
                      }, null, 8, ["t"])
                    ]);
                  }), 128))
                ])) : createCommentVNode("", true),
                l.c.table === "perks" ? (openBlock(), createElementBlock("ol", _hoisted_8$1, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(perks), (p, i) => {
                    return openBlock(), createElementBlock("li", { key: i }, [
                      createBaseVNode("b", null, toDisplayString(i + 1), 1),
                      createBaseVNode("p", null, toDisplayString(p), 1)
                    ]);
                  }), 128))
                ])) : createCommentVNode("", true),
                l.c.table === "chips" ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                  _cache[8] || (_cache[8] = createBaseVNode("p", null, "Чипы ставятся в нагрудник костюма: ПКМ чипом в руке. Снять — Shift + ПКМ. Два одинаковых не встают, способность — только одна.", -1)),
                  createBaseVNode("div", _hoisted_9$1, [
                    createBaseVNode("table", null, [
                      _cache[6] || (_cache[6] = createBaseVNode("thead", null, [
                        createBaseVNode("tr", null, [
                          createBaseVNode("th", null, "Чип"),
                          createBaseVNode("th", null, "Группа"),
                          createBaseVNode("th", null, "По редкости, от слабого к сильному")
                        ])
                      ], -1)),
                      createBaseVNode("tbody", null, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(chips), (c) => {
                          return openBlock(), createElementBlock("tr", {
                            key: c.name
                          }, [
                            createBaseVNode("th", _hoisted_10, toDisplayString(c.name), 1),
                            createBaseVNode("td", null, toDisplayString(c.group), 1),
                            createBaseVNode("td", null, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(c.gives, (g, i) => {
                                return openBlock(), createElementBlock("span", {
                                  key: i,
                                  style: normalizeStyle({ color: unref(chipRarities)[c.from + i][1] })
                                }, toDisplayString(g) + toDisplayString(i + 1 < c.gives.length ? ", " : ""), 5);
                              }), 128))
                            ])
                          ]);
                        }), 128))
                      ])
                    ])
                  ]),
                  createBaseVNode("p", null, [
                    _cache[7] || (_cache[7] = createTextVNode("Цвета: ", -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(chipRarities), (r, i) => {
                      return openBlock(), createElementBlock("span", {
                        key: r[0],
                        style: normalizeStyle({ color: r[1] })
                      }, toDisplayString(r[0]) + toDisplayString(i + 1 < unref(chipRarities).length ? ", " : "."), 5);
                    }), 128))
                  ])
                ], 64)) : createCommentVNode("", true),
                l.c.table === "prices" ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  createBaseVNode("div", _hoisted_11, [
                    createBaseVNode("table", null, [
                      _cache[9] || (_cache[9] = createBaseVNode("thead", null, [
                        createBaseVNode("tr", null, [
                          createBaseVNode("th", null, "Редкость"),
                          createBaseVNode("th", null, "Атака"),
                          createBaseVNode("th", null, "Защита"),
                          createBaseVNode("th", null, "Способность")
                        ])
                      ], -1)),
                      createBaseVNode("tbody", null, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(chipPrices), (r, i) => {
                          return openBlock(), createElementBlock("tr", {
                            key: r[0]
                          }, [
                            createBaseVNode("th", {
                              scope: "row",
                              style: normalizeStyle({ color: unref(chipRarities)[i][1] })
                            }, toDisplayString(r[0]), 5),
                            createBaseVNode("td", null, toDisplayString(r[1]), 1),
                            createBaseVNode("td", null, toDisplayString(r[2]), 1),
                            createBaseVNode("td", null, toDisplayString(r[3]), 1)
                          ]);
                        }), 128))
                      ])
                    ])
                  ]),
                  _cache[10] || (_cache[10] = createBaseVNode("p", null, "Улучшить чип стоит столько же, сколько собрать новый этой редкости.", -1))
                ], 64)) : createCommentVNode("", true),
                l.c.table === "blades" ? (openBlock(), createElementBlock("div", _hoisted_12, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(blades), (b) => {
                    return openBlock(), createElementBlock("a", {
                      key: b.id,
                      href: `item/${b.id}/`
                    }, [
                      createBaseVNode("img", {
                        class: "pixel",
                        src: unref(item)(b.id).icon,
                        alt: "",
                        width: "64",
                        height: "64"
                      }, null, 8, _hoisted_14),
                      createBaseVNode("b", null, toDisplayString(unref(item)(b.id).name), 1),
                      createBaseVNode("span", null, "с " + toDisplayString(b.form) + "-й формы", 1)
                    ], 8, _hoisted_13);
                  }), 128))
                ])) : createCommentVNode("", true),
                l.c.id === "звёзды" ? (openBlock(), createBlock(_sfc_main$5, {
                  key: 5,
                  id: "terminal"
                })) : createCommentVNode("", true)
              ]);
            }), 128))
          ], 512),
          createBaseVNode("form", {
            class: "term-line",
            onSubmit: _cache[3] || (_cache[3] = withModifiers(($event) => run(typed.value), ["prevent"]))
          }, [
            _cache[11] || (_cache[11] = createBaseVNode("label", { for: "cmd" }, ">", -1)),
            withDirectives(createBaseVNode("input", {
              id: "cmd",
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => typed.value = $event),
              type: "text",
              autocomplete: "off",
              autocapitalize: "off",
              spellcheck: "false",
              "aria-label": "Команда",
              placeholder: "введите команду",
              onKeydown: [
                _cache[1] || (_cache[1] = withKeys(withModifiers(($event) => recall(-1), ["prevent"]), ["up"])),
                _cache[2] || (_cache[2] = withKeys(withModifiers(($event) => recall(1), ["prevent"]), ["down"]))
              ]
            }, null, 544), [
              [vModelText, typed.value]
            ])
          ], 32),
          createBaseVNode("div", _hoisted_15, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(shown), (c) => {
              return openBlock(), createElementBlock("button", {
                key: c.id,
                type: "button",
                onClick: ($event) => run(c.label)
              }, toDisplayString(c.label), 9, _hoisted_16);
            }), 128))
          ])
        ])
      ]);
    };
  }
};
const _hoisted_1$1 = { class: "dark" };
const _hoisted_2$1 = { class: "voice dark-voice" };
const _hoisted_3$1 = { class: "soft" };
const _hoisted_4$1 = { class: "dark-ask" };
const _hoisted_5 = ["aria-pressed", "onClick"];
const _hoisted_6 = {
  class: "dark-answer voice",
  role: "status"
};
const _hoisted_7 = { key: 0 };
const _hoisted_8 = {
  class: "dark-blade",
  href: "item/all_black/"
};
const _hoisted_9 = ["src"];
const W = 72, H = 40;
const _sfc_main$1 = {
  __name: "Watcher",
  props: { id: String, blood: Object },
  setup(__props) {
    const asked = reactive(/* @__PURE__ */ new Set([0]));
    const now = ref(0);
    const all = computed(() => asked.size === questions.length);
    function ask(i) {
      now.value = i;
      asked.add(i);
    }
    const canvas = ref(null);
    let raf, look = [0, 0], at = [0, 0], lid = 1, blink = 0, idle = 0;
    const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    function draw() {
      var _a;
      const ctx = (_a = canvas.value) == null ? void 0 : _a.getContext("2d");
      if (!ctx) return;
      const img = ctx.createImageData(W, H);
      const put = (x, y, c) => {
        const k = (y * W + x) * 4;
        img.data.set([...c, 255], k);
      };
      for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) {
        const u = (x + 0.5 - W / 2) / (W / 2 - 1), half = (H / 2 - 2) * Math.pow(Math.max(0, 1 - u * u), 0.8) * lid;
        const v = y + 0.5 - H / 2;
        if (Math.abs(v) > half + 1.2) continue;
        if (Math.abs(v) > half - 0.9) {
          put(x, y, [201, 155, 255]);
          continue;
        }
        const dx = x + 0.5 - W / 2 - at[0], dy = v - at[1], r = Math.hypot(dx, dy);
        if (Math.abs(dx) < 2.1 * (1 - Math.abs(dy) / 10) && Math.abs(dy) < 10) put(x, y, [8, 2, 18]);
        else if (r < 13) put(x, y, r > 11.6 ? [92, 38, 160] : (Math.round(Math.atan2(dy, dx) * 9) + Math.round(r / 3)) % 3 ? [139, 74, 224] : [176, 112, 255]);
        else put(x, y, r < 15 ? [44, 20, 74] : [28, 12, 50]);
      }
      ctx.putImageData(img, 0, 0);
    }
    function tick(t) {
      if (t - idle > 4e3) look = [Math.sin(t / 2600) * 9, Math.sin(t / 1900) * 2];
      at = at.map((a, i) => a + (look[i] - a) * 0.12);
      if (t > blink + 5200) blink = t;
      const b = (t - blink) / 260;
      lid = b < 1 ? Math.abs(1 - b * 2) : 1;
      draw();
      raf = requestAnimationFrame(tick);
    }
    function follow(e) {
      var _a;
      const r = (_a = canvas.value) == null ? void 0 : _a.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1, far = Math.min(1, d / 420);
      look = [dx / d * 17 * far, dy / d * 5 * far];
      idle = performance.now();
    }
    onMounted(() => {
      draw();
      if (!still()) {
        addEventListener("pointermove", follow);
        raf = requestAnimationFrame(tick);
      }
    });
    onBeforeUnmount(() => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", follow);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("article", _hoisted_1$1, [
        createBaseVNode("canvas", {
          ref_key: "canvas",
          ref: canvas,
          class: "pixel eye",
          width: W,
          height: H,
          role: "img",
          "aria-label": "Глаз Наблюдателя"
        }, null, 512),
        createBaseVNode("h1", null, toDisplayString(__props.blood.full), 1),
        createBaseVNode("div", _hoisted_2$1, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.blood.voice, (v) => {
            return openBlock(), createElementBlock("p", { key: v }, toDisplayString(v), 1);
          }), 128))
        ]),
        createBaseVNode("p", _hoisted_3$1, toDisplayString(__props.blood.short) + " Спрашивайте. Отвечает Наблюдатель.", 1),
        createBaseVNode("div", _hoisted_4$1, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(questions), (q, i) => {
            return openBlock(), createElementBlock("button", {
              key: q.q,
              type: "button",
              class: "pick",
              "aria-pressed": now.value === i,
              onClick: ($event) => ask(i)
            }, toDisplayString(q.q), 9, _hoisted_5);
          }), 128))
        ]),
        createBaseVNode("div", _hoisted_6, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(questions)[now.value].a, (a) => {
            return openBlock(), createBlock(_sfc_main$4, {
              key: a,
              as: "p",
              t: a
            }, null, 8, ["t"]);
          }), 128)),
          all.value ? (openBlock(), createElementBlock("p", _hoisted_7, [
            createVNode(_sfc_main$5, { id: "eye" })
          ])) : createCommentVNode("", true)
        ]),
        createBaseVNode("a", _hoisted_8, [
          createBaseVNode("img", {
            class: "pixel",
            src: unref(item)("all_black").icon,
            alt: "",
            width: "128",
            height: "128"
          }, null, 8, _hoisted_9),
          _cache[0] || (_cache[0] = createBaseVNode("span", null, [
            createBaseVNode("b", null, "Все-Чёрный"),
            createTextVNode("Единственный клинок бездны")
          ], -1))
        ])
      ]);
    };
  }
};
const _hoisted_1 = { class: "page" };
const _hoisted_2 = {
  class: "kin",
  "aria-label": "Другая кровь"
};
const _hoisted_3 = ["href", "aria-current"];
const _hoisted_4 = ["src"];
const _sfc_main = {
  __name: "Blood",
  props: { id: String, hash: String },
  setup(__props) {
    const props = __props;
    const blood = computed(() => bloods[props.id]);
    const guide = computed(() => ({ book: _sfc_main$3, terminal: _sfc_main$2, eye: _sfc_main$1 })[blood.value.guide]);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("nav", _hoisted_2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(ORDER), (b) => {
            return openBlock(), createElementBlock("a", {
              key: b,
              href: `blood/${b}/`,
              "aria-current": b === __props.id ? "page" : null
            }, [
              createBaseVNode("img", {
                class: "pixel",
                src: `images/crests/${b}.png`,
                alt: "",
                width: "40",
                height: "40"
              }, null, 8, _hoisted_4),
              createBaseVNode("span", null, toDisplayString(unref(bloods)[b].name), 1)
            ], 8, _hoisted_3);
          }), 128))
        ]),
        (openBlock(), createBlock(resolveDynamicComponent(guide.value), {
          id: __props.id,
          blood: blood.value,
          hash: __props.hash
        }, null, 8, ["id", "blood", "hash"]))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
