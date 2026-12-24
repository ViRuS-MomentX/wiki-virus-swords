const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./model3d.js","./three.js"])))=>i.map(i=>d[i]);
import { _ as __vitePreload, b as bloods, D as called, d as brief, o as plural, p as places, j as item, F as altarOf, E as recipeOf, K as growsInto, L as spentOn } from "./index.js";
import { o as opens, a as alsoFound, u as uses, h as howto, r as riddles } from "./howto.js";
import { c as cases } from "./secrets2.js";
import { _ as _sfc_main$4 } from "./Blades.js";
import { _ as _sfc_main$2 } from "./Grid.js";
import { _ as _sfc_main$5 } from "./Slot.js";
import { c as codex } from "./codex.js";
import { o as onMounted, v as onBeforeUnmount, a as openBlock, c as createElementBlock, b as createBaseVNode, i as createCommentVNode, j as normalizeClass, k as ref, w as watch, f as createBlock, h as createTextVNode, t as toDisplayString, H as normalizeStyle, F as Fragment, e as renderList, B as createVNode, u as unref, p as computed } from "./vue.js";
import { _ as _sfc_main$3 } from "./T.js";
const _hoisted_1$1 = ["tabindex", "role", "aria-label"];
const _hoisted_2$1 = ["src"];
const _hoisted_3$1 = {
  key: 0,
  class: "stage-note"
};
const _sfc_main$1 = {
  __name: "Stage",
  props: { item: Object },
  setup(__props) {
    const props = __props;
    const host = ref(null), canvas = ref(null), ready = ref(false);
    const palette = codex.rarities[props.item.rarity].palette;
    let lib, renderer, scene, camera, holder, soft, ctx, quads, raf, last = 0, clock = 0, yaw = -0.42, swing = 0, drag = null, gone = false;
    let sizer, seen, visible = true, still = false;
    function resize() {
      const c = canvas.value, r = c.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2);
      if (!r.width) return;
      if (renderer) {
        renderer.setPixelRatio(k);
        renderer.setSize(r.width, r.height, false);
        camera.aspect = r.width / r.height;
        camera.updateProjectionMatrix();
      } else {
        c.width = Math.min(900, r.width * k);
        c.height = c.width * r.height / r.width;
      }
    }
    function frame(now) {
      raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
      const dt = Math.min(0.05, (now - last) / 1e3);
      last = now;
      clock += dt;
      if (!drag) {
        yaw += (still ? 0 : dt * 0.32) + swing;
        swing *= 0.93;
      }
      const lift = still ? 0 : Math.sin(clock * 2) * 0.06;
      if (renderer) {
        holder.rotation.y = yaw;
        holder.position.y = lift;
        lib.animate(Math.floor(clock * 20));
        renderer.render(scene, camera);
      } else if (quads) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        soft.draw(ctx, canvas.value.width, canvas.value.height, quads, yaw, lift);
      }
    }
    const run = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const down = (e) => {
      drag = e.clientX;
      host.value.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (drag !== null) {
        swing = (e.clientX - drag) * 0.011;
        yaw += swing;
        drag = e.clientX;
      }
    };
    const up = () => {
      drag = null;
    };
    function key(e) {
      const s = { ArrowLeft: -0.09, ArrowRight: 0.09 }[e.key];
      if (s) {
        e.preventDefault();
        swing = s;
        run();
      }
    }
    onMounted(async () => {
      var _a;
      if (!props.item.model3d) return;
      still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const file = await fetch(`models/${props.item.id}.json`).then((r) => r.ok ? r.json() : null).catch(() => null);
      if (!file || gone) return;
      const probe = document.createElement("canvas").getContext("webgl2");
      if (probe) {
        (_a = probe.getExtension("WEBGL_lose_context")) == null ? void 0 : _a.loseContext();
        lib = await __vitePreload(() => import("./model3d.js"), true ? __vite__mapDeps([0,1]) : void 0, import.meta.url);
        if (gone) return;
        const { THREE } = lib;
        lib.use(file);
        renderer = new THREE.WebGLRenderer({ canvas: canvas.value, alpha: true, antialias: true });
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
        camera.position.set(0, 0.35, 7.2);
        camera.lookAt(0, 0.1, 0);
        scene.add(new THREE.AmbientLight(16777215, 1.9));
        const sun = new THREE.DirectionalLight(16777215, 1.5);
        sun.position.set(2, 3, 4);
        const back = new THREE.DirectionalLight(new THREE.Color(palette[1]), 1.6);
        back.position.set(-3, 1, -4);
        holder = new THREE.Group();
        holder.add(lib.build(2.9));
        scene.add(sun, back, holder);
      } else {
        soft = await __vitePreload(() => import("./soft3d.js"), true ? [] : void 0, import.meta.url);
        soft.use(file);
        ctx = canvas.value.getContext("2d");
        quads = await soft.build(2.9);
      }
      if (gone) return;
      sizer = new ResizeObserver(resize);
      sizer.observe(canvas.value);
      resize();
      seen = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible) run();
      });
      seen.observe(canvas.value);
      document.addEventListener("visibilitychange", run);
      ready.value = true;
      run();
    });
    onBeforeUnmount(() => {
      gone = true;
      cancelAnimationFrame(raf);
      sizer == null ? void 0 : sizer.disconnect();
      seen == null ? void 0 : seen.disconnect();
      document.removeEventListener("visibilitychange", run);
      if (renderer) {
        lib.dispose(holder);
        renderer.dispose();
        renderer.forceContextLoss();
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "host",
        ref: host,
        class: normalizeClass(["stage", { ready: ready.value }]),
        tabindex: __props.item.model3d ? 0 : null,
        role: __props.item.model3d ? "img" : null,
        "aria-label": __props.item.model3d ? `${__props.item.name}, объёмная модель. Стрелки влево и вправо поворачивают` : null,
        onPointerdown: down,
        onPointermove: move,
        onPointerup: up,
        onPointercancel: up,
        onKeydown: key
      }, [
        createBaseVNode("img", {
          class: "pixel",
          src: __props.item.icon,
          alt: "",
          width: "256",
          height: "256"
        }, null, 8, _hoisted_2$1),
        createBaseVNode("canvas", {
          ref_key: "canvas",
          ref: canvas,
          "aria-hidden": "true"
        }, null, 512),
        __props.item.model3d ? (openBlock(), createElementBlock("p", _hoisted_3$1, "Можно крутить")) : createCommentVNode("", true)
      ], 42, _hoisted_1$1);
    };
  }
};
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "item" };
const _hoisted_3 = { class: "item-look" };
const _hoisted_4 = { class: "item-main" };
const _hoisted_5 = { class: "item-rarity" };
const _hoisted_6 = {
  key: 0,
  class: "item-facts"
};
const _hoisted_7 = ["href"];
const _hoisted_8 = ["href"];
const _hoisted_9 = {
  key: 1,
  class: "item-lore"
};
const _hoisted_10 = { class: "item-cols" };
const _hoisted_11 = { key: 0 };
const _hoisted_12 = ["href"];
const _hoisted_13 = {
  key: 1,
  class: "steps"
};
const _hoisted_14 = {
  key: 0,
  class: "mute"
};
const _hoisted_15 = {
  key: 1,
  class: "item-or"
};
const _hoisted_16 = { key: 0 };
const _hoisted_17 = { class: "steps" };
const _hoisted_18 = { key: 0 };
const _hoisted_19 = { key: 1 };
const _hoisted_20 = { class: "price" };
const _hoisted_21 = ["href"];
const _hoisted_22 = { key: 0 };
const _hoisted_23 = {
  key: 0,
  class: "lead item-brief"
};
const _hoisted_24 = { class: "skills" };
const _hoisted_25 = ["open"];
const _hoisted_26 = { key: 0 };
const _hoisted_27 = {
  key: 0,
  class: "mute"
};
const _hoisted_28 = { key: 1 };
const _hoisted_29 = { class: "lead" };
const _hoisted_30 = { key: 2 };
const _hoisted_31 = { key: 1 };
const _hoisted_32 = { key: 2 };
const _hoisted_33 = {
  key: 0,
  class: "part"
};
const _hoisted_34 = {
  key: 1,
  class: "part"
};
const _hoisted_35 = { class: "price wide" };
const _sfc_main = {
  __name: "Item",
  props: { id: String },
  setup(__props) {
    const props = __props;
    const it = computed(() => item(props.id));
    const rarity = computed(() => codex.rarities[it.value.rarity]);
    const ways = computed(() => altarOf(props.id));
    const recipe = computed(() => recipeOf(props.id));
    const steps = computed(() => howto[props.id]);
    const secret = computed(() => {
      var _a;
      return ((_a = steps.value) == null ? void 0 : _a[0]) === "???";
    });
    const riddle = computed(() => cases.find((c) => c.id === riddles[props.id]));
    const into = computed(() => growsInto(props.id).filter((k) => k !== "all_black" || it.value.blood));
    const spent = computed(() => spentOn(props.id).filter((k) => !into.value.includes(k)));
    const place = (at) => {
      const e = Object.entries(places).find(([, p]) => p.name === at);
      return e && `${e[1].kind}/${e[0]}/`;
    };
    const lore = computed(() => it.value.kind === "armour" ? [] : it.value.lore.join("\n").split("\n\n").map((l) => l.replace(/\n/g, " ").replace(/ ([:,.])/g, "$1").trim()).filter(Boolean));
    const keys = (t) => t.replace(/удерживать пра(вую кнопку|вый клик)/i, (m) => m[0] === "У" ? "Зажать ПКМ" : "зажать ПКМ").replace(/правый клик/i, "ПКМ");
    const all = ref(false);
    watch(() => props.id, () => {
      all.value = false;
    });
    const formOf = (w) => {
      var _a;
      return w.result === "all_black" ? Math.max(w.form, ((_a = item(w.from)) == null ? void 0 : _a.form) || 0) : w.form;
    };
    const facts = computed(() => {
      const i = it.value, out = [];
      const num = (n) => String(n).replace(".", ",");
      if (i.kind === "weapon") out.push(["Урон", num(i.damage)], ["Ударов в секунду", num(i.speed)]);
      if (i.kind === "armour") out.push(["Броня", num(i.armour)], ["Твёрдость", num(i.toughness)]);
      if (i.kind !== "material") out.push(["Кому отвечает", i.blood ? null : "любой крови"]);
      return out;
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("article", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            (openBlock(), createBlock(_sfc_main$1, {
              key: __props.id,
              item: it.value
            }, null, 8, ["item"]))
          ]),
          createBaseVNode("div", _hoisted_4, [
            _cache[2] || (_cache[2] = createBaseVNode("a", {
              class: "head-up",
              href: "arsenal/"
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
              createTextVNode("Арсенал")
            ], -1)),
            createBaseVNode("h1", null, toDisplayString(it.value.name), 1),
            createBaseVNode("p", _hoisted_5, [
              createBaseVNode("span", {
                class: "gem",
                style: normalizeStyle({ background: `linear-gradient(135deg, ${rarity.value.palette.slice(0, 2).join(", ")})` })
              }, null, 4),
              createTextVNode(toDisplayString(rarity.value.label) + " редкость", 1)
            ]),
            facts.value.length ? (openBlock(), createElementBlock("dl", _hoisted_6, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(facts.value, ([k, v]) => {
                return openBlock(), createElementBlock("div", { key: k }, [
                  createBaseVNode("dt", null, toDisplayString(k), 1),
                  createBaseVNode("dd", null, [
                    v ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createTextVNode(toDisplayString(v), 1)
                    ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createBaseVNode("a", {
                        href: `blood/${it.value.blood}/`
                      }, toDisplayString(unref(bloods)[it.value.blood].full), 9, _hoisted_7),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(it.value.alsoBlood, (b) => {
                        return openBlock(), createElementBlock(Fragment, { key: b }, [
                          _cache[1] || (_cache[1] = createTextVNode(" и ", -1)),
                          createBaseVNode("a", {
                            href: `blood/${b}/`
                          }, toDisplayString(unref(bloods)[b].name.toLowerCase()), 9, _hoisted_8)
                        ], 64);
                      }), 128)),
                      it.value.form > 1 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        createTextVNode(", с " + toDisplayString(it.value.form) + "-й формы", 1)
                      ], 64)) : createCommentVNode("", true)
                    ], 64))
                  ])
                ]);
              }), 128))
            ])) : createCommentVNode("", true),
            lore.value.length ? (openBlock(), createElementBlock("div", _hoisted_9, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(lore.value, (l) => {
                return openBlock(), createElementBlock("p", { key: l }, toDisplayString(l), 1);
              }), 128))
            ])) : createCommentVNode("", true)
          ])
        ]),
        createBaseVNode("div", _hoisted_10, [
          createBaseVNode("section", null, [
            _cache[12] || (_cache[12] = createBaseVNode("h2", null, "Как получить", -1)),
            secret.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              _cache[5] || (_cache[5] = createBaseVNode("p", {
                class: "riddle",
                "aria-label": "Тайна"
              }, "???", -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(steps.value.slice(1), (s) => {
                return openBlock(), createBlock(_sfc_main$3, {
                  key: s,
                  as: "p",
                  t: s
                }, null, 8, ["t"]);
              }), 128)),
              riddle.value ? (openBlock(), createElementBlock("p", _hoisted_11, [
                _cache[3] || (_cache[3] = createTextVNode("Прямо не скажем. Загадка лежит ", -1)),
                createBaseVNode("a", {
                  href: `secrets/#${riddle.value.id}`
                }, "среди тайн", 8, _hoisted_12),
                _cache[4] || (_cache[4] = createTextVNode(".", -1))
              ])) : createCommentVNode("", true)
            ], 64)) : steps.value ? (openBlock(), createElementBlock("ol", _hoisted_13, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(steps.value, (s) => {
                return openBlock(), createElementBlock("li", { key: s }, [
                  createVNode(_sfc_main$3, {
                    as: "p",
                    t: s
                  }, null, 8, ["t"])
                ]);
              }), 128))
            ])) : createCommentVNode("", true),
            recipe.value ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
              _cache[6] || (_cache[6] = createBaseVNode("p", null, "Соберите на верстаке:", -1)),
              createVNode(_sfc_main$2, { recipe: recipe.value }, null, 8, ["recipe"]),
              recipe.value.note ? (openBlock(), createElementBlock("p", _hoisted_14, toDisplayString(recipe.value.note), 1)) : createCommentVNode("", true),
              ways.value.length ? (openBlock(), createElementBlock("p", _hoisted_15, "Или у алтаря, и это дешевле не всегда:")) : createCommentVNode("", true)
            ], 64)) : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList(ways.value, (w, i) => {
              return openBlock(), createElementBlock("div", {
                key: i,
                class: "way"
              }, [
                ways.value.length > 1 && !recipe.value ? (openBlock(), createElementBlock("h3", _hoisted_16, toDisplayString(i ? "Или так" : "Первый путь"), 1)) : createCommentVNode("", true),
                createBaseVNode("ol", _hoisted_17, [
                  unref(opens)[__props.id] ? (openBlock(), createElementBlock("li", _hoisted_18, [
                    createVNode(_sfc_main$3, {
                      as: "p",
                      t: unref(opens)[__props.id]
                    }, null, 8, ["t"])
                  ])) : createCommentVNode("", true),
                  w.from ? (openBlock(), createElementBlock("li", _hoisted_19, [
                    createBaseVNode("p", null, [
                      _cache[7] || (_cache[7] = createTextVNode("Возьмите клинок: ", -1)),
                      createVNode(_sfc_main$3, {
                        t: `{${w.from}}`
                      }, null, 8, ["t"]),
                      _cache[8] || (_cache[8] = createTextVNode(".", -1))
                    ])
                  ])) : createCommentVNode("", true),
                  createBaseVNode("li", null, [
                    createBaseVNode("div", null, [
                      _cache[9] || (_cache[9] = createBaseVNode("p", null, "Соберите:", -1)),
                      createBaseVNode("ul", _hoisted_20, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(w.costs, (c) => {
                          return openBlock(), createElementBlock("li", {
                            key: c.key
                          }, [
                            createVNode(_sfc_main$5, {
                              k: c.key,
                              n: c.n
                            }, null, 8, ["k", "n"])
                          ]);
                        }), 128))
                      ])
                    ])
                  ]),
                  createBaseVNode("li", null, [
                    createBaseVNode("p", null, [
                      createTextVNode(toDisplayString(w.from ? "С клинком в руке нажмите" : "Нажмите") + " ПКМ по " + toDisplayString(w.at === "Древняя фабрика" ? "терминалу" : "алтарю") + ": ", 1),
                      place(w.at) ? (openBlock(), createElementBlock("a", {
                        key: 0,
                        href: place(w.at)
                      }, toDisplayString(w.at), 9, _hoisted_21)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        createTextVNode(toDisplayString(w.at), 1)
                      ], 64)),
                      w.time ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                        createTextVNode(", " + toDisplayString(w.time), 1)
                      ], 64)) : createCommentVNode("", true),
                      _cache[11] || (_cache[11] = createTextVNode(". ", -1)),
                      w.kind === "evolve" ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                        createTextVNode("Кнопка — «Эволюция».")
                      ], 64)) : createCommentVNode("", true),
                      w.blood ? (openBlock(), createElementBlock(Fragment, { key: 4 }, [
                        createTextVNode(" Нужна " + toDisplayString(unref(called)(w.blood)), 1),
                        formOf(w) > 1 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                          createTextVNode(", " + toDisplayString(formOf(w)) + "-я форма", 1)
                        ], 64)) : createCommentVNode("", true),
                        _cache[10] || (_cache[10] = createTextVNode(".", -1))
                      ], 64)) : createCommentVNode("", true)
                    ])
                  ])
                ])
              ]);
            }), 128)),
            unref(alsoFound)[__props.id] ? (openBlock(), createBlock(_sfc_main$3, {
              key: 3,
              as: "p",
              class: "item-or",
              t: unref(alsoFound)[__props.id]
            }, null, 8, ["t"])) : createCommentVNode("", true)
          ]),
          it.value.abilities.length ? (openBlock(), createElementBlock("section", _hoisted_22, [
            _cache[13] || (_cache[13] = createBaseVNode("h2", null, "Что умеет", -1)),
            unref(brief)[__props.id] ? (openBlock(), createElementBlock("p", _hoisted_23, toDisplayString(unref(brief)[__props.id][1]), 1)) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_24, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(it.value.abilities, (a) => {
                return openBlock(), createElementBlock("details", {
                  key: __props.id + a.name,
                  open: all.value || !unref(brief)[__props.id] || it.value.abilities.length === 1
                }, [
                  createBaseVNode("summary", null, [
                    createBaseVNode("b", null, toDisplayString(a.name), 1),
                    a.trigger && a.trigger !== "Пассивно" ? (openBlock(), createElementBlock("kbd", _hoisted_26, toDisplayString(keys(a.trigger)), 1)) : createCommentVNode("", true)
                  ]),
                  createBaseVNode("p", null, toDisplayString(a.text), 1),
                  a.rest ? (openBlock(), createElementBlock("p", _hoisted_27, "Перезарядка: " + toDisplayString(a.rest), 1)) : createCommentVNode("", true)
                ], 8, _hoisted_25);
              }), 128))
            ]),
            unref(brief)[__props.id] && it.value.abilities.length > 1 ? (openBlock(), createElementBlock("button", {
              key: 1,
              type: "button",
              class: "link",
              onClick: _cache[0] || (_cache[0] = ($event) => all.value = !all.value)
            }, toDisplayString(all.value ? "Свернуть" : "Показать точные числа"), 1)) : createCommentVNode("", true)
          ])) : unref(brief)[__props.id] ? (openBlock(), createElementBlock("section", _hoisted_28, [
            _cache[14] || (_cache[14] = createBaseVNode("h2", null, "Что умеет", -1)),
            createBaseVNode("p", _hoisted_29, toDisplayString(unref(brief)[__props.id][1]), 1)
          ])) : it.value.kind === "material" ? (openBlock(), createElementBlock("section", _hoisted_30, [
            _cache[15] || (_cache[15] = createBaseVNode("h2", null, "Для чего", -1)),
            unref(uses)[__props.id] ? (openBlock(), createBlock(_sfc_main$3, {
              key: 0,
              as: "p",
              t: unref(uses)[__props.id]
            }, null, 8, ["t"])) : spent.value.length ? (openBlock(), createElementBlock("p", _hoisted_31, "Нужен для " + toDisplayString(spent.value.length) + " " + toDisplayString(unref(plural)(spent.value.length, "вещи", "вещей", "вещей")) + ", список ниже.", 1)) : (openBlock(), createElementBlock("p", _hoisted_32, "Прочитайте описание вверху: там сказано, что с ним делать."))
          ])) : createCommentVNode("", true)
        ]),
        into.value.length ? (openBlock(), createElementBlock("section", _hoisted_33, [
          _cache[16] || (_cache[16] = createBaseVNode("h2", null, "Во что превращается", -1)),
          createVNode(_sfc_main$4, {
            ids: into.value,
            size: 112
          }, null, 8, ["ids"])
        ])) : createCommentVNode("", true),
        spent.value.length ? (openBlock(), createElementBlock("section", _hoisted_34, [
          _cache[17] || (_cache[17] = createBaseVNode("h2", null, "На что тратится", -1)),
          createBaseVNode("ul", _hoisted_35, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(spent.value, (k) => {
              return openBlock(), createElementBlock("li", { key: k }, [
                createVNode(_sfc_main$5, { k }, null, 8, ["k"])
              ]);
            }), 128))
          ])
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
export {
  _sfc_main as default
};
