const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./soft3d.js","./data.js","./model3d.js","./three.js"])))=>i.map(i=>d[i]);
import { d as data } from "./data.js";
import { r as reactive, c as computed, w as watch, o as onMounted, a as onBeforeUnmount, b as openBlock, d as createElementBlock, e as createBaseVNode, u as unref, f as withDirectives, v as vModelText, F as Fragment, g as renderList, h as createCommentVNode, i as createTextVNode, t as toDisplayString, n as normalizeClass, j as ref, k as withModifiers, l as renderSlot, m as normalizeStyle, p as createVNode, q as withCtx, s as vShow, x as createBlock, y as resolveDynamicComponent, z as nextTick, T as Transition, A as createStaticVNode, B as vModelSelect, C as createApp } from "./vue.js";
const reduced$1 = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduced$1 && data.stills) {
  const still = new Map(Object.values(data.stills));
  const walk = (node) => {
    if (Array.isArray(node)) node.forEach((v, i) => {
      if (typeof v === "string") {
        if (still.has(v)) node[i] = still.get(v);
      } else if (v && typeof v === "object") walk(v);
    });
    else for (const k in node) {
      const v = node[k];
      if (typeof v === "string") {
        if (still.has(v)) node[k] = still.get(v);
      } else if (v && typeof v === "object" && k !== "stills" && k !== "models") walk(v);
    }
  };
  walk(data);
}
const norm = (s) => s.toLowerCase().replace(/ё/g, "е");
const plural = (n, one, few, many) => {
  const t = n % 100, u = n % 10;
  return t >= 11 && t <= 14 ? many : u === 1 ? one : u >= 2 && u <= 4 ? few : many;
};
const byId = new Map(data.items.map((item2) => [item2.id, item2]));
const item = (id) => byId.get(id);
const searchText = (i) => norm([i.name, i.rarityLabel, i.obtain, i.lore.join(" ").replace(/<[^>]+>/g, "")].join(" "));
const advText = (a) => norm([a.title, a.description, a.condition].join(" "));
const filters = reactive({ query: "", line: "all" });
const matches = (text) => !filters.query || text.includes(filters.query);
const weapons = computed(() => data.items.filter((i) => i.kind === "weapon" && (filters.line === "all" || i.line === filters.line) && matches(searchText(i))));
const materials = computed(() => data.items.filter((i) => i.kind === "material" && matches(searchText(i))));
const achievementGroups = computed(() => data.achievements.map((group) => ({ ...group, cards: group.cards.filter((card) => matches(advText(card))) })).filter((group) => group.cards.length));
const hint = computed(() => {
  if (!filters.query) return "";
  const shown = weapons.value.length + materials.value.length;
  const adv = achievementGroups.value.reduce((n, g) => n + g.cards.length, 0);
  return `Нашлось: ${shown} ${plural(shown, "предмет", "предмета", "предметов")}, ${adv} ${plural(adv, "достижение", "достижения", "достижений")}`;
});
const found = computed(() => {
  if (!filters.query) return [];
  const hits = data.items.filter((i) => (i.kind === "weapon" || i.kind === "material") && searchText(i).includes(filters.query));
  const inName = (i) => norm(i.name).includes(filters.query) ? 0 : 1;
  return hits.sort((a, b) => inName(a) - inName(b));
});
function distance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const keep = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = keep;
    }
  }
  return row[b.length];
}
const suggestions = computed(() => {
  const q = filters.query.trim();
  if (q.length < 3 || found.value.length) return [];
  const scored = data.items.filter((i) => i.kind === "weapon" || i.kind === "material").map((i) => {
    const name = norm(i.name);
    const best = Math.min(distance(q, name), ...name.split(/[\s-]+/).filter((w) => w.length > 2).map((w) => distance(q, w)));
    return { item: i, d: best };
  }).filter((s) => s.d <= Math.max(2, Math.floor(q.length / 3)));
  return scored.sort((a, b) => a.d - b.d).slice(0, 3).map((s) => s.item);
});
const order = [.../* @__PURE__ */ new Set([...data.chains.flatMap((c) => c.entries.map((e) => e.id)), ...data.items.filter((i) => i.kind === "material").map((i) => i.id)])];
const shownIds = computed(() => new Set([...weapons.value, ...materials.value].map((i) => i.id)));
const inspector = reactive({ id: null });
const safe = (fn) => {
  try {
    fn();
  } catch (e) {
  }
};
const plain = () => location.pathname + location.search;
const openItem = (id) => {
  const first = !inspector.id;
  inspector.id = id;
  safe(() => {
    var _a;
    if (!first || ((_a = history.state) == null ? void 0 : _a.card)) {
      history.replaceState({ card: true }, "", `#w-${id}`);
      return;
    }
    if (location.hash === `#w-${id}`) history.replaceState(null, "", plain());
    history.pushState({ card: true }, "", `#w-${id}`);
  });
};
const closeItem = () => {
  var _a;
  if ((_a = history.state) == null ? void 0 : _a.card) {
    history.back();
    return;
  }
  inspector.id = null;
  safe(() => history.replaceState(null, "", plain()));
};
addEventListener("popstate", () => {
  var _a;
  const id = location.hash.startsWith("#w-") ? location.hash.slice(3) : null;
  if (id && item(id)) {
    inspector.id = id;
    if (!((_a = history.state) == null ? void 0 : _a.card)) safe(() => history.replaceState({ card: true }, "", location.hash));
  } else inspector.id = null;
});
const compare = reactive({ id: null });
const pageUrl = () => location.href.split(/[?#]/)[0];
const _hoisted_1$z = { class: "topbar" };
const _hoisted_2$u = { class: "topbar-in" };
const _hoisted_3$s = {
  class: "brand",
  href: "#top"
};
const _hoisted_4$p = ["src"];
const _hoisted_5$p = ["aria-expanded", "aria-activedescendant"];
const _hoisted_6$o = ["title"];
const _hoisted_7$o = {
  key: 0,
  class: "found-box"
};
const _hoisted_8$m = {
  key: 0,
  id: "found",
  class: "found",
  role: "listbox",
  "aria-label": "Найденные предметы"
};
const _hoisted_9$k = ["id", "aria-selected"];
const _hoisted_10$i = ["href", "onMouseenter"];
const _hoisted_11$g = ["src"];
const _hoisted_12$f = ["title"];
const _hoisted_13$c = { class: "found-kind" };
const _hoisted_14$a = {
  class: "search-hint",
  "aria-live": "polite"
};
const _hoisted_15$9 = {
  key: 1,
  class: "search-suggest"
};
const _hoisted_16$9 = ["onClick"];
const _hoisted_17$9 = {
  key: 1,
  class: "search-hint"
};
const _hoisted_18$8 = ["href", "aria-current"];
const _hoisted_19$8 = {
  key: 0,
  class: "count"
};
const SHOWN = 8;
const _sfc_main$D = {
  __name: "SideNav",
  setup(__props) {
    const sections = [
      ["catalog", "Каталог", data.items.length],
      ["start", "С чего начать"],
      ["patches", "Патчи"],
      ["rarity", "Редкости"],
      ["weapons", "Линии клинков", data.counts.weapons],
      ["craft", "Крафт", data.recipes.length],
      ["growth", "Рост клинка"],
      ["sanctums", "Святилища", 5],
      ["raids", "Испытания"],
      ["piglin-raid", "Рейд пиглинов"],
      ["apocalypse", "Угасание"],
      ["blood", "Родословные", data.blood.length],
      ["forms", "Формы крови"],
      ["trophies", "Достижения", data.counts.trophies],
      ["admin", "Для администратора"]
    ];
    const current = ref("");
    const search = ref("");
    const input = ref(null);
    const nav = ref(null);
    const cursor = ref(0);
    const listOpen = ref(false);
    const onSearch = () => {
      filters.query = norm(search.value.trim());
      cursor.value = 0;
      listOpen.value = true;
    };
    function suggest(name) {
      var _a;
      search.value = name;
      onSearch();
      (_a = input.value) == null ? void 0 : _a.focus();
    }
    function onSearchKey(e) {
      const list = found.value.slice(0, SHOWN);
      if (e.key === "ArrowDown" && list.length) {
        e.preventDefault();
        listOpen.value = true;
        cursor.value = (cursor.value + 1) % list.length;
      } else if (e.key === "ArrowUp" && list.length) {
        e.preventDefault();
        cursor.value = (cursor.value - 1 + list.length) % list.length;
      } else if (e.key === "Enter" && list.length) {
        e.preventDefault();
        openItem(list[cursor.value].id);
        listOpen.value = false;
      } else if (e.key === "Escape") {
        e.stopPropagation();
        if (listOpen.value && search.value) listOpen.value = false;
        else {
          search.value = "";
          onSearch();
          listOpen.value = false;
        }
      }
    }
    const choose = () => {
      listOpen.value = false;
    };
    const clear = () => {
      var _a;
      search.value = "";
      onSearch();
      listOpen.value = false;
      (_a = input.value) == null ? void 0 : _a.focus();
    };
    const onBlur = (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) listOpen.value = false;
    };
    let observer;
    const onKey = (e) => {
      var _a, _b;
      const combo = (e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "k";
      if (combo || e.key === "/" && !e.target.matches("input, textarea")) {
        e.preventDefault();
        (_a = input.value) == null ? void 0 : _a.focus();
        (_b = input.value) == null ? void 0 : _b.select();
      }
    };
    const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    watch(current, (id) => {
      const row = nav.value;
      if (!row || row.scrollWidth <= row.clientWidth) return;
      const link = row.querySelector(`a[href="#${id}"]`);
      if (link) row.scrollTo({ left: link.offsetLeft - row.clientWidth / 2 + link.offsetWidth / 2, behavior: "smooth" });
    });
    onMounted(() => {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) current.value = entry.target.id;
        });
      }, { rootMargin: "-35% 0px -60% 0px" });
      document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
      document.addEventListener("keydown", onKey);
    });
    onBeforeUnmount(() => {
      observer == null ? void 0 : observer.disconnect();
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", edges2);
    });
    const moreLeft = ref(false);
    const moreRight = ref(false);
    function edges2() {
      const el = nav.value;
      if (!el) return;
      moreLeft.value = el.scrollLeft > 2;
      moreRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
    }
    function step(dir) {
      const el = nav.value;
      if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
    }
    function onWheel(e) {
      const el = nav.value;
      if (!el || el.scrollWidth <= el.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }
    onMounted(() => {
      edges2();
      window.addEventListener("resize", edges2);
    });
    watch(current, () => setTimeout(edges2, 400));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("header", _hoisted_1$z, [
        createBaseVNode("div", _hoisted_2$u, [
          createBaseVNode("a", _hoisted_3$s, [
            createBaseVNode("img", {
              class: "brand-mark",
              src: unref(data).icons.forge_heart,
              alt: ""
            }, null, 8, _hoisted_4$p),
            _cache[5] || (_cache[5] = createBaseVNode("span", { class: "brand-name" }, "Кодекс", -1))
          ]),
          createBaseVNode("div", {
            class: "search",
            role: "search",
            onFocusout: onBlur
          }, [
            _cache[7] || (_cache[7] = createBaseVNode("label", {
              for: "q",
              class: "sr-only"
            }, "Поиск по кодексу", -1)),
            _cache[8] || (_cache[8] = createBaseVNode("svg", {
              class: "search-icon",
              viewBox: "0 0 16 16",
              "aria-hidden": "true"
            }, [
              createBaseVNode("circle", {
                cx: "7",
                cy: "7",
                r: "4.6",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "1.6"
              }),
              createBaseVNode("path", {
                d: "M10.4 10.4L14 14",
                stroke: "currentColor",
                "stroke-width": "1.6",
                "stroke-linecap": "square"
              })
            ], -1)),
            withDirectives(createBaseVNode("input", {
              id: "q",
              ref_key: "input",
              ref: input,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => search.value = $event),
              type: "search",
              placeholder: "Поиск",
              autocomplete: "off",
              role: "combobox",
              "aria-keyshortcuts": "/ Control+K Meta+K",
              "aria-controls": "found",
              "aria-expanded": String(listOpen.value && unref(found).length > 0),
              "aria-autocomplete": "list",
              "aria-activedescendant": listOpen.value && unref(found).length ? `found-${cursor.value}` : void 0,
              onInput: onSearch,
              onFocus: _cache[1] || (_cache[1] = ($event) => listOpen.value = true),
              onKeydown: onSearchKey
            }, null, 40, _hoisted_5$p), [
              [vModelText, search.value]
            ]),
            createBaseVNode("kbd", {
              class: "search-key",
              "aria-hidden": "true",
              title: `Поиск: / или ${unref(mac) ? "⌘K" : "Ctrl+K"}`
            }, "/", 8, _hoisted_6$o),
            listOpen.value && unref(filters).query ? (openBlock(), createElementBlock("div", _hoisted_7$o, [
              unref(found).length ? (openBlock(), createElementBlock("ul", _hoisted_8$m, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(found).slice(0, SHOWN), (i, k) => {
                  return openBlock(), createElementBlock("li", {
                    id: `found-${k}`,
                    key: i.id,
                    role: "option",
                    "aria-selected": String(k === cursor.value)
                  }, [
                    createBaseVNode("a", {
                      href: `#w-${i.id}`,
                      class: normalizeClass(["found-item", { on: k === cursor.value }]),
                      tabindex: "-1",
                      onMouseenter: ($event) => cursor.value = k,
                      onClick: choose
                    }, [
                      createBaseVNode("img", {
                        src: i.icon,
                        alt: ""
                      }, null, 8, _hoisted_11$g),
                      createBaseVNode("span", {
                        class: "found-name",
                        title: i.name
                      }, toDisplayString(i.name), 9, _hoisted_12$f),
                      createBaseVNode("span", _hoisted_13$c, toDisplayString(i.kind === "weapon" ? "клинок" : "материал"), 1)
                    ], 42, _hoisted_10$i)
                  ], 8, _hoisted_9$k);
                }), 128))
              ])) : createCommentVNode("", true),
              createBaseVNode("p", _hoisted_14$a, [
                createTextVNode(toDisplayString(unref(hint)), 1),
                unref(found).length > SHOWN ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  createTextVNode(". В списке первые " + toDisplayString(SHOWN) + ", остальные подсвечены на странице")
                ], 64)) : createCommentVNode("", true)
              ]),
              unref(suggestions).length ? (openBlock(), createElementBlock("p", _hoisted_15$9, [
                _cache[6] || (_cache[6] = createTextVNode("Возможно, вы искали: ", -1)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(suggestions), (i) => {
                  return openBlock(), createElementBlock("button", {
                    key: i.id,
                    type: "button",
                    class: "suggest-chip",
                    onMousedown: _cache[2] || (_cache[2] = withModifiers(() => {
                    }, ["prevent"])),
                    onClick: ($event) => suggest(i.name)
                  }, toDisplayString(i.name), 41, _hoisted_16$9);
                }), 128))
              ])) : createCommentVNode("", true)
            ])) : unref(filters).query ? (openBlock(), createElementBlock("p", _hoisted_17$9, [
              createTextVNode(toDisplayString(unref(hint)) + ". ", 1),
              createBaseVNode("button", {
                type: "button",
                class: "text-btn hint-clear",
                onClick: clear
              }, "Сбросить")
            ])) : createCommentVNode("", true)
          ], 32),
          createBaseVNode("div", {
            class: normalizeClass(["nav-wrap", { "more-left": moreLeft.value, "more-right": moreRight.value }])
          }, [
            createBaseVNode("button", {
              type: "button",
              class: "nav-step left",
              tabindex: "-1",
              "aria-hidden": "true",
              onClick: _cache[3] || (_cache[3] = ($event) => step(-1))
            }, [..._cache[9] || (_cache[9] = [
              createBaseVNode("svg", { viewBox: "0 0 16 16" }, [
                createBaseVNode("path", {
                  d: "M10 3L5 8l5 5",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8"
                })
              ], -1)
            ])]),
            createBaseVNode("nav", {
              ref_key: "nav",
              ref: nav,
              class: "nav",
              "aria-label": "Разделы",
              onScrollPassive: edges2,
              onWheel
            }, [
              (openBlock(), createElementBlock(Fragment, null, renderList(sections, ([id, title, count]) => {
                return createBaseVNode("a", {
                  key: id,
                  href: `#${id}`,
                  class: normalizeClass({ on: current.value === id }),
                  "aria-current": current.value === id ? "location" : void 0
                }, [
                  createBaseVNode("span", null, toDisplayString(title), 1),
                  count ? (openBlock(), createElementBlock("span", _hoisted_19$8, toDisplayString(count), 1)) : createCommentVNode("", true)
                ], 10, _hoisted_18$8);
              }), 64))
            ], 544),
            createBaseVNode("button", {
              type: "button",
              class: "nav-step right",
              tabindex: "-1",
              "aria-hidden": "true",
              onClick: _cache[4] || (_cache[4] = ($event) => step(1))
            }, [..._cache[10] || (_cache[10] = [
              createBaseVNode("svg", { viewBox: "0 0 16 16" }, [
                createBaseVNode("path", {
                  d: "M6 3l5 5-5 5",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8"
                })
              ], -1)
            ])])
          ], 2)
        ])
      ]);
    };
  }
};
const rarities = new Map(data.rarities.map((r) => [r.const, r]));
const MIN_LIGHT = 0.42;
function luminance([r, g, b]) {
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}
function lift(hex) {
  const n = parseInt(hex.slice(1), 16);
  const rgb = [n >> 16, n >> 8 & 255, n & 255];
  const l = luminance(rgb);
  if (l >= MIN_LIGHT) return hex;
  const t = (MIN_LIGHT - l) / (1 - l);
  return "#" + rgb.map((c) => Math.round(c + (255 - c) * t).toString(16).padStart(2, "0")).join("");
}
function rarityStyle(key) {
  const r = rarities.get(key);
  if (!r) return {};
  const pal = r.palette.map(lift);
  const stops = [...pal, pal[0]];
  if (!r.period) return { backgroundImage: `linear-gradient(90deg, ${stops.join(", ")})` };
  return {
    backgroundImage: `linear-gradient(90deg, ${[...stops, ...pal.slice(1), pal[0]].join(", ")})`,
    backgroundSize: "200% 100%",
    animation: `shimmer ${(r.period / 20).toFixed(2)}s linear infinite`
  };
}
const _sfc_main$C = {
  __name: "Paint",
  props: { rarity: { type: String, required: true } },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: "paint",
        style: normalizeStyle(unref(rarityStyle)(__props.rarity))
      }, [
        renderSlot(_ctx.$slots, "default")
      ], 4);
    };
  }
};
const _hoisted_1$y = { class: "tip" };
const _hoisted_2$t = ["innerHTML"];
const _hoisted_3$r = { class: "tlore" };
const _hoisted_4$o = {
  key: 0,
  class: "gap"
};
const _hoisted_5$o = ["innerHTML"];
const _hoisted_6$n = {
  key: 0,
  class: "tstats"
};
const _hoisted_7$n = { key: 0 };
const _hoisted_8$l = { class: "trar" };
const _sfc_main$B = {
  __name: "ItemTooltip",
  props: { item: { type: Object, required: true } },
  setup(__props) {
    const props = __props;
    const stats = computed(() => props.item.stats.split(/(\d+(?:\.\d+)?)/));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$y, [
        createBaseVNode("div", {
          class: "tname paint",
          style: normalizeStyle(unref(rarityStyle)(__props.item.rarity)),
          innerHTML: __props.item.name
        }, null, 12, _hoisted_2$t),
        createBaseVNode("div", _hoisted_3$r, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.item.lore, (line, i) => {
            return openBlock(), createElementBlock(Fragment, { key: i }, [
              line === "" ? (openBlock(), createElementBlock("div", _hoisted_4$o)) : (openBlock(), createElementBlock("div", {
                key: 1,
                innerHTML: line
              }, null, 8, _hoisted_5$o))
            ], 64);
          }), 128))
        ]),
        __props.item.stats ? (openBlock(), createElementBlock("div", _hoisted_6$n, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(stats.value, (part, i) => {
            return openBlock(), createElementBlock(Fragment, { key: i }, [
              i % 2 ? (openBlock(), createElementBlock("b", _hoisted_7$n, toDisplayString(part), 1)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createTextVNode(toDisplayString(part), 1)
              ], 64))
            ], 64);
          }), 128))
        ])) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_8$l, [
          _cache[0] || (_cache[0] = createTextVNode("Редкость: ", -1)),
          createVNode(_sfc_main$C, {
            rarity: __props.item.rarity
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(__props.item.rarityLabel), 1)
            ]),
            _: 1
          }, 8, ["rarity"])
        ])
      ]);
    };
  }
};
const scriptRel = /* @__PURE__ */ (function detectScriptRel() {
  const relList = typeof document !== "undefined" && document.createElement("link").relList;
  return relList && relList.supports && relList.supports("modulepreload") ? "modulepreload" : "preload";
})();
const assetsURL = function(dep, importerUrl) {
  return new URL(dep, importerUrl).href;
};
const seen$1 = {};
const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (deps && deps.length > 0) {
    let allSettled2 = function(promises) {
      return Promise.all(
        promises.map(
          (p) => Promise.resolve(p).then(
            (value) => ({ status: "fulfilled", value }),
            (reason) => ({ status: "rejected", reason })
          )
        )
      );
    };
    const links = document.getElementsByTagName("link");
    const cspNonceMeta = document.querySelector(
      "meta[property=csp-nonce]"
    );
    const cspNonce = (cspNonceMeta == null ? void 0 : cspNonceMeta.nonce) || (cspNonceMeta == null ? void 0 : cspNonceMeta.getAttribute("nonce"));
    promise = allSettled2(
      deps.map((dep) => {
        dep = assetsURL(dep, importerUrl);
        if (dep in seen$1) return;
        seen$1[dep] = true;
        const isCss = dep.endsWith(".css");
        const cssSelector = isCss ? '[rel="stylesheet"]' : "";
        const isBaseRelative = !!importerUrl;
        if (isBaseRelative) {
          for (let i = links.length - 1; i >= 0; i--) {
            const link2 = links[i];
            if (link2.href === dep && (!isCss || link2.rel === "stylesheet")) {
              return;
            }
          }
        } else if (document.querySelector(`link[href="${dep}"]${cssSelector}`)) {
          return;
        }
        const link = document.createElement("link");
        link.rel = isCss ? "stylesheet" : scriptRel;
        if (!isCss) {
          link.as = "script";
        }
        link.crossOrigin = "";
        link.href = dep;
        if (cspNonce) {
          link.setAttribute("nonce", cspNonce);
        }
        document.head.appendChild(link);
        if (isCss) {
          return new Promise((res, rej) => {
            link.addEventListener("load", res);
            link.addEventListener(
              "error",
              () => rej(new Error(`Unable to preload CSS for ${dep}`))
            );
          });
        }
      })
    );
  }
  function handlePreloadError(err) {
    const e = new Event("vite:preloadError", {
      cancelable: true
    });
    e.payload = err;
    window.dispatchEvent(e);
    if (!e.defaultPrevented) {
      throw err;
    }
  }
  return promise.then((res) => {
    for (const item2 of res || []) {
      if (item2.status !== "rejected") continue;
      handlePreloadError(item2.reason);
    }
    return baseModule().catch(handlePreloadError);
  });
};
const RUNES = [
  ["#...#", "##.##", "#.#.#", "#...#", "#...#", "#...#", "#...#"],
  [".###.", "#...#", "....#", "..##.", "....#", "#...#", ".###."],
  ["#####", "..#..", "..#..", ".###.", "..#..", "..#..", "#####"],
  ["#....", "#....", "#.##.", "##..#", "#...#", "#...#", "#...#"],
  ["..#..", ".#.#.", "#...#", ".#.#.", "..#..", "..#..", "..#.."],
  ["#.#.#", "#.#.#", "#.#.#", ".###.", "..#..", "..#..", "..#.."],
  ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"],
  [".....", "#...#", ".#.#.", "..#..", ".#.#.", "#...#", "....."],
  ["..#..", "..#..", "#####", "..#..", ".#.#.", "#...#", "#...#"],
  ["#...#", "#...#", ".###.", "..#..", ".###.", "#...#", "#...#"],
  ["##...", "#.#..", "#..#.", "#...#", "#..#.", "#.#..", "##..."],
  [".###.", "#....", "#....", ".###.", "....#", "....#", ".###."]
];
const cells = (rune) => rune.flatMap((row, y) => [...row].map((c, x) => c === "#" ? [x, y] : null).filter(Boolean));
const _hoisted_1$x = ["aria-label"];
const _hoisted_2$s = {
  class: "mstage-circle",
  viewBox: "-130 -130 260 260",
  "aria-hidden": "true"
};
const _hoisted_3$q = ["y2", "transform"];
const _hoisted_4$n = ["transform"];
const _hoisted_5$n = ["x", "y"];
const _hoisted_6$m = ["src"];
const _hoisted_7$m = {
  key: 1,
  class: "mstage-hint",
  "aria-hidden": "true"
};
const SPIN$1 = 20;
const _sfc_main$A = {
  __name: "ModelStage",
  props: {
    item: { type: Object, required: true },
    /** hero, panel or card: how big the stage is. */
    size: { type: String, default: "panel" }
  },
  setup(__props) {
    const props = __props;
    const palettes = Object.fromEntries(data.rarities.map((r) => [r.const, r.palette]));
    const light = (hex) => {
      const n = parseInt(hex.slice(1), 16);
      return 0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255);
    };
    const aura = computed(() => {
      const pal = [...palettes[props.item.rarity] || ["#8a5cff", "#6fe4dc"]].sort((a, b) => light(b) - light(a));
      return { "--h1": pal[0], "--h2": pal[Math.min(1, pal.length - 1)], "--h3": pal[Math.min(1, pal.length - 1)] };
    });
    const RUNE_CELLS = RUNES.map(cells);
    const circleRunes = RUNE_CELLS.map((c, i) => ({ angle: i * 30, cells: c }));
    const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
    const host = ref(null);
    const spin = ref(null);
    const canvas = ref(null);
    const flat = ref(true);
    const reduced2 = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lib2 = null, renderer2, scene2, camera2, holder2, model2, raf2 = 0, seen2, sizer;
    let soft = null, softCtx = null, quads = null, softGrow = 1, asked = 0;
    const softCanvas = ref(null);
    const mode = ref("flat");
    let yaw2 = -0.42, swing = 0, dragging = false, lastX = 0, start2 = 0, last2 = 0, turned = 0, onScreen = false;
    function canGL2() {
      try {
        const c = document.createElement("canvas");
        return !!(c.getContext("webgl2") || c.getContext("webgl"));
      } catch (e) {
        return false;
      }
    }
    function place() {
      if (mode.value === "soft") {
        placeSoft();
        return;
      }
      if (!lib2) return;
      const { build, dispose } = lib2;
      if (model2) {
        holder2.remove(model2);
        dispose(model2);
      }
      model2 = build(props.item.id);
      flat.value = !model2;
      if (model2) {
        holder2.add(model2);
        model2.scale.setScalar(0.6);
        model2.userData.grow = 0;
      }
    }
    function frame2(now) {
      var _a;
      raf2 = requestAnimationFrame(frame2);
      if (!start2) start2 = last2 = now;
      const t = (now - start2) / 1e3;
      const dt = Math.min(0.1, (now - last2) / 1e3);
      last2 = now;
      if (!reduced2) {
        turned = (turned + dt * 360 / SPIN$1) % 360;
        (_a = spin.value) == null ? void 0 : _a.setAttribute("transform", `rotate(${turned.toFixed(2)})`);
      }
      if (!reduced2) yaw2 -= dt * 2 * Math.PI / SPIN$1;
      if (!dragging) {
        swing *= 0.93;
        yaw2 += swing;
      }
      if (mode.value === "soft" && quads) {
        if (softGrow < 1) softGrow = Math.min(1, softGrow + 0.08);
        const c = softCanvas.value;
        softCtx.setTransform(1, 0, 0, 1, 0, 0);
        draw(c.width, c.height, t);
      } else if (lib2 && model2) {
        holder2.rotation.y = yaw2;
        holder2.position.y = reduced2 ? 0 : Math.sin(t * 2) * 0.06;
        if (model2.userData.grow < 1) {
          model2.userData.grow = Math.min(1, model2.userData.grow + 0.08);
          const g = model2.userData.grow;
          model2.scale.setScalar(0.6 + 0.4 * (1 - (1 - g) ** 3));
        }
        lib2.animate(Math.floor(t * 20));
        renderer2.render(scene2, camera2);
      }
    }
    function draw(w, h, t) {
      const g = 1 - (1 - softGrow) ** 3;
      soft.draw(softCtx, w, h, quads, yaw2, reduced2 ? 0 : Math.sin(t * 2) * 0.06, 0.6 + 0.4 * g);
    }
    async function placeSoft() {
      const id = props.item.id, ask = ++asked;
      const built = await soft.build(id);
      if (ask !== asked) return;
      quads = built;
      softGrow = 0;
      flat.value = !quads;
    }
    async function setupSoft() {
      soft = await __vitePreload(() => import("./soft3d.js"), true ? __vite__mapDeps([0,1]) : void 0, import.meta.url);
      mode.value = "soft";
      softCtx = softCanvas.value.getContext("2d");
      resize();
      await placeSoft();
    }
    function run() {
      cancelAnimationFrame(raf2);
      if (onScreen && !document.hidden) raf2 = requestAnimationFrame(frame2);
    }
    function down(e) {
      var _a, _b;
      dragging = true;
      lastX = e.clientX;
      (_b = (_a = host.value).setPointerCapture) == null ? void 0 : _b.call(_a, e.pointerId);
    }
    function move(e) {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      swing = dx * 0.011;
      yaw2 += swing;
    }
    function up() {
      dragging = false;
    }
    function key(e) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        e.stopPropagation();
        swing = -0.09;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        e.stopPropagation();
        swing = 0.09;
      }
    }
    async function setup() {
      lib2 = await __vitePreload(() => import("./model3d.js"), true ? __vite__mapDeps([2,3,1]) : void 0, import.meta.url);
      const { THREE } = lib2;
      renderer2 = new THREE.WebGLRenderer({ canvas: canvas.value, alpha: true, antialias: true });
      renderer2.outputColorSpace = THREE.SRGBColorSpace;
      renderer2.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      scene2 = new THREE.Scene();
      camera2 = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera2.position.set(0, 0.35, 7.2);
      camera2.lookAt(0, 0.1, 0);
      scene2.add(new THREE.AmbientLight(16777215, 1.9));
      const sun = new THREE.DirectionalLight(16777215, 1.5);
      sun.position.set(2, 3, 4);
      scene2.add(sun);
      const back = new THREE.DirectionalLight(16777215, 0.9);
      back.position.set(-2, 1, -4);
      scene2.add(back);
      holder2 = new THREE.Group();
      holder2.position.y = 0;
      scene2.add(holder2);
      mode.value = "gl";
      resize();
      place();
    }
    function resize() {
      if (mode.value === "soft" && softCanvas.value) {
        const c = softCanvas.value, dpr = Math.min(window.devicePixelRatio || 1, 2);
        c.width = Math.round(c.clientWidth * dpr);
        c.height = Math.round(c.clientHeight * dpr);
        return;
      }
      if (!renderer2 || !host.value) return;
      const w = canvas.value.clientWidth, h = canvas.value.clientHeight;
      if (!w || !h) return;
      renderer2.setSize(w, h, false);
      camera2.aspect = w / h;
      camera2.updateProjectionMatrix();
    }
    watch(() => props.item.id, () => {
      if (lib2 || soft) place();
    });
    onMounted(async () => {
      seen2 = new IntersectionObserver(([e]) => {
        onScreen = e.isIntersecting;
        run();
      });
      seen2.observe(host.value);
      document.addEventListener("visibilitychange", run);
      if (data.models) {
        let gl = false;
        if (canGL2()) {
          try {
            await setup();
            gl = true;
          } catch (e) {
            renderer2 == null ? void 0 : renderer2.dispose();
            renderer2 = null;
            lib2 = null;
          }
        }
        if (!gl) await setupSoft();
      }
      sizer = new ResizeObserver(resize);
      sizer.observe(host.value);
      run();
    });
    onBeforeUnmount(() => {
      cancelAnimationFrame(raf2);
      seen2 == null ? void 0 : seen2.disconnect();
      sizer == null ? void 0 : sizer.disconnect();
      document.removeEventListener("visibilitychange", run);
      if (lib2 && model2) lib2.dispose(model2);
      renderer2 == null ? void 0 : renderer2.dispose();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "host",
        ref: host,
        class: normalizeClass(["mstage", [`ms-${__props.size}`, { flat: flat.value }]]),
        style: normalizeStyle(aura.value),
        tabindex: "0",
        role: "img",
        "aria-label": flat.value ? __props.item.name : `${__props.item.name}: модель, поворачивается перетаскиванием или стрелками`,
        onPointerdown: down,
        onPointermove: move,
        onPointerup: up,
        onPointercancel: up,
        onKeydown: key
      }, [
        _cache[6] || (_cache[6] = createBaseVNode("span", {
          class: "mstage-beam",
          "aria-hidden": "true"
        }, null, -1)),
        (openBlock(), createElementBlock("svg", _hoisted_2$s, [
          createBaseVNode("g", {
            ref_key: "spin",
            ref: spin,
            class: "mstage-spin"
          }, [
            _cache[0] || (_cache[0] = createBaseVNode("circle", {
              r: "124",
              class: "mc-ring"
            }, null, -1)),
            _cache[1] || (_cache[1] = createBaseVNode("circle", {
              r: "116",
              class: "mc-ring thin"
            }, null, -1)),
            _cache[2] || (_cache[2] = createBaseVNode("circle", {
              r: "90",
              class: "mc-ring"
            }, null, -1)),
            _cache[3] || (_cache[3] = createBaseVNode("circle", {
              r: "62",
              class: "mc-ring thin dashed"
            }, null, -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(ticks), (t) => {
              return openBlock(), createElementBlock("line", {
                key: t,
                class: "mc-tick",
                x1: "0",
                y1: "-124",
                x2: "0",
                y2: t % 30 === 0 ? -130 : -127,
                transform: `rotate(${t})`
              }, null, 8, _hoisted_3$q);
            }), 128)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(circleRunes), (r) => {
              return openBlock(), createElementBlock("g", {
                key: r.angle,
                transform: `rotate(${r.angle}) translate(0 -103)`
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(r.cells, ([x, y], k) => {
                  return openBlock(), createElementBlock("rect", {
                    key: k,
                    class: "mc-rune",
                    x: x * 3 - 7.5,
                    y: y * 3 - 10.5,
                    width: "3",
                    height: "3"
                  }, null, 8, _hoisted_5$n);
                }), 128))
              ], 8, _hoisted_4$n);
            }), 128)),
            _cache[4] || (_cache[4] = createBaseVNode("path", {
              class: "mc-star",
              d: "M0 -88 L22 -22 L88 0 L22 22 L0 88 L-22 22 L-88 0 L-22 -22 Z"
            }, null, -1))
          ], 512)
        ])),
        withDirectives(createBaseVNode("canvas", {
          ref_key: "canvas",
          ref: canvas,
          class: "mstage-gl"
        }, null, 512), [
          [vShow, !flat.value && mode.value === "gl"]
        ]),
        withDirectives(createBaseVNode("canvas", {
          ref_key: "softCanvas",
          ref: softCanvas,
          class: "mstage-gl"
        }, null, 512), [
          [vShow, !flat.value && mode.value === "soft"]
        ]),
        flat.value ? (openBlock(), createElementBlock("span", {
          key: __props.item.id,
          class: "mstage-flat"
        }, [
          createBaseVNode("img", {
            src: __props.item.icon,
            alt: ""
          }, null, 8, _hoisted_6$m)
        ])) : createCommentVNode("", true),
        !flat.value ? (openBlock(), createElementBlock("span", _hoisted_7$m, [..._cache[5] || (_cache[5] = [
          createBaseVNode("svg", { viewBox: "0 0 16 16" }, [
            createBaseVNode("path", {
              d: "M5 5L2 8l3 3M11 5l3 3-3 3M2 8h12",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.4"
            })
          ], -1),
          createTextVNode("Тяните, чтобы повернуть", -1)
        ])])) : createCommentVNode("", true)
      ], 46, _hoisted_1$x);
    };
  }
};
const SPIN = 20;
const FPS = 30;
const RES = 160;
const tiles = /* @__PURE__ */ new Map();
let lib = null, loading = null, failed = false;
let renderer, scene, camera, holder, raf = 0, last = 0, yaw = -0.42, start = 0;
const models = /* @__PURE__ */ new Map();
let seen = null;
const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function canGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch (e) {
    return false;
  }
}
const usable = () => !!data.models && !failed && !reduced && typeof document !== "undefined" && canGL();
async function load() {
  if (lib || loading) return loading;
  loading = (async () => {
    try {
      lib = await __vitePreload(() => import("./model3d.js"), true ? __vite__mapDeps([2,3,1]) : void 0, import.meta.url);
      const { THREE } = lib;
      const c = document.createElement("canvas");
      renderer = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setPixelRatio(1);
      renderer.setSize(RES, RES, false);
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.set(0, 0.1, 4.2);
      camera.lookAt(0, 0, 0);
      scene.add(new THREE.AmbientLight(16777215, 1.9));
      const sun = new THREE.DirectionalLight(16777215, 1.5);
      sun.position.set(2, 3, 4);
      scene.add(sun);
      const back = new THREE.DirectionalLight(16777215, 0.9);
      back.position.set(-2, 1, -4);
      scene.add(back);
      holder = new THREE.Group();
      scene.add(holder);
    } catch (e) {
      failed = true;
      lib = null;
      renderer == null ? void 0 : renderer.dispose();
    }
  })();
  return loading;
}
function model(id) {
  if (!models.has(id)) models.set(id, lib.build(id));
  return models.get(id);
}
function frame(now) {
  raf = 0;
  if (document.hidden) return;
  const on = [...tiles].filter(([, t]) => t.on);
  if (!on.length) return;
  raf = requestAnimationFrame(frame);
  if (!start) start = last = now;
  if (now - last < 1e3 / FPS - 2) return;
  const dt = Math.min(0.1, (now - last) / 1e3);
  last = now;
  yaw -= dt * 2 * Math.PI / SPIN;
  lib.animate(Math.floor((now - start) / 50));
  holder.rotation.y = yaw;
  const src = renderer.domElement;
  for (const [canvas, t] of on) {
    const m = model(t.id);
    if (!m) continue;
    holder.add(m);
    renderer.render(scene, camera);
    holder.remove(m);
    const w = canvas.width, h = canvas.height;
    t.ctx.clearRect(0, 0, w, h);
    t.ctx.drawImage(src, 0, 0, RES, RES, 0, 0, w, h);
  }
}
function kick() {
  if (!raf && lib && !document.hidden) raf = requestAnimationFrame(frame);
}
function size(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
}
async function attach(canvas, id, onFail) {
  if (!seen) {
    seen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const t = tiles.get(e.target);
        if (t) {
          t.on = e.isIntersecting;
          if (t.on) size(e.target);
        }
      }
      kick();
    }, { rootMargin: "80px" });
    document.addEventListener("visibilitychange", kick);
  }
  await load();
  if (!lib || !lib.hasModel(id)) {
    onFail == null ? void 0 : onFail();
    return;
  }
  tiles.set(canvas, { id, ctx: canvas.getContext("2d"), on: false });
  seen.observe(canvas);
}
function detach(canvas) {
  tiles.delete(canvas);
  seen == null ? void 0 : seen.unobserve(canvas);
}
const _hoisted_1$w = ["src"];
const _sfc_main$z = {
  __name: "SpinIcon",
  props: { item: { type: Object, required: true } },
  setup(__props) {
    const props = __props;
    const turns = (i) => i.kind === "weapon" && i.model3d;
    const live = ref(turns(props.item) && usable());
    const canvas = ref(null);
    const hook = () => {
      if (live.value && canvas.value) attach(canvas.value, props.item.id, () => {
        live.value = false;
      });
    };
    onMounted(hook);
    watch(() => props.item.id, () => {
      if (canvas.value) detach(canvas.value);
      live.value = turns(props.item) && usable();
      requestAnimationFrame(hook);
    });
    onBeforeUnmount(() => {
      if (canvas.value) detach(canvas.value);
    });
    return (_ctx, _cache) => {
      return live.value ? (openBlock(), createElementBlock("canvas", {
        key: 0,
        ref_key: "canvas",
        ref: canvas,
        class: "spin-icon",
        "aria-hidden": "true"
      }, null, 512)) : (openBlock(), createElementBlock("img", {
        key: 1,
        src: __props.item.icon,
        alt: "",
        loading: "lazy"
      }, null, 8, _hoisted_1$w));
    };
  }
};
const _hoisted_1$v = { class: "hero-text" };
const _hoisted_2$r = { class: "facts" };
const _hoisted_3$p = { href: "#catalog" };
const _hoisted_4$m = { href: "#catalog" };
const _hoisted_5$m = { href: "#blood" };
const _hoisted_6$l = { href: "#trophies" };
const _hoisted_7$l = { class: "stage" };
const _hoisted_8$k = { class: "hero-model" };
const _hoisted_9$j = {
  class: "stage-tip",
  "aria-live": "polite"
};
const _hoisted_10$h = { class: "hotbar-wrap" };
const _hoisted_11$f = ["aria-label", "aria-pressed", "onClick"];
const _hoisted_12$e = {
  class: "hkey",
  "aria-hidden": "true"
};
const SIZE = 320;
const _sfc_main$y = {
  __name: "HeroBanner",
  setup(__props) {
    const slots = data.hotbar.map(item);
    const selected = ref(0);
    const held = computed(() => slots[selected.value]);
    const palettes = Object.fromEntries(data.rarities.map((r) => [r.const, r.palette]));
    const light = (hex) => {
      const n = parseInt(hex.slice(1), 16);
      return 0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255);
    };
    const aura = computed(() => {
      const pal = [...palettes[held.value.rarity] || ["#8a5cff", "#6fe4dc"]].sort((a, b) => light(b) - light(a));
      return { "--h1": pal[0], "--h2": pal[Math.min(1, pal.length - 1)], "--h3": pal[Math.min(1, pal.length - 1)] };
    });
    const RUNE_CELLS = RUNES.map(cells);
    function onKey(e) {
      if (e.target.matches("input, textarea") || e.ctrlKey || e.metaKey || e.altKey) return;
      const n = Number(e.key);
      if (n >= 1 && n <= slots.length) selected.value = n - 1;
    }
    function onWheel(e) {
      e.preventDefault();
      selected.value = (selected.value + (e.deltaY > 0 ? 1 : -1) + slots.length) % slots.length;
    }
    const pick = (i) => {
      if (selected.value === i) openItem(slots[i].id);
      else selected.value = i;
    };
    const sparks = ref(null);
    let raf2 = 0, ctx, motes = [], colours = ["#8a5cff", "#6fe4dc"];
    function spawn(burst) {
      const a = Math.random() * Math.PI * 2;
      const r = burst ? 40 + Math.random() * 30 : 120 + Math.random() * 40;
      return {
        a,
        r,
        speed: burst ? -1.6 - Math.random() : 0.45 + Math.random() * 0.5,
        spin: (Math.random() - 0.5) * 0.012,
        rune: Math.random() < 0.55 ? RUNE_CELLS[Math.floor(Math.random() * RUNE_CELLS.length)] : null,
        tone: Math.random() < 0.5 ? 0 : 1,
        life: 0,
        burst
      };
    }
    function frame2() {
      raf2 = requestAnimationFrame(frame2);
      ctx.clearRect(0, 0, SIZE, SIZE);
      const c = SIZE / 2;
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.life++;
        m.r -= m.speed;
        m.a += m.spin + (m.burst ? 0 : 4e-3);
        const done = m.burst ? m.r > 150 || m.life > 70 : m.r < 18;
        if (done) {
          if (m.burst) {
            motes.splice(i, 1);
            i--;
          } else motes[i] = spawn(false);
          continue;
        }
        const x = c + Math.cos(m.a) * m.r, y = c + Math.sin(m.a) * m.r * 0.92;
        const alpha = m.burst ? Math.max(0, 1 - m.life / 70) : Math.min(1, m.life / 40) * Math.min(1, (m.r - 18) / 50);
        ctx.globalAlpha = alpha * 0.85;
        ctx.fillStyle = colours[m.tone];
        if (m.rune) for (const [cx, cy] of m.rune) ctx.fillRect(Math.round(x + cx * 1.5 - 4), Math.round(y + cy * 1.5 - 5), 1.5, 1.5);
        else {
          ctx.beginPath();
          ctx.arc(x, y, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }
    watch(held, () => {
      colours = [aura.value["--h1"], aura.value["--h3"]];
      if (ctx) for (let i = 0; i < 18; i++) motes.push(spawn(true));
    });
    let seen2;
    const hero = ref(null);
    onMounted(() => {
      document.addEventListener("keydown", onKey);
      colours = [aura.value["--h1"], aura.value["--h3"]];
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const canvas = sparks.value;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = SIZE * dpr;
      canvas.height = SIZE * dpr;
      ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      motes = Array.from({ length: 34 }, () => {
        const m = spawn(false);
        m.r = 20 + Math.random() * 140;
        return m;
      });
      seen2 = new IntersectionObserver(([e]) => {
        cancelAnimationFrame(raf2);
        if (e.isIntersecting && !document.hidden) raf2 = requestAnimationFrame(frame2);
      });
      seen2.observe(hero.value);
    });
    onBeforeUnmount(() => {
      document.removeEventListener("keydown", onKey);
      cancelAnimationFrame(raf2);
      seen2 == null ? void 0 : seen2.disconnect();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("header", {
        id: "top",
        ref_key: "hero",
        ref: hero,
        class: "hero",
        style: normalizeStyle(aura.value)
      }, [
        createBaseVNode("div", _hoisted_1$v, [
          _cache[3] || (_cache[3] = createBaseVNode("p", { class: "hero-kicker" }, "Вики плагина VirusSwords для Paper 1.21.11", -1)),
          _cache[4] || (_cache[4] = createBaseVNode("h1", null, [
            createBaseVNode("span", { class: "h1-line" }, "Кодекс"),
            createTextVNode(),
            createBaseVNode("span", { class: "h1-line" }, "VirusSwords")
          ], -1)),
          _cache[5] || (_cache[5] = createBaseVNode("p", { class: "lead" }, "Клинки находят в мире, куют из душ и доводят до последней формы у алтарей святилищ. Здесь — что умеет каждый клинок, откуда он берётся, как растёт и кто стережёт святилища.", -1)),
          createBaseVNode("ul", _hoisted_2$r, [
            createBaseVNode("li", null, [
              createBaseVNode("a", _hoisted_3$p, [
                createBaseVNode("b", null, toDisplayString(unref(data).counts.weapons), 1),
                createTextVNode(toDisplayString(unref(data).words.weapons), 1)
              ])
            ]),
            createBaseVNode("li", null, [
              createBaseVNode("a", _hoisted_4$m, [
                createBaseVNode("b", null, toDisplayString(unref(data).counts.materials), 1),
                createTextVNode(toDisplayString(unref(data).words.materials), 1)
              ])
            ]),
            _cache[2] || (_cache[2] = createBaseVNode("li", null, [
              createBaseVNode("a", { href: "#sanctums" }, [
                createBaseVNode("b", null, "5"),
                createTextVNode("святилищ")
              ])
            ], -1)),
            createBaseVNode("li", null, [
              createBaseVNode("a", _hoisted_5$m, [
                createBaseVNode("b", null, toDisplayString(unref(data).blood.length), 1),
                _cache[1] || (_cache[1] = createTextVNode("родословных", -1))
              ])
            ]),
            createBaseVNode("li", null, [
              createBaseVNode("a", _hoisted_6$l, [
                createBaseVNode("b", null, toDisplayString(unref(data).counts.trophies), 1),
                createTextVNode(toDisplayString(unref(data).words.trophies), 1)
              ])
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_7$l, [
          createBaseVNode("div", _hoisted_8$k, [
            createVNode(_sfc_main$A, {
              item: held.value,
              size: "hero"
            }, null, 8, ["item"]),
            createBaseVNode("canvas", {
              ref_key: "sparks",
              ref: sparks,
              class: "sparks",
              "aria-hidden": "true"
            }, null, 512)
          ]),
          createBaseVNode("div", _hoisted_9$j, [
            createVNode(_sfc_main$B, { item: held.value }, null, 8, ["item"]),
            createBaseVNode("button", {
              type: "button",
              class: "text-btn",
              onClick: _cache[0] || (_cache[0] = ($event) => unref(openItem)(held.value.id))
            }, "Открыть карточку клинка")
          ])
        ]),
        createBaseVNode("div", _hoisted_10$h, [
          createBaseVNode("div", {
            class: "hotbar",
            role: "toolbar",
            "aria-label": "Хотбар: старшие клинки",
            onWheel
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(slots), (slot, i) => {
              return openBlock(), createElementBlock("button", {
                key: slot.id,
                type: "button",
                class: normalizeClass(["hslot", { sel: i === selected.value }]),
                "aria-label": slot.name,
                "aria-pressed": String(i === selected.value),
                onClick: ($event) => pick(i)
              }, [
                createVNode(_sfc_main$z, { item: slot }, null, 8, ["item"]),
                createBaseVNode("span", _hoisted_12$e, toDisplayString(i + 1), 1)
              ], 10, _hoisted_11$f);
            }), 128))
          ], 32),
          _cache[6] || (_cache[6] = createBaseVNode("p", { class: "hotbar-note" }, [
            createBaseVNode("span", { class: "for-mouse" }, "Клавиши 1–9 или колесо мыши выбирают клинок, повторный клик открывает его карточку."),
            createBaseVNode("span", { class: "for-touch" }, "Коснитесь клинка, чтобы выбрать его; второе касание открывает карточку. Ряд листается в сторону.")
          ], -1))
        ])
      ], 4);
    };
  }
};
const _hoisted_1$u = ["aria-label"];
const _hoisted_2$q = { class: "craft-table" };
const _hoisted_3$o = { class: "craft-grid" };
const _hoisted_4$l = ["href", "title"];
const _hoisted_5$l = ["src", "alt"];
const _hoisted_6$k = ["title"];
const _hoisted_7$k = ["src", "alt"];
const _hoisted_8$j = {
  key: 2,
  class: "cslot"
};
const _hoisted_9$i = ["title"];
const _hoisted_10$g = ["src", "alt"];
const _hoisted_11$e = { key: 0 };
const _hoisted_12$d = ["href"];
const _hoisted_13$b = {
  key: 0,
  class: "note"
};
const _sfc_main$x = {
  __name: "CraftGrid",
  props: {
    recipe: { type: Object, required: true },
    small: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const resolve = (key) => {
      if (!key) return null;
      if (key.startsWith("v:")) return { icon: data.guideIcons[key.slice(2)], name: data.vanillaNames[key.slice(2)] };
      if (key.startsWith("g:")) return { icon: data.guideIcons[key.slice(2)], name: data.guideNames[key.slice(2)], href: "#sanctums" };
      const it = item(key);
      return it ? { icon: it.icon, name: it.name, href: `#w-${key}`, ours: true } : null;
    };
    const cells2 = computed(() => props.recipe.grid.map(resolve));
    const result = computed(() => resolve(props.recipe.result));
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f;
      return openBlock(), createElementBlock("figure", {
        class: normalizeClass(["craft", { small: __props.small }]),
        "aria-label": `Рецепт: ${(_a = result.value) == null ? void 0 : _a.name}`
      }, [
        createBaseVNode("div", _hoisted_2$q, [
          createBaseVNode("div", _hoisted_3$o, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(cells2.value, (c, i) => {
              return openBlock(), createElementBlock(Fragment, { key: i }, [
                c && c.href ? (openBlock(), createElementBlock("a", {
                  key: 0,
                  class: normalizeClass(["cslot", { ours: c.ours }]),
                  href: c.href,
                  title: c.name
                }, [
                  createBaseVNode("img", {
                    src: c.icon,
                    alt: c.name
                  }, null, 8, _hoisted_5$l)
                ], 10, _hoisted_4$l)) : c ? (openBlock(), createElementBlock("span", {
                  key: 1,
                  class: "cslot",
                  title: c.name
                }, [
                  createBaseVNode("img", {
                    src: c.icon,
                    alt: c.name
                  }, null, 8, _hoisted_7$k)
                ], 8, _hoisted_6$k)) : (openBlock(), createElementBlock("span", _hoisted_8$j))
              ], 64);
            }), 128))
          ]),
          _cache[0] || (_cache[0] = createBaseVNode("span", {
            class: "craft-arrow",
            "aria-hidden": "true"
          }, null, -1)),
          createBaseVNode("span", {
            class: "cslot out",
            title: (_b = result.value) == null ? void 0 : _b.name
          }, [
            createBaseVNode("img", {
              src: (_c = result.value) == null ? void 0 : _c.icon,
              alt: (_d = result.value) == null ? void 0 : _d.name
            }, null, 8, _hoisted_10$g)
          ], 8, _hoisted_9$i)
        ]),
        !__props.small ? (openBlock(), createElementBlock("figcaption", _hoisted_11$e, [
          createBaseVNode("b", null, [
            ((_e = result.value) == null ? void 0 : _e.ours) ? (openBlock(), createElementBlock("a", {
              key: 0,
              href: result.value.href
            }, toDisplayString(result.value.name), 9, _hoisted_12$d)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createTextVNode(toDisplayString((_f = result.value) == null ? void 0 : _f.name), 1)
            ], 64))
          ]),
          __props.recipe.note ? (openBlock(), createElementBlock("span", _hoisted_13$b, toDisplayString(__props.recipe.note), 1)) : createCommentVNode("", true)
        ])) : createCommentVNode("", true)
      ], 10, _hoisted_1$u);
    };
  }
};
const _hoisted_1$t = { class: "abilities" };
const _hoisted_2$p = { class: "chips" };
const _hoisted_3$n = {
  key: 0,
  class: "chip"
};
const _hoisted_4$k = {
  viewBox: "0 0 16 16",
  "aria-hidden": "true"
};
const _hoisted_5$k = {
  key: 0,
  x: "3.5",
  y: "1.5",
  width: "9",
  height: "13",
  rx: "4.5",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.4"
};
const _hoisted_6$j = ["d", "fill", "stroke-width"];
const _hoisted_7$j = {
  key: 1,
  class: "chip rest"
};
const _hoisted_8$i = ["innerHTML"];
const _sfc_main$w = {
  __name: "AbilityCards",
  props: { abilities: { type: Array, required: true } },
  setup(__props) {
    const ICONS = {
      rmb: "M8 1.5v5h4.5V6A4.5 4.5 0 0 0 8 1.5z",
      hold: "M8 1.5v5h4.5V6A4.5 4.5 0 0 0 8 1.5zM.8 10h2.2M13 10h2.2",
      passive: "M8 2.2l1.7 3.6 3.9.5-2.9 2.7.7 3.9L8 11l-3.4 1.9.7-3.9L2.4 6.3l3.9-.5z",
      hit: "M3 13L13 3M9.5 3H13v3.5M2.5 9.5l4 4",
      other: "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM8 5.2v3.3M8 10.6v.3"
    };
    const mouse = (kind) => kind === "rmb" || kind === "hold";
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$t, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.abilities, (a) => {
          return openBlock(), createElementBlock("article", {
            key: a.name,
            class: "ability",
            style: normalizeStyle({ "--c": a.colour })
          }, [
            createBaseVNode("header", null, [
              createBaseVNode("h4", null, toDisplayString(a.name), 1),
              createBaseVNode("div", _hoisted_2$p, [
                a.trigger ? (openBlock(), createElementBlock("span", _hoisted_3$n, [
                  (openBlock(), createElementBlock("svg", _hoisted_4$k, [
                    mouse(a.kind) ? (openBlock(), createElementBlock("rect", _hoisted_5$k)) : createCommentVNode("", true),
                    createBaseVNode("path", {
                      d: ICONS[a.kind],
                      fill: a.kind === "hit" || a.kind === "other" ? "none" : "currentColor",
                      stroke: "currentColor",
                      "stroke-width": a.kind === "hit" || a.kind === "other" || a.kind === "hold" ? 1.4 : 0,
                      "stroke-linecap": "round"
                    }, null, 8, _hoisted_6$j)
                  ])),
                  createTextVNode(toDisplayString(a.trigger), 1)
                ])) : createCommentVNode("", true),
                a.rest ? (openBlock(), createElementBlock("span", _hoisted_7$j, [
                  _cache[0] || (_cache[0] = createBaseVNode("svg", {
                    viewBox: "0 0 16 16",
                    "aria-hidden": "true"
                  }, [
                    createBaseVNode("circle", {
                      cx: "8",
                      cy: "8",
                      r: "6.2",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "1.4"
                    }),
                    createBaseVNode("path", {
                      d: "M8 4.5V8l2.4 1.6",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "1.4",
                      "stroke-linecap": "round"
                    })
                  ], -1)),
                  createTextVNode(toDisplayString(a.rest), 1)
                ])) : createCommentVNode("", true)
              ])
            ]),
            a.text ? (openBlock(), createElementBlock("p", {
              key: 0,
              innerHTML: a.text
            }, null, 8, _hoisted_8$i)) : createCommentVNode("", true)
          ], 4);
        }), 128))
      ]);
    };
  }
};
const _hoisted_1$s = ["id", "href", "title", "aria-label"];
const _hoisted_2$o = { class: "islot-cell" };
const _hoisted_3$m = {
  key: 0,
  class: "islot-name"
};
const _sfc_main$v = {
  __name: "ItemSlot",
  props: {
    item: { type: Object, required: true },
    /** The one tile per item that a #w-<id> link scrolls to. */
    anchor: { type: Boolean, default: false },
    named: { type: Boolean, default: false },
    dim: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const RARITY = Object.fromEntries(data.rarities.map((r) => [r.const, r]));
    const rarity = computed(() => RARITY[props.item.rarity]);
    const glow = computed(() => {
      var _a;
      const pal = ((_a = rarity.value) == null ? void 0 : _a.palette) || ["#8a5cff"];
      return { "--r1": pal[0], "--r2": pal[pal.length - 1] };
    });
    return (_ctx, _cache) => {
      var _a;
      return openBlock(), createElementBlock("a", {
        id: __props.anchor ? `w-${__props.item.id}` : void 0,
        class: normalizeClass(["islot", { named: __props.named, dim: __props.dim, rare: !!((_a = rarity.value) == null ? void 0 : _a.period), open: unref(inspector).id === __props.item.id }]),
        href: `#w-${__props.item.id}`,
        style: normalizeStyle(glow.value),
        title: __props.named ? void 0 : __props.item.name,
        "aria-label": __props.item.name
      }, [
        createBaseVNode("span", _hoisted_2$o, [
          createVNode(_sfc_main$z, { item: __props.item }, null, 8, ["item"])
        ]),
        __props.named ? (openBlock(), createElementBlock("span", _hoisted_3$m, toDisplayString(__props.item.name), 1)) : createCommentVNode("", true)
      ], 14, _hoisted_1$s);
    };
  }
};
const _hoisted_1$r = ["aria-label"];
const _hoisted_2$n = {
  key: 0,
  class: "price-title"
};
const _hoisted_3$l = ["href"];
const _hoisted_4$j = { class: "price-head" };
const _hoisted_5$j = { class: "price-when" };
const _hoisted_6$i = {
  class: "price-row",
  "aria-hidden": "true"
};
const _hoisted_7$i = ["href", "title"];
const _hoisted_8$h = ["src"];
const _hoisted_9$h = ["src"];
const _hoisted_10$f = {
  key: 0,
  class: "pcount"
};
const _hoisted_11$d = ["title"];
const _hoisted_12$c = ["src"];
const _hoisted_13$a = { class: "price-words" };
const _hoisted_14$9 = {
  key: 1,
  class: "price-owner"
};
const _sfc_main$u = {
  __name: "AltarPrice",
  props: {
    entry: { type: Object, required: true },
    /** Drawn as a card of its own, in a grid of prices, rather than inside an item's card. */
    boxed: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const thing = (key) => {
      var _a, _b;
      return key.startsWith("v:") ? { icon: data.guideIcons[key.slice(2)], name: data.vanillaNames[key.slice(2)] } : { icon: (_a = item(key)) == null ? void 0 : _a.icon, name: (_b = item(key)) == null ? void 0 : _b.name, href: `#w-${key}` };
    };
    const from = computed(() => props.entry.from && thing(props.entry.from));
    const costs = computed(() => props.entry.costs.map((c) => ({ ...thing(c.key), n: c.n })));
    const result = computed(() => thing(props.entry.result));
    const verb = computed(() => {
      var _a;
      return props.entry.kind === "evolve" ? "Эволюция" : ((_a = item(props.entry.result)) == null ? void 0 : _a.method) === "assemble" ? "Сборка" : "Ковка";
    });
    const when = computed(() => [
      props.entry.blood && `${props.entry.blood}${props.entry.form > 1 ? `, с ${props.entry.form}-й формы` : ""}`,
      props.entry.time
    ].filter(Boolean).join("; "));
    const owner = computed(() => {
      if (props.entry.blood) return "";
      for (const b of data.blood) {
        const w = b.weapons.find((w2) => w2.id === props.entry.result);
        if (w) return `${b.title}${w.form > 1 ? `, с ${w.form}-й формы` : ""}`;
      }
      return "";
    });
    const spoken = computed(() => [from.value && from.value.name, ...costs.value.map((c) => c.n > 1 ? `${c.n} × ${c.name}` : c.name)].filter(Boolean).join(", "));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("figure", {
        class: normalizeClass(["price", { boxed: __props.boxed }]),
        "aria-label": `${verb.value}: ${spoken.value} — ${result.value.name}`
      }, [
        __props.boxed ? (openBlock(), createElementBlock("figcaption", _hoisted_2$n, [
          createBaseVNode("a", {
            href: result.value.href
          }, toDisplayString(result.value.name), 9, _hoisted_3$l)
        ])) : createCommentVNode("", true),
        createBaseVNode("p", _hoisted_4$j, [
          createBaseVNode("b", null, toDisplayString(verb.value), 1),
          createTextVNode(" — " + toDisplayString(__props.entry.at), 1),
          when.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            _cache[0] || (_cache[0] = createTextVNode(". ", -1)),
            createBaseVNode("span", _hoisted_5$j, toDisplayString(when.value), 1)
          ], 64)) : createCommentVNode("", true)
        ]),
        createBaseVNode("div", _hoisted_6$i, [
          from.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            createBaseVNode("a", {
              class: "pslot",
              href: from.value.href,
              title: from.value.name,
              tabindex: "-1"
            }, [
              createBaseVNode("img", {
                src: from.value.icon,
                alt: ""
              }, null, 8, _hoisted_8$h)
            ], 8, _hoisted_7$i),
            _cache[1] || (_cache[1] = createBaseVNode("span", { class: "price-plus" }, "+", -1))
          ], 64)) : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(costs.value, (c, i) => {
            return openBlock(), createBlock(resolveDynamicComponent(c.href ? "a" : "span"), {
              key: i,
              class: "pslot",
              href: c.href,
              title: c.n > 1 ? `${c.n} × ${c.name}` : c.name,
              tabindex: "-1"
            }, {
              default: withCtx(() => [
                createBaseVNode("img", {
                  src: c.icon,
                  alt: ""
                }, null, 8, _hoisted_9$h),
                c.n > 1 ? (openBlock(), createElementBlock("span", _hoisted_10$f, toDisplayString(c.n), 1)) : createCommentVNode("", true)
              ]),
              _: 2
            }, 1032, ["href", "title"]);
          }), 128)),
          _cache[2] || (_cache[2] = createBaseVNode("span", { class: "craft-arrow" }, null, -1)),
          createBaseVNode("span", {
            class: "pslot out",
            title: result.value.name
          }, [
            createBaseVNode("img", {
              src: result.value.icon,
              alt: ""
            }, null, 8, _hoisted_12$c)
          ], 8, _hoisted_11$d)
        ]),
        createBaseVNode("p", _hoisted_13$a, toDisplayString(spoken.value), 1),
        __props.boxed && owner.value ? (openBlock(), createElementBlock("p", _hoisted_14$9, "Признаёт: " + toDisplayString(owner.value), 1)) : createCommentVNode("", true)
      ], 10, _hoisted_1$r);
    };
  }
};
const _sfc_main$t = {
  __name: "BloodDot",
  props: { colour: { type: String, required: true } },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: "dot",
        style: normalizeStyle({ background: __props.colour })
      }, null, 4);
    };
  }
};
const _hoisted_1$q = { class: "card-top" };
const _hoisted_2$m = {
  key: 0,
  class: "versus"
};
const _hoisted_3$k = { class: "versus-pic" };
const _hoisted_4$i = ["src"];
const _hoisted_5$i = { class: "versus-body" };
const _hoisted_6$h = { class: "versus-title" };
const _hoisted_7$h = { class: "versus-nums" };
const _hoisted_8$g = {
  key: 1,
  class: "statbars"
};
const _hoisted_9$g = { class: "statbar-label" };
const _hoisted_10$e = {
  class: "statbar-track",
  "aria-hidden": "true"
};
const _hoisted_11$c = { class: "statbar-value" };
const _hoisted_12$b = {
  key: 2,
  class: "card-owner"
};
const _hoisted_13$9 = {
  key: 4,
  class: "no-abil"
};
const _hoisted_14$8 = { class: "obtain" };
const _hoisted_15$8 = { class: "obtain-head" };
const _hoisted_16$8 = ["href"];
const _hoisted_17$8 = ["innerHTML"];
const _hoisted_18$7 = ["innerHTML"];
const _hoisted_19$7 = {
  key: 5,
  class: "card-chain"
};
const _hoisted_20$7 = { class: "chain-row" };
const _hoisted_21$7 = ["data-key"];
const _hoisted_22$6 = { class: "chain-row" };
const _hoisted_23$6 = {
  key: 0,
  class: "energy",
  "aria-hidden": "true"
};
const _hoisted_24$6 = {
  key: 1,
  class: "arrow",
  "aria-hidden": "true"
};
const _hoisted_25$6 = { class: "card-give" };
const _hoisted_26$6 = {
  class: "sr-only",
  "aria-live": "polite"
};
const _sfc_main$s = {
  __name: "ItemCard",
  props: { item: { type: Object, required: true } },
  setup(__props) {
    const props = __props;
    const recipe = computed(() => props.item.recipe ? data.recipes.find((r) => r.result === props.item.id) : null);
    const command = computed(() => `/swords give ${props.item.id}`);
    const given = ref(false);
    watch(() => props.item.id, () => {
      given.value = false;
    });
    async function copyCommand() {
      try {
        await navigator.clipboard.writeText(command.value);
        given.value = true;
      } catch (e) {
        return;
      }
      setTimeout(() => {
        given.value = false;
      }, 1600);
    }
    const RARITY = Object.fromEntries(data.rarities.map((r) => [r.const, r]));
    const glow = computed(() => {
      var _a;
      const pal = ((_a = RARITY[props.item.rarity]) == null ? void 0 : _a.palette) || ["#8a5cff"];
      const light = (hex) => {
        const n = parseInt(hex.slice(1), 16);
        return 0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255);
      };
      const bright = [...pal].sort((a, b) => light(b) - light(a));
      return { "--r1": bright[0], "--r2": bright[Math.min(1, bright.length - 1)] };
    });
    const blades = data.items.filter((i) => i.kind === "weapon");
    const MAX = { damage: Math.max(...blades.map((b) => b.damage)), speed: Math.max(...blades.map((b) => b.speed)) };
    const bars = computed(() => props.item.kind !== "weapon" ? [] : [
      { label: "Урон", value: props.item.damage, share: props.item.damage / MAX.damage },
      { label: "Скорость", value: props.item.speed, share: props.item.speed / MAX.speed }
    ]);
    const rival = computed(() => props.item.kind === "weapon" && compare.id && compare.id !== props.item.id ? item(compare.id) : null);
    const delta = (a, b) => {
      const d = Math.round((a - b) * 10) / 10;
      return d > 0 ? `+${d}` : `${d}`;
    };
    const sign = (a, b) => a > b ? "up" : a < b ? "down" : "same";
    const togglePin = () => {
      compare.id = compare.id === props.item.id ? null : props.item.id;
    };
    const owner = computed(() => {
      if (props.item.kind !== "weapon") return null;
      for (const b of data.blood) {
        const w = b.weapons.find((w2) => w2.id === props.item.id);
        if (w) return { title: b.title, colour: b.colour, form: w.form };
      }
      return { title: "", colour: "", form: 0 };
    });
    const also = computed(() => (props.item.alsoBlood || []).map((id) => data.blood.find((b) => b.id === id)).filter(Boolean));
    const altars = computed(() => data.altar.filter((a) => a.result === props.item.id));
    const usedIn = computed(() => {
      const id = props.item.id;
      const bench = data.recipes.filter((r) => r.result !== id && r.grid.includes(id)).map((r) => r.result);
      const altar = data.altar.filter((a) => a.result !== id && (a.from === id || a.costs.some((c) => c.key === id))).map((a) => a.result);
      return [.../* @__PURE__ */ new Set([...bench, ...altar])].map(item).filter(Boolean);
    });
    const chains = computed(() => data.chains.filter((c) => c.entries.some((e) => e.id === props.item.id)));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "card",
        style: normalizeStyle(glow.value)
      }, [
        createBaseVNode("div", _hoisted_1$q, [
          createVNode(_sfc_main$A, {
            item: __props.item,
            size: "card"
          }, null, 8, ["item"]),
          createVNode(_sfc_main$B, { item: __props.item }, null, 8, ["item"])
        ]),
        rival.value ? (openBlock(), createElementBlock("div", _hoisted_2$m, [
          createBaseVNode("span", _hoisted_3$k, [
            createBaseVNode("img", {
              src: rival.value.icon,
              alt: ""
            }, null, 8, _hoisted_4$i)
          ]),
          createBaseVNode("div", _hoisted_5$i, [
            createBaseVNode("p", _hoisted_6$h, [
              _cache[1] || (_cache[1] = createTextVNode("Против: ", -1)),
              createBaseVNode("b", null, toDisplayString(rival.value.name), 1)
            ]),
            createBaseVNode("p", _hoisted_7$h, [
              createBaseVNode("span", {
                class: normalizeClass(sign(__props.item.damage, rival.value.damage))
              }, "Урон " + toDisplayString(delta(__props.item.damage, rival.value.damage)), 3),
              createBaseVNode("span", {
                class: normalizeClass(sign(__props.item.speed, rival.value.speed))
              }, "Скорость " + toDisplayString(delta(__props.item.speed, rival.value.speed)), 3)
            ])
          ]),
          createBaseVNode("button", {
            type: "button",
            class: "text-btn",
            onClick: _cache[0] || (_cache[0] = ($event) => unref(compare).id = null)
          }, "Сбросить")
        ])) : createCommentVNode("", true),
        bars.value.length ? (openBlock(), createElementBlock("div", _hoisted_8$g, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(bars.value, (b) => {
            return openBlock(), createElementBlock("div", {
              key: b.label,
              class: "statbar"
            }, [
              createBaseVNode("span", _hoisted_9$g, toDisplayString(b.label), 1),
              createBaseVNode("span", _hoisted_10$e, [
                createBaseVNode("span", {
                  class: "statbar-fill",
                  style: normalizeStyle({ width: `${Math.round(b.share * 100)}%` })
                }, null, 4)
              ]),
              createBaseVNode("b", _hoisted_11$c, toDisplayString(b.value), 1)
            ]);
          }), 128)),
          createBaseVNode("button", {
            type: "button",
            class: "text-btn pin-btn",
            onClick: togglePin
          }, toDisplayString(unref(compare).id === __props.item.id ? "Убрать из сравнения" : "Сравнить с другими клинками"), 1)
        ])) : createCommentVNode("", true),
        owner.value ? (openBlock(), createElementBlock("p", _hoisted_12$b, [
          owner.value.title ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            createVNode(_sfc_main$t, {
              colour: owner.value.colour
            }, null, 8, ["colour"]),
            _cache[3] || (_cache[3] = createTextVNode("Признаёт только: ", -1)),
            createBaseVNode("b", null, toDisplayString(owner.value.title), 1),
            owner.value.form > 1 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createTextVNode(", с " + toDisplayString(owner.value.form) + "-й формы", 1)
            ], 64)) : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList(also.value, (a) => {
              return openBlock(), createElementBlock(Fragment, {
                key: a.id
              }, [
                _cache[2] || (_cache[2] = createTextVNode(" и ", -1)),
                createVNode(_sfc_main$t, {
                  colour: a.colour
                }, null, 8, ["colour"]),
                createBaseVNode("b", null, toDisplayString(a.title), 1)
              ], 64);
            }), 128))
          ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            createTextVNode("Служит любой крови.")
          ], 64))
        ])) : createCommentVNode("", true),
        __props.item.abilities && __props.item.abilities.length ? (openBlock(), createBlock(_sfc_main$w, {
          key: 3,
          abilities: __props.item.abilities
        }, null, 8, ["abilities"])) : __props.item.kind === "weapon" ? (openBlock(), createElementBlock("p", _hoisted_13$9, "Способностей нет — только сталь: урон и скорость.")) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_14$8, [
          createBaseVNode("div", _hoisted_15$8, [
            _cache[4] || (_cache[4] = createBaseVNode("h3", null, "Как получить", -1)),
            createBaseVNode("a", {
              class: normalizeClass(["mbadge", `m-${__props.item.method}`]),
              href: recipe.value ? "#craft" : "#craft-other"
            }, toDisplayString(__props.item.methodLabel), 11, _hoisted_16$8)
          ]),
          recipe.value ? (openBlock(), createBlock(_sfc_main$x, {
            key: 0,
            recipe: recipe.value,
            small: ""
          }, null, 8, ["recipe"])) : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(altars.value, (a, i) => {
            return openBlock(), createBlock(_sfc_main$u, {
              key: i,
              entry: a
            }, null, 8, ["entry"]);
          }), 128)),
          createBaseVNode("p", {
            class: normalizeClass(["obtain-text", { muted: altars.value.length }]),
            innerHTML: recipe.value ? recipe.value.note : __props.item.obtain
          }, null, 10, _hoisted_17$8),
          recipe.value && __props.item.obtain.includes(" или ") ? (openBlock(), createElementBlock("p", {
            key: 1,
            class: "obtain-text muted",
            innerHTML: __props.item.obtain
          }, null, 8, _hoisted_18$7)) : createCommentVNode("", true)
        ]),
        usedIn.value.length ? (openBlock(), createElementBlock("div", _hoisted_19$7, [
          _cache[5] || (_cache[5] = createBaseVNode("h3", null, "Нужен для", -1)),
          createBaseVNode("div", _hoisted_20$7, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(usedIn.value, (u) => {
              return openBlock(), createBlock(_sfc_main$v, {
                key: u.id,
                item: u
              }, null, 8, ["item"]);
            }), 128))
          ])
        ])) : createCommentVNode("", true),
        (openBlock(true), createElementBlock(Fragment, null, renderList(chains.value, (c) => {
          return openBlock(), createElementBlock("div", {
            key: c.key,
            class: "card-chain line-tint",
            "data-key": c.key
          }, [
            createBaseVNode("h3", null, toDisplayString(c.title), 1),
            createBaseVNode("div", _hoisted_22$6, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(c.entries, (e, i) => {
                return openBlock(), createElementBlock("span", {
                  key: i,
                  class: "chain-step"
                }, [
                  e.sep === "→" ? (openBlock(), createElementBlock("span", _hoisted_23$6)) : e.sep ? (openBlock(), createElementBlock("span", _hoisted_24$6, toDisplayString(e.sep), 1)) : createCommentVNode("", true),
                  createVNode(_sfc_main$v, {
                    item: unref(item)(e.id)
                  }, null, 8, ["item"])
                ]);
              }), 128))
            ])
          ], 8, _hoisted_21$7);
        }), 128)),
        createBaseVNode("div", _hoisted_25$6, [
          _cache[6] || (_cache[6] = createBaseVNode("span", { class: "card-give-label" }, "Выдать (оператор)", -1)),
          createBaseVNode("code", null, toDisplayString(command.value), 1),
          createBaseVNode("button", {
            type: "button",
            class: "term-copy",
            onClick: copyCommand
          }, toDisplayString(given.value ? "Скопировано" : "Копировать"), 1),
          createBaseVNode("span", _hoisted_26$6, toDisplayString(given.value ? "Команда скопирована" : ""), 1)
        ])
      ], 4);
    };
  }
};
const _hoisted_1$p = {
  key: 0,
  class: "inspect-wrap"
};
const _hoisted_2$l = ["aria-label"];
const _hoisted_3$j = {
  class: "inspect-steps",
  "aria-label": "Соседние предметы"
};
const _hoisted_4$h = { class: "step-name" };
const _hoisted_5$h = ["src"];
const _hoisted_6$g = { class: "step-name" };
const _hoisted_7$g = ["src"];
const _hoisted_8$f = { class: "inspect-foot" };
const _hoisted_9$f = {
  class: "copied",
  "aria-live": "polite"
};
const _sfc_main$r = {
  __name: "Inspector",
  setup(__props) {
    const current = computed(() => inspector.id && item(inspector.id));
    const at = computed(() => order.indexOf(inspector.id));
    const prev = computed(() => at.value > 0 ? item(order[at.value - 1]) : null);
    const next = computed(() => at.value >= 0 && at.value < order.length - 1 ? item(order[at.value + 1]) : null);
    const panel = ref(null);
    let pullFrom = null, pulled = 0;
    function pullStart(e) {
      const el = panel.value;
      if (!el || el.scrollTop > 0 || e.target.closest(".mstage") || !matchMedia("(max-width: 640px)").matches) {
        pullFrom = null;
        return;
      }
      pullFrom = e.touches[0].clientY;
      pulled = 0;
    }
    function pullMove(e) {
      if (pullFrom === null) return;
      pulled = Math.max(0, e.touches[0].clientY - pullFrom);
      if (panel.value.scrollTop > 0) {
        pullFrom = null;
        pulled = 0;
      }
      panel.value.style.transform = pulled ? `translateY(${pulled}px)` : "";
      panel.value.style.transition = "none";
    }
    function pullEnd() {
      if (pullFrom === null) return;
      const el = panel.value;
      el.style.transition = "";
      if (pulled > 110) closeItem();
      else el.style.transform = "";
      pullFrom = null;
      pulled = 0;
    }
    const copied = ref("");
    async function copyLink() {
      const url = pageUrl() + "#w-" + inspector.id;
      try {
        await navigator.clipboard.writeText(url);
        copied.value = "Ссылка скопирована";
      } catch (e) {
        copied.value = url;
      }
    }
    watch(() => inspector.id, () => {
      copied.value = "";
    });
    let opener = null;
    watch(() => inspector.id, async (id, was) => {
      var _a, _b, _c;
      if (id && !was) {
        opener = document.activeElement;
        const root = document.documentElement;
        root.style.setProperty("--scrollbar", `${window.innerWidth - root.clientWidth}px`);
        root.classList.add("inspecting");
      }
      if (id) {
        await nextTick();
        (_a = panel.value) == null ? void 0 : _a.scrollTo({ top: 0 });
        (_b = panel.value) == null ? void 0 : _b.focus({ preventScroll: true });
      } else {
        document.documentElement.classList.remove("inspecting");
        if (opener) {
          (_c = opener.focus) == null ? void 0 : _c.call(opener, { preventScroll: true });
          opener = null;
        }
      }
    });
    function onKey(e) {
      if (!inspector.id) return;
      if (e.key === "Escape") {
        closeItem();
        return;
      }
      if (e.target.matches("input, textarea")) return;
      if (e.key === "ArrowLeft" && prev.value) {
        e.preventDefault();
        openItem(prev.value.id);
      }
      if (e.key === "ArrowRight" && next.value) {
        e.preventDefault();
        openItem(next.value.id);
      }
      if (e.key === "Tab" && panel.value) {
        const stops = [...panel.value.querySelectorAll("a[href], button:not([disabled])")];
        if (!stops.length) return;
        const first = stops[0], last2 = stops[stops.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === panel.value)) {
          e.preventDefault();
          last2.focus();
        } else if (!e.shiftKey && document.activeElement === last2) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    onMounted(() => document.addEventListener("keydown", onKey));
    onBeforeUnmount(() => document.removeEventListener("keydown", onKey));
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Transition, { name: "inspect" }, {
        default: withCtx(() => [
          current.value ? (openBlock(), createElementBlock("div", _hoisted_1$p, [
            createBaseVNode("div", {
              class: "inspect-veil",
              onClick: _cache[0] || (_cache[0] = (...args) => unref(closeItem) && unref(closeItem)(...args))
            }),
            createBaseVNode("aside", {
              ref_key: "panel",
              ref: panel,
              class: "inspect",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": current.value.name,
              tabindex: "-1",
              onTouchstartPassive: pullStart,
              onTouchmovePassive: pullMove,
              onTouchend: pullEnd,
              onTouchcancel: pullEnd
            }, [
              _cache[7] || (_cache[7] = createBaseVNode("span", {
                class: "inspect-grab",
                "aria-hidden": "true"
              }, null, -1)),
              createBaseVNode("button", {
                class: "inspect-close",
                type: "button",
                "aria-label": "Закрыть карточку",
                onClick: _cache[1] || (_cache[1] = (...args) => unref(closeItem) && unref(closeItem)(...args))
              }, [..._cache[4] || (_cache[4] = [
                createBaseVNode("svg", {
                  viewBox: "0 0 16 16",
                  "aria-hidden": "true"
                }, [
                  createBaseVNode("path", {
                    d: "M3 3l10 10M13 3L3 13",
                    stroke: "currentColor",
                    "stroke-width": "2",
                    "stroke-linecap": "square"
                  })
                ], -1)
              ])]),
              (openBlock(), createBlock(_sfc_main$s, {
                key: current.value.id,
                item: current.value
              }, null, 8, ["item"])),
              createBaseVNode("nav", _hoisted_3$j, [
                prev.value ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: "step-btn",
                  onClick: _cache[2] || (_cache[2] = ($event) => unref(openItem)(prev.value.id))
                }, [
                  _cache[5] || (_cache[5] = createBaseVNode("span", { class: "step-dir" }, "← Предыдущий", -1)),
                  createBaseVNode("span", _hoisted_4$h, [
                    createBaseVNode("img", {
                      src: prev.value.icon,
                      alt: ""
                    }, null, 8, _hoisted_5$h),
                    createTextVNode(toDisplayString(prev.value.name), 1)
                  ])
                ])) : createCommentVNode("", true),
                next.value ? (openBlock(), createElementBlock("button", {
                  key: 1,
                  type: "button",
                  class: "step-btn next",
                  onClick: _cache[3] || (_cache[3] = ($event) => unref(openItem)(next.value.id))
                }, [
                  _cache[6] || (_cache[6] = createBaseVNode("span", { class: "step-dir" }, "Следующий →", -1)),
                  createBaseVNode("span", _hoisted_6$g, [
                    createBaseVNode("img", {
                      src: next.value.icon,
                      alt: ""
                    }, null, 8, _hoisted_7$g),
                    createTextVNode(toDisplayString(next.value.name), 1)
                  ])
                ])) : createCommentVNode("", true)
              ]),
              createBaseVNode("div", _hoisted_8$f, [
                createBaseVNode("button", {
                  type: "button",
                  class: "text-btn",
                  onClick: copyLink
                }, "Ссылка на карточку"),
                createBaseVNode("span", _hoisted_9$f, toDisplayString(copied.value), 1)
              ]),
              _cache[8] || (_cache[8] = createBaseVNode("p", { class: "inspect-keys" }, "Стрелки ← → листают карточки, Esc закрывает.", -1))
            ], 40, _hoisted_2$l)
          ])) : createCommentVNode("", true)
        ]),
        _: 1
      });
    };
  }
};
const _sfc_main$q = {
  __name: "Atmosphere",
  setup(__props) {
    const WORLDS = {
      top: "hero",
      catalog: "catalog",
      start: "start",
      rarity: "rarity",
      weapons: "weapons",
      materials: "materials",
      craft: "craft",
      growth: "growth",
      sanctums: "sanctums",
      forge: "forge",
      temple: "temple",
      jungle: "jungle",
      night: "night",
      factory: "factory",
      castle: "castle",
      "wanderer-cube": "cube",
      "terra-trial": "terra",
      raids: "raids",
      "piglin-raid": "piglinraid",
      blood: "blood",
      trophies: "trophies",
      admin: "admin",
      patches: "patches"
    };
    const canvas = ref(null);
    let observer, raf2 = 0, ctx, motes = [], colours = ["#8a5cff", "#6fe4dc"], running = false;
    const RUNE_CELLS = RUNES.map(cells);
    const seen2 = /* @__PURE__ */ new Map();
    function pickWorld() {
      let best = null, bestHeight = Infinity;
      for (const [id, on] of seen2) {
        if (!on) continue;
        const el = document.getElementById(id);
        const h = el ? el.offsetHeight : Infinity;
        if (h < bestHeight) {
          best = id;
          bestHeight = h;
        }
      }
      if (best) {
        document.documentElement.dataset.world = WORLDS[best];
        setTimeout(readColours, 600);
      }
    }
    function readColours() {
      const css = getComputedStyle(document.documentElement);
      colours = [css.getPropertyValue("--w1").trim() || colours[0], css.getPropertyValue("--w2").trim() || colours[1]];
    }
    let colLeft = 0, colRight = 0;
    function measure() {
      var _a;
      const r = (_a = document.getElementById("main")) == null ? void 0 : _a.getBoundingClientRect();
      colLeft = r ? r.left : 0;
      colRight = r ? r.right : innerWidth;
    }
    function spawnX(w) {
      return Math.random() * w;
    }
    function spawn(w, h, anywhere) {
      const rune = Math.random() < 0.55;
      return {
        x: spawnX(w),
        y: anywhere ? Math.random() * h : h + 20,
        vy: -(rune ? 0.35 + Math.random() * 0.7 : 0.12 + Math.random() * 0.35),
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 4e-3 + Math.random() * 0.01,
        size: rune ? 1.5 + Math.random() * 1.5 : 0.8 + Math.random() * 1.8,
        rune: rune ? RUNE_CELLS[Math.floor(Math.random() * RUNE_CELLS.length)] : null,
        tone: Math.random() < 0.6 ? 0 : 1,
        life: 0,
        max: 600 + Math.random() * 900
      };
    }
    function resize() {
      const c = canvas.value;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = innerWidth * dpr;
      c.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measure();
    }
    function frame2() {
      raf2 = requestAnimationFrame(frame2);
      const w = innerWidth, h = innerHeight;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.life++;
        m.y += m.vy;
        m.sway += m.swaySpeed;
        const x = m.x + Math.sin(m.sway) * 14;
        const fade = Math.min(1, m.life / 90, (m.max - m.life) / 120);
        if (m.life > m.max || m.y < -20) {
          motes[i] = spawn(w, h, false);
          continue;
        }
        const runeAlpha = x < colLeft || x > colRight ? 0.75 : 0.42;
        ctx.globalAlpha = Math.max(0, fade) * (m.rune ? runeAlpha : 0.4);
        ctx.fillStyle = colours[m.tone];
        if (m.rune) {
          for (const [cx, cy] of m.rune) ctx.fillRect(Math.round(x + cx * m.size), Math.round(m.y + cy * m.size), Math.ceil(m.size), Math.ceil(m.size));
        } else {
          ctx.beginPath();
          ctx.arc(x, m.y, m.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }
    function start2() {
      if (running || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      running = true;
      raf2 = requestAnimationFrame(frame2);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf2);
    }
    const onVisibility = () => document.hidden ? stop() : start2();
    onMounted(() => {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((e) => seen2.set(e.target.id, e.isIntersecting));
        pickWorld();
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(WORLDS).forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
      document.documentElement.dataset.world = "hero";
      readColours();
      ctx = canvas.value.getContext("2d");
      resize();
      const count = innerWidth < 700 ? 34 : Math.min(190, Math.round(innerWidth / 9));
      motes = Array.from({ length: count }, () => spawn(innerWidth, innerHeight, true));
      addEventListener("resize", resize);
      document.addEventListener("visibilitychange", onVisibility);
      start2();
    });
    onBeforeUnmount(() => {
      observer == null ? void 0 : observer.disconnect();
      stop();
      removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        _cache[0] || (_cache[0] = createBaseVNode("div", {
          class: "sky",
          "aria-hidden": "true"
        }, null, -1)),
        createBaseVNode("canvas", {
          ref_key: "canvas",
          ref: canvas,
          class: "motes",
          "aria-hidden": "true"
        }, null, 512)
      ], 64);
    };
  }
};
const _hoisted_1$o = {
  class: "xp",
  "aria-hidden": "true"
};
const _sfc_main$p = {
  __name: "XpBar",
  setup(__props) {
    const filled = ref(0);
    let ticking = false;
    function measure() {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      filled.value = max > 0 ? Math.min(1, scrollY / max) : 0;
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(measure);
      }
    };
    onMounted(() => {
      measure();
      addEventListener("scroll", onScroll, { passive: true });
      addEventListener("resize", onScroll);
    });
    onBeforeUnmount(() => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$o, [
        createBaseVNode("span", {
          class: "xp-fill",
          style: normalizeStyle({ transform: `scaleX(${filled.value})` })
        }, null, 4)
      ]);
    };
  }
};
const _sfc_main$o = {
  __name: "HoverTip",
  setup(__props) {
    const tip = reactive({ id: null, x: 0, y: 0, flipX: false, flipY: false });
    const current = computed(() => tip.id && item(tip.id));
    const linkOf = (e) => {
      var _a, _b;
      return (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, 'a[href^="#w-"], [data-tip]');
    };
    const idOf = (a) => a.dataset.tip || a.getAttribute("href").slice(3);
    function place(e) {
      tip.x = e.clientX;
      tip.y = e.clientY;
      tip.flipX = e.clientX > innerWidth - 380;
      tip.flipY = e.clientY > innerHeight - 300;
    }
    function onOver(e) {
      const a = linkOf(e);
      if (!a || a.matches(".wname, .found-item")) return;
      const id = idOf(a);
      if (!item(id)) return;
      tip.id = id;
      place(e);
    }
    function onOut(e) {
      const a = linkOf(e);
      if (a && !a.contains(e.relatedTarget)) tip.id = null;
    }
    const onMove = (e) => {
      if (tip.id) place(e);
    };
    const hide = () => {
      tip.id = null;
    };
    let fine = false;
    onMounted(() => {
      fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (!fine) return;
      document.addEventListener("pointerover", onOver);
      document.addEventListener("pointerout", onOut);
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("scroll", hide, { passive: true, capture: true });
      document.addEventListener("click", hide, true);
    });
    onBeforeUnmount(() => {
      if (!fine) return;
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("scroll", hide, { capture: true });
      document.removeEventListener("click", hide, true);
    });
    return (_ctx, _cache) => {
      return current.value ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "hovertip",
        "aria-hidden": "true",
        style: normalizeStyle({ left: `${tip.x}px`, top: `${tip.y}px`, transform: `translate(${tip.flipX ? "calc(-100% - 14px)" : "16px"}, ${tip.flipY ? "calc(-100% - 10px)" : "18px"})` })
      }, [
        createVNode(_sfc_main$B, { item: current.value }, null, 8, ["item"])
      ], 4)) : createCommentVNode("", true);
    };
  }
};
const _hoisted_1$n = ["tabindex"];
const _sfc_main$n = {
  __name: "ToTop",
  setup(__props) {
    const shown = ref(false);
    const onScroll = () => {
      shown.value = scrollY > innerHeight * 1.5;
    };
    const up = () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    onMounted(() => addEventListener("scroll", onScroll, { passive: true }));
    onBeforeUnmount(() => removeEventListener("scroll", onScroll));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        type: "button",
        class: normalizeClass(["totop", { shown: shown.value }]),
        "aria-label": "Наверх",
        tabindex: shown.value ? 0 : -1,
        onClick: up
      }, [..._cache[0] || (_cache[0] = [
        createBaseVNode("svg", {
          viewBox: "0 0 16 16",
          "aria-hidden": "true"
        }, [
          createBaseVNode("path", {
            d: "M8 3l5 6H9.5v4h-3V9H3z",
            fill: "currentColor"
          })
        ], -1)
      ])], 10, _hoisted_1$n);
    };
  }
};
const _hoisted_1$m = { class: "keys-box" };
const _hoisted_2$k = { key: 0 };
const _hoisted_3$i = { key: 1 };
const _sfc_main$m = {
  __name: "KeysHelp",
  setup(__props) {
    const dialog = ref(null);
    const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    const mod = mac ? "⌘" : "Ctrl";
    const groups = [
      ["Везде", [[["/"], "Поиск"], [[mod, "K"], "Поиск из любого поля"], [["?"], "Эта справка"]]],
      ["Шапка с хотбаром", [[["1", "…", "9"], "Выбрать слот"]]],
      ["Каталог", [[["←", "→", "↑", "↓"], "Соседний предмет в сетке"], [["←", "→"], "Повернуть модель, когда она в фокусе"]]],
      ["Карточка предмета", [[["←", "→"], "Предыдущий и следующий предмет"], [["Esc"], "Закрыть"]]]
    ];
    const open = () => {
      var _a;
      return (_a = dialog.value) == null ? void 0 : _a.showModal();
    };
    const onKey = (e) => {
      var _a;
      if (e.key !== "?" || e.ctrlKey || e.metaKey || e.altKey || e.target.matches("input, textarea, [contenteditable]")) return;
      if ((_a = dialog.value) == null ? void 0 : _a.open) return;
      e.preventDefault();
      open();
    };
    const onClick = (e) => {
      if (e.target === dialog.value) dialog.value.close();
    };
    onMounted(() => {
      document.addEventListener("keydown", onKey);
      addEventListener("codex:keys", open);
    });
    onBeforeUnmount(() => {
      document.removeEventListener("keydown", onKey);
      removeEventListener("codex:keys", open);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("dialog", {
        ref_key: "dialog",
        ref: dialog,
        class: "keys",
        "aria-labelledby": "keys-title",
        onClick
      }, [
        createBaseVNode("div", _hoisted_1$m, [
          _cache[0] || (_cache[0] = createBaseVNode("header", { class: "keys-head" }, [
            createBaseVNode("h2", { id: "keys-title" }, "Горячие клавиши"),
            createBaseVNode("form", { method: "dialog" }, [
              createBaseVNode("button", {
                class: "keys-close",
                "aria-label": "Закрыть"
              }, "✕")
            ])
          ], -1)),
          (openBlock(), createElementBlock(Fragment, null, renderList(groups, ([title, rows]) => {
            return createBaseVNode("div", {
              key: title,
              class: "keys-group"
            }, [
              createBaseVNode("h3", null, toDisplayString(title), 1),
              createBaseVNode("dl", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(rows, ([combo, what]) => {
                  return openBlock(), createElementBlock("div", {
                    key: what,
                    class: "keys-row"
                  }, [
                    createBaseVNode("dt", null, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(combo, (k, i) => {
                        return openBlock(), createElementBlock(Fragment, { key: i }, [
                          k !== "…" ? (openBlock(), createElementBlock("kbd", _hoisted_2$k, toDisplayString(k), 1)) : (openBlock(), createElementBlock("span", _hoisted_3$i, "…"))
                        ], 64);
                      }), 128))
                    ]),
                    createBaseVNode("dd", null, toDisplayString(what), 1)
                  ]);
                }), 128))
              ])
            ]);
          }), 64))
        ])
      ], 512);
    };
  }
};
const _hoisted_1$l = {
  key: 0,
  class: "netnote",
  role: "status"
};
const _sfc_main$l = {
  __name: "NetStatus",
  setup(__props) {
    const offline = ref(!navigator.onLine);
    const update = () => {
      offline.value = !navigator.onLine;
    };
    onMounted(() => {
      addEventListener("online", update);
      addEventListener("offline", update);
    });
    onBeforeUnmount(() => {
      removeEventListener("online", update);
      removeEventListener("offline", update);
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Transition, { name: "netnote" }, {
        default: withCtx(() => [
          offline.value ? (openBlock(), createElementBlock("p", _hoisted_1$l, [..._cache[0] || (_cache[0] = [
            createBaseVNode("svg", {
              viewBox: "0 0 16 16",
              "aria-hidden": "true"
            }, [
              createBaseVNode("path", {
                d: "M2 5.5a9 9 0 0 1 12 0M4.3 8a5.6 5.6 0 0 1 7.4 0M6.6 10.4a2.3 2.3 0 0 1 2.8 0M2 2l12 12",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "1.5",
                "stroke-linecap": "round"
              })
            ], -1),
            createTextVNode(" Нет сети — открыта сохранённая копия ", -1)
          ])])) : createCommentVNode("", true)
        ]),
        _: 1
      });
    };
  }
};
const _hoisted_1$k = {
  class: "sitefoot",
  "aria-labelledby": "sitefoot-title"
};
const _hoisted_2$j = { class: "sitefoot-in" };
const _hoisted_3$h = { class: "sitefoot-brand" };
const _hoisted_4$g = {
  class: "sitefoot-name",
  href: "#top"
};
const _hoisted_5$g = ["src"];
const _hoisted_6$f = { class: "sitefoot-stats" };
const _hoisted_7$f = ["aria-label"];
const _hoisted_8$e = ["href"];
const _hoisted_9$e = { class: "sitefoot-bottom" };
const _hoisted_10$d = { class: "for-mouse" };
const REPO = "https://github.com/virus-momentx/wiki-virus-swords";
const _sfc_main$k = {
  __name: "SiteFooter",
  setup(__props) {
    const columns = [
      ["Предметы", [["catalog", "Каталог"], ["rarity", "Редкости"], ["weapons", "Линии клинков"], ["craft", "Крафт"]]],
      ["Путь", [["start", "С чего начать"], ["growth", "Рост клинка"], ["blood", "Родословные"], ["trophies", "Достижения"]]],
      ["Мир", [["sanctums", "Святилища"], ["raids", "Испытания"], ["piglin-raid", "Рейд пиглинов"], ["admin", "Для администратора"]]]
    ];
    const MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
    const built = (() => {
      const [y, m, d] = (data.built || "").split("-").map(Number);
      return y ? `${d} ${MONTHS[m - 1]} ${y}` : "";
    })();
    const c = data.counts;
    const stats = [
      `${c.weapons} ${plural(c.weapons, "клинок", "клинка", "клинков")}`,
      `${c.materials} ${plural(c.materials, "материал", "материала", "материалов")}`,
      `${c.trophies} ${plural(c.trophies, "достижение", "достижения", "достижений")}`
    ].join(" · ");
    const keys = () => dispatchEvent(new Event("codex:keys"));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("footer", _hoisted_1$k, [
        createBaseVNode("div", _hoisted_2$j, [
          createBaseVNode("div", _hoisted_3$h, [
            createBaseVNode("a", _hoisted_4$g, [
              createBaseVNode("img", {
                src: unref(data).icons.forge_heart,
                alt: "",
                width: "28",
                height: "28"
              }, null, 8, _hoisted_5$g),
              _cache[0] || (_cache[0] = createBaseVNode("span", { id: "sitefoot-title" }, "Кодекс VirusSwords", -1))
            ]),
            _cache[2] || (_cache[2] = createBaseVNode("p", null, "Энциклопедия плагина VirusSwords для Paper 1.21.11. Имена, описания, урон, цены алтарей и достижения взяты прямо из исходного кода плагина.", -1)),
            createBaseVNode("p", _hoisted_6$f, toDisplayString(unref(stats)), 1),
            createBaseVNode("p", { class: "sitefoot-gh" }, [
              createBaseVNode("a", {
                href: REPO,
                rel: "noopener",
                target: "_blank"
              }, [..._cache[1] || (_cache[1] = [
                createBaseVNode("svg", {
                  viewBox: "0 0 16 16",
                  width: "16",
                  height: "16",
                  "aria-hidden": "true"
                }, [
                  createBaseVNode("path", {
                    fill: "currentColor",
                    d: "M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.71 1.23 1.88.87 2.34.67.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0z"
                  })
                ], -1),
                createTextVNode("Исходники вики на GitHub", -1),
                createBaseVNode("span", { class: "sr-only" }, " (откроется в новой вкладке)", -1)
              ])])
            ])
          ]),
          (openBlock(), createElementBlock(Fragment, null, renderList(columns, ([title, links]) => {
            return createBaseVNode("nav", {
              key: title,
              class: "sitefoot-col",
              "aria-label": title
            }, [
              createBaseVNode("h2", null, toDisplayString(title), 1),
              createBaseVNode("ul", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(links, ([id, label]) => {
                  return openBlock(), createElementBlock("li", { key: id }, [
                    createBaseVNode("a", {
                      href: `#${id}`
                    }, toDisplayString(label), 9, _hoisted_8$e)
                  ]);
                }), 128))
              ])
            ], 8, _hoisted_7$f);
          }), 64))
        ]),
        createBaseVNode("div", _hoisted_9$e, [
          _cache[3] || (_cache[3] = createBaseVNode("span", null, "Модели предметов — из ресурспака сервера: Fantasy Weapons (nongkos), Blades of Majestica и другие паки; используются приватно.", -1)),
          createBaseVNode("span", null, [
            createBaseVNode("span", _hoisted_10$d, [
              createBaseVNode("button", {
                type: "button",
                class: "sitefoot-keys",
                onClick: keys
              }, "Горячие клавиши"),
              unref(built) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createTextVNode(" · ")
              ], 64)) : createCommentVNode("", true)
            ]),
            unref(built) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createTextVNode("Обновлено " + toDisplayString(unref(built)), 1)
            ], 64)) : createCommentVNode("", true)
          ])
        ])
      ]);
    };
  }
};
const _hoisted_1$j = {
  class: "sec-rune",
  viewBox: "0 0 5 7",
  "aria-hidden": "true"
};
const _hoisted_2$i = ["x", "y"];
const _hoisted_3$g = { class: "sec-title" };
const _hoisted_4$f = {
  key: 0,
  class: "emblem",
  "aria-hidden": "true"
};
const _hoisted_5$f = ["src"];
const _hoisted_6$e = ["href", "aria-label"];
const _hoisted_7$e = {
  class: "sec-anchor-tip",
  role: "status"
};
const _sfc_main$j = {
  __name: "SecHead",
  props: {
    title: { type: String, required: true },
    /** The item whose picture stands in the section's emblem. */
    icon: { type: String, default: "" }
  },
  setup(__props) {
    const props = __props;
    const src = computed(() => {
      var _a;
      return props.icon && (((_a = item(props.icon)) == null ? void 0 : _a.icon) || data.icons[props.icon]);
    });
    const rune = computed(() => cells(RUNES[[...props.title].reduce((n, c) => n + c.charCodeAt(0), 0) % RUNES.length]));
    const root = ref(null);
    const anchor = ref("");
    const copied = ref(false);
    onMounted(() => {
      var _a, _b;
      anchor.value = ((_b = (_a = root.value) == null ? void 0 : _a.closest("section[id]")) == null ? void 0 : _b.id) || "";
    });
    async function copyLink(e) {
      if (!anchor.value) return;
      e.preventDefault();
      history.replaceState(null, "", `#${anchor.value}`);
      const url = pageUrl() + (anchor.value === "catalog" ? location.search : "") + `#${anchor.value}`;
      try {
        await navigator.clipboard.writeText(url);
      } catch (err) {
      }
      copied.value = true;
      setTimeout(() => {
        copied.value = false;
      }, 1600);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "root",
        ref: root,
        class: "sec-head"
      }, [
        (openBlock(), createElementBlock("svg", _hoisted_1$j, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(rune.value, ([x, y], i) => {
            return openBlock(), createElementBlock("rect", {
              key: i,
              x,
              y,
              width: "1",
              height: "1"
            }, null, 8, _hoisted_2$i);
          }), 128))
        ])),
        createBaseVNode("div", _hoisted_3$g, [
          src.value ? (openBlock(), createElementBlock("span", _hoisted_4$f, [
            createBaseVNode("img", {
              src: src.value,
              alt: ""
            }, null, 8, _hoisted_5$f)
          ])) : createCommentVNode("", true),
          createBaseVNode("h2", null, toDisplayString(__props.title), 1),
          anchor.value ? (openBlock(), createElementBlock("a", {
            key: 1,
            class: "sec-anchor",
            href: `#${anchor.value}`,
            "aria-label": `Ссылка на раздел «${__props.title}»`,
            onClick: copyLink
          }, [
            _cache[0] || (_cache[0] = createBaseVNode("svg", {
              viewBox: "0 0 16 16",
              "aria-hidden": "true"
            }, [
              createBaseVNode("path", {
                d: "M6.5 9.5l3-3M7 4.5l1.2-1.2a2.6 2.6 0 0 1 3.7 3.7L10.7 8.2M9 11.5l-1.2 1.2a2.6 2.6 0 0 1-3.7-3.7L5.3 7.8",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "1.5",
                "stroke-linecap": "round"
              })
            ], -1)),
            createBaseVNode("span", _hoisted_7$e, toDisplayString(copied.value ? "Ссылка скопирована" : ""), 1)
          ], 8, _hoisted_6$e)) : createCommentVNode("", true),
          _cache[1] || (_cache[1] = createBaseVNode("span", {
            class: "sec-rule",
            "aria-hidden": "true"
          }, null, -1))
        ]),
        renderSlot(_ctx.$slots, "default")
      ], 512);
    };
  }
};
const _hoisted_1$i = { id: "start" };
const _sfc_main$i = {
  __name: "StartSection",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$i, [
        createVNode(_sfc_main$j, {
          title: "С чего начать",
          icon: "terra_compass"
        }),
        _cache[0] || (_cache[0] = createStaticVNode('<ol class="steps"><li><h3>Выберите кровь</h3><p>При первом входе откроется выбор родословной. От неё зависят ваша сила, книга, которую вы получите, и то, какие величайшие клинки вас признают.</p></li><li><h3>Выберите путеводителя</h3><p>Следом — чей голос будет с вами: Путеводитель с загадками, ZorahM-GPT, разум Древней фабрики, или Наблюдатель, помнящий Все-Чёрного с первого удара.</p></li><li><h3>Найдите первый клинок</h3><p>Погибель и Резак лежат в сундуках древнего города, Арахнид — в вагонетках заброшенных шахт, Сумрачная секира — в крепостях Незера.</p></li><li><h3>Добудьте Душу демона</h3><p>Она лежит в сокровищнице бастиона. Резак и Душа на верстаке дают Демонический резак, а у алтаря Незеритовой кузни Душа превращает Погибель в Бедствие и Арахнида в Убийцу демонов.</p></li><li><h3>Растите мастерство</h3><p>Клинок учится от каждого удара. Мастерство открывает заточку и пробуждение; эволюция просит только материалы.</p></li><li><h3>Найдите святилище</h3><p>Дорогу к святилищам покажут компасы и карты. Пробейтесь через стражу — и алтарь откроет испытания.</p></li><li><h3>Доведите клинок до вершины</h3><p>Высшие клинки — Незер Прайм, Истинный Экскалибур, Целестиал и другие — получают эволюцией или ковкой у алтарей святилищ. Корона отвечает только своей крови, обычно с четвёртой формы, а Все-Чёрный, выкованный из короны за Чёрную душу, навсегда меняет кровь на бездну.</p></li></ol><p class="small muted">Сервер узнаёт о ваших делах: первый выкованный, улучшенный или собранный клинок, сломанная Печать ночи, вытянутая Луна и сработавшие Королевские часы объявляются в чате всем — имя клинка можно навести мышью и рассмотреть. Способности с долгой перезарядкой видят только игроки рядом.</p>', 2))
      ]);
    };
  }
};
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _hoisted_1$h = { id: "patches" };
const _hoisted_2$h = { class: "patchx-head" };
const _hoisted_3$f = { class: "muted small" };
const _hoisted_4$e = { class: "patchx-notes" };
const _hoisted_5$e = ["href"];
const _sfc_main$h = {
  __name: "PatchesSection",
  setup(__props) {
    const PATCHES = [
      {
        name: "Полная колода",
        dates: "23 декабря 2026",
        notes: [
          {
            title: "Карты таро",
            link: "#materials",
            points: [
              "Восемь новых карт. Теперь у небесной крови и у ночной — по восемь: пять общих и три своих.",
              "Обеим: Шут меняет вас местами с игроком, на которого вы смотрите; Колесо Фортуны даёт что выпадет; Мир с пятой формы на 3 секунды не даёт умереть вам и союзникам в 30 блоках и быстро лечит.",
              "Небу: Колесница сбивает врагов на бегу, Солнце приводит полдень, лечит своих и жжёт чужих, Суд опускает на врага Хватку небес.",
              "Ночи: Отшельник прячет вас вместе с бронёй, Смерть проходит косой по всем врагам вокруг, а слабых забирает сразу.",
              "Шут, Колесница и Отшельник отвечают с третьей формы.",
              "Солнце и Луна гасят друг друга."
            ]
          },
          {
            title: "Алтари храмов",
            link: "#sanctums",
            points: ["Карты переехали на свою страницу: кнопка «Карты таро» в конце среднего ряда. Вытянутая карта теперь видна над головой игрока."]
          }
        ]
      },
      {
        name: "Новый Хранитель Неба",
        dates: "23 декабря 2026",
        notes: [
          {
            title: "Кулак Трибунала",
            link: "#weapons",
            points: [
              "Новая корона небесной крови — перчатка с руки Архонта Зенита. Её не куют: он отдаёт её тому, кто победил его в полную силу. Потеряли — победите снова.",
              "Каждый третий удар подряд хлопает небом. ПКМ — рука света хватает врага, поднимает и бьёт оземь. Shift + ПКМ — семь перьев летят в цель за ударами и ловят снаряды. Удержать ПКМ — небо прижимает врагов к земле, и на них падает ладонь.",
              "Кто уже победил Архонта в полную силу, найдёт Кулак при входе на сервер."
            ]
          },
          {
            title: "Хранитель Неба",
            link: "#titles",
            points: ["Звание даёт сам Архонт Зенита сразу после победы в полную силу. Доспех и корона для него больше не нужны."]
          },
          {
            title: "Hyperion+",
            link: "#weapons",
            points: ["Больше не корона неба: он слушается небесной крови уже с четвёртой формы. Во Все-Чёрный теперь перековывают Кулак Трибунала."]
          }
        ]
      },
      {
        name: "Храм только над облаками",
        dates: "23 декабря 2026",
        notes: [
          {
            title: "Тёмный храм",
            link: "#night",
            points: [
              "В обычном мире он больше не встаёт. Дорога туда одна — Чёрное перо: дважды ПКМ и три секунды покоя. Алтарь там открыт в любое время.",
              "Храм, который ещё стоит в мире, уйдёт сам, и земля под ним вернётся."
            ]
          },
          {
            title: "Ночной компас",
            points: [
              "Его больше нет. Старый сам распадётся на Компас воздуха и звезду Незера, стоит взять его в руку или зайти на сервер.",
              "Сколько ночей до полнолуния, подскажут перо и алтарь Тёмного храма."
            ]
          }
        ]
      },
      {
        name: "Бездна не отдаёт",
        dates: "23 декабря 2026",
        notes: [
          {
            title: "Все-Чёрный и кровь бездны",
            link: "#blood",
            points: [
              "Жертва Все-Чёрного лечится на 35% слабее, чем бы её ни лечили.",
              "Пробуждение крови бездны: все 10 секунд умереть нельзя, а жертвами становятся все существа в 48 блоках — не только те, кого вы успели тронуть. Игроков бездна по-прежнему не берёт."
            ]
          },
          {
            title: "X-Calibre",
            link: "#weapons",
            points: ["Дроны Расстыковки больше не портят броню, а по игроку бьют вдвое слабее."]
          },
          {
            title: "Чипы технокрови",
            link: "#chips",
            points: [
              "Чипов «Стойкость к яду» и «Стойкость к иссушению» больше нет: детали и золото за них вернутся сами.",
              "«Огнестойкость» теперь держит огонь и лаву несколько секунд, а потом они ранят. Запас набирается снова, когда вы остыли. Чип улучшается: 3 секунды у необычного, 5, 7 и 9 у легендарного."
            ]
          }
        ]
      },
      {
        name: "Две тайны вместо восьми",
        dates: "23 декабря 2026",
        notes: [
          {
            title: "Тайны",
            link: "#blood",
            points: [
              "Шесть тайн из восьми убраны вместе с наградами: пройти их никто не успел. Остались две — для технокрови и для любой крови. Что в них, по-прежнему ???",
              "Пятой формы у пепельной крови больше нет: её вершина снова четвёртая, за победу над Королём пиглинов.",
              "Храм джунглей снова спит, и ветвей у Терра-блейда нет. Арфа, Чёрное зеркало и Ночной компас работают как прежде."
            ]
          }
        ]
      },
      {
        name: "Без погасших боссов и снов",
        dates: "23 декабря 2026",
        notes: [
          {
            title: "Боссы",
            link: "#sanctums",
            points: [
              "Погасших боссов больше нет, а с ними — приказов, Списка погасших и знамён. Каждый босс снова один, обычный.",
              "Список смертников снова можно закрыть: Горнило, Серафим Падшего Рассвета, Древний страж и Перцептрон теперь вычёркиваются. Прежние победы над ними в одиночку не считались — их придётся повторить.",
              "Достижения «Погаси звезду» и «Последний свет» убраны. Знамя, которое клан успел получить, остаётся у него обычным знаменем."
            ]
          },
          {
            title: "Испытания и рейды",
            link: "#raids",
            points: ["Уровней снова три: испытания IV «Погасшее» и погасшего Перцептрона нет."]
          },
          {
            title: "Сны Морфея",
            link: "#night",
            points: ["Погасший сон тоже убран: главы дневника снова снятся только осознанно. С ним ушли достижение «Слово Сна» и удар раз в 10 секунд — быстрее всего он возвращается раз в 12, за полный дневник."]
          }
        ]
      },
      {
        name: "Одно пробуждение",
        dates: "23 декабря 2026",
        notes: [
          {
            title: "Клинки",
            link: "#growth",
            points: [
              "Пробуждение теперь одно и сразу даёт клинку особенность: одну из двух у его линии, какая выпадет. Алтарь, где клинок будили, сменит её на другую за 24 осколка.",
              "Второго пробуждения больше нет. Особенность, полученная на нём, остаётся в клинке, а его +5% урона уходят. Пробуждённые раньше клинки получат особенность сами."
            ]
          },
          {
            title: "Погасшие боссы",
            points: [
              "Погасшей звезды, её осколков и Звёздной пыли больше нет: что осталось, само обменяется на осколки, как только попадёт в инвентарь.",
              "Погасшего зовут без предмета: присядьте на платформе перед боем. Платит он осколками."
            ]
          },
          {
            title: "Сны Морфея",
            link: "#night",
            points: ["Погасший сон не просит звезды: Shift+ПКМ по главе со страницей. Он идёт вместо осознанного сна этих суток."]
          }
        ]
      },
      {
        name: "День без ночи",
        dates: "22 декабря 2026",
        notes: [
          {
            title: "Второе Угасание",
            link: "#second",
            points: [
              "В вечер эха всех спрашивают, звать ли врага снова. Согласны 60% — и солнце перестаёт садиться: восемь суток, новые стадии, а на дне колодца бой в обратном порядке.",
              "Каждому, кто дрался, — Звёздная пыль и достижение «Вернувший ночь»."
            ]
          },
          {
            title: "Полигон",
            link: "#sanctums",
            points: ["Третий механизм Древней фабрики: бой с копией стража, которого вы уже победили. Добычи нет, умереть нельзя, в конце — подробный отчёт."]
          },
          {
            title: "Манекены",
            link: "#sanctums",
            points: ["У алтарей святилищ стоят манекены: каждый видит свой урон в секунду и сравнивает клинки."]
          },
          {
            title: "Поручения голосов",
            link: "#blood",
            points: ["Раз в игровые сутки ваш голос просит о чём-то небольшом и платит осколками на выбор."]
          },
          {
            title: "Сон этой ночи",
            link: "#night",
            points: ["Каждые сутки одна глава дневника снов отмечена луной: за неё платят больше, а каждый седьмой такой сон приносит Погасшую звезду."]
          }
        ]
      },
      {
        name: "Тайны: вторая часть",
        dates: "22 декабря 2026",
        notes: [
          {
            title: "Тайны",
            link: "#blood",
            points: [
              "Ещё пять тайн: небесной крови, ночной крови пятой формы, технокрови — и две для всех, какой бы ни была ваша кровь. Одну из них можно раскрыть только всем сервером.",
              "Что они дают и где начинаются — ???"
            ]
          },
          {
            title: "Созвучие",
            link: "#blood",
            points: ["Двое союзников разной крови, если держатся рядом, получают общий дар. У каждой пары он свой: щит, лечение, крылья без падений."]
          }
        ]
      },
      {
        name: "Тайны",
        dates: "22 декабря 2026",
        notes: [
          {
            title: "Тайны",
            link: "#blood",
            points: [
              "В мире появились три длинные тайны: для пепельной крови, Терра крови и крови бездны. Где искать, вики не скажет — слушайте голоса и смотрите по сторонам.",
              "У пепельной крови появилась пятая форма. Как её получить — ???"
            ]
          },
          {
            title: "Угасание",
            link: "#apocalypse",
            points: ["Законченное Угасание оставляет эхо: раз в 30 вечеров небо вспоминает его, и одну ночь на нём нет звёзд."]
          },
          {
            title: "Сны Морфея",
            link: "#night",
            points: ["Память неба: семь звёзд над дорогой к Тёмному храму показывают, откуда у ночи кровь. Посмотревшему все — вторая свеча в осознанных снах."]
          }
        ]
      },
      {
        name: "Погасшие боссы",
        dates: "22 декабря 2026",
        notes: [
          {
            title: "Боссы",
            points: [
              "Десять боссов можно вызвать погасшими — за Погасшую звезду из трёх осколков. Они крепче, бьют сильнее, знают новый приём и раз в 40 секунд отдают приказ. Не исполнили — погибли.",
              "Плата — Звёздная пыль. За всех десятерых — звание «Последний свет» и звёздный шлейф, а клану, погасившему босса первым на сервере, — его знамя."
            ]
          },
          {
            title: "Испытания",
            link: "#raids",
            points: ["У трёх святилищ — испытание IV «Погасшее»: сразу страж, и каждую неделю новое правило."]
          },
          {
            title: "Клинки",
            link: "#growth",
            points: ["Второе пробуждение: +5% урона и одна из двух черт на выбор. У каждой линии клинков черты свои."]
          },
          {
            title: "Сны Морфея",
            link: "#night",
            points: ["Главы дневника снятся и погасшими: одна свеча, меньше времени, и приказывает сам Сон."]
          }
        ]
      },
      {
        name: "Облик клинков",
        dates: "22 декабря 2026",
        notes: [
          {
            title: "Клинки",
            link: "#weapons",
            points: [
              "У приёмов всех редких клинков теперь есть облик: жнец Сборщика душ, цепи и печати Люцифера, крылья фениксов, солнце в ладони Солнцестояния, созвездия Звёздной грани, чёрное солнце Целестиала, люки големов Энцефало.",
              "Их видно издалека, днём и ночью, и на минимуме частиц. Урон, радиусы и перезарядки прежние.",
              "Свет от приёмов тает плавно, а не пропадает разом, — у рыцарей Экскалибура тоже."
            ]
          },
          {
            title: "Сны Морфея",
            link: "#night",
            points: [
              "Новый конец второго сна: Морфей носит чужие лица, и каждое просит о том, чему учили прошлые главы.",
              "Осознанно эта глава снится ещё двумя способами: «Все его лица» и «Шестеро ошибаются»."
            ]
          }
        ]
      },
      {
        name: "Новые приёмы II",
        dates: "22 декабря 2026",
        notes: [
          {
            title: "Боссы",
            link: "#sanctums",
            points: [
              "Джунглевый голем: упавшие валуны остаются и прячут от Плети, а колонна, которую она захлестнула, роняет камень ему на голову.",
              "Истинный голем: каким исполином он ответит, выбираете вы, — а потом призраки исполинов возвращаются в обратном порядке.",
              "Целестиал: «Свет и тень» делит пещеру пополам, а фиолетовый замах — обман.",
              "Перцептрон: «Адаптация» изучает клинок, которым бьют подряд; ракета «Захвата цели» идёт за вами — проведите её мимо него самого.",
              "Пустотный Серафим: два глифа сразу и «Беззвездие» — три приёма, которые только слышно.",
              "Последний босс Угасания помнит, каким клинком его ранили сильнее всего. Чем разнообразнее оружие отряда, тем слабее ответ."
            ]
          },
          {
            title: "Рейд пиглинов",
            link: "#piglin-raid",
            points: [
              "Три уровня: Shift+ПКМ Душой демона выбирает, насколько большой рейд вы зовёте. Победителям — 5, 8 или 12 Огненных мешочков.",
              "Казначей короля крадёт из сундуков: догоните — вернёт вдвойне. Осадный таран раскалён: облейте водой или взорвите.",
              "На третьем уровне капитаны выходят вместе, а иссушитель закрыт щитом, пока жив хоть один из них."
            ]
          },
          {
            title: "Сны Морфея",
            link: "#night",
            points: [
              "Осознанный бой со Стражем сна тоже снится тремя способами: «Ночь без звёзд» и «Страж и его тень»."
            ]
          }
        ]
      },
      {
        name: "Новые приёмы",
        dates: "22 декабря 2026",
        notes: [
          {
            title: "Боссы",
            link: "#sanctums",
            points: [
              "Горнило: «Перекал» — сбейте слитки с наковален; «Закалка» — заманите раскалённого под пар.",
              "Серафим: тень колонн теперь видно на полу, но колонна прячет только дважды, а потом рушится. «Узы света» связывают двоих.",
              "Древний страж: цветы вянут парами, а в «Охоте» он бежит под землёй — угадайте, под каким бугром.",
              "Проклятый король: «Воля короны» приказывает, а его золото можно поднять — на свой страх.",
              "Хронарх: «Петля» возвращает ему здоровье, если не остановить маятник; «Вчерашний ты» идёт по вашему следу.",
              "Каждый новый приём босс объясняет один раз за бой, в чате."
            ]
          },
          {
            title: "Сны Морфея",
            link: "#night",
            points: [
              "Осознанно Лета и Фобетор снятся теперь тремя способами. После каждого прохождения приходит следующий, а Shift+ЛКМ в дневнике выбирает любой."
            ]
          }
        ]
      },
      {
        name: "Язык боя",
        dates: "22 декабря 2026",
        notes: [
          {
            title: "Бой",
            link: "#sanctums",
            points: [
              "Опасные места боссов лежат на полу картинкой: круги, полосы рывков, веера замахов, клетки Горнила. Их видно с любого расстояния и при любых настройках графики.",
              "У каждой линии клинков свои звуки: замах, попадание, тяжёлый удар, способность и «готово».",
              "Тяжёлый удар чувствуется: вспышка на цели, толчок камеры, моб на миг замирает.",
              "Над хотбаром — полоса перезарядок: видно, что готово, а что ещё копится."
            ]
          },
          {
            title: "Настройки",
            link: "#growth",
            points: [
              "Окно /settings: эффекты (полные, экономные, минимум), громкость клинков, частота советов голоса, полоса перезарядок, толчок камеры.",
              "Если серверу тяжело, частиц становится вдвое меньше, пока не отпустит. Метки боссов видны всегда."
            ]
          },
          {
            title: "Доспехи",
            link: "#growth",
            points: [
              "Доспех паладина крепче, даёт +2 сердца и лечит уже через 10 секунд покоя. Доспех Зенита получает это же, а Солнечный щит готов через 12 секунд.",
              "Целестиальный доспех даёт +6 сердец.",
              "Сумеречный шаг — раз в 12 секунд. Чёрная луна Короля ночи всходит через 30 секунд, ночью — через 20."
            ]
          },
          {
            title: "Сны Морфея",
            link: "#night",
            points: [
              "Засыпая, вы закрываете глаза, а просыпаетесь с рассветом. У каждой главы свой знак.",
              "У Морфея появился облик: мантия, капюшон без лица и пять масок для загадок.",
              "У снов и у Морфея — свои звуки."
            ]
          }
        ]
      },
      {
        name: "Весы",
        dates: "22 декабря 2026",
        notes: [
          {
            title: "Клинки",
            link: "#weapons",
            points: [
              "Урон клинков одной формы теперь близок, а каждая следующая форма заметно сильнее прежней.",
              "Геноцид Все-Чёрного растёт ступенями: первые 20 видов — целиком, следующие 20 — половина, дальше — шестая часть.",
              "Незер Прайм: взмахи Прайма бьют по 5 чистого урона, а Свеча зажигания готова через 30 секунд.",
              "Реквием: душа прибавляет 0,8 урона вместо 1,5. Лунный феникс, Магморос и Секира берсерка бьют чаще.",
              "Лучи Терра-блейда плавят броню: до −40%, пока вы держите цель под лучом.",
              "Тяжёлые секиры полным ударом снимают со щита ударов босса сразу два деления."
            ]
          },
          {
            title: "Доспехи",
            link: "#growth",
            points: [
              "Адская ярость: +5% урона за заряд, рассечение бьёт на 60%.",
              "Расплавленный доспех под «Пламенем за спиной» лечится огнём и лавой."
            ]
          },
          {
            title: "Игрок против игрока",
            link: "#growth",
            points: [
              "Способности по игрокам бьют на четверть слабее и за 5 секунд не снимут больше 60% здоровья.",
              "Удержать игрока на месте можно не дольше полутора секунд, потом 8 секунд его ничто не удержит.",
              "Дары, спасающие от смерти, срабатывают не чаще раза в минуту."
            ]
          },
          {
            title: "Реликвии",
            link: "#sanctums",
            points: ["Невезение копится: каждая попытка без реликвии прибавляет к следующей 10%, а пятая подряд — наверняка."]
          },
          {
            title: "Дневник снов",
            link: "#night",
            points: [
              "В Тёмном храме над облаками лежит дневник: сколько раз приснилась каждая глава, за сколько и с какими ошибками.",
              "Осознанный сон: пройденную главу можно увидеть снова — с одной свечой, на время и труднее. За каждую Морфей впишет страницу.",
              "Семь страниц — и ночной удар пятой формы усыпляет чаще."
            ]
          }
        ]
      },
      {
        name: "Честный бой",
        dates: "22 декабря 2026",
        notes: [
          {
            title: "Боссы",
            link: "#sanctums",
            points: [
              "Приёмы боссов пробивают часть брони: от пятой доли у стражей святилищ до половины у самых тяжёлых. От метки на полу надо уходить, а не терпеть.",
              "Босс крепнет с отрядом: +40% здоровья и +10% урона за каждого бойца сверх первого.",
              "Кто держится дальше 14 блоков, к тому босс приходит сам. Зато больше двух меток разом на одном бойце не бывает.",
              "Погибшему пишут, какой приём его убил и как от него уходить.",
              "Венец Незер Прайма босса больше не казнит: отнимает 5% здоровья, но не больше 60."
            ]
          },
          {
            title: "Сны Морфея",
            link: "#night",
            points: [
              "Погасла свеча — сон говорит, почему и что делать, а глава становится чуть мягче.",
              "В бою с Пустотным Серафимом на вас теперь ваши доспехи: раньше сон их терял.",
              "Пройденная глава и правда зажигает одну свечу снова, а оборванная связь больше не стоит попытки.",
              "После пробуждения — итоги сна по главам."
            ]
          },
          {
            title: "Рейд пиглинов",
            link: "#piglin-raid",
            points: ["Войско растёт с днями не больше чем в полтора раза."]
          }
        ]
      },
      {
        name: "Кровь того, кто уснул",
        dates: "22 декабря 2026",
        notes: [
          {
            title: "Ночная кровь",
            link: "#blood",
            points: [
              "Дары новые, и все о сне: падения не ранят, первый удар после покоя — вполсилы, а смертельный лишь приснился — вы там, где стояли 5 секунд назад.",
              "С четвёртой формы на месте гибели остаётся спящий двойник, и враги рядом засыпают вместо него; с пятой ваш удар усыпляет и цель, и всех вокруг неё.",
              "После победы над Небесным Трибуналом Морфей рассказывает, чья это кровь."
            ]
          },
          {
            title: "Сны Морфея",
            link: "#night",
            points: [
              "Четвёртую форму теперь даёт первый сон: полнолуние, Сердце хранителя и одна попытка за луну. Пустотный Серафим ждёт там, а не в каждом Тёмном храме.",
              "Пятую — второй сон: только в Угасание, с седьмых суток, с сердцем и часами. Главы сложнее, есть новая — Безвременье.",
              "Новый мир: Тёмный храм над облаками, где ночь не кончается."
            ]
          },
          {
            title: "Клинки и доспехи ночи",
            link: "#weapons",
            points: [
              "Ночная фурия больше не куётся: Солнцестояние усыпляют колыбельной.",
              "Лунный клинок: Фазы луны, Лунная дорожка и Затмение вместо прежних способностей. Звёздная грань бьёт сильнее, у Звездопада появилась Полярная звезда, а Карта неба ранит больше и отдыхает меньше.",
              "Сумеречный доспех уводит от второго удара и накрывает сумерками, у Короля ночи — три чёрные луны и Указ."
            ]
          }
        ]
      },
      {
        name: "Рыцари Круглого стола",
        dates: "22 декабря 2026",
        notes: [
          {
            title: "Истинный Экскалибур",
            link: "#weapons",
            points: [
              "Каждая способность клинка теперь зовёт рыцаря Круглого стола: в доспехе, с плащом и своим оружием.",
              "К главному удару приходит один Артур: копит свет, пока вокруг него загораются двенадцать мечей, и обрушивает клинок туда, куда вы смотрите.",
              "Галахад закрывает щитом и поднимает Грааль, который теперь лечит и союзников рядом.",
              "Новое: Тристан по короткому правому клику пускает пять самонаводящихся стрел, а Гавейн падает с неба на того, кого вы ударили, пока вы не ранены.",
              "Каждый третий удар подряд вместо серпа света — рывок Ланселота сквозь врагов."
            ]
          }
        ]
      },
      {
        name: "Путь неба, сон Морфея и правило пяти минут",
        dates: "21 декабря 2026",
        notes: [
          {
            title: "Небесная кровь",
            link: "#blood",
            points: [
              "Четвёртая форма: сразить иссушителя, ночью взлететь с вершины Небесного храма до последней капли полёта, найти Чёрное перо и сжечь его днём в храме — и Архонт Зенита позовёт на испытание.",
              "Пятая форма: после победы Архонт предлагает бой в полную силу. Там есть удары, которые убивают сразу, — если не сделать то, что он велит.",
              "Архонт Зенита крепче и бьёт больнее, почти все его способности новые; обжигающее солнце осталось."
            ]
          },
          {
            title: "Ночная кровь",
            link: "#blood",
            points: [
              "Пятая форма — сон Морфея: пять глав без единого боя, которые начинаются с вершины Тёмного храма в полнолуние.",
              "Дар пятой формы: раз в 20 секунд удар усыпляет цель, а удар по спящему в полтора раза сильнее.",
              "Для титула «Морфей» теперь нужна и пятая форма; у кого он уже есть, тот его не теряет."
            ]
          },
          {
            title: "Святилища и подземелья",
            link: "#sanctums",
            points: [
              "Одно правило для всех: 5 минут никого в 100 блоках — и место исчезает, даже если его видно издалека.",
              "Проклятый замок и Терра-подземелье поднимаются, когда к ним подходят, а не сразу."
            ]
          }
        ]
      },
      {
        name: "Малый Перцептрон, Целестиал и Архитектор",
        dates: "19 декабря 2026",
        notes: [
          {
            title: "Технокровь",
            link: "#blood",
            points: [
              "Малый Перцептрон: в рецепте — Ядро Перцептрона, в строю только один, зато в полный рост и сильнее.",
              "Пятая форма технокрови и путь к X-Calibre теперь — ???"
            ]
          },
          {
            title: "Клинки",
            link: "#weapons",
            points: [
              "В каталоге описаны способности Целестиала и Архитектора."
            ]
          }
        ]
      },
      {
        name: "Страницы титулов, спираль «Контура» и два дня на ящик",
        dates: "13 декабря 2026",
        notes: [
          {
            title: "Титулы, чипы и крылья",
            link: "#titles",
            points: [
              "Чипы складываются в стопку до 64 и помещаются в мешок — по 64 в один.",
              "Крылья полного комплекта брони рисуются вместе с нагрудником и больше не отстают при быстром повороте камеры: стоя сложены за спиной, в полёте раскрыты. Паучьи лапы Целестиального доспеха остались прежней объёмной моделью: теперь они крепятся к шлему и тоже не отстают.",
              "Экран /titles листается: достижения идут страницами по 36, внизу стрелки и номер страницы — новые титулы больше не теряются."
            ]
          },
          {
            title: "Симуляции",
            link: "#sims",
            points: [
              "«Контур» длиннее: провал на 40 блоков ниже платформы с кольцами по дну и спираль из 14 колец, где камеру крутить очень резко.",
              "В гонке Shift опускает машину вниз (пробел — вверх); высадить он по-прежнему не может."
            ]
          },
          {
            title: "Древняя фабрика",
            link: "#factory",
            points: [
              "После конца аренды шахтёра ящик стойла ещё два игровых дня ваш. Не забрали — добыча достанется следующему арендатору.",
              "ПКМ по чужому или свободному шахтёру больше не прячет кирку у него из рук.",
              "Рейд: скелеты-автоматоны носят только шлем и слабее на треть, Перцептрон бьёт вдвое реже и реже включает приёмы, свиты с ним меньше."
            ]
          }
        ]
      },
      {
        name: "Удержание ПКМ, симуляции и двор фабрики",
        dates: "13 декабря 2026",
        notes: [
          {
            title: "Технокровь",
            link: "#chips",
            points: [
              "Стазис и Транспорт: удержание ПКМ пустой рукой срабатывает, куда бы вы ни смотрели, — хоть в небо.",
              "Двойной прыжок и полёт работают в траве, бамбуке, тростнике и других проходимых блоках.",
              "В экране «Костюм» больше нет кнопки «Собрать весь комплект»."
            ]
          },
          {
            title: "Симуляции",
            link: "#sims",
            points: [
              "«Светофор»: 90 секунд, первая ошибка — минус 5 секунд, вторая — провал; нужно 20 сигналов, счёт не показывается.",
              "«Контур» стал сложнее: машины летят быстрее и держат больше ускорений.",
              "После запуска симуляция перезаряжается игровые сутки."
            ]
          },
          {
            title: "Древняя фабрика",
            link: "#factory",
            points: [
              "Цех «Рудного конвейера» переехал: выйдя из шахты во двор, он справа. Мех-портал развёрнут к нему лицом, козловой кран убран.",
              "На помост Бригадира ведут лестницы из обоих проходов; табличка арендатора опущена в стойло.",
              "Лестница в шахте перенесена на сторону двери будки — наверху теперь можно выбраться."
            ]
          }
        ]
      },
      {
        name: "Стазис и встроенный прыжок Боевого костюма",
        dates: "13 декабря 2026",
        notes: [
          {
            title: "Боевой костюм",
            link: "#suit",
            points: [
              "Прочность каждого элемента вдвое выше, в нагруднике на одно гнездо больше: 3, 4 или 5.",
              "Весь комплект даёт двойной прыжок — с огнём реактивных сапог из-под подошв.",
              "Чип «Реактивные сапоги» теперь улучшает этот прыжок до полёта; сам полёт не изменился."
            ]
          },
          {
            title: "Чипы",
            link: "#blood",
            points: [
              "Новый чип способности «Стазис» (от редкого до легендарного): держите ПКМ пустой рукой 2 секунды — сгусток надолго замедляет врагов. Перезарядки нет.",
              "Фазирование стало чипом защиты: его можно носить вместе со способностью."
            ]
          },
          {
            title: "Прочее",
            link: "#weapons",
            points: [
              "X-Calibre: перезарядка Расстыковки — 35 секунд вместо 60.",
              "Угасание стало легче для сервера: высоты земли под дымом запоминаются, расстояние до разломов считается дешевле."
            ]
          }
        ]
      },
      {
        name: "Технокровь, механизмы фабрики и прокат шахтёров",
        dates: "13 декабря 2026",
        notes: [
          {
            title: "Пять форм технокрови",
            link: "#blood",
            points: [
              "Первый рейд фабрики — даром, за деталями; вторая форма — победа в рейде II уровня и 24 детали.",
              "Рейд III открывает симуляции и каждой победой даёт Био-плату — любой крови.",
              "Третья и четвёртая формы — победы в симуляциях «Весы» и «Светофор»; «Контур» открывает чип «Транспорт»."
            ]
          },
          {
            title: "Боевой костюм",
            link: "#suit",
            points: [
              "Броня технокрови у терминала фабрики: базовый (16 деталей за элемент), «+1» с третьей формы, «+2» с четвёртой.",
              "Чипы теперь стоят в нагруднике костюма: 2, 3 или 4 гнезда. Старые чипы вернулись предметами.",
              "Костюм изнашивается, но не ломается: на нуле элемент отключён, чинят у терминала. Чужую кровь бьёт током."
            ]
          },
          {
            title: "Симуляции",
            link: "#sims",
            points: [
              "«Весы» — блейзы по возрастанию или убыванию здоровья, смотря где сундук; «Светофор» — копка и задания над хотбаром; «Контур» — гонка на вертолёте через кольца.",
              "Вещи игрока сохраняются и возвращаются при любом исходе, даже после краша."
            ]
          },
          {
            title: "Механизмы фабрики",
            link: "#factory",
            points: [
              "Общие стройки сервера: несите Древние детали автоматонам во дворе фабрики. Щедрейшему — трофей «Филантроп», и автоматон носит его голову.",
              "Портал (720): мех-портал во дворе; Якорем порталов можно привязать свой портал Незера — он ведёт на фабрику, а мех-портал можно навести к нему.",
              "Рудный конвейер (1080): цех с девятью медными шахтёрами напрокат."
            ]
          },
          {
            title: "Шахтёры напрокат",
            link: "#blood",
            points: [
              "Шахтёров больше не делают из големов: их берут в прокат у Бригадира — 24 детали на 3 игровых суток, до трёх на игрока.",
              "Шахтёр сам ходит через мех-портал в свой участок мира шахт, копает и носит добычу в ящик у стойла, который открываете только вы.",
              "Прежние шахтёры сняты: их кирки и сумки вернулись владельцам."
            ]
          },
          {
            title: "Перцептрон",
            link: "#factory",
            points: [
              "Предвестник теперь называется Перцептроном — босс, его ядро, призывной малый и рейд."
            ]
          }
        ]
      },
      {
        name: "Новый Небесный суд",
        dates: "10 декабря 2026",
        notes: [
          {
            title: "Арена",
            link: "#tribunal",
            points: [
              "Арена суда построена заново и стала намного больше: белая восьмиконечная звезда-остров почти в 300 блоков, на ней — площадь почти в 150 блоков в поперечнике под кольцом из 16 колонн с сияющим нимбом.",
              "Со звезды на площадь ведут восемь широких пандусов, по ним поднимаются мобы с нижнего яруса.",
              "Мобы больше не появляются внизу арены, откуда не выбраться: только там, откуда можно дойти до подсудимых."
            ]
          },
          {
            title: "Бой",
            link: "#tribunal",
            points: [
              "Мобов больше (300 и по 90 на бойца, до 900), и они быстрее.",
              "Трибунал летает выше и по большему кругу, а с каждой потерянной четвертью ускоряется сильнее прежнего."
            ]
          }
        ]
      },
      {
        name: "Угасание без багов",
        dates: "9–10 декабря 2026",
        notes: [
          {
            title: "Солнце и время",
            link: "#apocalypse",
            points: [
              "Чёрных дисков на солнце больше нет: с шейдерами они висели мимо солнца. Теперь меняется сама текстура солнца — по стадиям его всё сильнее съедает чёрная масса, пока не останется горящий ободок.",
              "Время больше не замирает: раньше на поздних стадиях солнце стояло на закате, а потом резко наступала ночь. Теперь дни идут как обычно, в ночь без утра день за полминуты плавно уходит в полночь, а после победы так же плавно наступает утро."
            ]
          },
          {
            title: "Разломы опасны",
            link: "#apocalypse",
            points: [
              "Подойдёте к разлому ближе 6 блоков — он жжёт тьмой и тянет к себе.",
              "Ночью из разломов в небе вылетают фантомы."
            ]
          },
          {
            title: "Сад погасших звёзд",
            link: "#apocalypse",
            points: [
              "Печать колодца больше не сломать: раньше её разбивали и падали в пустоту. Она открывается сама в ночь без утра.",
              "Фиолетовые облака у Сада убраны, туман остался. На великане — швы латной перчатки, светящиеся трещины в земле, парящие обломки и аметист; у уже стоящего Сада это появится после /vswords apocalypse garden rebuild."
            ]
          },
          {
            title: "Бой на дне колодца",
            link: "#apocalypse",
            points: [
              "Спуск больше не бросает в колонну, где игроки задыхались.",
              "С первым спустившимся начинается минута сбора — всем на сервере приходит весть, и отряд успевает собраться.",
              "Тот, кто ждёт на дне, говорит медленно, каждая фраза — на экране, и пока говорит, его не ранить. Он стал вдвое крепче и бьёт сильнее; на колоннах стоят чёрные кристаллы, которые его лечат, — разбейте их; там, куда приходятся его тяжёлые удары, остаётся тьма.",
              "Финал стал понятнее и красивее: каждый шаг подписан на экране, глаз Наблюдателя теперь объёмный.",
              "С него больше не падает перо серафима и не открывается броня тёмного храма — по ошибке он считался стражем этого храма."
            ]
          },
          {
            title: "Боссы снова двигаются сами",
            link: "#sanctums",
            points: [
              "На нынешнем Paper собственные перемещения боссов молча отменялись: рывки, прыжки, шаги за спину, возвращение на арену. Теперь они работают у всех боссов — в святилищах, в замке и на дне колодца."
            ]
          },
          {
            title: "Антихрист",
            link: "#w-antichrist",
            points: [
              "Управление поменялось местами: лазерный луч — удерживать ПКМ, Пришествие — Shift + удерживать ПКМ."
            ]
          },
          {
            title: "Чип «Транспорт»",
            link: "#chips",
            points: [
              "Управление проще: пилот летит туда, куда смотрит, — W вперёд, S назад, A/D вбок, пробел вверх.",
              "Shift — выйти где угодно, даже высоко в небе: вы медленно падаете и приземляетесь без урона, а пустая лодка опускается следом.",
              "Дрон больше не остаётся на месте, когда лодкой правит другой игрок, и поводок не тянется через полкарты."
            ]
          }
        ]
      },
      {
        name: "Сад погасших звёзд",
        dates: "8 декабря 2026",
        notes: [
          {
            title: "Сад перестроен",
            link: "#apocalypse",
            points: [
              "Сад — это теперь сам Творец, мёртвый небесный великан из мрамора, погребённый в острове: из камня торчат его рука с поднятыми пальцами и голова в шлеме, в шлеме светится глаз.",
              "Колодец — между рукой и головой, над его сердцем: вокруг сломанные рёбра и обломки нагрудника, позади осколок гребня шлема. Над Садом висит мёртвое солнце.",
              "Остров стал втрое больше: скалы со шпилями позади, снизу перевёрнутая гора, темнеющая книзу, пять обсидиановых колонн с мёртвыми кристаллами, островки вокруг."
            ]
          },
          {
            title: "Дно колодца",
            link: "#apocalypse",
            points: [
              "Платформа стала магическим кругом: семиконечная звезда из плачущего обсидиана, семь колонн, под платформой шпиль с корнями.",
              "Вокруг — шахта колодца: рёбра Творца сходятся сводом к кольцу света, светящиеся жилы в стенах, внизу дно с шипами, между ними дрейфуют обломки."
            ]
          }
        ]
      },
      {
        name: "Исправления",
        dates: "7 декабря 2026",
        notes: [
          {
            title: "Испытания и рейд фабрики",
            link: "#raids",
            points: [
              "Провал за пустую арену больше не наступает, пока вы в зале: прыжки, полёт, уступы и стены не в счёт. Испытание срывается, только если все бойцы погибли или ушли из зала."
            ]
          },
          {
            title: "Технокровь и сущности",
            link: "#chips",
            points: [
              "Убраны старые описания, будто технокровь даёт броню и не боится яда: сама кровь даёт только гнёзда для чипов. Терра-сущность травит и технокровь, спасает только чип «Стойкость к яду».",
              "С чипом стойкости к яду или огнестойкости сущности больше не пишут, что травят или жгут вас."
            ]
          },
          {
            title: "Святилища зачищаются один раз",
            link: "#sanctums",
            points: [
              "Если стража святилища пала, она больше не встаёт: ни через время, ни после переезда святилища, ни после перезапуска сервера. Касается и Древней фабрики.",
              "Страж святилища и Перцептрон при этом остаются, как были."
            ]
          },
          {
            title: "Тессеракт: карта граней",
            link: "#wanderer-cube",
            points: [
              "Перенос Тессерактом теперь открывает меню: точка появления, ваша кровать и святилища, у каждой точки координаты и своё описание.",
              "Перезарядка начинается только после выбора: закрыли меню — тессеракт не остыл."
            ]
          },
          {
            title: "Меню крафтов",
            link: "#craft",
            points: [
              "В /crafts у Тессеракта теперь написаны Терра-сущность и Адская сущность, а не осколок призмарина и незерский кирпич."
            ]
          }
        ]
      },
      {
        name: "Угасание",
        dates: "6 декабря 2026",
        notes: [
          {
            title: "Звёзды гасли одна за другой",
            link: "#apocalypse",
            points: [
              "Новое глобальное событие. Оно начинается, когда кто-то впервые входит в Край со Все-Чёрным, и длится шестнадцать игровых суток в четыре стадии. Потом наступает ночь без утра.",
              "Мир темнеет: затмение съедает солнце, по земле стелется дым, небо трескается, комья земли уходят в небо, сыплется пепел. Всё это морок у каждого игрока: блоки не ломаются, мобов нет, эффектов нет.",
              "Голоса крови ведут через всё событие. ZorahM-GPT собирается спасти мир, чтобы потом уничтожить его самому."
            ]
          },
          {
            title: "Рейд пиглинов",
            link: "#piglin-raid",
            points: [
              "Гасты больше не переносятся от врат прямо к базе: они летят своим ходом, около трёх блоков в секунду, и их можно перехватить по дороге.",
              "Если вокруг базы нет ровной земли, врата встают в воздухе, с настилом из незерака перед ними. Войско спрыгивает с него без урона."
            ]
          },
          {
            title: "Сад погасших звёзд и Чёрный колодец",
            link: "#apocalypse",
            points: [
              "В Краю встаёт новый остров. На нём лежит великан с одним открытым глазом, а в его груди — колодец под печатью.",
              "В ночь без утра печать трескается. Чёрный столп у точки возрождения переносит к колодцу. Что ждёт на дне — узнаете там."
            ]
          }
        ]
      },
      {
        name: "Владения маяка",
        dates: "6 декабря 2026",
        notes: [
          {
            title: "Мировое Господство на базе клана",
            link: "#beacon",
            points: [
              "Господство раскрывается только на базе клана хозяина маяка. Пока оно стоит, базу клана не сменить.",
              "Новый уровень пирамиды гонит по земле волну света до новой границы. Окно маяка получило свой фон в ресурс-паке.",
              "Полёт и Гнёт стоят по Душе иссушителя и покупаются один раз: купленное помнит сам маяк, даже сломанный.",
              "Оплот доступен с третьего уровня и защищает блоки владений от взрывов криперов и огненных шаров.",
              "Под Гнётом против враждебных мобов вылетают до пяти фантомов, первыми они бьют летающих — фантомов и гастов."
            ]
          },
          {
            title: "Энерготурель",
            link: "#beacon",
            points: [
              "Новый предмет технокрови третьей формы в портативном терминале: звезда Незера и 64 детали.",
              "Поставленная в маяк, бьёт лучом ближайшего враждебного моба в 32 блоках — 8 урона раз в 1,5 секунды."
            ]
          }
        ]
      },
      {
        name: "Чипы и господство",
        dates: "30 ноября — 5 декабря 2026",
        notes: [
          {
            title: "Техноорганическая кровь: чипы",
            link: "#chips",
            points: [
              "Формы технокрови больше не дают даров. Вместо них они открывают гнёзда для чипов: на первой форме одно, на четвёртой — четыре.",
              "Пятнадцать чипов в трёх группах: атака, защита и способность. У чипов пять редкостей, каждая следующая вдвое дороже. Собирают и улучшают их у терминала фабрики или в портативном терминале.",
              "Способности: реактивные сапоги (они стали чипом), дрон-спутник, лодка-вертолёт на поводке у дрона и фазирование.",
              "Прежние дары форм сняты: стойкость к яду и падению, +4 брони, +2 урона клинками фабрики, здоровье цели в чате и режим убийцы."
            ]
          },
          {
            title: "Маяк: Мировое Господство",
            link: "#beacon",
            points: [
              "Мировое Господство снято с Антихриста и стало полем маяка. Маяк на пирамиде поднимает его сразу, без оплаты в окне маяка.",
              "Радиус зависит от уровня пирамиды: 25, 35, 45 или 60 блоков. Внутри хозяин и его клан сильнее, а голод не тратится.",
              "По ПКМ на маяке открывается окно с выключателем и семью усилениями: Спешка, Скорость, Оплот, Регенерация, Сторож, Полёт и Гнёт."
            ]
          },
          {
            title: "Новый Храм джунглей",
            link: "#jungle",
            points: [
              "Вместо огромной пирамиды с лабиринтом — компактный комплекс за стеной. В нём подход со стелами, зал колонн, двор для игры в мяч и пирамида с Древом на вершине.",
              "Путь к алтарю стал прямым. Комнат со стражей теперь две, стражников меньше."
            ]
          },
          {
            title: "Забытый мир проще",
            link: "#forgotten-world",
            points: [
              "Убраны классы, тайники, викторина, ключ Иссушения и Кровавый ключ. Двери открываются сами, когда зачищены комнаты перед ними.",
              "Оценка теперь зависит только от смертей и скорости. У хранителей примерно вдвое меньше здоровья, бронированные враги заметно ослаблены."
            ]
          },
          {
            title: "Рейд пиглинов",
            link: "#piglin-raid",
            points: [
              "Волны идут одна за другой, а войско растёт на 1% в день. Гастов стало больше, и летают они выше. Иссушитель таранит защитника, который ближе всех к базе.",
              "Пиглины и гасты нападают на игрока, только если он ближе базы. Гасты стреляют по игрокам на виду и не улетают от базы.",
              "Огненные шары гастов меньше разрушают постройки и не пробивают обсидиан."
            ]
          }
        ]
      }
    ];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$h, [
        createVNode(_sfc_main$j, {
          title: "Патчи",
          icon: "royal_clock"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", { class: "lead" }, "Крупные изменения плагина, новые сверху. Мелкие правки баланса и исправления сюда не попадают.", -1)
          ])]),
          _: 1
        }),
        (openBlock(), createElementBlock(Fragment, null, renderList(PATCHES, (p) => {
          return createBaseVNode("article", {
            key: p.name,
            class: "patchx"
          }, [
            createBaseVNode("header", _hoisted_2$h, [
              createBaseVNode("h3", null, toDisplayString(p.name), 1),
              createBaseVNode("span", _hoisted_3$f, toDisplayString(p.dates), 1)
            ]),
            createBaseVNode("div", _hoisted_4$e, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(p.notes, (n) => {
                return openBlock(), createElementBlock("div", {
                  key: n.title,
                  class: "patchx-note"
                }, [
                  createBaseVNode("h4", null, [
                    n.link ? (openBlock(), createElementBlock("a", {
                      key: 0,
                      href: n.link
                    }, toDisplayString(n.title), 9, _hoisted_5$e)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createTextVNode(toDisplayString(n.title), 1)
                    ], 64))
                  ]),
                  createBaseVNode("ul", null, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(n.points, (t, i) => {
                      return openBlock(), createElementBlock("li", { key: i }, toDisplayString(t), 1);
                    }), 128))
                  ])
                ]);
              }), 128))
            ])
          ]);
        }), 64))
      ]);
    };
  }
};
const PatchesSection = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["__scopeId", "data-v-2efa9a69"]]);
const _hoisted_1$g = { id: "rarity" };
const _hoisted_2$g = { class: "rarities" };
const _hoisted_3$e = { class: "rhead" };
const _hoisted_4$d = ["href", "title"];
const _hoisted_5$d = ["src"];
const _hoisted_6$d = { class: "rname" };
const _hoisted_7$d = {
  class: "swatches",
  "aria-hidden": "true"
};
const _hoisted_8$d = { class: "rmotion" };
const _hoisted_9$d = { class: "rused" };
const _hoisted_10$c = {
  key: 1,
  class: "muted"
};
const _sfc_main$g = {
  __name: "RaritySection",
  setup(__props) {
    const example = Object.fromEntries(data.rarities.map((r) => [r.const, data.items.find((i) => i.rarity === r.const)]));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$g, [
        createVNode(_sfc_main$j, {
          title: "Редкости",
          icon: "wanderer_cube"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", { class: "lead" }, "Имя предмета окрашено градиентом его редкости — так же, как в игре. Старшие редкости переливаются.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("ol", _hoisted_2$g, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(data).rarities, (r) => {
            return openBlock(), createElementBlock("li", {
              key: r.const,
              class: "rarity"
            }, [
              createBaseVNode("span", _hoisted_3$e, [
                unref(example)[r.const] ? (openBlock(), createElementBlock("a", {
                  key: 0,
                  class: "rex",
                  href: `#w-${unref(example)[r.const].id}`,
                  title: unref(example)[r.const].name
                }, [
                  createBaseVNode("img", {
                    src: unref(example)[r.const].icon,
                    alt: ""
                  }, null, 8, _hoisted_5$d)
                ], 8, _hoisted_4$d)) : createCommentVNode("", true),
                createBaseVNode("span", _hoisted_6$d, [
                  createVNode(_sfc_main$C, {
                    rarity: r.const
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(r.label), 1)
                    ]),
                    _: 2
                  }, 1032, ["rarity"])
                ])
              ]),
              createBaseVNode("span", _hoisted_7$d, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(r.palette, (c) => {
                  return openBlock(), createElementBlock("span", {
                    key: c,
                    class: "sw",
                    style: normalizeStyle({ background: c })
                  }, null, 4);
                }), 128))
              ]),
              createBaseVNode("span", _hoisted_8$d, toDisplayString(r.motion), 1),
              createBaseVNode("span", _hoisted_9$d, [
                r.used.length ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  createTextVNode(toDisplayString(r.used.join(", ")), 1)
                ], 64)) : (openBlock(), createElementBlock("span", _hoisted_10$c, "пока ничем не окрашена"))
              ])
            ]);
          }), 128))
        ])
      ]);
    };
  }
};
const _hoisted_1$f = { id: "weapons" };
const _hoisted_2$f = { class: "weapon-bar" };
const _hoisted_3$d = {
  class: "filters",
  role: "group",
  "aria-label": "Фильтр по линии"
};
const _hoisted_4$c = ["aria-pressed", "onClick"];
const _hoisted_5$c = {
  class: "seg",
  role: "group",
  "aria-label": "Вид"
};
const _hoisted_6$c = ["aria-pressed"];
const _hoisted_7$c = ["aria-pressed"];
const _hoisted_8$c = {
  key: 0,
  class: "tbl wtable"
};
const _hoisted_9$c = ["aria-sort"];
const _hoisted_10$b = { "aria-hidden": "true" };
const _hoisted_11$b = ["aria-sort"];
const _hoisted_12$a = { "aria-hidden": "true" };
const _hoisted_13$8 = ["aria-sort"];
const _hoisted_14$7 = { "aria-hidden": "true" };
const _hoisted_15$7 = ["aria-sort"];
const _hoisted_16$7 = { "aria-hidden": "true" };
const _hoisted_17$7 = { scope: "row" };
const _hoisted_18$6 = ["href"];
const _hoisted_19$6 = { class: "islot-cell sm" };
const _hoisted_20$6 = { class: "num" };
const _hoisted_21$6 = { class: "num" };
const _hoisted_22$5 = { class: "rname sm" };
const _hoisted_23$5 = {
  key: 1,
  class: "lines"
};
const _hoisted_24$5 = ["data-key"];
const _hoisted_25$5 = { class: "line-title" };
const _hoisted_26$5 = { class: "line-row" };
const _hoisted_27$5 = {
  key: 0,
  class: "energy",
  "aria-hidden": "true"
};
const _hoisted_28$5 = {
  key: 1,
  class: "arrow",
  "aria-hidden": "true"
};
const _hoisted_29$5 = {
  key: 2,
  class: "empty"
};
const VIEW_KEY = "codex-weapons-view";
const _sfc_main$f = {
  __name: "WeaponsSection",
  setup(__props) {
    const lines = [
      ["all", "Все"],
      ["hell", "Адская"],
      ["cleaver", "Резаки"],
      ["blood", "Кровавая"],
      ["axe", "Секиры"],
      ["sky", "Небесные"],
      ["night", "Ночь"],
      ["jungle", "Джунгли"],
      ["techno", "Техно"],
      ["forgotten", "Забытый мир"]
    ];
    const seen2 = /* @__PURE__ */ new Set();
    const chains = data.chains.map((chain) => ({
      ...chain,
      entries: chain.entries.map((e) => ({ ...e, item: item(e.id), anchor: !seen2.has(e.id) && seen2.add(e.id) }))
    }));
    let saved = "lines";
    try {
      saved = localStorage.getItem(VIEW_KEY) || "lines";
    } catch (e) {
    }
    const view = ref(saved === "table" ? "table" : "lines");
    const setView = (v) => {
      view.value = v;
      try {
        localStorage.setItem(VIEW_KEY, v);
      } catch (e) {
      }
    };
    const rank = Object.fromEntries(data.rarities.map((r, i) => [r.const, i]));
    const sort = ref({ key: "damage", dir: -1 });
    const sortBy = (key) => {
      sort.value = sort.value.key === key ? { key, dir: -sort.value.dir } : { key, dir: key === "name" ? 1 : -1 };
    };
    const value = (w, key) => key === "rarity" ? rank[w.rarity] : key === "name" ? w.name : w[key];
    const sorted = computed(() => [...weapons.value].sort((a, b) => {
      const x = value(a, sort.value.key), y = value(b, sort.value.key);
      const d = typeof x === "string" ? x.localeCompare(y, "ru") : x - y;
      return d * sort.value.dir || a.name.localeCompare(b.name, "ru");
    }));
    const ariaSort = (key) => sort.value.key === key ? sort.value.dir > 0 ? "ascending" : "descending" : "none";
    const mark = (key) => sort.value.key === key ? sort.value.dir > 0 ? "↑" : "↓" : "";
    const inLine = (chain) => filters.line === "all" || chain.key === filters.line || filters.line === "jungle" && chain.key === "terra";
    const visible = computed(() => chains.filter((c) => inLine(c) && c.entries.some((e) => shownIds.value.has(e.id))));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$f, [
        createVNode(_sfc_main$j, {
          title: "Линии клинков",
          icon: "all_black"
        }, {
          default: withCtx(() => [..._cache[6] || (_cache[6] = [
            createBaseVNode("p", { class: "lead" }, "Клинки выстроены в линии — от находки в мире до неломаемого оружия. Стрелка — эволюция у алтаря, «или» — развилка. Нажмите на клинок, чтобы открыть карточку.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_2$f, [
          createBaseVNode("div", _hoisted_3$d, [
            (openBlock(), createElementBlock(Fragment, null, renderList(lines, ([key, title]) => {
              return createBaseVNode("button", {
                key,
                type: "button",
                class: "chip",
                "aria-pressed": String(unref(filters).line === key),
                onClick: ($event) => unref(filters).line = key
              }, toDisplayString(title), 9, _hoisted_4$c);
            }), 64))
          ]),
          createBaseVNode("div", _hoisted_5$c, [
            createBaseVNode("button", {
              type: "button",
              "aria-pressed": String(view.value === "lines"),
              onClick: _cache[0] || (_cache[0] = ($event) => setView("lines"))
            }, "Линии", 8, _hoisted_6$c),
            createBaseVNode("button", {
              type: "button",
              "aria-pressed": String(view.value === "table"),
              onClick: _cache[1] || (_cache[1] = ($event) => setView("table"))
            }, "Таблица", 8, _hoisted_7$c)
          ])
        ]),
        view.value === "table" ? (openBlock(), createElementBlock("div", _hoisted_8$c, [
          createBaseVNode("table", null, [
            createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                createBaseVNode("th", {
                  "aria-sort": ariaSort("name")
                }, [
                  createBaseVNode("button", {
                    type: "button",
                    class: "sort",
                    onClick: _cache[2] || (_cache[2] = ($event) => sortBy("name"))
                  }, [
                    _cache[7] || (_cache[7] = createTextVNode("Клинок ", -1)),
                    createBaseVNode("span", _hoisted_10$b, toDisplayString(mark("name")), 1)
                  ])
                ], 8, _hoisted_9$c),
                createBaseVNode("th", {
                  class: "num",
                  "aria-sort": ariaSort("damage")
                }, [
                  createBaseVNode("button", {
                    type: "button",
                    class: "sort",
                    onClick: _cache[3] || (_cache[3] = ($event) => sortBy("damage"))
                  }, [
                    _cache[8] || (_cache[8] = createTextVNode("Урон ", -1)),
                    createBaseVNode("span", _hoisted_12$a, toDisplayString(mark("damage")), 1)
                  ])
                ], 8, _hoisted_11$b),
                createBaseVNode("th", {
                  class: "num",
                  "aria-sort": ariaSort("speed")
                }, [
                  createBaseVNode("button", {
                    type: "button",
                    class: "sort",
                    onClick: _cache[4] || (_cache[4] = ($event) => sortBy("speed"))
                  }, [
                    _cache[9] || (_cache[9] = createTextVNode("Скорость ", -1)),
                    createBaseVNode("span", _hoisted_14$7, toDisplayString(mark("speed")), 1)
                  ])
                ], 8, _hoisted_13$8),
                createBaseVNode("th", {
                  "aria-sort": ariaSort("rarity")
                }, [
                  createBaseVNode("button", {
                    type: "button",
                    class: "sort",
                    onClick: _cache[5] || (_cache[5] = ($event) => sortBy("rarity"))
                  }, [
                    _cache[10] || (_cache[10] = createTextVNode("Редкость ", -1)),
                    createBaseVNode("span", _hoisted_16$7, toDisplayString(mark("rarity")), 1)
                  ])
                ], 8, _hoisted_15$7),
                _cache[11] || (_cache[11] = createBaseVNode("th", null, "Как получить", -1))
              ])
            ]),
            createBaseVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(sorted.value, (w) => {
                return openBlock(), createElementBlock("tr", {
                  key: w.id
                }, [
                  createBaseVNode("th", _hoisted_17$7, [
                    createBaseVNode("a", {
                      class: "wname",
                      href: `#w-${w.id}`
                    }, [
                      createBaseVNode("span", _hoisted_19$6, [
                        createVNode(_sfc_main$z, { item: w }, null, 8, ["item"])
                      ]),
                      createTextVNode(toDisplayString(w.name), 1)
                    ], 8, _hoisted_18$6)
                  ]),
                  createBaseVNode("td", _hoisted_20$6, toDisplayString(w.damage), 1),
                  createBaseVNode("td", _hoisted_21$6, toDisplayString(w.speed), 1),
                  createBaseVNode("td", null, [
                    createBaseVNode("span", _hoisted_22$5, [
                      createVNode(_sfc_main$C, {
                        rarity: w.rarity
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(w.rarityLabel), 1)
                        ]),
                        _: 2
                      }, 1032, ["rarity"])
                    ])
                  ]),
                  createBaseVNode("td", null, [
                    createBaseVNode("span", {
                      class: normalizeClass(["mbadge", `m-${w.method}`])
                    }, toDisplayString(w.methodLabel), 3)
                  ])
                ]);
              }), 128))
            ])
          ])
        ])) : (openBlock(), createElementBlock("div", _hoisted_23$5, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(visible.value, (chain) => {
            return openBlock(), createElementBlock("div", {
              key: chain.key,
              class: "line",
              "data-key": chain.key
            }, [
              createBaseVNode("h3", _hoisted_25$5, toDisplayString(chain.title), 1),
              createBaseVNode("div", _hoisted_26$5, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(chain.entries, (e, i) => {
                  return openBlock(), createElementBlock("span", {
                    key: i,
                    class: "chain-step"
                  }, [
                    e.sep === "→" ? (openBlock(), createElementBlock("span", _hoisted_27$5)) : e.sep ? (openBlock(), createElementBlock("span", _hoisted_28$5, toDisplayString(e.sep), 1)) : createCommentVNode("", true),
                    createVNode(_sfc_main$v, {
                      item: e.item,
                      anchor: e.anchor,
                      named: "",
                      dim: !unref(shownIds).has(e.id)
                    }, null, 8, ["item", "anchor", "dim"])
                  ]);
                }), 128))
              ])
            ], 8, _hoisted_24$5);
          }), 128))
        ])),
        (view.value === "table" ? !sorted.value.length : !visible.value.length) ? (openBlock(), createElementBlock("p", _hoisted_29$5, "Ни одного клинка — попробуйте другое слово или линию «Все».")) : createCommentVNode("", true)
      ]);
    };
  }
};
const _hoisted_1$e = { id: "catalog" };
const _hoisted_2$e = { class: "cat" };
const _hoisted_3$c = { class: "cat-side" };
const _hoisted_4$b = { class: "cat-filters" };
const _hoisted_5$b = { class: "cat-search" };
const _hoisted_6$b = {
  class: "seg cat-kind",
  role: "group",
  "aria-label": "Вид"
};
const _hoisted_7$b = ["aria-pressed", "onClick"];
const _hoisted_8$b = { class: "facet" };
const _hoisted_9$b = { class: "cat-group" };
const _hoisted_10$a = { class: "cat-chips" };
const _hoisted_11$a = ["aria-pressed", "onClick"];
const _hoisted_12$9 = { class: "facet" };
const _hoisted_13$7 = { class: "cat-group" };
const _hoisted_14$6 = { class: "cat-chips" };
const _hoisted_15$6 = ["aria-pressed"];
const _hoisted_16$6 = { class: "facet" };
const _hoisted_17$6 = ["aria-pressed", "onClick"];
const _hoisted_18$5 = { class: "facet" };
const _hoisted_19$5 = ["aria-pressed"];
const _hoisted_20$5 = { class: "facet" };
const _hoisted_21$5 = { class: "cat-count" };
const _hoisted_22$4 = { "aria-live": "polite" };
const _hoisted_23$4 = {
  class: "sr-only",
  "aria-live": "polite"
};
const _hoisted_24$4 = { class: "cat-order" };
const _hoisted_25$4 = ["value"];
const _hoisted_26$4 = ["aria-selected", "data-tip", "onClick"];
const _hoisted_27$4 = ["src"];
const _hoisted_28$4 = { class: "sr-only" };
const _hoisted_29$4 = {
  key: 0,
  class: "cat-empty",
  role: "status"
};
const _hoisted_30$4 = { class: "cv-head" };
const _hoisted_31$4 = { class: "cv-tags" };
const _hoisted_32$4 = { class: "cv-tag" };
const _hoisted_33$4 = { class: "cv-tag" };
const _hoisted_34$3 = {
  key: 0,
  class: "cv-tag"
};
const _hoisted_35$3 = {
  key: 1,
  class: "cv-tag"
};
const _hoisted_36$3 = {
  key: 0,
  class: "cv-lore"
};
const _hoisted_37$2 = ["innerHTML"];
const _hoisted_38$2 = {
  key: 1,
  class: "cv-stats statbars"
};
const _hoisted_39$2 = { class: "statbar" };
const _hoisted_40$2 = {
  class: "statbar-track",
  "aria-hidden": "true"
};
const _hoisted_41$1 = { class: "statbar-value" };
const _hoisted_42$1 = { class: "statbar" };
const _hoisted_43$1 = {
  class: "statbar-track",
  "aria-hidden": "true"
};
const _hoisted_44$1 = { class: "statbar-value" };
const _hoisted_45$1 = {
  key: 2,
  class: "cv-stats statbars"
};
const _hoisted_46$1 = { class: "statbar" };
const _hoisted_47$1 = {
  class: "statbar-track",
  "aria-hidden": "true"
};
const _hoisted_48$1 = { class: "statbar-value" };
const _hoisted_49$1 = { class: "statbar" };
const _hoisted_50$1 = {
  class: "statbar-track",
  "aria-hidden": "true"
};
const _hoisted_51$1 = { class: "statbar-value" };
const _hoisted_52$1 = {
  key: 4,
  class: "no-abil"
};
const _hoisted_53$1 = { class: "cv-obtain" };
const _hoisted_54$1 = ["innerHTML"];
const _sfc_main$e = {
  __name: "CatalogSection",
  setup(__props) {
    const items = data.items;
    const rarities2 = data.rarities.filter((r) => items.some((i) => i.rarity === r.const));
    const bloods = data.blood.map((b) => ({ id: b.id, title: b.title, colour: b.colour }));
    const bloodOf = Object.fromEntries(bloods.map((b) => [b.id, b]));
    const kind = ref("all");
    const rarity = ref(/* @__PURE__ */ new Set());
    const blood = ref("any");
    const query = ref("");
    const order2 = ref("rarity");
    const ORDERS = [["rarity", "По редкости"], ["name", "По названию"], ["damage", "По урону"]];
    const KINDS = [["all", "Всё"], ["weapon", "Клинки"], ["armour", "Броня"], ["material", "Материалы"]].filter(([k]) => k === "all" || items.some((i) => i.kind === k));
    const toggleRarity = (key) => {
      const next = new Set(rarity.value);
      next.has(key) ? next.delete(key) : next.add(key);
      rarity.value = next;
    };
    const reset = () => {
      kind.value = "all";
      rarity.value = /* @__PURE__ */ new Set();
      blood.value = "any";
      query.value = "";
    };
    const busy = computed(() => kind.value !== "all" || rarity.value.size || blood.value !== "any" || query.value);
    const rank = Object.fromEntries(data.rarities.map((r, i) => [r.const, i]));
    const text = (i) => norm([i.name, i.rarityLabel, i.obtain, i.lore.join(" ").replace(/<[^>]+>/g, ""), i.abilities.map((a) => a.name).join(" ")].join(" "));
    const byName = (a, b) => a.name.localeCompare(b.name, "ru");
    const KIND_RANK = { weapon: 0, armour: 1, material: 2 };
    const kindFirst = (a, b) => KIND_RANK[a.kind] - KIND_RANK[b.kind];
    const ORDER_BY = {
      rarity: (a, b) => kindFirst(a, b) || rank[b.rarity] - rank[a.rarity] || byName(a, b),
      name: byName,
      damage: (a, b) => kindFirst(a, b) || (b.damage || 0) - (a.damage || 0) || rank[b.rarity] - rank[a.rarity] || byName(a, b)
    };
    const byKind = (i, k) => k === "all" || i.kind === k;
    const byRarity = (i, set) => !set.size || set.has(i.rarity);
    const byBlood = (i, b) => b === "any" || (b === "none" ? !i.blood && i.kind === "weapon" : i.blood === b || (i.alsoBlood || []).includes(b));
    const byQuery = computed(() => {
      const q = norm(query.value.trim());
      return (i) => !q || text(i).includes(q);
    });
    const shown = computed(() => items.filter((i) => byKind(i, kind.value) && byRarity(i, rarity.value) && byBlood(i, blood.value) && byQuery.value(i)).sort(ORDER_BY[order2.value]));
    const KIND_LABEL = { weapon: "Клинки", armour: "Броня", material: "Материалы" };
    const heads = computed(() => {
      if (order2.value === "name") return {};
      const list = shown.value;
      if (new Set(list.map((i) => i.kind)).size < 2) return {};
      const out = {};
      list.forEach((i, k) => {
        if (!k || list[k - 1].kind !== i.kind) out[i.id] = KIND_LABEL[i.kind];
      });
      return out;
    });
    const facets = computed(() => {
      const q = byQuery.value;
      const count = (keep) => items.filter((i) => q(i) && keep(i)).length;
      return {
        kind: Object.fromEntries(KINDS.map(([k]) => [k, count((i) => byKind(i, k) && byRarity(i, rarity.value) && byBlood(i, blood.value))])),
        rarity: Object.fromEntries(rarities2.map((r) => [r.const, count((i) => i.rarity === r.const && byKind(i, kind.value) && byBlood(i, blood.value))])),
        blood: Object.fromEntries(["any", "none", ...bloods.map((b) => b.id)].map((b) => [b, count((i) => byBlood(i, b) && byKind(i, kind.value) && byRarity(i, rarity.value))]))
      };
    });
    const picked = ref("all_black");
    const current = computed(() => items.find((i) => i.id === picked.value) || shown.value[0] || items[0]);
    watch(shown, (list) => {
      if (list.length && !list.some((i) => i.id === picked.value)) picked.value = list[0].id;
    });
    const ids = new Set(items.map((i) => i.id));
    try {
      const u = new URLSearchParams(location.search);
      if (KINDS.some(([k]) => k === u.get("kind"))) kind.value = u.get("kind");
      const rs = (u.get("rarity") || "").split(",").filter((r) => rarities2.some((x) => x.const === r));
      if (rs.length) rarity.value = new Set(rs);
      if (u.get("blood") === "none" || bloodOf[u.get("blood")]) blood.value = u.get("blood");
      if (u.get("q")) query.value = u.get("q").slice(0, 80);
      if (ORDERS.some(([k]) => k === u.get("order"))) order2.value = u.get("order");
      if (ids.has(u.get("item"))) picked.value = u.get("item");
    } catch (err) {
    }
    watch([kind, rarity, blood, query, order2, picked], () => {
      const u = new URLSearchParams(location.search);
      const put = (key, value, plain3) => {
        if (value && value !== plain3) u.set(key, value);
        else u.delete(key);
      };
      put("kind", kind.value, "all");
      put("rarity", [...rarity.value].join(","), "");
      put("blood", blood.value, "any");
      put("q", query.value.trim(), "");
      put("order", order2.value, "rarity");
      put("item", picked.value, "all_black");
      const search = u.toString();
      try {
        history.replaceState(history.state, "", location.pathname + (search ? "?" + search : "") + location.hash);
      } catch (err) {
      }
    });
    const linked = ref(false);
    async function copyLink() {
      const url = location.href.split("#")[0] + "#catalog";
      try {
        await navigator.clipboard.writeText(url);
        linked.value = true;
      } catch (err) {
        linked.value = false;
        return;
      }
      setTimeout(() => {
        linked.value = false;
      }, 1800);
    }
    const viewer = ref(null);
    function pick(id) {
      var _a;
      picked.value = id;
      if (window.matchMedia("(max-width: 900px)").matches) (_a = viewer.value) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    function onGridKey(e) {
      const list = shown.value;
      const at = list.findIndex((i) => i.id === picked.value);
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        picked.value = list[Math.min(list.length - 1, at + 1)].id;
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        picked.value = list[Math.max(0, at - 1)].id;
      }
    }
    const blades = items.filter((i) => i.kind === "weapon");
    const MAX = { damage: Math.max(...blades.map((b) => b.damage)), speed: Math.max(...blades.map((b) => b.speed)) };
    const suits = items.filter((i) => i.kind === "armour");
    const ARMOUR_MAX = { armour: Math.max(1, ...suits.map((s) => s.armour)), toughness: Math.max(1, ...suits.map((s) => s.toughness)) };
    const owner = computed(() => current.value.blood ? bloodOf[current.value.blood] : null);
    const also = computed(() => (current.value.alsoBlood || []).map((id) => bloodOf[id]).filter(Boolean));
    const formText = (f) => f > 1 ? `с ${f}-й формы` : "с первой формы";
    const light = (hex) => {
      const n = parseInt(hex.slice(1), 16);
      return 0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255);
    };
    const glow = computed(() => {
      var _a;
      const pal = [...((_a = data.rarities.find((r) => r.const === current.value.rarity)) == null ? void 0 : _a.palette) || ["#8a5cff"]].sort((a, b) => light(b) - light(a));
      return { "--r1": pal[0], "--r2": pal[Math.min(1, pal.length - 1)] };
    });
    const plain2 = computed(() => current.value.lore.filter((l) => l !== ""));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$e, [
        createVNode(_sfc_main$j, {
          title: "Каталог",
          icon: "hyperion"
        }, {
          default: withCtx(() => [..._cache[5] || (_cache[5] = [
            createBaseVNode("p", { class: "lead" }, "Все предметы плагина. Отберите их по виду, редкости и крови и выберите любой: он встанет на магический круг. Объёмную модель можно тянуть мышью или пальцем, чтобы повернуть.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_2$e, [
          createBaseVNode("div", _hoisted_3$c, [
            createBaseVNode("div", _hoisted_4$b, [
              createBaseVNode("div", _hoisted_5$b, [
                _cache[6] || (_cache[6] = createBaseVNode("label", {
                  for: "cat-q",
                  class: "sr-only"
                }, "Найти в каталоге", -1)),
                _cache[7] || (_cache[7] = createBaseVNode("svg", {
                  viewBox: "0 0 16 16",
                  "aria-hidden": "true"
                }, [
                  createBaseVNode("circle", {
                    cx: "7",
                    cy: "7",
                    r: "4.6",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "1.6"
                  }),
                  createBaseVNode("path", {
                    d: "M10.4 10.4L14 14",
                    stroke: "currentColor",
                    "stroke-width": "1.6"
                  })
                ], -1)),
                withDirectives(createBaseVNode("input", {
                  id: "cat-q",
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => query.value = $event),
                  type: "search",
                  placeholder: "Название, способность, источник",
                  autocomplete: "off"
                }, null, 512), [
                  [vModelText, query.value]
                ])
              ]),
              createBaseVNode("div", _hoisted_6$b, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(KINDS), ([k, t]) => {
                  return openBlock(), createElementBlock("button", {
                    key: k,
                    type: "button",
                    "aria-pressed": String(kind.value === k),
                    onClick: ($event) => kind.value = k
                  }, [
                    createTextVNode(toDisplayString(t), 1),
                    createBaseVNode("span", _hoisted_8$b, toDisplayString(facets.value.kind[k]), 1)
                  ], 8, _hoisted_7$b);
                }), 128))
              ]),
              createBaseVNode("fieldset", _hoisted_9$b, [
                _cache[8] || (_cache[8] = createBaseVNode("legend", null, "Редкость", -1)),
                createBaseVNode("div", _hoisted_10$a, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(rarities2), (r) => {
                    return openBlock(), createElementBlock("button", {
                      key: r.const,
                      type: "button",
                      class: normalizeClass(["rchip", { none: !facets.value.rarity[r.const] && !rarity.value.has(r.const) }]),
                      "aria-pressed": String(rarity.value.has(r.const)),
                      onClick: ($event) => toggleRarity(r.const)
                    }, [
                      createBaseVNode("span", {
                        class: "rchip-swatch",
                        style: normalizeStyle(unref(rarityStyle)(r.const)),
                        "aria-hidden": "true"
                      }, null, 4),
                      createVNode(_sfc_main$C, {
                        rarity: r.const
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(r.label), 1)
                        ]),
                        _: 2
                      }, 1032, ["rarity"]),
                      createBaseVNode("span", _hoisted_12$9, toDisplayString(facets.value.rarity[r.const]), 1)
                    ], 10, _hoisted_11$a);
                  }), 128))
                ])
              ]),
              createBaseVNode("fieldset", _hoisted_13$7, [
                _cache[11] || (_cache[11] = createBaseVNode("legend", null, "Кровь", -1)),
                createBaseVNode("div", _hoisted_14$6, [
                  createBaseVNode("button", {
                    type: "button",
                    class: "bchip",
                    "aria-pressed": String(blood.value === "any"),
                    onClick: _cache[1] || (_cache[1] = ($event) => blood.value = "any")
                  }, [
                    _cache[9] || (_cache[9] = createTextVNode("Любая", -1)),
                    createBaseVNode("span", _hoisted_16$6, toDisplayString(facets.value.blood.any), 1)
                  ], 8, _hoisted_15$6),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(bloods), (b) => {
                    return openBlock(), createElementBlock("button", {
                      key: b.id,
                      type: "button",
                      class: normalizeClass(["bchip", { none: !facets.value.blood[b.id] && blood.value !== b.id }]),
                      "aria-pressed": String(blood.value === b.id),
                      onClick: ($event) => blood.value = blood.value === b.id ? "any" : b.id
                    }, [
                      createVNode(_sfc_main$t, {
                        colour: b.colour
                      }, null, 8, ["colour"]),
                      createTextVNode(toDisplayString(b.title), 1),
                      createBaseVNode("span", _hoisted_18$5, toDisplayString(facets.value.blood[b.id]), 1)
                    ], 10, _hoisted_17$6);
                  }), 128)),
                  createBaseVNode("button", {
                    type: "button",
                    class: normalizeClass(["bchip", { none: !facets.value.blood.none && blood.value !== "none" }]),
                    "aria-pressed": String(blood.value === "none"),
                    onClick: _cache[2] || (_cache[2] = ($event) => blood.value = blood.value === "none" ? "any" : "none")
                  }, [
                    _cache[10] || (_cache[10] = createTextVNode("Ничьи клинки", -1)),
                    createBaseVNode("span", _hoisted_20$5, toDisplayString(facets.value.blood.none), 1)
                  ], 10, _hoisted_19$5)
                ])
              ]),
              createBaseVNode("p", _hoisted_21$5, [
                createBaseVNode("span", _hoisted_22$4, toDisplayString(shown.value.length) + " из " + toDisplayString(unref(items).length), 1),
                busy.value ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: "text-btn",
                  onClick: reset
                }, "Сбросить фильтры")) : createCommentVNode("", true),
                createBaseVNode("button", {
                  type: "button",
                  class: "text-btn cat-link",
                  onClick: copyLink
                }, toDisplayString(linked.value ? "Ссылка скопирована" : "Ссылка на отбор"), 1),
                createBaseVNode("span", _hoisted_23$4, toDisplayString(linked.value ? "Ссылка на отбор скопирована" : ""), 1),
                createBaseVNode("label", _hoisted_24$4, [
                  _cache[12] || (_cache[12] = createTextVNode("Порядок ", -1)),
                  withDirectives(createBaseVNode("select", {
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => order2.value = $event)
                  }, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(ORDERS, ([k, label]) => {
                      return createBaseVNode("option", {
                        key: k,
                        value: k
                      }, toDisplayString(label), 9, _hoisted_25$4);
                    }), 64))
                  ], 512), [
                    [vModelSelect, order2.value]
                  ])
                ])
              ])
            ]),
            withDirectives(createBaseVNode("div", {
              class: "cat-grid",
              role: "listbox",
              "aria-label": "Предметы",
              tabindex: "0",
              onKeydown: onGridKey
            }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(shown.value, (i) => {
                return openBlock(), createElementBlock(Fragment, {
                  key: i.id
                }, [
                  heads.value[i.id] ? (openBlock(), createElementBlock("span", {
                    key: 0,
                    class: normalizeClass(["catsep", { first: i === shown.value[0] }]),
                    "aria-hidden": "true"
                  }, toDisplayString(heads.value[i.id]), 3)) : createCommentVNode("", true),
                  createBaseVNode("button", {
                    type: "button",
                    role: "option",
                    class: normalizeClass(["catslot", { on: i.id === current.value.id }]),
                    "aria-selected": String(i.id === current.value.id),
                    "data-tip": i.id,
                    onClick: ($event) => pick(i.id)
                  }, [
                    createBaseVNode("img", {
                      src: i.icon,
                      alt: "",
                      loading: "lazy"
                    }, null, 8, _hoisted_27$4),
                    createBaseVNode("span", _hoisted_28$4, toDisplayString(i.name), 1),
                    i.blood ? (openBlock(), createElementBlock("span", {
                      key: 0,
                      class: "catslot-blood",
                      style: normalizeStyle({ background: unref(bloodOf)[i.blood].colour }),
                      "aria-hidden": "true"
                    }, null, 4)) : createCommentVNode("", true)
                  ], 10, _hoisted_26$4)
                ], 64);
              }), 128))
            ], 544), [
              [vShow, shown.value.length]
            ]),
            !shown.value.length ? (openBlock(), createElementBlock("div", _hoisted_29$4, [
              _cache[13] || (_cache[13] = createBaseVNode("span", {
                class: "cat-empty-slot",
                "aria-hidden": "true"
              }, null, -1)),
              _cache[14] || (_cache[14] = createBaseVNode("p", null, [
                createBaseVNode("strong", null, "Под такие фильтры не подходит ни один предмет."),
                createBaseVNode("br"),
                createTextVNode("Уберите часть условий или начните заново.")
              ], -1)),
              createBaseVNode("button", {
                type: "button",
                class: "suggest-chip",
                onClick: reset
              }, "Сбросить фильтры")
            ])) : createCommentVNode("", true)
          ]),
          createBaseVNode("article", {
            ref_key: "viewer",
            ref: viewer,
            class: normalizeClass(["cat-view", { stale: !shown.value.length }]),
            style: normalizeStyle(glow.value),
            "aria-live": "polite"
          }, [
            createVNode(_sfc_main$A, {
              item: current.value,
              size: "panel"
            }, null, 8, ["item"]),
            createBaseVNode("header", _hoisted_30$4, [
              createBaseVNode("h3", {
                class: "cv-name paint",
                style: normalizeStyle(unref(rarityStyle)(current.value.rarity))
              }, toDisplayString(current.value.name), 5),
              createBaseVNode("p", _hoisted_31$4, [
                createBaseVNode("span", _hoisted_32$4, [
                  createVNode(_sfc_main$C, {
                    rarity: current.value.rarity
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(current.value.rarityLabel), 1)
                    ]),
                    _: 1
                  }, 8, ["rarity"])
                ]),
                createBaseVNode("span", _hoisted_33$4, toDisplayString({ weapon: "Клинок", armour: "Комплект брони", material: "Материал" }[current.value.kind]), 1),
                owner.value ? (openBlock(), createElementBlock("span", _hoisted_34$3, [
                  createVNode(_sfc_main$t, {
                    colour: owner.value.colour
                  }, null, 8, ["colour"]),
                  createTextVNode(toDisplayString(owner.value.title), 1),
                  current.value.form ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createTextVNode(", " + toDisplayString(formText(current.value.form)), 1)
                  ], 64)) : createCommentVNode("", true)
                ])) : createCommentVNode("", true),
                (openBlock(true), createElementBlock(Fragment, null, renderList(also.value, (a) => {
                  return openBlock(), createElementBlock("span", {
                    key: a.id,
                    class: "cv-tag"
                  }, [
                    createVNode(_sfc_main$t, {
                      colour: a.colour
                    }, null, 8, ["colour"]),
                    createTextVNode(toDisplayString(a.title), 1)
                  ]);
                }), 128)),
                !owner.value && current.value.kind === "weapon" ? (openBlock(), createElementBlock("span", _hoisted_35$3, "Любая кровь")) : createCommentVNode("", true)
              ])
            ]),
            plain2.value.length ? (openBlock(), createElementBlock("div", _hoisted_36$3, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(plain2.value, (l, k) => {
                return openBlock(), createElementBlock("p", {
                  key: k,
                  innerHTML: l
                }, null, 8, _hoisted_37$2);
              }), 128))
            ])) : createCommentVNode("", true),
            current.value.kind === "weapon" ? (openBlock(), createElementBlock("div", _hoisted_38$2, [
              createBaseVNode("div", _hoisted_39$2, [
                _cache[15] || (_cache[15] = createBaseVNode("span", { class: "statbar-label" }, "Урон", -1)),
                createBaseVNode("span", _hoisted_40$2, [
                  createBaseVNode("span", {
                    class: "statbar-fill",
                    style: normalizeStyle({ width: `${Math.round(current.value.damage / MAX.damage * 100)}%` })
                  }, null, 4)
                ]),
                createBaseVNode("b", _hoisted_41$1, toDisplayString(current.value.damage), 1)
              ]),
              createBaseVNode("div", _hoisted_42$1, [
                _cache[16] || (_cache[16] = createBaseVNode("span", { class: "statbar-label" }, "Скорость", -1)),
                createBaseVNode("span", _hoisted_43$1, [
                  createBaseVNode("span", {
                    class: "statbar-fill",
                    style: normalizeStyle({ width: `${Math.round(current.value.speed / MAX.speed * 100)}%` })
                  }, null, 4)
                ]),
                createBaseVNode("b", _hoisted_44$1, toDisplayString(current.value.speed), 1)
              ])
            ])) : createCommentVNode("", true),
            current.value.kind === "armour" ? (openBlock(), createElementBlock("div", _hoisted_45$1, [
              createBaseVNode("div", _hoisted_46$1, [
                _cache[17] || (_cache[17] = createBaseVNode("span", { class: "statbar-label" }, "Броня", -1)),
                createBaseVNode("span", _hoisted_47$1, [
                  createBaseVNode("span", {
                    class: "statbar-fill",
                    style: normalizeStyle({ width: `${Math.round(current.value.armour / ARMOUR_MAX.armour * 100)}%` })
                  }, null, 4)
                ]),
                createBaseVNode("b", _hoisted_48$1, toDisplayString(current.value.armour), 1)
              ]),
              createBaseVNode("div", _hoisted_49$1, [
                _cache[18] || (_cache[18] = createBaseVNode("span", { class: "statbar-label" }, "Твёрдость", -1)),
                createBaseVNode("span", _hoisted_50$1, [
                  createBaseVNode("span", {
                    class: "statbar-fill",
                    style: normalizeStyle({ width: `${Math.round(current.value.toughness / ARMOUR_MAX.toughness * 100)}%` })
                  }, null, 4)
                ]),
                createBaseVNode("b", _hoisted_51$1, toDisplayString(current.value.toughness), 1)
              ])
            ])) : createCommentVNode("", true),
            current.value.abilities.length ? (openBlock(), createBlock(_sfc_main$w, {
              key: 3,
              abilities: current.value.abilities
            }, null, 8, ["abilities"])) : current.value.kind === "weapon" ? (openBlock(), createElementBlock("p", _hoisted_52$1, "Способностей нет — только сталь: урон и скорость.")) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_53$1, [
              createBaseVNode("h4", null, [
                _cache[19] || (_cache[19] = createTextVNode("Как получить ", -1)),
                createBaseVNode("span", {
                  class: normalizeClass(["mbadge", `m-${current.value.method}`])
                }, toDisplayString(current.value.methodLabel), 3)
              ]),
              createBaseVNode("p", {
                innerHTML: current.value.obtain || "Источник описан в разделах ниже."
              }, null, 8, _hoisted_54$1)
            ]),
            current.value.kind !== "armour" ? (openBlock(), createElementBlock("button", {
              key: 5,
              type: "button",
              class: "cv-more",
              onClick: _cache[4] || (_cache[4] = ($event) => unref(openItem)(current.value.id))
            }, "Полная карточка: цены, рецепты, линии →")) : createCommentVNode("", true)
          ], 6)
        ])
      ]);
    };
  }
};
const _hoisted_1$d = { id: "craft" };
const _hoisted_2$d = { class: "lead" };
const _hoisted_3$b = { class: "crafts" };
const _hoisted_4$a = { class: "methods" };
const _hoisted_5$a = { class: "muted small" };
const _hoisted_6$a = { class: "small" };
const _hoisted_7$a = { class: "mitems" };
const _hoisted_8$a = ["href", "title"];
const _hoisted_9$a = ["src"];
const _sfc_main$d = {
  __name: "CraftingSection",
  setup(__props) {
    const ORDER = ["forge", "evolve", "assemble", "grows", "loot", "drop", "trial", "gift", "place", "secret"];
    const HOW = {
      forge: "Правый клик по алтарю святилища → «Выковать».",
      evolve: "Клинок в руке, правый клик по алтарю → «Эволюция».",
      assemble: "Собирается у алтаря святилища.",
      grows: "Меняется сам, когда носитель проходит испытание или поднимает форму крови.",
      loot: "Лежит в сундуках мира.",
      drop: "Падает с босса или сильного моба.",
      trial: "Награда за испытание святилища.",
      gift: "Святилище вручает само, вместе с кровью.",
      place: "Берётся прямо в святилище.",
      secret: "Как их получить — тайна."
    };
    const groups = computed(() => ORDER.map((key) => {
      var _a;
      return {
        key,
        label: (_a = data.items.find((i) => i.method === key)) == null ? void 0 : _a.methodLabel,
        how: HOW[key],
        items: data.items.filter((i) => i.method === key)
      };
    }).filter((g) => g.items.length));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$d, [
        createVNode(_sfc_main$j, {
          title: "Крафт",
          icon: "terra_ingot"
        }, {
          default: withCtx(() => [
            createBaseVNode("p", _hoisted_2$d, "На верстаке делается " + toDisplayString(unref(data).recipes.length) + " вещей. Остальное куют у алтарей святилищ или находят.", 1)
          ]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_3$b, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(data).recipes, (r) => {
            return openBlock(), createBlock(_sfc_main$x, {
              key: r.result,
              recipe: r
            }, null, 8, ["recipe"]);
          }), 128))
        ]),
        _cache[0] || (_cache[0] = createStaticVNode('<div class="callout"><b>Клинки пепельной крови на верстаке не делаются.</b> Бедствие, Воля Демона, Незер Прайм, Убийца демонов, Сборщик душ и Магморос — только эволюция у алтаря Незеритовой кузни. </div><div class="callout"><b>Команда <code>/crafts</code></b> — меню всего, что можно скрафтить из того, что у вас в инвентаре: вкладка предметов VirusSwords и вкладка обычных предметов игры. ЛКМ по предмету — скрафтить один раз, Shift+ЛКМ — сколько хватит ресурсов. Кнопка внизу показывает и недоступные рецепты — с тем, чего не хватает. Работает по тем же правилам, что верстак. </div><div class="callout"><b>Компас воздуха, Компас кузни и Компас джунглей</b> крафтятся всегда — даже пока святилище ещё не появилось в мире: в центр рецепта кладут обычный компас. Пока святилища нет, стрелка кружится; возьмите компас в руку, когда святилище встанет, — он сам найдёт дорогу. </div><div class="callout"><b>Если результат не появляется</b> — проверьте, что предметы плагина настоящие: обычный меч вместо Погибели рецепт не примет. </div><h3 id="craft-other">Не на верстаке</h3>', 5)),
        createBaseVNode("div", _hoisted_4$a, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, (g) => {
            return openBlock(), createElementBlock("article", {
              key: g.key,
              class: "method"
            }, [
              createBaseVNode("header", null, [
                createBaseVNode("span", {
                  class: normalizeClass(["mbadge", `m-${g.key}`])
                }, toDisplayString(g.label), 3),
                createBaseVNode("span", _hoisted_5$a, toDisplayString(g.items.length), 1)
              ]),
              createBaseVNode("p", _hoisted_6$a, toDisplayString(g.how), 1),
              createBaseVNode("div", _hoisted_7$a, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(g.items, (i) => {
                  return openBlock(), createElementBlock("a", {
                    key: i.id,
                    href: `#w-${i.id}`,
                    class: "mitem",
                    title: i.obtain
                  }, [
                    createBaseVNode("img", {
                      src: i.icon,
                      alt: ""
                    }, null, 8, _hoisted_9$a),
                    createBaseVNode("span", null, toDisplayString(i.name), 1)
                  ], 8, _hoisted_8$a);
                }), 128))
              ])
            ]);
          }), 128))
        ]),
        _cache[1] || (_cache[1] = createStaticVNode('<h3 id="beacon">Маяк: Мировое Господство</h3><p>Маяк, поставленный на пирамиду (железо, золото, изумруды, алмазы или незерит; первый слой — 3×3) <b>на базе своего клана</b>, сразу поднимает вокруг себя <b>Мировое Господство</b> — платить в окне маяка не нужно. Хозяин — тот, кто поставил маяк. Радиус растёт с уровнем пирамиды: <b>25 / 35 / 45 / 60</b> блоков, и каждый новый слой гонит по земле волну света до новой границы. Пока господство стоит, базу клана сменить нельзя.</p><p class="small">Во владениях хозяин и его клан под сопротивлением, бьют на 30% сильнее, перезарядки идут на треть быстрее, а голод не тратится. ПКМ по маяку открывает окно господства: выключатель, гнездо Энерготурели и семь усилений. Мест для усилений — 1 на первом и втором уровне, 2 на третьем, 3 на четвёртом.</p><div class="tbl"><table><thead><tr><th>Усиление</th><th>С уровня</th><th>Цена</th><th>Что даёт</th></tr></thead><tbody><tr><th scope="row">Спешка</th><td>1</td><td>—</td><td>Спешка II — копание быстрее</td></tr><tr><th scope="row">Скорость</th><td>1</td><td>—</td><td>Скорость II</td></tr><tr><th scope="row">Регенерация</th><td>2</td><td>—</td><td>Регенерация I</td></tr><tr><th scope="row">Сторож</th><td>2</td><td>—</td><td>чужие игроки и враждебные мобы подсвечены, хозяину приходит весть о чужаке</td></tr><tr><th scope="row">Оплот</th><td>3</td><td>—</td><td>враждебные мобы сами во владениях не появляются; взрывы криперов и огненных шаров не ломают блоки</td></tr><tr><th scope="row">Полёт</th><td>3</td><td>Душа иссушителя</td><td>полёт как у небесной крови: прыжок, в воздухе ещё прыжок и держать; пять зарядов</td></tr><tr><th scope="row">Гнёт</th><td>4</td><td>Душа иссушителя</td><td>чужим — медлительность и слабость; против враждебных мобов вылетают до пяти фантомов, первыми бьют летающих — фантомов и гастов</td></tr></tbody></table></div><p class="small">Платные усиления покупаются один раз: сменить их и вернуться можно бесплатно, а сломанный маяк выпадает с памятью о купленном и об Энерготурели.</p><p class="small"><b>Энерготурель</b> — собирает техноорганическая кровь с третьей формы в портативном терминале (звезда Незера и 64 детали), ставит в маяк кто угодно (ПКМ по маяку). Маяк бьёт лучом ближайшего враждебного моба в 32 блоках: 8 урона раз в 1,5 секунды.</p><p class="small muted">Ванильные достижения маяка выдаются как обычно: блок, луч и уровень маяка остаются игре.</p>', 7))
      ]);
    };
  }
};
const _hoisted_1$c = ["aria-label"];
const _hoisted_2$c = { class: "mlabel" };
const _sfc_main$c = {
  __name: "MasteryTrack",
  setup(__props) {
    const marks = data.mastery.map((m, i) => ({ ...m, note: m.note.replace(" клинка", ""), up: i % 2 === 0, star: /★/.test(m.note), big: /пробуждение|предел/.test(m.note) }));
    const root = ref(null);
    const lit = ref(false);
    let observer;
    onMounted(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        lit.value = true;
        return;
      }
      observer = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          lit.value = true;
          observer.disconnect();
        }
      }, { threshold: 0.5 });
      observer.observe(root.value);
    });
    onBeforeUnmount(() => observer == null ? void 0 : observer.disconnect());
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "root",
        ref: root,
        class: normalizeClass(["mtrack", { lit: lit.value }]),
        role: "img",
        "aria-label": `Мастерство: ${unref(marks).map((m) => `${m.level} — ${m.note || m.bonus}`).join("; ")}`
      }, [
        _cache[1] || (_cache[1] = createBaseVNode("div", { class: "mtrack-rail" }, [
          createBaseVNode("span", { class: "mtrack-fill" })
        ], -1)),
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(marks), (m) => {
          return openBlock(), createElementBlock("div", {
            key: m.level,
            class: normalizeClass(["mmark", { up: m.up, star: m.star, big: m.big }]),
            style: normalizeStyle({ left: `${m.level}%`, "--delay": `${m.level * 14}ms` })
          }, [
            _cache[0] || (_cache[0] = createBaseVNode("span", { class: "mgem" }, null, -1)),
            createBaseVNode("span", _hoisted_2$c, [
              createBaseVNode("b", null, toDisplayString(m.level), 1),
              createBaseVNode("span", null, toDisplayString(m.note || m.bonus), 1)
            ])
          ], 6);
        }), 128))
      ], 10, _hoisted_1$c);
    };
  }
};
const _hoisted_1$b = { id: "growth" };
const _hoisted_2$b = { class: "twocol" };
const _hoisted_3$a = { class: "panel" };
const _hoisted_4$9 = { class: "tbl" };
const _hoisted_5$9 = { class: "num" };
const _hoisted_6$9 = { class: "num" };
const _hoisted_7$9 = { class: "tbl" };
const _hoisted_8$9 = { class: "prices" };
const _hoisted_9$9 = { class: "sets" };
const _hoisted_10$9 = { class: "set set-molten" };
const _hoisted_11$9 = { class: "slot" };
const _hoisted_12$8 = ["src"];
const _hoisted_13$6 = { class: "set set-paladin" };
const _hoisted_14$5 = { class: "slot" };
const _hoisted_15$5 = ["src"];
const _hoisted_16$5 = { class: "set set-zenith" };
const _hoisted_17$5 = { class: "slot" };
const _hoisted_18$4 = ["src"];
const _hoisted_19$4 = { class: "set set-twilight" };
const _hoisted_20$4 = { class: "slot" };
const _hoisted_21$4 = ["src"];
const _hoisted_22$3 = { class: "set set-nightking" };
const _hoisted_23$3 = { class: "slot" };
const _hoisted_24$3 = ["src"];
const _hoisted_25$3 = { class: "set set-terra" };
const _hoisted_26$3 = { class: "slot" };
const _hoisted_27$3 = ["src"];
const _hoisted_28$3 = { class: "set set-celestial" };
const _hoisted_29$3 = { class: "slot" };
const _hoisted_30$3 = ["src"];
const _hoisted_31$3 = { class: "set set-demon" };
const _hoisted_32$3 = { class: "slot" };
const _hoisted_33$3 = ["src"];
const _hoisted_34$2 = { class: "prices" };
const _hoisted_35$2 = { class: "prices" };
const _hoisted_36$2 = { class: "prices" };
const _sfc_main$b = {
  __name: "GrowthSection",
  setup(__props) {
    const blades = new Set(data.items.filter((i) => i.kind === "weapon").map((i) => i.id));
    const evolutions = data.altar.filter((a) => a.kind === "evolve" && a.result !== "all_black");
    const TRAITS = [
      ["Пепельная", "Жар", "горящих врагов бьёт на 8% сильнее", "Головня", "убитый вспыхивает: враги в 4 блоках горят 4 секунды"],
      ["Кровавая", "Жажда", "убийство возвращает полтора сердца, раз в 3 секунды", "Рана", "каждый пятый удар открывает рану: ещё четверть его урона за 3 секунды"],
      ["Небесная", "Заря", "пока здоровья больше 80%, удары на 6% сильнее", "Благодать", "способность возвращает полтора сердца, раз в 8 секунд"],
      ["Ночная", "Сумрак", "ночью и в темноте удары на 8% сильнее", "Тень", "после убийства — скорость II на 4 секунды"],
      ["Терра", "Корни", "каждый пятый удар сильно замедляет на 2 секунды; боссов не держит", "Кора", "способность даёт 2 золотых сердца на 6 секунд, раз в 10 секунд"],
      ["Техно", "Разряд", "каждый пятый удар бьёт током двоих рядом: 30% урона", "Разгон", "убийство сокращает все перезарядки на секунду"],
      ["Бездна", "Голод", "врагов с четвертью здоровья и меньше бьёт на 12% сильнее", "Эхо", "каждый пятый удар звучит ещё раз: 35% урона"],
      ["Сталь", "Твёрдая рука", "критический удар на 10% сильнее", "Ответ", "удар сразу после полученного на 12% сильнее"]
    ];
    const forgedAt = (at) => data.altar.filter((a) => a.kind === "forge" && a.at === at && blades.has(a.result));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$b, [
        createVNode(_sfc_main$j, {
          title: "Рост клинка",
          icon: "forge_heart"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", { class: "lead" }, "У каждого клинка три дорожки роста; всё записано на самом клинке.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_2$b, [
          createBaseVNode("div", _hoisted_3$a, [
            _cache[2] || (_cache[2] = createBaseVNode("h3", null, "Мастерство 0–100", -1)),
            _cache[3] || (_cache[3] = createBaseVNode("p", { class: "small" }, "Клинок учится от нанесённого урона. Каждый уровень даёт +0,1% урона.", -1)),
            createVNode(_sfc_main$c),
            createBaseVNode("div", _hoisted_4$9, [
              createBaseVNode("table", null, [
                _cache[1] || (_cache[1] = createBaseVNode("thead", null, [
                  createBaseVNode("tr", null, [
                    createBaseVNode("th", null, "Уровень"),
                    createBaseVNode("th", { class: "num" }, "Всего очков"),
                    createBaseVNode("th", { class: "num" }, "Урон"),
                    createBaseVNode("th", null, "Открывает")
                  ])
                ], -1)),
                createBaseVNode("tbody", null, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(data).mastery, (row) => {
                    return openBlock(), createElementBlock("tr", {
                      key: row.level
                    }, [
                      createBaseVNode("td", null, toDisplayString(row.level), 1),
                      createBaseVNode("td", _hoisted_5$9, toDisplayString(row.total), 1),
                      createBaseVNode("td", _hoisted_6$9, toDisplayString(row.bonus), 1),
                      createBaseVNode("td", null, toDisplayString(row.note), 1)
                    ]);
                  }), 128))
                ])
              ])
            ])
          ]),
          _cache[4] || (_cache[4] = createStaticVNode('<div class="panel"><h3>Заточка <span class="stars">★★★★★</span></h3><p class="small">Каждая звезда +4% урона.</p><div class="tbl"><table><thead><tr><th>Звезда</th><th class="num">Мастерство</th><th class="num">Осколки</th><th class="num">Катализатор</th><th>Реликвия</th></tr></thead><tbody><tr><td class="stars">★</td><td class="num">15</td><td class="num">8</td><td class="num">1</td><td>—</td></tr><tr><td class="stars">★★</td><td class="num">30</td><td class="num">16</td><td class="num">2</td><td>—</td></tr><tr><td class="stars">★★★</td><td class="num">45</td><td class="num">24</td><td class="num">3</td><td>—</td></tr><tr><td class="stars">★★★★</td><td class="num">60</td><td class="num">32</td><td class="num">4</td><td>1</td></tr><tr><td class="stars">★★★★★</td><td class="num">75</td><td class="num">40</td><td class="num">5</td><td>1</td></tr></tbody></table></div><p class="small muted">Катализатор: незеритовый лом в кузне, осколки аметиста в Небесном и Тёмном храмах, изумруды в джунглях, медные слитки на фабрике. Небесные клинки точат в Небесном или Тёмном храме, терра-клинки — в Храме джунглей, техноклинки — на Древней фабрике, остальные — в Незеритовой кузне.</p></div><div class="panel"><h3>Пробуждение</h3><p class="small">Один раз за жизнь клинка: нужны заточка ★3, мастерство 50, осколки и реликвия стража.</p><p class="small">Перезарядка способности короче на четверть, урон +5% и <b>особенность</b>: одна из двух у линии клинка, какая выпадет.</p><p class="small">Не та — алтарь, где клинок будили, сменит её на другую за 24 осколка.</p></div>', 2))
        ]),
        _cache[14] || (_cache[14] = createBaseVNode("h3", null, "Особенности клинков", -1)),
        createBaseVNode("div", _hoisted_7$9, [
          createBaseVNode("table", null, [
            _cache[5] || (_cache[5] = createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                createBaseVNode("th", null, "Линия"),
                createBaseVNode("th", null, "Первая"),
                createBaseVNode("th", null, "Вторая")
              ])
            ], -1)),
            createBaseVNode("tbody", null, [
              (openBlock(), createElementBlock(Fragment, null, renderList(TRAITS, (t) => {
                return createBaseVNode("tr", {
                  key: t[0]
                }, [
                  createBaseVNode("td", null, toDisplayString(t[0]), 1),
                  createBaseVNode("td", null, [
                    createBaseVNode("b", null, toDisplayString(t[1]), 1),
                    createTextVNode(" — " + toDisplayString(t[2]), 1)
                  ]),
                  createBaseVNode("td", null, [
                    createBaseVNode("b", null, toDisplayString(t[3]), 1),
                    createTextVNode(" — " + toDisplayString(t[4]), 1)
                  ])
                ]);
              }), 64))
            ])
          ])
        ]),
        _cache[15] || (_cache[15] = createBaseVNode("div", { class: "panel" }, [
          createBaseVNode("h3", null, "Игрок против игрока"),
          createBaseVNode("p", { class: "small" }, "По мобам и боссам клинок бьёт как написано. По игрокам способности бьют на четверть слабее, и за 5 секунд способности одного противника не снимут больше 60% здоровья."),
          createBaseVNode("p", { class: "small" }, "Оглушение, корни, сон и паутина держат игрока не дольше полутора секунд, потом 8 секунд его ничто не удержит. Дары, спасающие от смерти, срабатывают не чаще раза в минуту.")
        ], -1)),
        _cache[16] || (_cache[16] = createBaseVNode("h3", null, "Эволюции у алтарей", -1)),
        createBaseVNode("div", _hoisted_8$9, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(evolutions), (e, i) => {
            return openBlock(), createBlock(_sfc_main$u, {
              key: i,
              entry: e,
              boxed: ""
            }, null, 8, ["entry"]);
          }), 128))
        ]),
        _cache[17] || (_cache[17] = createStaticVNode('<p class="small"><a href="#w-all_black">Все-Чёрный</a> — эволюция короны своей крови за Чёрную душу у алтаря своего храма; храм за это гневается.</p><p class="small">Сумрачная секира меняется сама: в испытании кузни она становится <b>Секирой берсерка</b>, в испытании Небесного храма — <b>Золотым фениксом</b>.</p><p class="small muted">Эволюция просит только материалы. Чары, заточка, пробуждение и мастерство переходят на новую форму.</p><h3>Доспехи</h3><p>Кнопка в правом нижнем углу алтаря открывает экран доспехов. Защиту даёт каждая часть, а <b>бонус</b> — только когда надеты все четыре (у Демонического — уже от двух).</p><p>Доспехи <b>привязаны к крови</b>, но не к форме: Расплавленный — пепельной, доспех паладина и Доспех Зенита — только небесной, Сумеречный и доспех Короля ночи — ночной, Терра и Целестиальный — Терра крови. Чужая кровь их не наденет, а доспех паладина у ночной крови сам темнеет в Сумеречный.</p>', 6)),
        createBaseVNode("div", _hoisted_9$9, [
          createBaseVNode("article", _hoisted_10$9, [
            createBaseVNode("span", _hoisted_11$9, [
              createBaseVNode("img", {
                src: unref(data).icons.molten_helmet,
                alt: ""
              }, null, 8, _hoisted_12$8)
            ]),
            _cache[6] || (_cache[6] = createBaseVNode("div", { class: "set-body" }, [
              createBaseVNode("h4", null, "Расплавленный доспех"),
              createBaseVNode("p", { class: "set-where" }, "Кузня, после третьего испытания: 64 осколка души, незеритовая часть брони и Душа лорда за каждую часть"),
              createBaseVNode("p", { class: "set-bonus" }, "Двойной прыжок в воздухе. Погибель, Бедствие, Воля Демона и Незер Прайм бьют на 25% сильнее.")
            ], -1))
          ]),
          createBaseVNode("article", _hoisted_13$6, [
            createBaseVNode("span", _hoisted_14$5, [
              createBaseVNode("img", {
                src: unref(data).icons.paladin_helmet,
                alt: ""
              }, null, 8, _hoisted_15$5)
            ]),
            _cache[7] || (_cache[7] = createBaseVNode("div", { class: "set-body" }, [
              createBaseVNode("h4", null, "Доспех паладина"),
              createBaseVNode("p", { class: "set-where" }, "Небесный храм, с третьей формы небесной крови: 64 небесных осколка за часть"),
              createBaseVNode("p", { class: "set-bonus" }, "+2 сердца. 10 секунд без урона — начинается исцеление. Падение с любой высоты не ранит.")
            ], -1))
          ]),
          createBaseVNode("article", _hoisted_16$5, [
            createBaseVNode("span", _hoisted_17$5, [
              createBaseVNode("img", {
                src: unref(data).icons.zenith_helmet,
                alt: ""
              }, null, 8, _hoisted_18$4)
            ]),
            _cache[8] || (_cache[8] = createBaseVNode("div", { class: "set-body" }, [
              createBaseVNode("h4", null, "Доспех Зенита"),
              createBaseVNode("p", { class: "set-where" }, "Небесный храм, небесная кровь пятой формы: часть доспеха паладина, Солнечное сердце, 32 небесных осколка и 4 золотых блока"),
              createBaseVNode("p", { class: "set-bonus" }, "Всё, что даёт доспех паладина. Днём под открытым небом — сила, заряд полёта возвращается вдвое быстрее. Солнечный щит: раз в 12 секунд удар по вам гаснет, а ударивший слепнет.")
            ], -1))
          ]),
          createBaseVNode("article", _hoisted_19$4, [
            createBaseVNode("span", _hoisted_20$4, [
              createBaseVNode("img", {
                src: unref(data).icons.twilight_helmet,
                alt: ""
              }, null, 8, _hoisted_21$4)
            ]),
            _cache[9] || (_cache[9] = createBaseVNode("div", { class: "set-body" }, [
              createBaseVNode("h4", null, "Сумеречный доспех"),
              createBaseVNode("p", { class: "set-where" }, "Тёмный храм, с третьей формы ночной крови: 48 небесных осколков и 4 мембраны фантома за часть"),
              createBaseVNode("p", { class: "set-bonus" }, [
                createBaseVNode("b", null, "Сумеречный шаг"),
                createTextVNode(": после пропущенного удара следующий пройдёт мимо, раз в 12 секунд. "),
                createBaseVNode("b", null, "Длинные тени"),
                createTextVNode(": в темноте — скорость и +15% урона, а через 8 секунд покоя — регенерация. "),
                createBaseVNode("b", null, "Покрывало"),
                createTextVNode(" (Shift дважды): на 5 секунд сумрак, в котором вас и своих не видно, а враги слепнут.")
              ])
            ], -1))
          ]),
          createBaseVNode("article", _hoisted_22$3, [
            createBaseVNode("span", _hoisted_23$3, [
              createBaseVNode("img", {
                src: unref(data).icons.night_king_helmet,
                alt: ""
              }, null, 8, _hoisted_24$3)
            ]),
            _cache[10] || (_cache[10] = createBaseVNode("div", { class: "set-body" }, [
              createBaseVNode("h4", null, "Доспех Короля ночи"),
              createBaseVNode("p", { class: "set-where" }, "Тёмный храм, после победы над Пустотным Серафимом во сне Морфея: часть Сумеречного доспеха, 32 небесных осколка, лазурит и мембраны фантома"),
              createBaseVNode("p", { class: "set-bonus" }, [
                createTextVNode("Всё, что даёт Сумеречный доспех, а Длинные тени — и в полдень. Ночью — сила. "),
                createBaseVNode("b", null, "Три чёрные луны"),
                createTextVNode(" кружат у короны: каждая гасит удар на себе и падает на ударившего. "),
                createBaseVNode("b", null, "Указ"),
                createTextVNode(": вместе с Покрывалом враги в 12 блоках падают на колени.")
              ])
            ], -1))
          ]),
          createBaseVNode("article", _hoisted_25$3, [
            createBaseVNode("span", _hoisted_26$3, [
              createBaseVNode("img", {
                src: unref(data).icons.terra_helmet,
                alt: ""
              }, null, 8, _hoisted_27$3)
            ]),
            _cache[11] || (_cache[11] = createBaseVNode("div", { class: "set-body" }, [
              createBaseVNode("h4", null, "Терра-доспех"),
              createBaseVNode("p", { class: "set-where" }, "Не куётся: только из сундуков Истинного Джунглевого голема в Забытом мире"),
              createBaseVNode("p", { class: "set-bonus" }, "+4 сердца. Никакие вредные эффекты не действуют: яд, слабость, замедление и другие.")
            ], -1))
          ]),
          createBaseVNode("article", _hoisted_28$3, [
            createBaseVNode("span", _hoisted_29$3, [
              createBaseVNode("img", {
                src: unref(data).icons.celestial_helmet,
                alt: ""
              }, null, 8, _hoisted_30$3)
            ]),
            _cache[12] || (_cache[12] = createBaseVNode("div", { class: "set-body" }, [
              createBaseVNode("h4", null, "Целестиальный доспех"),
              createBaseVNode("p", { class: "set-where" }, "Не куётся: части выпадают из сундуков Целестиала в Забытом мире"),
              createBaseVNode("p", { class: "set-bonus" }, "+6 сердец, вредные эффекты не действуют, днём под открытым небом — регенерация. Полный комплект раскрывает крылья за спиной.")
            ], -1))
          ]),
          createBaseVNode("article", _hoisted_31$3, [
            createBaseVNode("span", _hoisted_32$3, [
              createBaseVNode("img", {
                src: unref(data).icons.demon_helmet,
                alt: ""
              }, null, 8, _hoisted_33$3)
            ]),
            _cache[13] || (_cache[13] = createBaseVNode("div", { class: "set-body" }, [
              createBaseVNode("h4", null, "Демонический доспех"),
              createBaseVNode("p", { class: "set-where" }, "???"),
              createBaseVNode("p", { class: "set-bonus" }, [
                createBaseVNode("b", null, "Адская ярость"),
                createTextVNode(" (от двух частей). Бейте врагов в ближнем бою — копятся заряды, до 10. Каждый заряд делает удар сильнее на 10% и чуть длиннее, а иногда удар повторяется. На 10 зарядах удар рассекает всех врагов на линии. Перестали бить — заряды тают.")
              ])
            ], -1))
          ])
        ]),
        _cache[18] || (_cache[18] = createBaseVNode("p", { class: "small" }, "Душа лорда остаётся там, где пало Горнило третьего испытания кузни, — одна за победу.", -1)),
        _cache[19] || (_cache[19] = createBaseVNode("h3", null, "Небесная ковка", -1)),
        _cache[20] || (_cache[20] = createBaseVNode("p", null, "Небесные клинки куют у алтаря Небесного храма: небесные осколки, Перо серафима и свой взнос. Золотой феникс вырастает из Сумрачной секиры, Призрачный страж лежит в сокровищнице Проклятого замка, Солнцестояние — в сокровищницах бастионов.", -1)),
        createBaseVNode("div", _hoisted_34$2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(forgedAt("Небесный храм"), (e, i) => {
            return openBlock(), createBlock(_sfc_main$u, {
              key: i,
              entry: e,
              boxed: ""
            }, null, 8, ["entry"]);
          }), 128))
        ]),
        _cache[21] || (_cache[21] = createBaseVNode("h3", null, "Ночная ковка", -1)),
        _cache[22] || (_cache[22] = createBaseVNode("p", null, [
          createTextVNode("Синие клинки куют в "),
          createBaseVNode("b", null, "Тёмном храме"),
          createTextVNode("; они признают только ночную небесную кровь. Там же Призрачный страж становится "),
          createBaseVNode("b", null, "Стражем безлунья"),
          createTextVNode(": его стая кружит рядом, пока вы не укажете ей цель взглядом. "),
          createBaseVNode("b", null, "Ночную фурию"),
          createTextVNode(" не куют: в Тёмном храме над облаками семь кристаллов поют Солнцестоянию колыбельную — повторите её за ними, и солнце уснёт.")
        ], -1)),
        createBaseVNode("div", _hoisted_35$2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(forgedAt("Тёмный храм"), (e, i) => {
            return openBlock(), createBlock(_sfc_main$u, {
              key: i,
              entry: e,
              boxed: ""
            }, null, 8, ["entry"]);
          }), 128))
        ]),
        _cache[23] || (_cache[23] = createBaseVNode("h3", null, "Ковка в джунглях", -1)),
        _cache[24] || (_cache[24] = createBaseVNode("p", null, "Эти клинки куёт алтарь Храма джунглей.", -1)),
        createBaseVNode("div", _hoisted_36$2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(forgedAt("Храм джунглей"), (e, i) => {
            return openBlock(), createBlock(_sfc_main$u, {
              key: i,
              entry: e,
              boxed: ""
            }, null, 8, ["entry"]);
          }), 128))
        ]),
        _cache[25] || (_cache[25] = createBaseVNode("p", { class: "small" }, "Целестиал и Архитектор не куются: их приносят только сундуки Целестиала в Забытом мире, а признают они Терра кровь пятой формы.", -1))
      ]);
    };
  }
};
const _hoisted_1$a = { class: "bossbar-name" };
const _hoisted_2$a = {
  class: "bossbar-track",
  "aria-hidden": "true"
};
const _hoisted_3$9 = {
  key: 0,
  class: "bossbar-notch"
};
const _sfc_main$a = {
  __name: "BossBar",
  props: {
    name: { type: String, required: true },
    colour: { type: String, default: "purple" },
    notched: { type: Boolean, default: false }
  },
  setup(__props) {
    const root = ref(null);
    const full = ref(false);
    let observer;
    onMounted(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        full.value = true;
        return;
      }
      observer = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          full.value = true;
          observer.disconnect();
        }
      }, { threshold: 0.6 });
      observer.observe(root.value);
    });
    onBeforeUnmount(() => observer == null ? void 0 : observer.disconnect());
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "root",
        ref: root,
        class: normalizeClass(["bossbar", [`bb-${__props.colour}`, { full: full.value }]])
      }, [
        createBaseVNode("h4", _hoisted_1$a, toDisplayString(__props.name), 1),
        createBaseVNode("span", _hoisted_2$a, [
          _cache[0] || (_cache[0] = createBaseVNode("span", { class: "bossbar-fill" }, null, -1)),
          __props.notched ? (openBlock(), createElementBlock("span", _hoisted_3$9)) : createCommentVNode("", true)
        ])
      ], 2);
    };
  }
};
const _hoisted_1$9 = { class: "atlas-scroll" };
const _hoisted_2$9 = {
  class: "atlas-svg",
  viewBox: "0 0 1200 640",
  role: "img",
  "aria-labelledby": "atlas-title atlas-desc"
};
const _hoisted_3$8 = ["id"];
const _hoisted_4$8 = ["x", "y", "fill"];
const _hoisted_5$8 = { "clip-path": "url(#clip-ow)" };
const _hoisted_6$8 = ["x", "y", "width", "height"];
const _hoisted_7$8 = ["x", "y", "height"];
const _hoisted_8$8 = ["x", "y"];
const _hoisted_9$8 = ["x", "y"];
const _hoisted_10$8 = { class: "atlas-ruler" };
const _hoisted_11$8 = ["y1", "y2"];
const _hoisted_12$7 = ["y"];
const _hoisted_13$5 = { "clip-path": "url(#clip-ne)" };
const _hoisted_14$4 = ["cx", "cy"];
const _hoisted_15$4 = { class: "atlas-ruler right" };
const _hoisted_16$4 = ["y1", "y2"];
const _hoisted_17$4 = ["y"];
const _hoisted_18$3 = ["href"];
const _hoisted_19$3 = ["transform"];
const _hoisted_20$3 = ["href"];
const _hoisted_21$3 = {
  y: "40",
  class: "pin-label"
};
const _sfc_main$9 = {
  __name: "WorldAtlas",
  setup(__props) {
    function rng(seed) {
      return () => {
        seed |= 0;
        seed = seed + 1831565813 | 0;
        let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    }
    function tile(id, shades, seed) {
      const r2 = rng(seed), px = [];
      for (let y = 0; y < 16; y += 4) for (let x = 0; x < 16; x += 4) px.push({ x, y, fill: shades[Math.floor(r2() * shades.length)] });
      return { id, px };
    }
    const PATTERNS = [
      tile("pat-grass", ["#4e8a2a", "#5d9c33", "#447a24", "#68a83a"], 1),
      tile("pat-dirt", ["#6b4a2e", "#7a5534", "#5e4027", "#835c39"], 2),
      tile("pat-stone", ["#5f5f66", "#6e6e75", "#545459", "#66666d"], 3),
      tile("pat-deep", ["#3a3a44", "#45454f", "#30303a", "#3f3f49"], 4),
      tile("pat-bedrock", ["#2a2a2a", "#4a4a4a", "#1c1c1c", "#5a5a5a"], 5),
      tile("pat-nether", ["#6e2424", "#7d2b2b", "#5e1d1d", "#8a3434"], 6),
      tile("pat-moss", ["#4f6b44", "#5d7d4f", "#46603d", "#6a8a5a"], 7),
      tile("pat-leaves", ["#2f7a2a", "#3c8f34", "#286a24", "#47a03c"], 8),
      tile("pat-obsidian", ["#1a1028", "#2a1a40", "#140c20", "#24163a"], 9),
      tile("pat-blackstone", ["#24202a", "#2e2934", "#1c1820", "#35303c"], 10)
    ];
    const r = rng(42);
    const stars = Array.from({ length: 46 }, () => ({ x: 372 + r() * 366, y: 6 + r() * 230, s: r() < 0.2 ? 3 : 2, d: (r() * 4).toFixed(2) }));
    const embers = Array.from({ length: 22 }, () => ({ x: 765 + r() * 430, y: 8 + r() * 96, d: (r() * 5).toFixed(2) }));
    const trees = [[56, 236], [96, 222], [262, 230], [300, 244], [326, 228]];
    const PINS = [
      { id: "temple", name: "Небесный храм", x: 210, y: 64, icon: "seraph_feather", colour: "#f5d58a" },
      { id: "night", name: "Тёмный храм", x: 560, y: 64, icon: "night_seal", colour: "#7f8bff" },
      { id: "jungle", name: "Храм джунглей", x: 185, y: 262, icon: "jungle_heart", colour: "#4fd66e" },
      { id: "factory", name: "Древняя фабрика", x: 540, y: 392, icon: "harbinger_core", colour: "#3fd0e0" },
      { id: "terra-trial", name: "Терра-подземелье", x: 246, y: 512, icon: "terra_essence", colour: "#6be36b" },
      { id: "forge", name: "Незеритовая кузня", x: 930, y: 362, icon: "forge_heart", colour: "#ff6a2a" },
      { id: "castle", name: "Проклятый замок", x: 990, y: 52, icon: "black_substance", colour: "#e03a3a" }
    ];
    const icon = (key) => data.icons[key];
    const root = ref(null);
    const idle = ref(true);
    let observer;
    onMounted(() => {
      observer = new IntersectionObserver(([e]) => {
        idle.value = !e.isIntersecting;
      });
      observer.observe(root.value);
    });
    onBeforeUnmount(() => observer == null ? void 0 : observer.disconnect());
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("figure", {
        ref_key: "root",
        ref: root,
        class: normalizeClass(["atlas", { idle: idle.value }])
      }, [
        createBaseVNode("div", _hoisted_1$9, [
          (openBlock(), createElementBlock("svg", _hoisted_2$9, [
            _cache[13] || (_cache[13] = createBaseVNode("title", { id: "atlas-title" }, "Атлас мира", -1)),
            _cache[14] || (_cache[14] = createBaseVNode("desc", { id: "atlas-desc" }, "Разрез мира от неба до крыши Незера с местами всех святилищ.", -1)),
            createBaseVNode("defs", null, [
              (openBlock(), createElementBlock(Fragment, null, renderList(PATTERNS, (p) => {
                return createBaseVNode("pattern", {
                  id: p.id,
                  key: p.id,
                  width: "16",
                  height: "16",
                  patternUnits: "userSpaceOnUse"
                }, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(p.px, (c, i) => {
                    return openBlock(), createElementBlock("rect", {
                      key: i,
                      x: c.x,
                      y: c.y,
                      width: "4",
                      height: "4",
                      fill: c.fill
                    }, null, 8, _hoisted_4$8);
                  }), 128))
                ], 8, _hoisted_3$8);
              }), 64)),
              _cache[0] || (_cache[0] = createStaticVNode('<linearGradient id="sky-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d5fb8"></stop><stop offset=".7" stop-color="#7fb3f0"></stop><stop offset="1" stop-color="#bfe0ff"></stop></linearGradient><linearGradient id="sky-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05040e"></stop><stop offset=".7" stop-color="#151236"></stop><stop offset="1" stop-color="#2a2150"></stop></linearGradient><linearGradient id="sky-nether" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e0406"></stop><stop offset="1" stop-color="#3a0d0d"></stop></linearGradient><linearGradient id="lava" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd25a"></stop><stop offset=".25" stop-color="#ff8a1e"></stop><stop offset="1" stop-color="#c4380c"></stop></linearGradient><radialGradient id="glow-forge"><stop offset="0" stop-color="#ffb347" stop-opacity=".9"></stop><stop offset="1" stop-color="#ff5a2a" stop-opacity="0"></stop></radialGradient><radialGradient id="glow-factory"><stop offset="0" stop-color="#6ff0ff" stop-opacity=".6"></stop><stop offset="1" stop-color="#3fd0e0" stop-opacity="0"></stop></radialGradient><radialGradient id="glow-portal"><stop offset="0" stop-color="#d48bff" stop-opacity=".8"></stop><stop offset="1" stop-color="#8a3cff" stop-opacity="0"></stop></radialGradient><clipPath id="clip-ow"><rect x="0" y="0" width="740" height="640" rx="14"></rect></clipPath><clipPath id="clip-ne"><rect x="760" y="0" width="440" height="640" rx="14"></rect></clipPath>', 9))
            ]),
            createBaseVNode("g", _hoisted_5$8, [
              _cache[2] || (_cache[2] = createBaseVNode("rect", {
                x: "0",
                y: "0",
                width: "370",
                height: "300",
                fill: "url(#sky-day)"
              }, null, -1)),
              _cache[3] || (_cache[3] = createBaseVNode("rect", {
                x: "370",
                y: "0",
                width: "370",
                height: "300",
                fill: "url(#sky-night)"
              }, null, -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(stars), (s, i) => {
                return openBlock(), createElementBlock("rect", {
                  key: "s" + i,
                  class: "atlas-star",
                  x: s.x,
                  y: s.y,
                  width: s.s,
                  height: s.s,
                  style: normalizeStyle({ animationDelay: `${s.d}s` })
                }, null, 12, _hoisted_6$8);
              }), 128)),
              _cache[4] || (_cache[4] = createStaticVNode('<rect x="34" y="26" width="30" height="30" fill="#fff6b0"></rect><rect x="38" y="30" width="22" height="22" fill="#ffe46a"></rect><rect x="676" y="24" width="26" height="26" fill="#e8ecff"></rect><rect x="684" y="30" width="8" height="8" fill="#c5ccef"></rect><rect x="690" y="40" width="6" height="6" fill="#c5ccef"></rect><g class="atlas-clouds"><g fill="#ffffff" opacity=".92"><rect x="80" y="130" width="64" height="12"></rect><rect x="92" y="122" width="36" height="10"></rect><rect x="250" y="160" width="80" height="12"></rect><rect x="268" y="150" width="40" height="12"></rect></g></g><g fill="#0b0918"><rect x="370" y="150" width="370" height="26"></rect><rect x="392" y="140" width="96" height="12"></rect><rect x="520" y="138" width="70" height="14"></rect><rect x="628" y="142" width="88" height="10"></rect></g><g fill="#1d1a3a"><rect x="370" y="176" width="370" height="14"></rect><rect x="410" y="190" width="120" height="8"></rect><rect x="590" y="190" width="100" height="8"></rect></g><text x="555" y="169" text-anchor="middle" font-size="13" fill="#b9b4ff">свой мир, над облаками</text><g class="atlas-clouds night"><g fill="#0b0918" opacity=".9"><rect x="420" y="128" width="60" height="10"></rect><rect x="660" y="122" width="54" height="10"></rect></g></g><polygon points="134,96 290,96 270,112 236,128 190,128 152,112" fill="url(#pat-dirt)"></polygon><polygon points="150,112 270,112 236,128 190,128" fill="url(#pat-stone)" opacity=".9"></polygon><rect x="134" y="92" width="156" height="6" fill="url(#pat-grass)"></rect><g fill="#f4f1e6"><rect x="170" y="66" width="84" height="6"></rect><rect x="176" y="72" width="8" height="20"></rect><rect x="196" y="72" width="8" height="20"></rect><rect x="218" y="72" width="8" height="20"></rect><rect x="240" y="72" width="8" height="20"></rect><rect x="186" y="58" width="52" height="8"></rect></g><rect x="204" y="50" width="16" height="8" fill="#ffd25a"></rect><polygon points="484,96 640,96 620,112 586,128 540,128 502,112" fill="url(#pat-deep)"></polygon><rect x="484" y="92" width="156" height="6" fill="url(#pat-blackstone)"></rect><g fill="url(#pat-blackstone)"><rect x="522" y="58" width="80" height="34"></rect><rect x="532" y="40" width="14" height="18"></rect><rect x="578" y="40" width="14" height="18"></rect><rect x="552" y="22" width="20" height="36"></rect></g><g fill="#8a7bff" class="atlas-windows"><rect x="558" y="34" width="8" height="8"></rect><rect x="536" y="68" width="6" height="10"></rect><rect x="582" y="68" width="6" height="10"></rect></g><rect x="0" y="300" width="740" height="8" fill="url(#pat-grass)"></rect><rect x="0" y="308" width="740" height="22" fill="url(#pat-dirt)"></rect><rect x="0" y="330" width="740" height="92" fill="url(#pat-stone)"></rect><rect x="0" y="422" width="740" height="156" fill="url(#pat-deep)"></rect><rect x="0" y="578" width="740" height="62" fill="url(#pat-bedrock)"></rect>', 24)),
              (openBlock(), createElementBlock(Fragment, null, renderList(trees, ([x, top], i) => {
                return createBaseVNode("g", {
                  key: "t" + i
                }, [
                  createBaseVNode("rect", {
                    x: x - 3,
                    y: top + 18,
                    width: "6",
                    height: 300 - top - 18,
                    fill: "#5a3b1e"
                  }, null, 8, _hoisted_7$8),
                  createBaseVNode("rect", {
                    x: x - 18,
                    y: top,
                    width: "36",
                    height: "24",
                    fill: "url(#pat-leaves)"
                  }, null, 8, _hoisted_8$8),
                  createBaseVNode("rect", {
                    x: x - 12,
                    y: top - 10,
                    width: "24",
                    height: "12",
                    fill: "url(#pat-leaves)"
                  }, null, 8, _hoisted_9$8)
                ]);
              }), 64)),
              _cache[5] || (_cache[5] = createStaticVNode('<g fill="url(#pat-moss)"><rect x="132" y="284" width="106" height="16"></rect><rect x="144" y="270" width="82" height="14"></rect><rect x="156" y="256" width="58" height="14"></rect><rect x="170" y="244" width="30" height="12"></rect></g><rect x="179" y="286" width="12" height="14" fill="#1a120a"></rect><g fill="#5a3b1e"><rect x="180" y="212" width="10" height="32"></rect><rect x="166" y="242" width="4" height="16"></rect><rect x="200" y="242" width="4" height="28"></rect><rect x="154" y="256" width="4" height="16"></rect><rect x="212" y="256" width="4" height="30"></rect></g><g fill="url(#pat-leaves)"><rect x="148" y="194" width="74" height="20"></rect><rect x="160" y="184" width="50" height="12"></rect></g><g fill="#2a6a22"><rect x="152" y="214" width="2" height="12"></rect><rect x="160" y="214" width="2" height="18"></rect><rect x="170" y="214" width="2" height="8"></rect><rect x="198" y="214" width="2" height="14"></rect><rect x="208" y="214" width="2" height="20"></rect><rect x="216" y="214" width="2" height="10"></rect></g><rect x="626" y="286" width="22" height="14" fill="#6b4a2e"></rect><rect x="622" y="282" width="30" height="5" fill="#835c39"></rect><rect x="634" y="300" width="6" height="30" fill="#140c10"></rect><path d="M412 360 Q420 330 470 328 L640 328 Q690 334 694 372 L690 440 Q640 452 560 452 L460 452 Q414 448 410 420 Z" fill="#100b14"></path><ellipse cx="552" cy="400" rx="150" ry="60" fill="url(#glow-factory)" class="atlas-pulse"></ellipse><g fill="#2f8f99"><rect x="450" y="410" width="40" height="40"></rect><rect x="500" y="388" width="26" height="62"></rect><rect x="536" y="404" width="64" height="46"></rect><rect x="610" y="396" width="34" height="54"></rect></g><g fill="#b06a3a"><rect x="456" y="402" width="28" height="8"></rect><rect x="542" y="396" width="52" height="8"></rect></g><g class="atlas-blink"><rect x="508" y="396" width="10" height="6" fill="#9ff7ff"></rect><rect x="620" y="406" width="10" height="6" fill="#9ff7ff"></rect><rect x="562" y="414" width="12" height="6" fill="#ff5a5a"></rect></g><rect x="634" y="330" width="6" height="22" fill="#140c10"></rect><rect x="244" y="330" width="6" height="140" fill="#1a1414" opacity=".85"></rect><g fill="url(#pat-moss)"><rect x="150" y="470" width="190" height="96"></rect></g><g fill="#151a12"><rect x="160" y="480" width="54" height="34"></rect><rect x="222" y="480" width="54" height="34"></rect><rect x="284" y="480" width="46" height="34"></rect><rect x="160" y="522" width="170" height="36"></rect></g><g fill="#6be36b" class="atlas-blink slow"><rect x="240" y="534" width="10" height="10"></rect></g>', 18)),
              createBaseVNode("g", _hoisted_10$8, [
                _cache[1] || (_cache[1] = createBaseVNode("line", {
                  x1: "12",
                  y1: "64",
                  x2: "12",
                  y2: "600"
                }, null, -1)),
                (openBlock(), createElementBlock(Fragment, null, renderList([[70, "y 200"], [300, "y 64"], [440, "y 0"], [566, "y −60"]], ([y, label]) => {
                  return createBaseVNode("g", { key: label }, [
                    createBaseVNode("line", {
                      x1: "8",
                      y1: y,
                      x2: "20",
                      y2: y
                    }, null, 8, _hoisted_11$8),
                    createBaseVNode("text", {
                      x: "24",
                      y: y + 4
                    }, toDisplayString(label), 9, _hoisted_12$7)
                  ]);
                }), 64))
              ]),
              _cache[6] || (_cache[6] = createBaseVNode("text", {
                x: "20",
                y: "626",
                class: "atlas-world"
              }, "Верхний мир", -1))
            ]),
            createBaseVNode("g", _hoisted_13$5, [
              _cache[8] || (_cache[8] = createBaseVNode("rect", {
                x: "760",
                y: "0",
                width: "440",
                height: "112",
                fill: "url(#sky-nether)"
              }, null, -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(embers), (e, i) => {
                return openBlock(), createElementBlock("circle", {
                  key: "e" + i,
                  class: "atlas-ember",
                  cx: e.x,
                  cy: e.y,
                  r: "1.6",
                  style: normalizeStyle({ animationDelay: `${e.d}s` })
                }, null, 12, _hoisted_14$4);
              }), 128)),
              _cache[9] || (_cache[9] = createStaticVNode('<g fill="url(#pat-blackstone)"><rect x="910" y="72" width="170" height="40"></rect><rect x="900" y="50" width="24" height="62"></rect><rect x="1066" y="50" width="24" height="62"></rect><rect x="972" y="34" width="46" height="78"></rect></g><g fill="#b3242a"><polygon points="896,50 912,30 928,50"></polygon><polygon points="1062,50 1078,30 1094,50"></polygon><polygon points="966,34 995,8 1024,34"></polygon></g><g fill="#ffcf5a" class="atlas-windows"><rect x="988" y="54" width="14" height="14"></rect><rect x="908" y="70" width="8" height="10"></rect><rect x="1074" y="70" width="8" height="10"></rect></g><rect x="760" y="112" width="440" height="24" fill="url(#pat-bedrock)"></rect><rect x="760" y="136" width="440" height="334" fill="url(#pat-nether)"></rect><rect x="846" y="326" width="168" height="78" fill="#1c0806"></rect><ellipse cx="930" cy="366" rx="110" ry="60" fill="url(#glow-forge)" class="atlas-pulse"></ellipse><g fill="#3a2a26"><rect x="858" y="352" width="10" height="52"></rect><rect x="992" y="352" width="10" height="52"></rect><rect x="916" y="380" width="28" height="12"></rect><rect x="922" y="392" width="16" height="12"></rect></g><rect x="846" y="398" width="168" height="6" fill="#ff8a1e" class="atlas-pulse"></rect><rect x="760" y="470" width="440" height="94" fill="url(#lava)" class="atlas-lava"></rect><rect x="760" y="564" width="440" height="76" fill="url(#pat-bedrock)"></rect>', 11)),
              createBaseVNode("g", _hoisted_15$4, [
                _cache[7] || (_cache[7] = createBaseVNode("line", {
                  x1: "1188",
                  y1: "100",
                  x2: "1188",
                  y2: "600"
                }, null, -1)),
                (openBlock(), createElementBlock(Fragment, null, renderList([[112, "y 128"], [470, "y 31"]], ([y, label]) => {
                  return createBaseVNode("g", { key: label }, [
                    createBaseVNode("line", {
                      x1: "1180",
                      y1: y,
                      x2: "1194",
                      y2: y
                    }, null, 8, _hoisted_16$4),
                    createBaseVNode("text", {
                      x: "1176",
                      y: y + 4,
                      "text-anchor": "end"
                    }, toDisplayString(label), 9, _hoisted_17$4)
                  ]);
                }), 64))
              ]),
              _cache[10] || (_cache[10] = createBaseVNode("text", {
                x: "1180",
                y: "626",
                class: "atlas-world",
                "text-anchor": "end"
              }, "Незер", -1))
            ]),
            _cache[15] || (_cache[15] = createBaseVNode("g", { class: "atlas-portal" }, [
              createBaseVNode("ellipse", {
                cx: "750",
                cy: "320",
                rx: "60",
                ry: "90",
                fill: "url(#glow-portal)",
                class: "atlas-pulse"
              }),
              createBaseVNode("rect", {
                x: "726",
                y: "250",
                width: "48",
                height: "140",
                fill: "url(#pat-obsidian)"
              }),
              createBaseVNode("rect", {
                x: "734",
                y: "258",
                width: "32",
                height: "124",
                fill: "#7a2bd6",
                class: "atlas-portal-face"
              })
            ], -1)),
            (openBlock(), createElementBlock(Fragment, null, renderList(PINS, (p) => {
              return createBaseVNode("a", {
                key: p.id,
                href: `#${p.id}`,
                class: "pin",
                style: normalizeStyle({ "--pin": p.colour })
              }, [
                createBaseVNode("g", {
                  transform: `translate(${p.x} ${p.y})`
                }, [
                  _cache[11] || (_cache[11] = createBaseVNode("circle", {
                    r: "26",
                    class: "pin-glow"
                  }, null, -1)),
                  _cache[12] || (_cache[12] = createBaseVNode("rect", {
                    x: "-15",
                    y: "-15",
                    width: "30",
                    height: "30",
                    rx: "4",
                    transform: "rotate(45)",
                    class: "pin-gem"
                  }, null, -1)),
                  createBaseVNode("image", {
                    href: icon(p.icon),
                    x: "-11",
                    y: "-11",
                    width: "22",
                    height: "22",
                    class: "pin-icon"
                  }, null, 8, _hoisted_20$3),
                  createBaseVNode("text", _hoisted_21$3, toDisplayString(p.name), 1)
                ], 8, _hoisted_19$3)
              ], 12, _hoisted_18$3);
            }), 64))
          ]))
        ]),
        _cache[16] || (_cache[16] = createBaseVNode("figcaption", null, "Разрез мира: небо, земля, недра и Незер. Нажмите на святилище, чтобы перейти к нему.", -1))
      ], 2);
    };
  }
};
const _hoisted_1$8 = { id: "sanctums" };
const _hoisted_2$8 = { class: "guides" };
const _hoisted_3$7 = { class: "guide-card" };
const _hoisted_4$7 = { class: "guide-card" };
const _hoisted_5$7 = { class: "guide-card" };
const _hoisted_6$7 = { class: "guide-card" };
const _hoisted_7$7 = {
  class: "guide-item",
  "aria-hidden": "true"
};
const _hoisted_8$7 = ["src"];
const _hoisted_9$7 = { class: "guide-card" };
const _hoisted_10$7 = {
  class: "guide-item",
  "aria-hidden": "true"
};
const _hoisted_11$7 = ["src"];
const _hoisted_12$6 = {
  class: "sanctum",
  id: "forge"
};
const _hoisted_13$4 = ["src"];
const _hoisted_14$3 = { class: "sanctum-body" };
const _hoisted_15$3 = { class: "sanctum-info" };
const _hoisted_16$3 = { class: "kv" };
const _hoisted_17$3 = { class: "inline-icons" };
const _hoisted_18$2 = ["src"];
const _hoisted_19$2 = ["src"];
const _hoisted_20$2 = { class: "boss" };
const _hoisted_21$2 = {
  class: "sanctum",
  id: "temple"
};
const _hoisted_22$2 = ["src"];
const _hoisted_23$2 = { class: "sanctum-body" };
const _hoisted_24$2 = { class: "sanctum-info" };
const _hoisted_25$2 = { class: "kv" };
const _hoisted_26$2 = { class: "inline-icons" };
const _hoisted_27$2 = ["src"];
const _hoisted_28$2 = { class: "inline-icons" };
const _hoisted_29$2 = ["src"];
const _hoisted_30$2 = ["src"];
const _hoisted_31$2 = { class: "inline-icons" };
const _hoisted_32$2 = ["src"];
const _hoisted_33$2 = ["src"];
const _hoisted_34$1 = { class: "inline-icons" };
const _hoisted_35$1 = ["src"];
const _hoisted_36$1 = { class: "boss" };
const _hoisted_37$1 = {
  class: "sanctum",
  id: "jungle"
};
const _hoisted_38$1 = ["src"];
const _hoisted_39$1 = { class: "sanctum-body" };
const _hoisted_40$1 = { class: "sanctum-info" };
const _hoisted_41 = { class: "kv" };
const _hoisted_42 = { class: "inline-icons" };
const _hoisted_43 = ["src"];
const _hoisted_44 = ["src"];
const _hoisted_45 = { class: "boss" };
const _hoisted_46 = {
  class: "sanctum",
  id: "tribunal"
};
const _hoisted_47 = { class: "terra-figure" };
const _hoisted_48 = ["src"];
const _hoisted_49 = { class: "sanctum-body" };
const _hoisted_50 = { class: "sanctum-info" };
const _hoisted_51 = { class: "kv" };
const _hoisted_52 = { class: "inline-icons" };
const _hoisted_53 = ["src"];
const _hoisted_54 = { class: "inline-icons" };
const _hoisted_55 = ["src"];
const _hoisted_56 = ["src"];
const _hoisted_57 = { class: "boss" };
const _hoisted_58 = {
  class: "sanctum",
  id: "night"
};
const _hoisted_59 = ["src"];
const _hoisted_60 = { class: "sanctum-body" };
const _hoisted_61 = { class: "boss-column" };
const _hoisted_62 = { class: "boss" };
const _hoisted_63 = {
  class: "sanctum",
  id: "factory"
};
const _hoisted_64 = ["src"];
const _hoisted_65 = { class: "sanctum-body" };
const _hoisted_66 = { class: "sanctum-info" };
const _hoisted_67 = { class: "kv" };
const _hoisted_68 = { class: "inline-icons" };
const _hoisted_69 = ["src"];
const _hoisted_70 = ["src"];
const _hoisted_71 = { class: "boss" };
const _hoisted_72 = {
  class: "sanctum",
  id: "castle"
};
const _hoisted_73 = ["src"];
const _hoisted_74 = { class: "sanctum-body" };
const _hoisted_75 = { class: "sanctum-info" };
const _hoisted_76 = { class: "kv" };
const _hoisted_77 = { class: "inline-icons" };
const _hoisted_78 = ["src"];
const _hoisted_79 = ["src"];
const _hoisted_80 = ["src"];
const _hoisted_81 = { class: "boss" };
const _hoisted_82 = { class: "boss" };
const _hoisted_83 = { class: "attacks" };
const _hoisted_84 = { class: "inline-icons" };
const _hoisted_85 = ["src"];
const _hoisted_86 = ["src"];
const _hoisted_87 = {
  class: "sanctum",
  id: "wanderer-cube"
};
const _hoisted_88 = { class: "terra-figure cube-figure" };
const _hoisted_89 = { class: "cube-row" };
const _hoisted_90 = ["src", "alt"];
const _hoisted_91 = { class: "sanctum-body" };
const _hoisted_92 = { class: "sanctum-info" };
const _hoisted_93 = { class: "kv" };
const _hoisted_94 = { class: "inline-icons" };
const _hoisted_95 = ["src"];
const _hoisted_96 = ["src"];
const _hoisted_97 = {
  class: "sanctum",
  id: "terra-trial"
};
const _hoisted_98 = { class: "terra-figure" };
const _hoisted_99 = ["src"];
const _hoisted_100 = { class: "sanctum-body" };
const _hoisted_101 = { class: "sanctum-info" };
const _hoisted_102 = { class: "kv" };
const _hoisted_103 = { class: "inline-icons" };
const _hoisted_104 = ["src"];
const _hoisted_105 = { class: "inline-icons" };
const _hoisted_106 = ["src"];
const _hoisted_107 = { class: "inline-icons" };
const _hoisted_108 = ["src"];
const _hoisted_109 = ["src"];
const _hoisted_110 = ["src"];
const _hoisted_111 = {
  class: "stack",
  style: { "align-content": "start" }
};
const _hoisted_112 = { class: "boss" };
const _hoisted_113 = {
  class: "sanctum",
  id: "forgotten-world"
};
const _hoisted_114 = { class: "terra-figure" };
const _hoisted_115 = ["src"];
const _hoisted_116 = { class: "sanctum-body" };
const _hoisted_117 = { class: "sanctum-info" };
const _hoisted_118 = { class: "kv" };
const _hoisted_119 = { class: "inline-icons" };
const _hoisted_120 = ["src"];
const _hoisted_121 = ["src"];
const _hoisted_122 = ["src"];
const _hoisted_123 = { class: "inline-icons" };
const _hoisted_124 = ["src"];
const _hoisted_125 = ["src"];
const _hoisted_126 = ["src"];
const _hoisted_127 = { class: "inline-icons" };
const _hoisted_128 = ["src"];
const _hoisted_129 = ["src"];
const _hoisted_130 = ["src"];
const _hoisted_131 = ["src"];
const _hoisted_132 = ["src"];
const _hoisted_133 = ["src"];
const _hoisted_134 = ["src"];
const _hoisted_135 = ["src"];
const _hoisted_136 = ["src"];
const _hoisted_137 = ["src"];
const _hoisted_138 = ["src"];
const _hoisted_139 = { class: "inline-icons" };
const _hoisted_140 = ["src"];
const _hoisted_141 = ["src"];
const _hoisted_142 = ["src"];
const _hoisted_143 = ["src"];
const _hoisted_144 = ["src"];
const _hoisted_145 = ["src"];
const _hoisted_146 = ["src"];
const _hoisted_147 = ["src"];
const _hoisted_148 = ["src"];
const _hoisted_149 = ["src"];
const _hoisted_150 = ["src"];
const _hoisted_151 = ["src"];
const _hoisted_152 = {
  class: "stack",
  style: { "align-content": "start" }
};
const _hoisted_153 = { class: "boss" };
const _hoisted_154 = { class: "boss" };
const _sfc_main$8 = {
  __name: "SanctumsSection",
  setup(__props) {
    const recipe = (key) => data.recipes.find((r) => r.result === key);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$8, [
        createVNode(_sfc_main$j, {
          title: "Святилища",
          icon: "night_seal"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", { class: "lead" }, "Пять построек, каждая — в единственном экземпляре. Четыре стоят в мире, пятая — Тёмный храм — над облаками. Внутри ничего нельзя ломать и строить.", -1),
            createBaseVNode("p", { class: "lead" }, [
              createBaseVNode("b", null, "Внутри нет чужих"),
              createTextVNode(": обычные мобы не появляются.")
            ], -1),
            createBaseVNode("p", { class: "lead" }, [
              createBaseVNode("b", null, "Храмы кочуют"),
              createTextVNode(": если в 100 блоках от святилища 5 минут никого нет, оно исчезает и встаёт в другом месте. То же с Проклятым замком и Терра-подземельем. Древняя фабрика и Тёмный храм остаются на месте.")
            ], -1),
            createBaseVNode("p", { class: "small" }, "В святилищах — и на фабрике — игроки не сражаются друг с другом: там все союзники, идёт рейд или нет.", -1)
          ])]),
          _: 1
        }),
        createVNode(_sfc_main$9),
        _cache[150] || (_cache[150] = createStaticVNode('<div class="flow" aria-label="Путь через святилище"><div class="step"><b>Вход</b><span>туннель, ступени или ворота</span></div><span class="to" aria-hidden="true">→</span><div class="step"><b>Три комнаты</b><span>в каждой стража; с неё падают осколки. Зачистили один раз — больше она не встанет</span></div><span class="to" aria-hidden="true">→</span><div class="step"><b>Алтарь</b><span>откроется, когда падёт вся стража: эволюция, заточка, испытания</span></div><span class="to" aria-hidden="true">→</span><div class="step"><b>Арена</b><span>испытание: пять волн, в пятой — страж</span></div></div><h3>Пять святилищ коротко</h3><div class="tbl"><table><thead><tr><th>Святилище</th><th>Где</th><th>Чем искать</th><th>Страж</th><th>Кочует</th><th>Кровь</th></tr></thead><tbody><tr><th scope="row"><a href="#forge">Незеритовая кузня</a></th><td>Незер, в толще незерака</td><td>Компас кузни</td><td>Горнило</td><td>да</td><td>пепельная</td></tr><tr><th scope="row"><a href="#temple">Небесный храм</a></th><td>верхний мир, остров на высоте 200</td><td>Компас воздуха</td><td>Серафим Падшего Рассвета</td><td>да, и рушится от Печати ночи</td><td>небесная</td></tr><tr><th scope="row"><a href="#jungle">Храм джунглей</a></th><td>джунгли</td><td>Компас джунглей</td><td>Древний страж джунглей</td><td>да</td><td>предков</td></tr><tr><th scope="row"><a href="#night">Тёмный храм</a></th><td>над облаками, в своём мире</td><td>Чёрное перо: дважды ПКМ</td><td>нет: храм пуст</td><td>нет</td><td>ночная небесная</td></tr><tr><th scope="row"><a href="#factory">Древняя фабрика</a></th><td>глубоко под землёй</td><td>Неизвестный компас</td><td>Перцептрон</td><td>нет</td><td>техноорганическая</td></tr></tbody></table></div><h3>Как найти святилище</h3><p>Каждое святилище ищется своим компасом. Компас ведёт к святилищу, где бы то ни стояло, и поворачивается за ним, когда оно переезжает. Пока святилища нет, стрелка кружится. Только к Тёмному храму компаса нет: туда поднимает Чёрное перо. Прежние Карта кузни и Карта джунглей стали компасами: старые карты превращаются в них сами, стоит взять их в руку.</p>', 5)),
        createBaseVNode("div", _hoisted_2$8, [
          createBaseVNode("div", _hoisted_3$7, [
            createVNode(_sfc_main$x, {
              recipe: recipe("g:air_compass"),
              small: ""
            }, null, 8, ["recipe"]),
            _cache[1] || (_cache[1] = createBaseVNode("div", null, [
              createBaseVNode("h4", null, "Компас воздуха"),
              createBaseVNode("p", { class: "small muted" }, "Указывает на маяк Врат ветра под Небесным храмом.")
            ], -1))
          ]),
          createBaseVNode("div", _hoisted_4$7, [
            createVNode(_sfc_main$x, {
              recipe: recipe("g:forge_compass"),
              small: ""
            }, null, 8, ["recipe"]),
            _cache[2] || (_cache[2] = createBaseVNode("div", null, [
              createBaseVNode("h4", null, "Компас кузни"),
              createBaseVNode("p", { class: "small muted" }, "Указывает на Незеритовую кузню; работает в Незере.")
            ], -1))
          ]),
          createBaseVNode("div", _hoisted_5$7, [
            createVNode(_sfc_main$x, {
              recipe: recipe("g:jungle_compass"),
              small: ""
            }, null, 8, ["recipe"]),
            _cache[3] || (_cache[3] = createBaseVNode("div", null, [
              createBaseVNode("h4", null, "Компас джунглей"),
              createBaseVNode("p", { class: "small muted" }, "Указывает на Храм джунглей; работает в верхнем мире.")
            ], -1))
          ]),
          createBaseVNode("div", _hoisted_6$7, [
            createBaseVNode("div", _hoisted_7$7, [
              createBaseVNode("img", {
                src: unref(data).guideIcons.unknown_compass,
                alt: ""
              }, null, 8, _hoisted_8$7)
            ]),
            _cache[4] || (_cache[4] = createBaseVNode("div", null, [
              createBaseVNode("h4", null, "Неизвестный компас"),
              createBaseVNode("p", { class: "small" }, [
                createTextVNode("Лежит в сундуках "),
                createBaseVNode("b", null, "заброшенных шахт"),
                createTextVNode(" и "),
                createBaseVNode("b", null, "древних городов"),
                createTextVNode(".")
              ]),
              createBaseVNode("p", { class: "small muted" }, "Ведёт к Древней фабрике.")
            ], -1))
          ]),
          createBaseVNode("div", _hoisted_9$7, [
            createBaseVNode("div", _hoisted_10$7, [
              createBaseVNode("img", {
                src: unref(data).icons.terra_compass,
                alt: ""
              }, null, 8, _hoisted_11$7)
            ]),
            _cache[5] || (_cache[5] = createBaseVNode("div", null, [
              createBaseVNode("h4", null, "Терра-компас"),
              createBaseVNode("p", { class: "small" }, [
                createTextVNode("Собирает "),
                createBaseVNode("b", null, "Терра кровь"),
                createTextVNode(" у алтаря Храма джунглей.")
              ]),
              createBaseVNode("p", { class: "small muted" }, "Ведёт к Терра-подземелью.")
            ], -1))
          ])
        ]),
        createBaseVNode("article", _hoisted_12$6, [
          createBaseVNode("figure", null, [
            _cache[6] || (_cache[6] = createBaseVNode("span", {
              class: "figure-title",
              "aria-hidden": "true"
            }, "Незеритовая кузня", -1)),
            createBaseVNode("img", {
              src: unref(data).images.forge,
              alt: "Незеритовая кузня: вид снаружи, разрез и план"
            }, null, 8, _hoisted_13$4),
            _cache[7] || (_cache[7] = createBaseVNode("figcaption", null, "Снаружи · разрез · план", -1))
          ]),
          createBaseVNode("div", _hoisted_14$3, [
            createBaseVNode("div", _hoisted_15$3, [
              _cache[12] || (_cache[12] = createBaseVNode("div", { class: "sanctum-title" }, [
                createBaseVNode("h3", null, "Незеритовая кузня"),
                createBaseVNode("span", { class: "pill" }, "Незер")
              ], -1)),
              createBaseVNode("dl", _hoisted_16$3, [
                _cache[11] || (_cache[11] = createStaticVNode("<div><dt>Где</dt><dd>в Незере, внутри скалы</dd></div><div><dt>Внутри</dt><dd>вестибюль, кузнечный зал, арена и алтарная</dd></div><div><dt>Стража</dt><dd>скелеты-иссушители, ифриты, пиглины-громилы</dd></div><div><dt>Алтарь</dt><dd>испытания, эволюции, заточка и четвёртая форма пепельной крови</dd></div>", 4)),
                createBaseVNode("div", null, [
                  _cache[10] || (_cache[10] = createBaseVNode("dt", null, "Добыча", -1)),
                  createBaseVNode("dd", _hoisted_17$3, [
                    createBaseVNode("img", {
                      src: unref(data).icons.soul_shard,
                      alt: ""
                    }, null, 8, _hoisted_18$2),
                    _cache[8] || (_cache[8] = createTextVNode("Осколки души · ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.forge_heart,
                      alt: ""
                    }, null, 8, _hoisted_19$2),
                    _cache[9] || (_cache[9] = createTextVNode("Сердце кузни", -1))
                  ])
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_20$2, [
              createVNode(_sfc_main$a, {
                name: "Горнило, кузнец Преисподней",
                colour: "red"
              }),
              _cache[13] || (_cache[13] = createStaticVNode('<div class="boss-stats"><span class="pill">400 здоровья</span><span class="pill">урон 7</span><span class="pill">броня 12</span><span class="pill">скелет-иссушитель</span></div><ul class="attacks"><li><b>Молот.</b> Прыгает к игроку; место посадки светится — уходите из круга, а после посадки бейте.</li><li><b>Огненное кольцо.</b> Катится по полу от босса — перепрыгивайте.</li><li><b>Извержение.</b> Из оранжевых кругов под бойцами бьёт лава — выйдите из них.</li><li><b>Искры горна.</b> Пол в шахматку: сначала вспыхивает одна половина клеток, потом другая — стойте на тёмных.</li><li><b>Перекал.</b> На трёх наковальнях зреют слитки: сбейте все за 10 секунд — и Горнило уязвимо. Не сбили — у него новый молот, +20% урона до конца фазы.</li><li><b>Фаза 2 · Раскалённый металл (60%).</b> Кольцо катится дважды, один раз приходят подмастерья. <b>Клеймо</b>: метка на двух бойцах взрывается вокруг них через 5 секунд — разойдитесь.</li><li><b>Закалка.</b> Раскалённого докрасна не ранить: заманите его на решётку с паром у стены — и 7 секунд он уязвим.</li><li><b>Фаза 3 · Переплавка (30%).</b> Быстрее и сильнее. Лава съедает арену от края, пока не останется круг в 8 блоков.</li></ul>', 2))
            ])
          ])
        ]),
        createBaseVNode("article", _hoisted_21$2, [
          createBaseVNode("figure", null, [
            _cache[14] || (_cache[14] = createBaseVNode("span", {
              class: "figure-title",
              "aria-hidden": "true"
            }, "Небесный храм", -1)),
            createBaseVNode("img", {
              src: unref(data).images.temple,
              alt: "Небесный храм: вид снаружи, разрез и план"
            }, null, 8, _hoisted_22$2),
            _cache[15] || (_cache[15] = createBaseVNode("figcaption", null, "Снаружи · разрез · план", -1))
          ]),
          createBaseVNode("div", _hoisted_23$2, [
            createBaseVNode("div", _hoisted_24$2, [
              _cache[30] || (_cache[30] = createBaseVNode("div", { class: "sanctum-title" }, [
                createBaseVNode("h3", null, "Небесный храм"),
                createBaseVNode("span", { class: "pill" }, "верхний мир")
              ], -1)),
              createBaseVNode("dl", _hoisted_25$2, [
                _cache[29] || (_cache[29] = createStaticVNode("<div><dt>Где</dt><dd>летающий остров высоко в небе</dd></div><div><dt>Внутри</dt><dd>колоннада, неф с колокольнями и ротонда с алтарём</dd></div><div><dt>Путь наверх</dt><dd>поток ветра у Врат ветра</dd></div><div><dt>Стража</dt><dd>поборники в золоте и зимогоры — каждый третий; при зачистке поборников на двух меньше, и бьют они на 4 слабее; зимогор стреляет раз в 0,7 секунды</dd></div><div><dt>Алтарь</dt><dd>испытания, ковка, заточка и пробуждение небесных клинков</dd></div>", 5)),
                createBaseVNode("div", null, [
                  _cache[18] || (_cache[18] = createBaseVNode("dt", null, "Вершина", -1)),
                  createBaseVNode("dd", _hoisted_26$2, [
                    _cache[16] || (_cache[16] = createTextVNode("золотой шпиль над куполом. Ночью отсюда можно дотянуться до звёзд: небесная кровь 3-й формы, сразившая иссушителя, взлетает с него и тратит весь полёт — в 70–140 блоках падает ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.black_feather,
                      alt: ""
                    }, null, 8, _hoisted_27$2),
                    _cache[17] || (_cache[17] = createTextVNode("Чёрное перо", -1))
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[22] || (_cache[22] = createBaseVNode("dt", null, "Архонт Зенита", -1)),
                  createBaseVNode("dd", _hoisted_28$2, [
                    _cache[19] || (_cache[19] = createTextVNode("приходит к тому, кто днём сжёг в храме Чёрное перо (двойной ПКМ). Испытание — 1600 здоровья, даёт 4-ю форму; бой в полную силу — 2800, даёт 5-ю, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.empyrean,
                      alt: ""
                    }, null, 8, _hoisted_29$2),
                    _cache[20] || (_cache[20] = createTextVNode("Кулак Трибунала и звание Хранителя Неба. Погибнуть там нельзя: он отводит удар и возвращает домой. Раз в игровые сутки, снова зовёт ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.purified_feather,
                      alt: ""
                    }, null, 8, _hoisted_30$2),
                    _cache[21] || (_cache[21] = createTextVNode("Очищенное перо", -1))
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[25] || (_cache[25] = createBaseVNode("dt", null, "Добыча", -1)),
                  createBaseVNode("dd", _hoisted_31$2, [
                    createBaseVNode("img", {
                      src: unref(data).icons.celestial_shard,
                      alt: ""
                    }, null, 8, _hoisted_32$2),
                    _cache[23] || (_cache[23] = createTextVNode("Небесные осколки · ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.seraph_feather,
                      alt: ""
                    }, null, 8, _hoisted_33$2),
                    _cache[24] || (_cache[24] = createTextVNode("Перо серафима", -1))
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[28] || (_cache[28] = createBaseVNode("dt", null, "Печать ночи", -1)),
                  createBaseVNode("dd", _hoisted_34$1, [
                    createBaseVNode("img", {
                      src: unref(data).icons.night_seal,
                      alt: ""
                    }, null, 8, _hoisted_35$1),
                    _cache[26] || (_cache[26] = createTextVNode("откуда она — ???; сломанная в храме — срывает крышу и призывает ", -1)),
                    _cache[27] || (_cache[27] = createBaseVNode("a", { href: "#tribunal" }, "Небесного Трибунала", -1))
                  ])
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_36$1, [
              createVNode(_sfc_main$a, {
                name: "Серафим Падшего Рассвета",
                colour: "white"
              }),
              _cache[31] || (_cache[31] = createStaticVNode('<div class="boss-stats"><span class="pill">650 здоровья</span><span class="pill">броня 11</span><span class="pill">иллюзор</span></div><ul class="attacks"><li><b>Суд.</b> В столбы света бьёт молния — выйдите из света.</li><li><b>Перья.</b> На золотые кольца падает залп из 9 стрел — выйдите из кольца.</li><li><b>Фаза 2 · Полдень (66%).</b> Сначала <b>Щит рассвета</b>: неуязвим, пока живы призванные стражи. Потом <b>Зенит</b>: солнце бьёт всех, кто не в тени колонн; тень лежит на полу зелёной полосой.</li><li><b>Тень кончается.</b> Колонна прячет дважды: трескается, а потом рушится в зал — сойдите с красной полосы. Две из двенадцати не падают.</li><li><b>Узы света.</b> Луч связывает двоих на 8 секунд: не расходитесь дальше 10 блоков. Одиночку — с осколком света, который можно разбить.</li><li><b>Фаза 3 · Закат (33%).</b> <b>Падший нимб</b>: четыре осколка над двором лечат Серафима — сбивайте их луком. Суд падает очередью из шести столбов — уходите вбок.</li><li><b>Лучи рассвета.</b> Лучи обходят его кругом — перепрыгивайте их.</li><li><b>Мерцание.</b> Переносится по двору.</li></ul>', 2))
            ])
          ])
        ]),
        createBaseVNode("article", _hoisted_37$1, [
          createBaseVNode("figure", null, [
            _cache[32] || (_cache[32] = createBaseVNode("span", {
              class: "figure-title",
              "aria-hidden": "true"
            }, "Храм джунглей", -1)),
            createBaseVNode("img", {
              src: unref(data).images.jungle,
              alt: "Храм джунглей: вид снаружи, разрез и план"
            }, null, 8, _hoisted_38$1),
            _cache[33] || (_cache[33] = createBaseVNode("figcaption", null, "Снаружи · разрез · план", -1))
          ]),
          createBaseVNode("div", _hoisted_39$1, [
            createBaseVNode("div", _hoisted_40$1, [
              _cache[38] || (_cache[38] = createBaseVNode("div", { class: "sanctum-title" }, [
                createBaseVNode("h3", null, "Храм джунглей"),
                createBaseVNode("span", { class: "pill" }, "джунгли")
              ], -1)),
              createBaseVNode("dl", _hoisted_41, [
                _cache[37] || (_cache[37] = createStaticVNode("<div><dt>Где</dt><dd>обнесённый стеной храм на поляне в джунглях: зал колонн, двор для игры в мяч и пирамида, на вершине которой растёт огромное Древо. На крышах — зубцы, ажурные гребни, маленькие святилища с нефритовыми идолами, бассейны с лилиями и деревья, на стенах двора — храмики-колоннады</dd></div><div><dt>Внутри</dt><dd>зал колонн со стражей → двор-арена под открытым небом, с каменными кольцами в стенах и мозаикой на полу → врата под каменной маской → зал алтаря, куда свисают корни Древа. На вершину к Древу ведёт лестница с задней стороны пирамиды</dd></div><div><dt>Стража</dt><dd>болотники, пещерные пауки, пауки, ведьмы</dd></div><div><dt>Алтарь</dt><dd>испытания, ковка Терра-блейда и эволюция в Энигму, ключи Забытого мира, заточка и пробуждение терра-клинков, третья форма Терра крови за Терра-сущность</dd></div>", 4)),
                createBaseVNode("div", null, [
                  _cache[36] || (_cache[36] = createBaseVNode("dt", null, "Добыча", -1)),
                  createBaseVNode("dd", _hoisted_42, [
                    createBaseVNode("img", {
                      src: unref(data).icons.jungle_shard,
                      alt: ""
                    }, null, 8, _hoisted_43),
                    _cache[34] || (_cache[34] = createTextVNode("Реликтовые осколки · ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.jungle_heart,
                      alt: ""
                    }, null, 8, _hoisted_44),
                    _cache[35] || (_cache[35] = createTextVNode("Сердце джунглей", -1))
                  ])
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_45, [
              createVNode(_sfc_main$a, {
                name: "Древний страж джунглей",
                colour: "green"
              }),
              _cache[39] || (_cache[39] = createStaticVNode('<div class="boss-stats"><span class="pill">550 здоровья</span><span class="pill">урон 16</span><span class="pill">броня 10</span><span class="pill">разоритель</span></div><ul class="attacks"><li><b>Землетрясение.</b> Подбрасывает всех на земле рядом.</li><li><b>Корни.</b> Под бойцами сжимаются зелёные кольца — выйдите из них, пока из пола не вырвались корни.</li><li><b>Споры.</b> Ядовитое облако вокруг босса — успейте выйти.</li><li><b>Таран.</b> Мчится по зелёной линии — сойдите с неё; врезавшись в стену или обелиск во дворе, уязвим.</li><li><b>Фаза 2 · Цветение (65%).</b> Зовёт обитателей храма. Распускаются цветы-близнецы и лечат стража: постойте на цветке 3 секунды, а потом на втором того же цвета — вянут они только вместе.</li><li><b>Охота.</b> Страж уходит под землю, по двору бегут три бугра. Ударьте тот, что шуршит листвой, — и страж уязвим; в пустых — споры.</li><li><b>Фаза 3 · Гон (30%).</b> Таранит чаще и оставляет стены корней. Таран в стену оглушает стража.</li></ul>', 2))
            ])
          ])
        ]),
        createBaseVNode("article", _hoisted_46, [
          createBaseVNode("figure", _hoisted_47, [
            createBaseVNode("img", {
              src: unref(data).icons.night_seal,
              alt: "Печать ночи"
            }, null, 8, _hoisted_48),
            _cache[40] || (_cache[40] = createBaseVNode("figcaption", null, "Печать ночи", -1))
          ]),
          createBaseVNode("div", _hoisted_49, [
            createBaseVNode("div", _hoisted_50, [
              _cache[55] || (_cache[55] = createBaseVNode("div", { class: "sanctum-title" }, [
                createBaseVNode("h3", null, "Небесный Трибунал"),
                createBaseVNode("span", { class: "pill" }, "отдельный мир")
              ], -1)),
              createBaseVNode("dl", _hoisted_51, [
                createBaseVNode("div", null, [
                  _cache[44] || (_cache[44] = createBaseVNode("dt", null, "Как попасть", -1)),
                  createBaseVNode("dd", _hoisted_52, [
                    createBaseVNode("img", {
                      src: unref(data).icons.night_seal,
                      alt: ""
                    }, null, 8, _hoisted_53),
                    _cache[41] || (_cache[41] = createTextVNode("сломать Печать ночи (ПКМ дважды) ", -1)),
                    _cache[42] || (_cache[42] = createBaseVNode("b", null, "в Небесном храме", -1)),
                    _cache[43] || (_cache[43] = createTextVNode(", небесной кровью 3-й формы (откуда печать — ???). В чат всему серверу — «Барьер был сломан.» и «Неизвестное существо проникло в этот мир.», у каждого голоса — своя реплика", -1))
                  ])
                ]),
                _cache[53] || (_cache[53] = createStaticVNode("<div><dt>Храм</dt><dd>рушится минуту, а в первые секунды с него будто силой мысли срывает крышу: купол, своды, апсиду — камни уходят в небо. Кто в храме, тот его не покинет («Святилище не даёт вам покинуть его»): всех поднимает в воздух и переносит к Трибуналу</dd></div><div><dt>Обвинение</dt><dd>Трибунал смотрит сверху вниз и перечисляет вину: убитые Серафимы, сломанная печать, павший барьер и выпущенный Пустотный Серафим. Пришедших снова встречает «Опять вы.»</dd></div><div><dt>Арена</dt><dd>огромная белая восьмиконечная звезда-остров в пустом небе — кварц, кальцит, балюстрады из бледного дуба, обелиски на лучах. По восьми пандусам с неё поднимаются на круглую площадь почти в 150 блоков: восемь ярусов к помосту, по краю 16 колонн под сияющим нимбом; над площадью — клетка. Всюду дует белый ветер</dd></div><div><dt>Союзники</dt><dd>все подсудимые до конца суда, даже из разных кланов</dd></div><div><dt>Толпа</dt><dd>мирные мобы — овцы, коровы, свиньи, куры, кролики, козы, грибные коровы — появляются на площади и на звезде внизу, откуда поднимаются по пандусам, и идут на подсудимых: у каждого <b>5 здоровья</b> (+3 за каждую потерянную Трибуналом четверть: 5 → 8 → 11 → 14, и у новых, и у тех, что уже на арене), но их очень много (300 и по 90 на бойца, +70 за четверть, до 900), они быстрые, и убитых сразу сменяют новые</dd></div><div><dt>Взлетевшим</dt><dd>кто летит, планирует или высоко прыгнул — на того налетают летучие мыши и вексы, и чем выше, тем их больше: до 90 на одного. Высоко над площадью в воздухе почти не продержаться</dd></div><div><dt>Клетка</dt><dd>погибший возрождается в клетке над ареной со всеми вещами и смотрит на бой</dd></div><div><dt>Поражение</dt><dd>все в клетке — «Приговор исполнен»: вещи подсудимых остаются на суде, кроме привязанных к ним клинков, всех возвращает домой. Новая печать — новый суд</dd></div>", 8)),
                createBaseVNode("div", null, [
                  _cache[52] || (_cache[52] = createBaseVNode("dt", null, "Победа", -1)),
                  createBaseVNode("dd", _hoisted_54, [
                    _cache[45] || (_cache[45] = createTextVNode("клетка открывается; с Трибунала падают ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.verdict,
                      alt: ""
                    }, null, 8, _hoisted_55),
                    _cache[46] || (_cache[46] = createTextVNode("Приговор, 32 ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.celestial_shard,
                      alt: ""
                    }, null, 8, _hoisted_56),
                    _cache[47] || (_cache[47] = createTextVNode("небесных осколка и с шансом 50% Горн ветра (без смертей — всегда). Сломавший печать становится ", -1)),
                    _cache[48] || (_cache[48] = createBaseVNode("b", null, "ночной небесной кровью", -1)),
                    _cache[49] || (_cache[49] = createTextVNode(", приходит ночь, и с этого дня может вставать ", -1)),
                    _cache[50] || (_cache[50] = createBaseVNode("a", { href: "#night" }, "Тёмный храм", -1)),
                    _cache[51] || (_cache[51] = createTextVNode(". Через минуту всех возвращает домой; неподобранный Приговор получает сломавший печать", -1))
                  ])
                ]),
                _cache[54] || (_cache[54] = createBaseVNode("div", null, [
                  createBaseVNode("dt", null, "Вышел с сервера"),
                  createBaseVNode("dd", null, "вернулся, пока суд идёт, — снова на суде; вернулся после — в обычном мире")
                ], -1))
              ])
            ]),
            createBaseVNode("div", _hoisted_57, [
              createVNode(_sfc_main$a, {
                name: "Небесный Трибунал  ◆◆◆◆",
                colour: "yellow"
              }),
              _cache[56] || (_cache[56] = createStaticVNode('<div class="boss-stats"><span class="pill">4 четверти</span><span class="pill">ранит только трезубец</span><span class="pill">гаст ×1,5</span></div><ul class="attacks"><li><b>Полёт.</b> Огромный гаст кружит высоко над площадью широкими кругами, вне досягаемости; его не ранит ни оружие, ни стрелы, ни любые другие снаряды — только Трезубец правосудия.</li><li><b>Хранитель трезубца.</b> Среди толпы ходит светящийся железный голем с трезубцем на спине (здоровье — как у толпы). Убейте его — выпадет <b>Трезубец правосудия</b> (модель Приговора, но не он).</li><li><b>Трезубец правосудия.</b> Подберите и метните в Трибунала (зажать ПКМ): брошенный почти в него, он сам доворачивает. Попадание — <b>минус четверть</b>. Промах — поднимите и метните снова; пролежит 30 секунд — придёт новый Хранитель.</li><li><b>Ускорение.</b> С каждой потерянной четвертью толпа бегает быстрее, её больше и она крепче (+3 здоровья каждому — толпе, мышам, вексам и Хранителю), а Трибунал летает быстрее, и каждая четверть прибавляет больше прежней: ×1,5 → ×2,25 → ×3,25.</li><li><b>Кара.</b> «Кара!» — под одним из бойцов загорается золотой круг: через 2 секунды удар света, выйдите из круга.</li></ul>', 2))
            ])
          ])
        ]),
        createBaseVNode("article", _hoisted_58, [
          createBaseVNode("figure", null, [
            _cache[57] || (_cache[57] = createBaseVNode("span", {
              class: "figure-title",
              "aria-hidden": "true"
            }, "Тёмный храм", -1)),
            createBaseVNode("img", {
              src: unref(data).images.night,
              alt: "Тёмный храм: вид снаружи, разрез и план"
            }, null, 8, _hoisted_59),
            _cache[58] || (_cache[58] = createBaseVNode("figcaption", null, "Снаружи · разрез · план", -1))
          ]),
          createBaseVNode("div", _hoisted_60, [
            _cache[61] || (_cache[61] = createStaticVNode('<div class="sanctum-info"><div class="sanctum-title"><h3>Тёмный храм</h3><span class="pill">над облаками</span></div><dl class="kv"><div><dt>Где</dt><dd>в своём мире: вечная полночь и полная луна, а внизу до горизонта — море облаков. В обычном мире его не найти</dd></div><div><dt>Какой</dt><dd>тёмная тень Небесного храма</dd></div><div><dt>Стража</dt><dd>нет: храм пуст</dd></div><div><dt>Алтарь</dt><dd>ночная ковка, доспехи ночи, заточка и пробуждение; открыт любой ночной крови сразу и в любое время</dd></div><div><dt>Как попасть</dt><dd><b>Чёрное перо</b> в руке ночной крови: дважды ПКМ и три секунды не двигаться. Домой — тем же путём или шагнув за край. В час сна Морфея перо уводит не в храм, а в сон</dd></div><div><dt>Колыбельная</dt><dd>в ротонде — чёрный камень и семь кристаллов. Коснитесь камня с Солнцестоянием и повторяйте песню: от трёх нот до семи, последний раз — на слух. Солнце уснёт, и клинок станет Ночной фурией. Три ошибки — попробуйте через 10 минут</dd></div></dl></div>', 1)),
            createBaseVNode("div", _hoisted_61, [
              _cache[60] || (_cache[60] = createStaticVNode('<div class="boss"><div class="sanctum-title"><h3>Сны Морфея</h3><span class="pill">ночная кровь</span></div><ul class="attacks"><li><b>Видение.</b> Сразу после победы над Небесным Трибуналом Морфей рассказывает новой ночной крови, чья она. Чья — ???</li><li><b>Первый сон</b> — четвёртая форма. Полнолуние, Сердце хранителя в инвентаре, одна попытка за луну. Три главы: река <b>Лета</b> (крадитесь мимо спящих и соберите три воспоминания), лабиринт <b>Фобетора</b> (четыре светильника, а кошмары идут, пока на них не смотрят) и бой с Пустотным Серафимом.</li><li><b>Второй сон</b> — пятая форма. Угасание с седьмых суток (<a href="#second">второе</a> — со вторых), Сердце хранителя и обычные часы, одна попытка в игровые сутки. Четыре главы: комната <b>Фантаса</b>, <b>врата</b> из рога и слоновой кости, <b>Безвременье</b> и сам <b>Морфей</b>.</li><li><b>Чужие лица.</b> Найденный в вашем лице, Морфей надевает семь чужих, и каждое просит о своём. Сова ухнула — замрите. Ребёнок летает — не сводите с него глаз. Старик стучит — прыгните на четвёртый удар. Мак — пригнитесь. Луна — в круг света. Смерть — отвернитесь. Сон задул свечу — взмахните рукой. Сначала по одному, потом по двое, потом подряд и без подсказок.</li><li><b>Свечи.</b> Их три на весь сон, ошибка гасит одну; пройденная глава зажигает одну снова и не теряется. Сердце и часы сон забирает, только если пройден. Оборвалась связь — перо уведёт обратно в ту же главу, с теми же свечами.</li><li><b>Сон честен.</b> Погасла свеча — сказано, почему и как надо было, а глава становится чуть мягче. Проснулись — в чате итоги: сколько заняла каждая глава и что гасило свечи.</li><li><b>Дневник снов.</b> Пюпитр в Тёмном храме. Пройденную главу можно увидеть снова, зная, что это сон: одна свеча, время ограничено, глава труднее. Раз в игровые сутки. За первый раз — страница Морфея и 6 небесных осколков; семь страниц — удар пятой формы усыпляет раз в 12 секунд вместо 15.</li><li><b>Тот же сон, но другой.</b> Осознанно Лета, Фобетор, Серафим и Морфей снятся тремя способами: лунатики, рядом с которыми вас не слышно; маковый ветер, от которого пригибаются; кошмары, которых будит взгляд; огонь, который надо донести в руках; ночь без звёзд, где Серафима только слышно; Серафим вдвоём со своей тенью; все лица Морфея разом; семь вас, из которых ошибаются шестеро. После каждого прохождения приходит следующий; Shift+ЛКМ по главе — выбрать самому.</li><li><b>Сон этой ночи.</b> Каждые игровые сутки одна из ваших глав отмечена в дневнике луной. Пройдите её осознанно в ту же ночь — ещё 3 небесных осколка.</li><li><b>Память неба.</b> Над дорогой к Тёмному храму висят семь тёмных звёзд. За каждую страницу дневника одна загорается, и только для вас. ПКМ по ней — и на поляне за колоннами она покажет, что видела: семь сценок о том, откуда у ночи кровь. Посмотрели все — в осознанных снах у вас две свечи вместо одной.</li></ul></div>', 1)),
              createBaseVNode("div", _hoisted_62, [
                createVNode(_sfc_main$a, {
                  name: "Пустотный Серафим",
                  colour: "purple"
                }),
                _cache[59] || (_cache[59] = createStaticVNode('<div class="boss-stats"><span class="pill">850 здоровья</span><span class="pill">урон 14</span><span class="pill">броня 12</span><span class="pill">эндермен</span></div><ul class="attacks"><li><b>Сон.</b> Он ждёт в конце первого сна Морфея. С вами копия ваших вещей: что потратите или сломаете, наяву останется целым. Смертельный удар гасит свечу, а Серафим остаётся раненым.</li><li><b>Щит ударов.</b> Снимается числом ударов, а не силой.</li><li><b>Головы пустоты.</b> Пока живы головы, Серафим получает меньше урона — фиолетовые нити ведут к ним.</li><li><b>Глиф.</b> Встаньте в круг упавшего маяка, иначе взрыв. С 70% их <b>два</b>, на разных сторонах зала: отряду — сразу оба, одиночке — один за другим.</li><li><b>Беззвездие (с 70%).</b> Шесть секунд темноты и три приёма, которые слышно, но не видно. Гул под ногами — прыгайте, шаг за спиной — отойдите, звон над головой — замрите. Удар — на четвёртый счёт. Ответили верно на все три — он открыт.</li><li><b>Лучи разбитого сердца.</b> Лучи обходят его кругом — прыгайте.</li><li><b>Шаг сквозь пустоту.</b> Встаёт за спиной — выйдите из кольца.</li><li><b>Пожирание света.</b> Он вдыхает весь свет, кроме нескольких фонарей. Кто не встал у фонаря, теряет половину здоровья.</li><li><b>Фазы.</b> Головы пустоты (70%) — щит, головы и Пожирание света. <b>Изнанка</b> (40%) — тень повторяет Глиф и Шаг зеркально через центр зала. <b>Сингулярность</b> (15%) — чёрная дыра тянет к центру, держитесь дальше восьми блоков.</li></ul>', 2))
              ])
            ])
          ])
        ]),
        createBaseVNode("article", _hoisted_63, [
          createBaseVNode("figure", null, [
            _cache[62] || (_cache[62] = createBaseVNode("span", {
              class: "figure-title",
              "aria-hidden": "true"
            }, "Древняя фабрика", -1)),
            createBaseVNode("img", {
              src: unref(data).images.factory,
              alt: "Древняя фабрика: пещера без потолка, разрез и план"
            }, null, 8, _hoisted_64),
            _cache[63] || (_cache[63] = createBaseVNode("figcaption", null, "Пещера без потолка · разрез · план", -1))
          ]),
          createBaseVNode("div", _hoisted_65, [
            createBaseVNode("div", _hoisted_66, [
              _cache[68] || (_cache[68] = createBaseVNode("div", { class: "sanctum-title" }, [
                createBaseVNode("h3", null, "Древняя фабрика"),
                createBaseVNode("span", { class: "pill" }, "под землёй")
              ], -1)),
              createBaseVNode("dl", _hoisted_67, [
                _cache[67] || (_cache[67] = createStaticVNode("<div><dt>Где</dt><dd>глубоко под землёй. Путь укажет Неизвестный компас</dd></div><div><dt>Внутри</dt><dd>огромный цех: погрузочный и сборочный залы, реактор и пульт управления</dd></div><div><dt>Стража</dt><dd>автоматоны и летучие дроны; стрелки стреляют дважды в секунду</dd></div><div><dt>Терминал</dt><dd>молчит, пока Перцептрон ни разу не пал; рейды с Перцептроном в конце (рейд III даёт Био-плату), техноорганический вирус, сборка машин, «Технокровь» (чипы, Боевой костюм, симуляции), «Механизмы»</dd></div><div><dt>Механизмы</dt><dd>общие стройки сервера за детали — ПКМ деталями по автоматону во дворе: <b>Портал</b> (720, Привратник) — мех-портал и сеть привязанных порталов игроков; <b>Рудный конвейер</b> (1080, Бригадир) — цех проката медных шахтёров: выйдя из шахты во двор — направо, мех-портал — напротив него, за рельсами; <b>Полигон</b> (900, Эталон) — тренировочный бой. Щедрейший получает трофей «Филантроп», и автоматон носит его голову</dd></div><div><dt>Полигон</dt><dd>бой с копией стража, которого вы уже победили, с любой фазы, при желании вполсилы. Встали рядом на плиту — пойдёте отрядом. Копия дерётся как настоящий страж, но не даёт ничего; умереть нельзя. В конце каждому отчёт: урон в секунду, какими клинками, чем вас задело и как от этого уйти</dd></div>", 6)),
                createBaseVNode("div", null, [
                  _cache[66] || (_cache[66] = createBaseVNode("dt", null, "Добыча", -1)),
                  createBaseVNode("dd", _hoisted_68, [
                    createBaseVNode("img", {
                      src: unref(data).icons.ancient_part,
                      alt: ""
                    }, null, 8, _hoisted_69),
                    _cache[64] || (_cache[64] = createTextVNode("Древние детали · ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.harbinger_core,
                      alt: ""
                    }, null, 8, _hoisted_70),
                    _cache[65] || (_cache[65] = createTextVNode("Ядро Перцептрона", -1))
                  ])
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_71, [
              createVNode(_sfc_main$a, {
                name: "Перцептрон",
                colour: "blue"
              }),
              _cache[69] || (_cache[69] = createStaticVNode('<div class="boss-stats"><span class="pill">900 здоровья (с платформы — 765)</span><span class="pill">урон 22 (с платформы — 16,5)</span><span class="pill">броня 18</span><span class="pill">железный голем</span></div><ul class="attacks"><li><b>Запуск.</b> Пока ни разу не пал, его будят с платформы в реакторном зале; потом он встаёт в конце каждого рейда.</li><li><b>Терминал закрыт</b>, пока Перцептрон ни разу не пал, — даже когда стража уже перебита.</li><li><b>Павшим вход закрыт</b> до конца боя. Пали все — он уходит в реактор, платформа снова ждёт, терминал молчит до победы.</li><li><b>Луч смерти.</b> Красная линия желтеет и стреляет — сойдите с неё или спрячьтесь за стену.</li><li><b>Ракеты.</b> Падают в оранжевые кольца.</li><li><b>Захват цели.</b> Ракета идёт за вами. Проведите её вплотную мимо Перцептрона — попадёт в него самого и нагреет.</li><li><b>Адаптация.</b> Пять ударов подряд одним клинком — и он изучен: значок горит на груди, 10 секунд этот клинок бьёт на 40% слабее. Смените клинок или бейте способностью.</li><li><b>Магнитный импульс.</b> Тянет к себе и разряжается — бегите против тяги, после разряда бейте.</li><li><b>Фаза 2 · Протокол сноса (65%).</b> Зовёт дронов. Сектора пола мигают по очереди, потом взрываются в том же порядке — запомните путь.</li><li><b>Фаза 3 · Перегрузка (30%).</b> Быстрее, бьёт током всех рядом. Лучи и собственные ракеты греют его; перегревшись, он остывает 4 секунды, и урон по нему двойной.</li></ul>', 2))
            ])
          ])
        ]),
        createBaseVNode("article", _hoisted_72, [
          createBaseVNode("figure", null, [
            _cache[70] || (_cache[70] = createBaseVNode("span", {
              class: "figure-title",
              "aria-hidden": "true"
            }, "Проклятый замок", -1)),
            createBaseVNode("img", {
              src: unref(data).images.castle,
              alt: "Проклятый замок на бедроковой крыше Незера"
            }, null, 8, _hoisted_73),
            _cache[71] || (_cache[71] = createBaseVNode("figcaption", null, "Замок на бедроковой крыше Незера", -1))
          ]),
          createBaseVNode("div", _hoisted_74, [
            createBaseVNode("div", _hoisted_75, [
              _cache[77] || (_cache[77] = createBaseVNode("div", { class: "sanctum-title" }, [
                createBaseVNode("h3", null, "Проклятый замок"),
                createBaseVNode("span", { class: "pill" }, "крыша Незера")
              ], -1)),
              createBaseVNode("dl", _hoisted_76, [
                _cache[76] || (_cache[76] = createStaticVNode("<div><dt>Как найти</dt><dd>с любой формой крови: на крыше Незера нажмите ПКМ Душой демона — она полетит к замку, как око Края. Замок встаёт к северу, воротами к вам</dd></div><div><dt>Где</dt><dd>на крыше Незера; один на сервер</dd></div><div><dt>Исчезает</dt><dd>опустевший замок растворяется, следующая душа найдёт новый. Король пробуждается в замке лишь однажды</dd></div><div><dt>Город</dt><dd>дома, рынок и таверна подданных короля</dd></div><div><dt>Жители</dt><dd>пока король жив, в замке появляются пиглины</dd></div><div><dt>Часовая башня</dt><dd>в атриуме висит Адская сущность; её охраняют Стражи пекла. Пока жив хоть один, поле не подпускает. В инвентаре сущность поджигает носителя. Наверху — Зал маятника: люк к нему открывается, только когда сущность взята</dd></div><div><dt>Донжон</dt><dd>большой зал, библиотека, спальня и тронный зал</dd></div><div><dt>Стража</dt><dd>пиглины-громилы и чемпионы: Мечники Бедствия и Берсерки короля</dd></div>", 8)),
                createBaseVNode("div", null, [
                  _cache[75] || (_cache[75] = createBaseVNode("dt", null, "Добыча", -1)),
                  createBaseVNode("dd", _hoisted_77, [
                    createBaseVNode("img", {
                      src: unref(data).icons.black_substance,
                      alt: ""
                    }, null, 8, _hoisted_78),
                    _cache[72] || (_cache[72] = createTextVNode("Чёрная душа в рамке над троном · ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.hell_essence,
                      alt: ""
                    }, null, 8, _hoisted_79),
                    _cache[73] || (_cache[73] = createTextVNode("Адская сущность в часовой башне · Призрачный страж в сокровищнице · ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.royal_clock,
                      alt: ""
                    }, null, 8, _hoisted_80),
                    _cache[74] || (_cache[74] = createTextVNode("Королевские часы с Хронарха (Шестерня вспять — с шансом 15%, без смертей 30%) · сундуки с сокровищами", -1))
                  ])
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_81, [
              createVNode(_sfc_main$a, {
                name: "Проклятый король",
                colour: "red"
              }),
              _cache[78] || (_cache[78] = createStaticVNode('<div class="boss-stats"><span class="pill">1200 здоровья</span><span class="pill">урон 10</span><span class="pill">броня 12</span><span class="pill">пиглин-громила</span></div><ul class="attacks"><li><b>Тронный зал.</b> Колонны — укрытие от указа. Пока король жив, Чёрную душу не снять; потом её достаёт любой, встав на трон.</li><li><b>Акт I. Удар короны.</b> Выйдите из золотого веера или зайдите за спину.</li><li><b>Рывок.</b> Несётся по золотой линии, потом уязвим.</li><li><b>Золото.</b> В круги рушится золото, и одна куча остаётся лежать. Поднявший её ослабит короля на 15 секунд, но казнить король придёт именно его.</li><li><b>Воля короны.</b> Король приказывает: «На колени!» — присядьте, «Ни шагу!» — отпустите клавиши, «Прочь!» — отбегите на 9 блоков. Ослушался — минус 40% здоровья; послушались все — король уязвим.</li><li><b>Указ.</b> Тянет к ногам всех на виду — спасают расстояние и колонны.</li><li><b>Бросок топора.</b> Топор летит по золотой дорожке и возвращается — сойдите с неё.</li><li><b>Поступь.</b> По полу бегут золотые волны — перепрыгивайте.</li><li><b>Акт II. Золотой бастион.</b> Жаровни гаснут. Король на троне под щитом, который считает удары, — бейте часто. С ворот идёт подмога, с трона летят копья.</li><li><b>Акт III. Проклятие короны.</b> Ярость. <b>Проклятие</b> жжёт края зала — бегите в середину. <b>Казнь</b>: прыгает на самого слабого. В центр зала падает <b>люстра-корона</b> и горит огненным кольцом до конца боя.</li><li><b>Рог.</b> В третьем акте весь замок бежит в тронный зал. Когда король падает, его народ теряет волю.</li><li><b>Дань.</b> Подданные в зале лечат короля — бейте сначала их.</li></ul>', 2))
            ]),
            createBaseVNode("div", _hoisted_82, [
              createVNode(_sfc_main$a, {
                name: "Хронарх",
                colour: "yellow"
              }),
              _cache[84] || (_cache[84] = createStaticVNode('<div class="boss-stats"><span class="pill">1200 здоровья</span><span class="pill">броня 12</span><span class="pill">стрела каждые 0,5 с</span><span class="pill">бродяга с часами вместо головы</span><span class="pill">Зал маятника</span></div>', 1)),
              createBaseVNode("ul", _hoisted_83, [
                _cache[83] || (_cache[83] = createStaticVNode("<li><b>Путь.</b> Верх часовой башни. Люк над лестницей откроется, только когда Адская сущность взята.</li><li><b>Застывшее время.</b> На полу открываются три поля: в них вы медленны и не можете прыгать — обходите их.</li><li><b>Стрелки.</b> Две стрелки часов обходят его кругом — перепрыгивайте, но не из поля.</li><li><b>Бой часов.</b> Двенадцать часов на полу бьют по очереди по кругу.</li><li><b>Петля.</b> Маятник опускается к полу: ударьте по нему трижды за 5 секунд — и Хронарх уязвим. Не успели — он вернёт себе потерянное здоровье.</li><li><b>Фаза 2 · Так (60%).</b> <b>Перемотка</b> возвращает всех на золотые метки. <b>Обратный отсчёт</b>: помеченным — под маятник за 8 секунд.</li><li><b>Вчерашний ты.</b> За каждым идёт его тень — тем же путём, отстав на 5 секунд. Не стойте и не возвращайтесь своей дорогой.</li><li><b>Фаза 3 · Полночь (25%).</b> Время стоит для всех, кроме одного: Хронарх нападает только на него и не трогает застывших. Он уязвим — бейте его; удары застывших его не ранят, а сбежать из полночи жемчугом или Шестернёй нельзя.</li>", 8)),
                createBaseVNode("li", _hoisted_84, [
                  _cache[79] || (_cache[79] = createBaseVNode("b", null, "Добыча.", -1)),
                  _cache[80] || (_cache[80] = createTextVNode()),
                  createBaseVNode("img", {
                    src: unref(data).icons.royal_clock,
                    alt: ""
                  }, null, 8, _hoisted_85),
                  _cache[81] || (_cache[81] = createTextVNode("Королевские часы и ", -1)),
                  createBaseVNode("img", {
                    src: unref(data).icons.rewind_gear,
                    alt: ""
                  }, null, 8, _hoisted_86),
                  _cache[82] || (_cache[82] = createTextVNode("Шестерня вспять.", -1))
                ])
              ])
            ])
          ])
        ]),
        createBaseVNode("article", _hoisted_87, [
          createBaseVNode("figure", _hoisted_88, [
            createBaseVNode("div", _hoisted_89, [
              (openBlock(), createElementBlock(Fragment, null, renderList(["green", "blue", "orange", "purple", "red", "gray"], (c) => {
                return createBaseVNode("img", {
                  key: c,
                  src: unref(data).icons["wanderer_cube_" + c],
                  alt: c
                }, null, 8, _hoisted_90);
              }), 64))
            ]),
            _cache[85] || (_cache[85] = createBaseVNode("figcaption", null, "Цвет Тессеракта подсказывает, что он сделает", -1))
          ]),
          createBaseVNode("div", _hoisted_91, [
            createBaseVNode("div", _hoisted_92, [
              _cache[91] || (_cache[91] = createBaseVNode("div", { class: "sanctum-title" }, [
                createBaseVNode("h3", null, "Тессеракт"),
                createBaseVNode("span", { class: "pill" }, "любая кровь")
              ], -1)),
              createBaseVNode("dl", _hoisted_93, [
                createBaseVNode("div", null, [
                  _cache[89] || (_cache[89] = createBaseVNode("dt", null, "Крафт", -1)),
                  createBaseVNode("dd", _hoisted_94, [
                    _cache[86] || (_cache[86] = createTextVNode("верстак: ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.terra_essence,
                      alt: ""
                    }, null, 8, _hoisted_95),
                    _cache[87] || (_cache[87] = createTextVNode("Терра-сущность, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.hell_essence,
                      alt: ""
                    }, null, 8, _hoisted_96),
                    _cache[88] || (_cache[88] = createTextVNode("Адская сущность, звезда Незера и плачущий обсидиан", -1))
                  ])
                ]),
                _cache[90] || (_cache[90] = createStaticVNode("<div><dt>Как работает</dt><dd>правый клик; что он сделает, видно по цвету</dd></div><div><dt>Красный</dt><dd>вы стоите в чужом куполе — Сделке с дьяволом или Сборочном куполе — либо рядом с тем, кто вытянул чужую Луну: тессеракт развеивает это</dd></div><div><dt>Зелёный</dt><dd>здоровье не полное: лечит вас и своих рядом</dd></div><div><dt>Голубой, оранжевый, фиолетовый</dt><dd>полное здоровье (цвет — мир, где вы стоите): раскрывается карта граней — точка появления, ваша кровать и святилища. Наведите на точку — увидите координаты. Перезарядка начинается только после выбора: закрыли окно — тессеракт не остыл</dd></div><div><dt>Перенос</dt><dd>забирает всех живых рядом, кроме боссов и осколков Падшего нимба; из арены испытания и из Забытого мира не уводит. Если перенос сорвался, тессеракт не тратится</dd></div>", 5))
              ])
            ])
          ])
        ]),
        _cache[151] || (_cache[151] = createBaseVNode("div", { class: "prose small" }, [
          createBaseVNode("p", null, [
            createBaseVNode("b", null, "Королевские часы"),
            createTextVNode(" работают как тотем бессмертия и, спасая от смерти, ненадолго останавливают время вокруг. "),
            createBaseVNode("b", null, "Шестерня вспять"),
            createTextVNode(" возвращает туда, где вы стояли 5 секунд назад, со здоровьем, какое было тогда; перезарядка 3 минуты.")
          ])
        ], -1)),
        createBaseVNode("article", _hoisted_97, [
          createBaseVNode("figure", _hoisted_98, [
            createBaseVNode("img", {
              src: unref(data).icons.terra_essence,
              alt: "Терра-сущность"
            }, null, 8, _hoisted_99),
            _cache[92] || (_cache[92] = createBaseVNode("figcaption", null, "Терра-сущность", -1))
          ]),
          createBaseVNode("div", _hoisted_100, [
            createBaseVNode("div", _hoisted_101, [
              _cache[105] || (_cache[105] = createBaseVNode("div", { class: "sanctum-title" }, [
                createBaseVNode("h3", null, "Терра-подземелье"),
                createBaseVNode("span", { class: "pill" }, "под землёй")
              ], -1)),
              createBaseVNode("dl", _hoisted_102, [
                createBaseVNode("div", null, [
                  _cache[94] || (_cache[94] = createBaseVNode("dt", null, "Как найти", -1)),
                  createBaseVNode("dd", _hoisted_103, [
                    createBaseVNode("img", {
                      src: unref(data).icons.terra_compass,
                      alt: ""
                    }, null, 8, _hoisted_104),
                    _cache[93] || (_cache[93] = createTextVNode("Терра-компас; копайте к шахте, на которую он указывает", -1))
                  ])
                ]),
                _cache[103] || (_cache[103] = createStaticVNode("<div><dt>Где</dt><dd>верхний мир, глубоко под землёй; одно на сервер</dd></div><div><dt>Исчезает</dt><dd>когда все игроки его покинули; вернётся через 7 игровых суток в другом месте</dd></div><div><dt>Загадки</dt><dd>рычаги, кнопки и ловушки; дальний зал открывается загадками</dd></div><div><dt>Библиотека</dt><dd>лабиринт стеллажей; присмотритесь к рычагам под сводом</dd></div><div><dt>Разбойники</dt><dd>выходят с постов в залах, когда вы подходите</dd></div><div><dt>Всадники апокалипсиса</dt><dd>Война и Смерть в зале свечей; пока жив хоть один, голем спит</dd></div><div><dt>Терра-сущность в зале</dt><dd>появляется, когда голем пал; забрать — подойти к ней</dd></div><div><dt>Пробуждение</dt><dd>когда голем пал и кто-то выходит из лабиринта в библиотеку (взята сущность или нет), из мха лезут болотники — 70 за всё время: 20 в зале голема и 50 в остальных комнатах</dd></div>", 8)),
                createBaseVNode("div", null, [
                  _cache[97] || (_cache[97] = createBaseVNode("dt", null, "Путь в Забытый мир", -1)),
                  createBaseVNode("dd", _hoisted_105, [
                    _cache[95] || (_cache[95] = createTextVNode("голем пал и сущность взята — поверните в его зале ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.forgotten_key_moss,
                      alt: ""
                    }, null, 8, _hoisted_106),
                    _cache[96] || (_cache[96] = createTextVNode("ключ Забытого мира (ПКМ): за сущностью ляжет платформа для всех", -1))
                  ])
                ]),
                _cache[104] || (_cache[104] = createBaseVNode("div", null, [
                  createBaseVNode("dt", null, "Терра-сущность"),
                  createBaseVNode("dd", null, "в инвентаре отравляет носителя, кроме Терра крови")
                ], -1)),
                createBaseVNode("div", null, [
                  _cache[102] || (_cache[102] = createBaseVNode("dt", null, "Бочки", -1)),
                  createBaseVNode("dd", _hoisted_107, [
                    _cache[98] || (_cache[98] = createTextVNode("в одной из них — ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.ancient,
                      alt: ""
                    }, null, 8, _hoisted_108),
                    _cache[99] || (_cache[99] = createTextVNode("Шёпот Древнего Леса; в остальных осколки, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.terra_ingot,
                      alt: ""
                    }, null, 8, _hoisted_109),
                    _cache[100] || (_cache[100] = createTextVNode("терра-слитки, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.demon_soul,
                      alt: ""
                    }, null, 8, _hoisted_110),
                    _cache[101] || (_cache[101] = createTextVNode("Душа демона и припасы", -1))
                  ])
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_111, [
              createBaseVNode("div", _hoisted_112, [
                createVNode(_sfc_main$a, {
                  name: "Джунглевый голем",
                  colour: "green"
                }),
                _cache[106] || (_cache[106] = createStaticVNode('<div class="boss-stats"><span class="pill">900 здоровья</span><span class="pill">7 блоков ростом</span><span class="pill">большой зал</span></div><ul class="attacks"><li><b>Сотрясение.</b> Выйдите из зелёного круга или подпрыгните.</li><li><b>Валун.</b> Уйдите со светящегося диска. Упавший камень остаётся лежать, и за ним Плеть не достанет — до следующего Сотрясения: оно рвёт все камни на осколки.</li><li><b>Плеть.</b> Сойдите с линии лоз или встаньте за валун. Захлестнёт колонну — рубите колонну: камень рухнет голему на голову, и 4 секунды он открыт.</li><li><b>Мох-панцирь (60%).</b> Щит из мха считает удары, а не урон. Когда голем заносит кулаки, его спина открыта: удар сзади снимает сразу три удара щита.</li><li><b>Ярость (30%).</b> Быстрее, оставляет ядовитые споры, валун раскалывается на три осколка.</li><li><b>Награда.</b> Терра-слитки и Терра-сущность.</li></ul>', 2))
              ]),
              _cache[107] || (_cache[107] = createStaticVNode('<div class="boss"><div class="boss-name">Шёпот Древнего Леса</div><div class="boss-stats"><span class="pill">лук Терра крови, вторая форма</span></div><ul class="attacks"><li><b>Ядовитый шип.</b> Любая стрела из лука отравляет.</li><li><b>Сплетение корней.</b> 5 секунд натяжения — зелёный луч связывает врагов: урон по одному получают все.</li><li><b>Где взять.</b> В бочке Терра-подземелья.</li></ul></div>', 1))
            ])
          ])
        ]),
        _cache[152] || (_cache[152] = createBaseVNode("div", { class: "prose small" }, [
          createBaseVNode("p", null, "Каждый, кто бился со стражем, получает свою долю добычи. Пали все бойцы — страж уходит.")
        ], -1)),
        createBaseVNode("article", _hoisted_113, [
          createBaseVNode("figure", _hoisted_114, [
            createBaseVNode("img", {
              src: unref(data).icons.forgotten_key,
              alt: "Ключ Забытого мира"
            }, null, 8, _hoisted_115),
            _cache[108] || (_cache[108] = createBaseVNode("figcaption", null, "Ключ Забытого мира", -1))
          ]),
          createBaseVNode("div", _hoisted_116, [
            createBaseVNode("div", _hoisted_117, [
              _cache[147] || (_cache[147] = createBaseVNode("div", { class: "sanctum-title" }, [
                createBaseVNode("h3", null, "Забытый мир"),
                createBaseVNode("span", { class: "pill" }, "отдельный мир")
              ], -1)),
              createBaseVNode("dl", _hoisted_118, [
                createBaseVNode("div", null, [
                  _cache[112] || (_cache[112] = createBaseVNode("dt", null, "Ключи", -1)),
                  createBaseVNode("dd", _hoisted_119, [
                    createBaseVNode("img", {
                      src: unref(data).icons.forgotten_key_moss,
                      alt: ""
                    }, null, 8, _hoisted_120),
                    _cache[109] || (_cache[109] = createTextVNode("Только Терра кровь. Джунглевый — с 3-й формы: 8 терра-слитков и по 16 осколков души, небесных и реликтовых; внизу Истинный Джунглевый голем. ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.forgotten_key,
                      alt: ""
                    }, null, 8, _hoisted_121),
                    _cache[110] || (_cache[110] = createTextVNode("Целестиальный — с 4-й формы: 16 терра-слитков, по 64 осколка каждого вида и ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.jungle_heart,
                      alt: ""
                    }, null, 8, _hoisted_122),
                    _cache[111] || (_cache[111] = createTextVNode("Сердце джунглей; внизу Целестиал. Оба куются у алтаря Храма джунглей", -1))
                  ])
                ]),
                _cache[145] || (_cache[145] = createStaticVNode("<div><dt>Вход</dt><dd>в Терра-подземелье: когда Джунглевый голем пал и Терра-сущность взята, ключ поворачивают в его зале (ПКМ, ключ тратится) — за Терра-сущностью ложится платформа, её видят все; отсчёт 10 секунд, в мир уходят все, кто на ней стоит</dd></div><div><dt>Отряд</dt><dd>чем больше игроков, тем больше мобов в комнатах, тем они крепче, быстрее и сильнее; боссы — +40% здоровья и +10% урона за каждого игрока сверх первого</dd></div><div><dt>Как в данжах Skyblock</dt><dd>комнаты со звёздными ✯ мобами; классов, тайников и ключей нет — проход из комнаты открывается сам, как только пал её последний ✯-моб</dd></div><div><dt>Мобы</dt><dd>бьют сильнее и бегают быстрее обычных, но здоровья у них немного, а их железо и алмаз — бутафория: броня не держит удар. Мобы не превращаются (зомби в воде не станет утопленником)</dd></div><div><dt>Без полёта</dt><dd>весь путь и все хранители проходятся с двойным прыжком; на высокие уступы ведут колонны лиан, а маленькая библиотека перед красной дверью расчищена — к Наблюдателю идут напрямую</dd></div><div><dt>Карта</dt><dd>в 9-м слоте: запертые, открытые и зачищенные комнаты, двери и отряд</dd></div><div><dt>Головоломка</dt><dd>единственный секрет — «Три чудака» в Лестничном зале: правду говорит только один, откройте его сундук и заберите награду. Ошибка — награды нет, без урона и штрафа</dd></div><div><dt>Кровавая комната</dt><dd>в Библиотеке парит Наблюдатель — огромный налитый кровью глаз — и призывает кровавые копии боссов мира, у каждой свой удар; чем быстрее они падают, тем быстрее выходят новые. Красный круг под ногами — взгляд Наблюдателя: уйдите из него. Когда все пали — открывается путь вниз</dd></div><div><dt>Смерть</dt><dd>вы становитесь призраком, а на месте гибели остаётся ваша душа: союзник, простоявший у неё 3 секунды, поднимает вас; иначе вы встаёте сами через 30 секунд. Вещи не теряются</dd></div><div><dt>Погиб весь отряд</dt><dd>один раз за проход — «второе дыхание»: все встают у входа. Во второй раз забег провален; каждый возвращается к своей точке возрождения со всеми вещами</dd></div><div><dt>Выход с сервера</dt><dd>как смерть: вышедший — призрак отряда; зашёл, пока забег идёт, — снова в данже призраком, и его можно оживить; после победы над боссом возвращается живым</dd></div><div><dt>Оценка</dt><dd>только смерти и скорость: 100 очков минус 15 за каждую смерть и 200 за скорость, если босс пал за 15 минут (дальше −15 в минуту). S+ от 300, S от 270, A от 230, B от 160, C от 100; от оценки зависят наградные сундуки</dd></div>", 12)),
                createBaseVNode("div", null, [
                  _cache[119] || (_cache[119] = createBaseVNode("dt", null, "Награда", -1)),
                  createBaseVNode("dd", _hoisted_123, [
                    _cache[113] || (_cache[113] = createTextVNode("не меньше трёх сундуков: деревянный бесплатно и один платный на выбор за осколки своей крови (небесная и ночная — ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.celestial_shard,
                      alt: ""
                    }, null, 8, _hoisted_124),
                    _cache[114] || (_cache[114] = createTextVNode("небесные, пепельная — ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.soul_shard,
                      alt: ""
                    }, null, 8, _hoisted_125),
                    _cache[115] || (_cache[115] = createTextVNode("осколки души, остальные — ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.jungle_shard,
                      alt: ""
                    }, null, 8, _hoisted_126),
                    _cache[116] || (_cache[116] = createTextVNode("реликтовые), в любом порядке. Внутри осколки всех видов, терра-слитки и призы ", -1)),
                    _cache[117] || (_cache[117] = createBaseVNode("b", null, "своей крови", -1)),
                    _cache[118] || (_cache[118] = createTextVNode(" из пула босса, без ограничения числа — чем выше форма, с которой предмет отвечает, тем реже", -1))
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[131] || (_cache[131] = createBaseVNode("dt", null, "Сундуки голема", -1)),
                  createBaseVNode("dd", _hoisted_127, [
                    createBaseVNode("img", {
                      src: unref(data).icons.bouquet_of_lies,
                      alt: ""
                    }, null, 8, _hoisted_128),
                    _cache[120] || (_cache[120] = createTextVNode("Букет лжи, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.sower,
                      alt: ""
                    }, null, 8, _hoisted_129),
                    _cache[121] || (_cache[121] = createTextVNode("Сеятель, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.solstice,
                      alt: ""
                    }, null, 8, _hoisted_130),
                    _cache[122] || (_cache[122] = createTextVNode("Солнцестояние, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.hyperion,
                      alt: ""
                    }, null, 8, _hoisted_131),
                    _cache[123] || (_cache[123] = createTextVNode("Hyperion, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.demon_slayer,
                      alt: ""
                    }, null, 8, _hoisted_132),
                    _cache[124] || (_cache[124] = createTextVNode("Убийца демонов, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.cutter,
                      alt: ""
                    }, null, 8, _hoisted_133),
                    _cache[125] || (_cache[125] = createTextVNode("Резак, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.twilight_axe,
                      alt: ""
                    }, null, 8, _hoisted_134),
                    _cache[126] || (_cache[126] = createTextVNode("Сумрачная секира, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.terra_helmet,
                      alt: ""
                    }, null, 8, _hoisted_135),
                    _cache[127] || (_cache[127] = createTextVNode("Терра-доспех (чаще обычного); пепельной крови ещё ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.arachnid,
                      alt: ""
                    }, null, 8, _hoisted_136),
                    _cache[128] || (_cache[128] = createTextVNode("Арахнид, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.demon_soul,
                      alt: ""
                    }, null, 8, _hoisted_137),
                    _cache[129] || (_cache[129] = createTextVNode("Душа демона и ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.crimson,
                      alt: ""
                    }, null, 8, _hoisted_138),
                    _cache[130] || (_cache[130] = createTextVNode("Кримсон", -1))
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[144] || (_cache[144] = createBaseVNode("dt", null, "Сундуки Целестиала", -1)),
                  createBaseVNode("dd", _hoisted_139, [
                    createBaseVNode("img", {
                      src: unref(data).icons.bouquet_of_lies,
                      alt: ""
                    }, null, 8, _hoisted_140),
                    _cache[132] || (_cache[132] = createTextVNode("Букет лжи, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.sower,
                      alt: ""
                    }, null, 8, _hoisted_141),
                    _cache[133] || (_cache[133] = createTextVNode("Сеятель, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.berserker_axe,
                      alt: ""
                    }, null, 8, _hoisted_142),
                    _cache[134] || (_cache[134] = createTextVNode("Секира берсерка, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.golden_phoenix,
                      alt: ""
                    }, null, 8, _hoisted_143),
                    _cache[135] || (_cache[135] = createTextVNode("Золотой феникс, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.soul_collector,
                      alt: ""
                    }, null, 8, _hoisted_144),
                    _cache[136] || (_cache[136] = createTextVNode("Сборщик душ, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.crimson,
                      alt: ""
                    }, null, 8, _hoisted_145),
                    _cache[137] || (_cache[137] = createTextVNode("Кримсон, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.phantom_guard,
                      alt: ""
                    }, null, 8, _hoisted_146),
                    _cache[138] || (_cache[138] = createTextVNode("Призрачный страж, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.night_fury,
                      alt: ""
                    }, null, 8, _hoisted_147),
                    _cache[139] || (_cache[139] = createTextVNode("Ночная фурия, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.celestial,
                      alt: ""
                    }, null, 8, _hoisted_148),
                    _cache[140] || (_cache[140] = createTextVNode("Целестиал, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.architect,
                      alt: ""
                    }, null, 8, _hoisted_149),
                    _cache[141] || (_cache[141] = createTextVNode("Архитектор, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.celestial_helmet,
                      alt: ""
                    }, null, 8, _hoisted_150),
                    _cache[142] || (_cache[142] = createTextVNode("Целестиальный доспех (чаще обычного), карты таро, ", -1)),
                    createBaseVNode("img", {
                      src: unref(data).icons.terra_magnet,
                      alt: ""
                    }, null, 8, _hoisted_151),
                    _cache[143] || (_cache[143] = createTextVNode("Терра-магнит (чаще обычного)", -1))
                  ])
                ]),
                _cache[146] || (_cache[146] = createBaseVNode("div", null, [
                  createBaseVNode("dt", null, "Формы Терра крови"),
                  createBaseVNode("dd", null, "проход с Джунглевым ключом на оценку S или S+ поднимает Терра кровь с третьей формы до четвёртой, с Целестиальным — с четвёртой до пятой; ниже S форма не растёт")
                ], -1))
              ])
            ]),
            createBaseVNode("div", _hoisted_152, [
              createBaseVNode("div", _hoisted_153, [
                createVNode(_sfc_main$a, {
                  name: "Истинный Джунглевый голем",
                  colour: "green"
                }),
                _cache[148] || (_cache[148] = createStaticVNode('<div class="boss-stats"><span class="pill">2400 здоровья</span><span class="pill">≈11–13 блоков ростом</span><span class="pill">за Джунглевым ключом</span></div><ul class="attacks"><li><b>Двойное сотрясение.</b> Два зелёных круга один за другим: уйдите из обоих или будьте в воздухе.</li><li><b>Камнепад.</b> Валун в каждого из трёх бойцов, каждый раскалывается на три.</li><li><b>Плети.</b> Лозы к трём бойцам тянут к голему — сойдите с линии.</li><li><b>Терновое кольцо.</b> Три кольца шипов по полу — перепрыгните каждое.</li><li><b>Корневая темница.</b> Круг под вами: не ушли — три секунды в корнях.</li><li><b>Споровый ливень.</b> Споровые круги: яд и замедление.</li><li><b>Каменный сад (до 66%).</b> Голем спит под мхом и неуязвим. Разбейте его замшелых стражей — статуи просыпаются по нескольку, и каждая павшая откалывает кусок его полосы.</li><li><b>Три исполина (66–33%).</b> По одному встают Камнемёт, Лозохлёст и Тернодел — у каждого один приём голема. Кто следующий, решаете вы: встаньте в круг с его головой.</li><li><b>Память исполинов (с 33%).</b> Раз в 40 секунд призрак павшего бьёт своим приёмом вместе с големом. Последний павший возвращается первым — самого неприятного вызывайте первым.</li><li><b>Истинная форма (с 33%).</b> Голем просыпается, растёт и бьёт всеми приёмами сразу. На нём мох-панцирь — щит из ударов; удар в спину во время сотрясения снимает три. Четыре цветка под люстрами лечат его — затопчите их.</li></ul>', 2))
              ]),
              createBaseVNode("div", _hoisted_154, [
                createVNode(_sfc_main$a, {
                  name: "Целестиал",
                  colour: "yellow"
                }),
                _cache[149] || (_cache[149] = createStaticVNode('<div class="boss-stats"><span class="pill">1100 здоровья</span><span class="pill">≈19 блоков ростом</span><span class="pill">пещера под библиотекой</span></div><ul class="attacks"><li><b>Звёздные нити.</b> Сойдите с красных линий, пока они не вспыхнули.</li><li><b>Небесная паутина.</b> Уйдите из фиолетового круга: внутри сильное замедление.</li><li><b>Взмах крыльев.</b> Волна по полу — перепрыгните её.</li><li><b>Свет и тень.</b> Половина пещеры сияет, половина темна; раз в 12 секунд они меняются. Вы — или света, или тени: с чужой половины ваши удары вдвое слабее.</li><li><b>Небесный разрез.</b> Красный конус перед ним; после разреза он открыт. Фиолетовый конус — обман: настоящий придёт через секунду туда, куда вы отбежали.</li><li><b>Отражения (65–35%).</b> Он замирает за щитом и выходит из себя цветными отражениями. Настоящее — того же цвета, что его сияние: бейте только его. Ложное взрывается от удара. Каждые 10 секунд они меняются местами и цветами. Сверху падают звёзды — уходите из золотых кругов.</li><li><b>Затмение (35%).</b> Он за щитом: зажгите четыре фиолетовых круга под люстрами, стоя в каждом, — щит падает, урон по нему двойной. Пока круги не зажжены, каждые 3 секунды прилетает вредина.</li><li><b>Ближний бой.</b> Его обычные удары слабее, а способности бьют больно — уворачивайтесь.</li></ul>', 2))
              ])
            ])
          ])
        ]),
        _cache[153] || (_cache[153] = createStaticVNode('<h3>Манекены</h3><p>У алтаря каждого святилища, в Тёмном храме и в Древней фабрике стоит соломенный манекен. Бейте его чем угодно: рядом каждый видит свои цифры — урон в секунду за серию, последний удар и до четырёх лучших клинков. Так проще всего понять, какой из них сильнее в ваших руках. Мастерства, душ и наград манекен не даёт.</p><h3>Платформа готовности</h3><div class="prose"><p>Перед испытанием, рейдом, призывом босса или боем с королём, Хронархом и големом там, где встанет босс, на полу появляется <b style="color:#4f9cff;">голубая платформа</b> 4 × 5 блоков. Встаньте на неё: в центре экрана пойдёт отсчёт от 5 до 1, платформа станет <b style="color:#4fe06a;">зелёной</b>. Встал ещё кто-то или кто-то сошёл — отсчёт начинается заново, а платформа на миг вспыхивает <b style="color:#ff3a3a;">красным</b>.</p><p>Бой, за который заплатили, ждёт создателя комнаты — без него отсчёт не начнётся («Ждём создателя комнаты...» над хотбаром). Все, кто стоял на платформе, — бойцы этого боя: кто сбежал из святилища или вышел с сервера, считается погибшим. Неначатая платформа исчезает через 5 минут и возвращает плату.</p><p>Все, кто стоял на платформе, — <b>союзники до конца боя</b>, даже из разных кланов: удары друг друга не проходят, способности друг друга не задевают. Союз распадается сам, когда босс пал или ушёл. Так же союзны отряд Забытого мира и подсудимые Небесного Трибунала.</p></div><h3>Как читать бой</h3><div class="prose"><p>У всех боссов один язык знаков на полу: <b style="color:#ff4d5e;">красный</b> — уйдите, <b style="color:#ffc24a;">жёлтый</b> — прыгайте или двигайтесь, <b style="color:#b77bff;">фиолетовый</b> — встаньте внутрь, <b style="color:#4fe08a;">зелёный</b> — укрытие, <b style="color:#5fd3ff;">голубой</b> — бейте, босс уязвим. Перед каждым ударом звучит сигнал, а над хотбаром видно, что летит и через сколько.</p><p>Между фазами босс две секунды неуязвим, меняет название и цвет полосы и отбрасывает всех рядом. В последней фазе знаки короче. Щит, считающий удары, — белая полоса над здоровьем.</p><p><b>Доспех не заменяет ног.</b> Часть урона каждого приёма проходит сквозь любую броню: у стражей святилищ — 20%, у короля, Хронарха, Джунглевого голема и Перцептрона — 35%, у Пустотного Серафима, Истинного голема, Целестиала и последнего босса Угасания — половина. Щит держит всё.</p><p><b>Чем больше бойцов, тем крепче босс:</b> +40% здоровья за каждого сверх первого (не больше +200%) и +10% урона (не больше +30%). Издалека его не расстрелять: кто 8 секунд держится дальше 14 блоков, к тому босс приходит сам. Больше двух меток разом на одном бойце не бывает. Погибшему в чате пишут, чем его убили и что с этим делать.</p></div><h3>Награды за чистый бой</h3><div class="tbl"><table><thead><tr><th>Условие</th><th>Награда</th></tr></thead><tbody><tr><th scope="row">Шанс на реликвию</th><td>каждому бойцу 15%; если в бою никто из игроков не погиб — 30%. Реликвия — святилища босса; у Хронарха — Шестерня вспять. Стража испытания и Перцептрона рейда шанс считают по уровню: 15% / 25% / 30%, без смертей вдвое</td></tr><tr><th scope="row">Реликвия не выпала</th><td>к следующей попытке +10%, пятая подряд — наверняка; счётчик виден у алтаря</td></tr><tr><th scope="row">Ни разу не задет красным знаком</th><td>+25% осколков босса</td></tr><tr><th scope="row">Победа в одиночку</th><td>босс вычеркнут из «Списка смертников» (страж испытания — с третьего уровня)</td></tr></tbody></table></div><div class="prose small"><p><b>Список смертников</b> — каждого босса нужно победить в одиночку: Горнило, Серафим Падшего Рассвета, Древний страж джунглей, Пустотный Серафим, Перцептрон, Джунглевый голем, Проклятый король, Хронарх, Целестиал и ещё один. Весь список — достижение и по реликвии кузни, Небесного храма и Храма джунглей.</p><p>После победы в чате — итог боя: время, чистые фазы и шанс на реликвию.</p></div>', 9))
      ]);
    };
  }
};
const _hoisted_1$7 = { id: "raids" };
const _hoisted_2$7 = { class: "stack" };
const _hoisted_3$6 = { class: "panel" };
const _hoisted_4$6 = {
  class: "waves",
  "aria-label": "Пять волн: четыре волны стражи, в пятой — страж святилища"
};
const _hoisted_5$6 = { class: "wave-n" };
const _hoisted_6$6 = { class: "wave-t" };
const _hoisted_7$6 = {
  key: 0,
  class: "energy",
  "aria-hidden": "true"
};
const _hoisted_8$6 = { class: "tiers" };
const _hoisted_9$6 = {
  class: "tier-n",
  "aria-hidden": "true"
};
const _hoisted_10$6 = { class: "kv" };
const _hoisted_11$6 = {
  class: "panel",
  id: "fourth"
};
const _hoisted_12$5 = { class: "fourths" };
const _hoisted_13$3 = { class: "fourth-relic" };
const _hoisted_14$2 = ["src"];
const _hoisted_15$2 = { class: "fourth-blood" };
const _hoisted_16$2 = { class: "small" };
const _hoisted_17$2 = { class: "fourth-where" };
const _sfc_main$7 = {
  __name: "TrialsSection",
  setup(__props) {
    const TIERS = [
      { n: "I", price: "даром, раз в 10 минут на игрока", gives: "у всех бойцов этой крови и у начавшего первая форма → вторая; каждому — шанс 15% на реликвию святилища", shards: 1 },
      { n: "II", price: "8 осколков святилища", gives: "каждому бойцу и начавшему — шанс 25% на реликвию святилища, даже если он погиб", shards: 2 },
      { n: "III", price: "16 осколков святилища", gives: "шанс 30% на реликвию каждому бойцу и начавшему; у бойцов этой крови и у начавшего вторая форма → третья; в кузне и Храме джунглей начавший сперва улучшает алтарь сущностью (Адской / Терра)", shards: 3 }
    ];
    const blood = Object.fromEntries(data.blood.map((b) => [b.id, b]));
    const FOURTH = [
      { blood: "ember", what: "Король пиглинов", from: "победить его — форму получают все пепельные третьей формы, кто в замке", where: "тронный зал Проклятого замка", icon: "demon_soul" },
      { blood: "sky", what: "Архонт Зенита", from: "сразить иссушителя → ночью взлететь с вершины Небесного храма и потратить весь полёт → найти упавшее перо → днём сжечь его в храме → выстоять испытание; победа в полную силу — пятая, Кулак Трибунала и звание Хранителя Неба", where: "Небесный храм, арена Небесного Трибунала", icon: "sun_heart" },
      { blood: "steel", what: "Забытый мир на S", from: "Джунглевый ключ, Истинный Джунглевый голем — оценка S или S+; Целестиал на S — пятую", where: "Забытый мир", icon: "forgotten_key_moss" },
      { blood: "night", what: "Первый сон Морфея", from: "ночь полнолуния и Сердце хранителя в инвентаре; в конце сна — Пустотный Серафим. Пятая — второй сон, в Угасание с седьмых суток", where: "сон", icon: "night_seal" },
      { blood: "techno", what: "«Светофор»", from: "победа в симуляции: открыть — Душа иссушителя, попытка — Био-плата", where: "терминал фабрики: «Технокровь» → «Симуляции»", icon: "wither_soul" }
    ];
    const icon = (id) => {
      var _a;
      return ((_a = item(id)) == null ? void 0 : _a.icon) || data.icons[id];
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$7, [
        createVNode(_sfc_main$j, {
          title: "Испытания",
          icon: "harbinger_core"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", { class: "lead" }, [
              createTextVNode("Стража святилища вызывают "),
              createBaseVNode("b", null, "испытанием"),
              createTextVNode(" у алтаря.")
            ], -1)
          ])]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_2$7, [
          createBaseVNode("div", _hoisted_3$6, [
            _cache[4] || (_cache[4] = createBaseVNode("h3", null, "Испытание святилища", -1)),
            _cache[5] || (_cache[5] = createBaseVNode("p", { class: "small" }, "Пять волн в арене, в пятой — страж святилища. Уровень и награду определяет тот, кто начал. Покинуть арену до конца боя нельзя. Если за всё испытание никто из игроков не погиб, шанс на реликвию вдвое выше.", -1)),
            createBaseVNode("div", _hoisted_4$6, [
              (openBlock(), createElementBlock(Fragment, null, renderList(5, (w) => {
                return openBlock(), createElementBlock(Fragment, { key: w }, [
                  createBaseVNode("div", {
                    class: normalizeClass(["wave", { boss: w === 5 }])
                  }, [
                    createBaseVNode("span", _hoisted_5$6, toDisplayString(w), 1),
                    createBaseVNode("span", _hoisted_6$6, toDisplayString(w === 5 ? "страж" : "волна"), 1)
                  ], 2),
                  w < 5 ? (openBlock(), createElementBlock("span", _hoisted_7$6)) : createCommentVNode("", true)
                ], 64);
              }), 64))
            ]),
            createBaseVNode("div", _hoisted_8$6, [
              (openBlock(), createElementBlock(Fragment, null, renderList(TIERS, (t) => {
                return createBaseVNode("article", {
                  key: t.n,
                  class: normalizeClass(["tier", `tier-${t.n.length}`])
                }, [
                  createBaseVNode("span", _hoisted_9$6, toDisplayString(t.n), 1),
                  createBaseVNode("h4", null, "Уровень " + toDisplayString(t.n.length), 1),
                  createBaseVNode("dl", _hoisted_10$6, [
                    createBaseVNode("div", null, [
                      _cache[1] || (_cache[1] = createBaseVNode("dt", null, "Цена", -1)),
                      createBaseVNode("dd", null, toDisplayString(t.price), 1)
                    ]),
                    createBaseVNode("div", null, [
                      _cache[2] || (_cache[2] = createBaseVNode("dt", null, "Даёт", -1)),
                      createBaseVNode("dd", null, toDisplayString(t.gives), 1)
                    ]),
                    createBaseVNode("div", null, [
                      _cache[3] || (_cache[3] = createBaseVNode("dt", null, "Со стражника", -1)),
                      createBaseVNode("dd", null, toDisplayString(t.shards) + " " + toDisplayString(t.shards === 1 ? "осколок — сразу в инвентарь" : "осколка"), 1)
                    ])
                  ])
                ], 2);
              }), 64))
            ]),
            _cache[6] || (_cache[6] = createBaseVNode("p", { class: "small muted" }, "Пройденное испытание открывает следующий уровень; начать можно любой открытый.", -1)),
            _cache[7] || (_cache[7] = createBaseVNode("p", { class: "small" }, "Страж пятой волны на 1-м уровне — с 40% здоровья и бьёт вполсилы, на 2-м — 60% и три четверти силы, на 3-м — 85% и в полную силу.", -1)),
            _cache[8] || (_cache[8] = createBaseVNode("p", { class: "small" }, [
              createBaseVNode("b", null, "Провал"),
              createTextVNode(" — 30 секунд в зале не было ни одного живого бойца: все погибли или ушли дальше 10 блоков от арены (прыжки, полёт и уступы не в счёт; пока зал пуст, идёт отсчёт), прошло 12 минут или страж ушёл; причина пишется под «Провал». Провал забирает у каждого половину осколков, добытых в этом испытании.")
            ], -1))
          ]),
          createBaseVNode("div", _hoisted_11$6, [
            _cache[9] || (_cache[9] = createBaseVNode("h3", null, "Четвёртая форма", -1)),
            _cache[10] || (_cache[10] = createBaseVNode("p", { class: "small" }, [
              createTextVNode("Четвёртую форму "),
              createBaseVNode("b", null, "приносят к алтарю своей крови"),
              createTextVNode("; Терра кровь добывает её в Забытом мире.")
            ], -1)),
            createBaseVNode("div", _hoisted_12$5, [
              (openBlock(), createElementBlock(Fragment, null, renderList(FOURTH, (f) => {
                return createBaseVNode("article", {
                  key: f.blood,
                  class: "fourth",
                  style: normalizeStyle({ "--b": unref(blood)[f.blood].colour })
                }, [
                  createBaseVNode("span", _hoisted_13$3, [
                    createBaseVNode("img", {
                      src: icon(f.icon),
                      alt: ""
                    }, null, 8, _hoisted_14$2)
                  ]),
                  createBaseVNode("div", null, [
                    createBaseVNode("p", _hoisted_15$2, toDisplayString(unref(blood)[f.blood].title), 1),
                    createBaseVNode("h4", null, toDisplayString(f.what), 1),
                    createBaseVNode("p", _hoisted_16$2, toDisplayString(f.from), 1),
                    createBaseVNode("p", _hoisted_17$2, toDisplayString(f.where), 1)
                  ])
                ], 4);
              }), 64))
            ]),
            _cache[11] || (_cache[11] = createBaseVNode("p", { class: "small" }, [
              createTextVNode("Обе сущности с "),
              createBaseVNode("b", null, "проклятием утраты"),
              createTextVNode(": погибли с ней — она пропала.")
            ], -1))
          ])
        ]),
        _cache[12] || (_cache[12] = createStaticVNode('<div class="panel"><h3>Рейды фабрики</h3><p class="small">Рейды проводят в Древней фабрике после падения Перцептрона: волны в реакторном зале, три уровня, как у испытаний.</p><div class="tbl"><table><thead><tr><th>Уровень</th><th>Цена</th><th>С каждого стражника</th><th>В конце всем в фабрике</th></tr></thead><tbody><tr><td>1</td><td>даром, раз в 10 минут</td><td>1 деталь</td><td>8–12 деталей, шанс 15% на ядро</td></tr><tr><td>2</td><td>8 деталей</td><td>2 детали</td><td>16–24 детали, шанс 25% на ядро</td></tr><tr><td>3</td><td>16 деталей</td><td>3 детали</td><td>28–36 деталей, шанс 30% на ядро</td></tr></tbody></table></div><p class="small">Без смертей за весь рейд шанс на ядро вдвое выше. Провал забирает половину деталей, добытых в рейде.</p></div>', 1))
      ]);
    };
  }
};
const _hoisted_1$6 = { id: "piglin-raid" };
const _hoisted_2$6 = { class: "stack" };
const _hoisted_3$5 = { class: "panel" };
const _hoisted_4$5 = { class: "tbl" };
const _hoisted_5$5 = { scope: "row" };
const _hoisted_6$5 = { class: "panel" };
const _hoisted_7$5 = {
  class: "waves",
  "aria-label": "Пять суток: четыре дня строятся врата, на пятый выходит войско"
};
const _hoisted_8$5 = { class: "wave-n" };
const _hoisted_9$5 = { class: "wave-t" };
const _hoisted_10$5 = {
  key: 0,
  class: "energy",
  "aria-hidden": "true"
};
const _hoisted_11$5 = { class: "panel" };
const _hoisted_12$4 = { class: "tbl" };
const _hoisted_13$2 = { scope: "row" };
const _hoisted_14$1 = { class: "panel" };
const _hoisted_15$1 = { class: "captains" };
const _hoisted_16$1 = { class: "small muted" };
const _hoisted_17$1 = { class: "kv" };
const _hoisted_18$1 = { class: "panel" };
const _hoisted_19$1 = { class: "raid-loot" };
const _hoisted_20$1 = {
  class: "raid-prize",
  href: "#w-soul_shard"
};
const _hoisted_21$1 = ["src"];
const _hoisted_22$1 = {
  class: "raid-prize",
  href: "#w-wither_soul"
};
const _hoisted_23$1 = ["src"];
const _hoisted_24$1 = {
  class: "raid-prize",
  href: "#w-fire_pouch"
};
const _hoisted_25$1 = ["src"];
const _hoisted_26$1 = { class: "raid-rare" };
const _hoisted_27$1 = {
  class: "raid-prize rare",
  href: "#w-crimson"
};
const _hoisted_28$1 = ["src"];
const _hoisted_29$1 = {
  class: "raid-prize rare",
  href: "#w-sky_harp"
};
const _hoisted_30$1 = ["src"];
const _hoisted_31$1 = {
  class: "raid-prize rare",
  href: "#w-sower"
};
const _hoisted_32$1 = ["src"];
const _hoisted_33$1 = { class: "tbl" };
const _sfc_main$6 = {
  __name: "PiglinRaidSection",
  setup(__props) {
    const icon = (id) => {
      var _a;
      return ((_a = item(id)) == null ? void 0 : _a.icon) || data.icons[id];
    };
    const DAYS = [
      { n: 1, t: "большие врата" },
      { n: 2, t: "врата сбоку" },
      { n: 3, t: "вторые сбоку" },
      { n: 4, t: "двое летающих" },
      { n: 5, t: "войско", army: true }
    ];
    const ARMY = [
      ["Центральные врата", "75: 55 мечников и 20 арбалетчиков", "по 5 пиглинов, следующая партия — сразу за предыдущей"],
      ["Боковые врата", "120 на двоих: 16 брутов, 30 всадников на хоглинах, 40 арбалетчиков, 34 мечника", "каждые врата первыми выпускают двух брутов"],
      ["Летающие врата", "по гасту в секунду, до десяти с каждых", "летят от врат к базе своим ходом — около 3 блоков в секунду, их можно встретить по дороге; держатся не ниже 15 блоков над землёй и у базы; стреляют в игрока, если он ближе базы, иначе — по постройкам базы; шар ломает блоки лишь в полутора блоках, обсидиан не берёт"],
      ["Иссушитель", "из центральных врат, когда все врата опустели", "его смерть — победа"]
    ];
    const CAPTAINS = [
      { name: "Палач короля", from: "центральные врата", stats: "210 ❤ · удар 12", look: "брут в незерите с золотой отделкой, незеритовый топор", tricks: [
        ["Плаха", "защитник рядом — на 1,2 с встаёт, вокруг красный круг 4,5 блока; затем топор по кругу: 13 урона, отброс, стены вокруг рушатся (кроме обсидиана); раз в 7 с"],
        ["Прыжок", "на защитника в 6–18 блоках: при приземлении 7 урона вокруг; раз в 6 с"],
        ["Казнь", "удары по игроку с меньше чем 25% здоровья — вдвое сильнее"],
        ["Ярость", "на половине здоровья — Скорость I и Сила I до конца боя"]
      ] },
      { name: "Знаменосец короля", from: "левые врата", stats: "150 ❤ · удар 8", look: "пиглин со знаменем короля на голове и золотым копьём", tricks: [
        ["Штандарт", "раз в 10 с: войско в 14 блоках на 8 с получает Силу, Скорость и Сопротивление"],
        ["Сбор", "на 60% здоровья: 5 бойцов его врат выходят из портала рядом с ним"],
        ["Знамя", "на половине здоровья ставит знамя короля: пока оно стоит, войско в 16 блоках регенерирует, а сам он получает 40% урона. Сломайте знамя"]
      ] },
      { name: "Огнежрец короля", from: "правые врата", stats: "130 ❤ · удар 6", look: "пиглин в тёмно-красной мантии с огненным жезлом, огнём не горит", tricks: [
        ["Огненные столпы", "под тремя ближайшими защитниками огненный круг, через 1,5 с — столп: 8 урона, поджог, подброс; раз в 8 с"],
        ["Залп", "три огненных заряда веером, раз в 3 с"],
        ["Шаг сквозь портал", "подошедшего ближе 3,5 блока встречает пустота: он уже в 8–12 блоках"],
        ["Кольцо пламени", "на половине здоровья: 8 с огонь в 5 блоках вокруг — 4 урона в секунду"]
      ] },
      { name: "Казначей короля", from: "центральные врата, рейд II и III", stats: "140 ❤ · удар 6", look: "пиглин в золоте; с добычей — сундук на голове", tricks: [
        ["Кража", "идёт к ближайшему сундуку базы и берёт до трёх горстей по 16: слитки, самоцветы, жемчуг, порох, еду, стрелы. Оружия и вещей с именем не трогает"],
        ["Бегство", "с добычей бежит к вратам. Догнали — вернёт вдвойне, добежал — добыча пропала"]
      ] },
      { name: "Осадный таран", from: "рейд II — один, рейд III — два", stats: "260 ❤ · удар 14", look: "раскалённая машина под крышей, с золотым билом", tricks: [
        ["Удар", "ползёт к базе и ломает всё в 2,6 блока перед собой"],
        ["Раскалённая броня", "клинок его почти не берёт: проходит четверть урона"],
        ["Остудить", "облейте водой или взорвите рядом: минус треть здоровья, 8 секунд он холодный, и удары по нему в полтора раза сильнее"]
      ] }
    ];
    const LEVELS = [
      ["I", "войско и три капитана", "5"],
      ["II", "ещё Казначей короля и Осадный таран", "8"],
      ["III", "как II, но капитаны выходят вместе, таранов два, а иссушитель закрыт щитом, пока жив хоть один капитан", "12"]
    ];
    const POUCH = [
      ["золотые слитки 4–12", "60%"],
      ["кварц 8–16", "30%"],
      ["обсидиан 2–6, огненные заряды 2–5, жемчуг Края 2–4", "по 25%"],
      ["плачущий обсидиан 2–6, чернит 8–16, золотые блоки 1–3, осколки души 2–5", "по 20%"],
      ["нить 4–9, кожа 2–6, спектральные стрелы 6–12", "по 15%"],
      ["незерский кирпич 4–12, золотые яблоки 1–2", "по 12%"],
      ["магмовый крем 2–4, алмазы 1–3", "по 10%"],
      ["зелье огнестойкости, древние обломки 1–2", "по 8%"],
      ["книга «Скорость души» I–III", "6%"],
      ["взрывное зелье огнестойкости, шаблон незеритового улучшения", "по 5%"],
      ["железные ботинки со «Скоростью души», шаблон отделки «Рыло»", "по 4%"],
      ["незеритовый слиток", "3%"],
      ["пластинка Pigstep, голова пиглина", "по 2%"],
      ["зачарованное золотое яблоко", "1%"]
    ];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$6, [
        createVNode(_sfc_main$j, {
          title: "Рейд пиглинов",
          icon: "demon_soul"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", { class: "lead" }, "Душа демона принадлежала Проклятому королю. Сожгите её в небе верхнего мира — и через минуту у вашей базы встанут его врата.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_2$6, [
          createBaseVNode("div", _hoisted_3$5, [
            _cache[2] || (_cache[2] = createStaticVNode('<h3>Вызов</h3><p class="small">Рейд вызывают сами: любой игрок бросает <a href="#w-demon_soul">Душу демона</a> правым кликом <b>в верхнем мире</b> (на крыше Незера она ведёт к Проклятому замку). Душа взлетает вертикально вверх и взрывается, а войско идёт на <b>базу клана бросившего</b>; игрок без клана отвечает один. Первые врата встают <b>через минуту</b>, дальше по одним в игровые сутки, штурм на пятый день. Проспанная ночь приближает его, на мирной сложности рейд ждёт.</p><p class="small"><b>Насколько большой рейд</b>, решает тот, кто бросает: <b>Shift+ПКМ</b> душой переключает уровень.</p>', 3)),
            createBaseVNode("div", _hoisted_4$5, [
              createBaseVNode("table", null, [
                _cache[1] || (_cache[1] = createBaseVNode("thead", null, [
                  createBaseVNode("tr", null, [
                    createBaseVNode("th", null, "Рейд"),
                    createBaseVNode("th", null, "Кто приходит"),
                    createBaseVNode("th", null, "Мешочков за победу")
                  ])
                ], -1)),
                createBaseVNode("tbody", null, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(LEVELS, (row) => {
                    return createBaseVNode("tr", {
                      key: row[0]
                    }, [
                      createBaseVNode("th", _hoisted_5$5, toDisplayString(row[0]), 1),
                      createBaseVNode("td", null, toDisplayString(row[1]), 1),
                      createBaseVNode("td", null, toDisplayString(row[2]), 1)
                    ]);
                  }), 64))
                ])
              ])
            ]),
            _cache[3] || (_cache[3] = createStaticVNode('<p class="small">Рейдов на клан <b>сколько угодно</b>. В мире — <b>не больше одного рейда сразу</b>: пока рейд вызван или идёт, брошенная душа не улетает и остаётся в руке. Не улетает она и тогда, когда базу не нашли — никого из клана нет дома.</p><p class="small">Пока душа лежит в инвентаре, на игрока бросаются все пиглины и зомбифицированные пиглины в 32 блоках — золотая броня не спасает. Избавились от души — они о вас забыли.</p><p class="small"><b>Без вас рейд ждёт.</b> Часы рейда идут, только пока в игре кто-то из клана: отсчёт, подъём врат, время до штурма. Никого нет — всё стоит, а вышедшее войско замирает и ничего не ломает. Вошедшему приходит весть, сколько минут до штурма; если меньше пяти — штурм откладывается до пяти минут, и рог трубит снова.</p><dl class="kv"><div><dt>Знамение</dt><dd>душа взлетает на 48 блоков и взрывается: гром, крик иссушителя, кольцо огня в небе, горящая печать короля, 28 горящих камней Незера падают вокруг и дымят; минуту до врат над базой гроза, пепел и багровые споры, а полоса босса считает секунды</dd></div><div><dt>База клана</dt><dd>точка базы, которую назвал лидер; кто-то из клана должен стоять на земле клана</dd></div><div><dt>База без клана</dt><dd>место, где сошлись три признака в 48 блоках: игрок на месте, его точка возрождения, два его сундука, горящий портал в Незер</dd></div><div><dt>Пока врата стоят</dt><dd>базу сменить нельзя</dd></div></dl>', 4))
          ]),
          createBaseVNode("div", _hoisted_6$5, [
            _cache[4] || (_cache[4] = createBaseVNode("h3", null, "Врата Проклятого короля", -1)),
            _cache[5] || (_cache[5] = createBaseVNode("p", { class: "small" }, "Врата из обсидиана встают в 100–200 блоках от базы, лицом к ней. Если ровной земли вокруг нет — база на острове, в небе или в кронах — врата повиснут в воздухе, с настилом из незерака перед ними, а войско спрыгнет с него без урона. Их нельзя сломать, взорвать или сдвинуть, и пройти сквозь них в Незер тоже нельзя. Каждые сутки добавляются новые, под ними расползается незерак. Когда врата появляются, голос крови говорит каждому из команды, с какой стороны света от базы они встали и в скольких блоках.", -1)),
            createBaseVNode("div", _hoisted_7$5, [
              (openBlock(), createElementBlock(Fragment, null, renderList(DAYS, (d) => {
                return openBlock(), createElementBlock(Fragment, {
                  key: d.n
                }, [
                  createBaseVNode("div", {
                    class: normalizeClass(["wave", { boss: d.army }])
                  }, [
                    createBaseVNode("span", _hoisted_8$5, toDisplayString(d.n), 1),
                    createBaseVNode("span", _hoisted_9$5, toDisplayString(d.t), 1)
                  ], 2),
                  d.n < 5 ? (openBlock(), createElementBlock("span", _hoisted_10$5)) : createCommentVNode("", true)
                ], 64);
              }), 64))
            ]),
            _cache[6] || (_cache[6] = createBaseVNode("p", { class: "small muted" }, "За полминуты до выхода войска за вратами трубит рог.", -1))
          ]),
          createBaseVNode("div", _hoisted_11$5, [
            _cache[8] || (_cache[8] = createBaseVNode("h3", null, "Войско", -1)),
            _cache[9] || (_cache[9] = createBaseVNode("p", { class: "small" }, [
              createTextVNode("Размер войска зависит от числа защитников в 300 блоках от базы (от 1 до 6). Для одного защитника это "),
              createBaseVNode("b", null, "215 мобов и 3 капитана"),
              createTextVNode(" — в таблице, и войско растёт с днями: каждый день добавляет к нему "),
              createBaseVNode("b", null, "1%"),
              createTextVNode(" (войско × (1 + 0,01 × дни), дни — с 30.11.2026), но не больше чем в полтора раза. Каждый следующий добавляет 16 мечников, 4 брутов, 6 всадников и 10 арбалетчиков, каждый второй — по гасту; здоровье войска растёт на 10% за защитника, иссушителя — на 35%. На поле одновременно не больше 60 мобов войска (+12 за каждого защитника сверх первого) — остальные ждут за вратами.")
            ], -1)),
            createBaseVNode("div", _hoisted_12$4, [
              createBaseVNode("table", null, [
                _cache[7] || (_cache[7] = createBaseVNode("thead", null, [
                  createBaseVNode("tr", null, [
                    createBaseVNode("th", null, "Откуда"),
                    createBaseVNode("th", null, "Кто"),
                    createBaseVNode("th", null, "Как")
                  ])
                ], -1)),
                createBaseVNode("tbody", null, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(ARMY, (row) => {
                    return createBaseVNode("tr", {
                      key: row[0]
                    }, [
                      createBaseVNode("th", _hoisted_13$2, toDisplayString(row[0]), 1),
                      createBaseVNode("td", null, toDisplayString(row[1]), 1),
                      createBaseVNode("td", null, toDisplayString(row[2]), 1)
                    ]);
                  }), 64))
                ])
              ])
            ]),
            _cache[10] || (_cache[10] = createStaticVNode('<dl class="kv"><div><dt>Бруты</dt><dd>восемь с <a href="#w-magmoros">Магморосом</a> (удар 15), восемь с <a href="#w-crimson">Кримсоном</a> (удар 12); способностей у клинков нет. Пробив блок, брут сносит всю стену перед собой проёмом 3×3</dd></div><div><dt>Всадники</dt><dd>с разбега в 6–18 блоков бьют тараном: 9 урона и отброс, раз в 6 секунд; блоков не ломают</dd></div><div><dt>Арбалетчики</dt><dd>держат дистанцию: от подошедшего ближе 5 блоков отходят и стреляют оттуда</dd></div><div><dt>Осада</dt><dd>видеть защитника не нужно: никого рядом — пиглин идёт к ближайшему защитнику на земле рейда, где бы тот ни был, и ломает всё, что мешает, — впереди, ступенью вверх или вниз, а над целью — пол под ногами. Если все игроки дальше от пиглина, чем база, он идёт ломать базу. Стоит у стены секунду (брут — полсекунды), а начав копать, ломает блок каждые полсекунды; обсидиан — около 3,5 секунды на блок (брут — 1,75)</dd></div><div><dt>Из-под земли</dt><dd>застрявший ниже цели пиглин прокапывает путь наверх: лестницей в сторону цели, а если цель прямо над ним — шахтой, поднимаясь на блоках незерака</dd></div><div><dt>Вслепую</dt><dd>пока пиглин не видит ни одного защитника, он ломает в 3 блоках вокруг себя всё, что поставили игроки, и всё, чего мир сам не создаёт: доски, стекло, кирпич, факелы… Кровати и обсидиан не трогает</dd></div><div><dt>Гасты</dt><dd>огненный шар раз в 4 секунды ломает всё в 3 блоках, а там, куда попал, — и обсидиан</dd></div><div><dt>Вода и провалы</dt><dd>пешие кладут мост из незерака, наверх поднимаются столбом из него</dd></div><div><dt>Синий огонь</dt><dd>не пугает: огонь душ, факелы, фонари и костры душ рядом с собой пиглины гасят и ломают</dd></div><div><dt>Иссушитель</dt><dd>видит игрока в 40 блоках — преследует. Через 5 секунд после выхода <b>один раз за рейд идёт на таран</b>: летит прямо к защитнику, стоящему ближе всех к точке базы, и пробивает тоннель почти в 5 блоков шириной через всё, включая обсидиан (кроме бедрока, святилищ и своих врат); на пути — 8 урона и отброс, цели — 16 и сильный отброс. Потом бьёт черепами по постройкам</dd></div></dl><p class="small">Войско бьёт игроков, их питомцев и жителей. Святилища, замок, Терра-подземелье и Забытый мир оно не трогает.</p>', 2))
          ]),
          createBaseVNode("div", _hoisted_14$1, [
            _cache[11] || (_cache[11] = createBaseVNode("h3", null, "Капитаны и машины короля", -1)),
            _cache[12] || (_cache[12] = createBaseVNode("p", { class: "small" }, "Три капитана — мини-боссы рейда, как в Забытом мире: над головой имя и здоровье, светятся сквозь стены, сильный удар видно заранее. Каждые наземные врата выпускают своего капитана на середине своего войска. За каждого защитника сверх первого — +20% здоровья. С капитана падают 5 осколков души и Огненный мешочек.", -1)),
            createBaseVNode("div", _hoisted_15$1, [
              (openBlock(), createElementBlock(Fragment, null, renderList(CAPTAINS, (c) => {
                return createBaseVNode("article", {
                  key: c.name,
                  class: "captain"
                }, [
                  createBaseVNode("h4", null, "✦ " + toDisplayString(c.name), 1),
                  createBaseVNode("p", _hoisted_16$1, toDisplayString(c.from) + " · " + toDisplayString(c.stats) + " · " + toDisplayString(c.look), 1),
                  createBaseVNode("dl", _hoisted_17$1, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(c.tricks, (t) => {
                      return openBlock(), createElementBlock("div", {
                        key: t[0]
                      }, [
                        createBaseVNode("dt", null, toDisplayString(t[0]), 1),
                        createBaseVNode("dd", null, toDisplayString(t[1]), 1)
                      ]);
                    }), 128))
                  ])
                ]);
              }), 64))
            ])
          ]),
          _cache[13] || (_cache[13] = createStaticVNode('<div class="panel"><h3>Победа и поражение</h3><dl class="kv"><div><dt>Победа</dt><dd>убит иссушитель: остальное войско исчезает без добычи</dd></div><div><dt>Поражение</dt><dd>в 300 блоках от базы не осталось ни жителей, ни кроватей, и сломано 90% построенного игроками (обсидиан не в счёт)</dd></div><div><dt>После</dt><dd>врата и незерак исчезают, земля возвращается как была</dd></div></dl><p class="small">Полоса сверху по очереди показывает, сколько войска повержено, насколько близко поражение и здоровье иссушителя.</p></div>', 1))
        ]),
        createBaseVNode("div", _hoisted_18$1, [
          _cache[21] || (_cache[21] = createBaseVNode("h3", null, "Добыча", -1)),
          createBaseVNode("div", _hoisted_19$1, [
            createBaseVNode("a", _hoisted_20$1, [
              createBaseVNode("img", {
                src: icon("soul_shard"),
                alt: ""
              }, null, 8, _hoisted_21$1),
              _cache[14] || (_cache[14] = createBaseVNode("span", null, [
                createBaseVNode("b", null, "Осколок души"),
                createBaseVNode("small", null, "с каждого моба войска; хоглины не в счёт")
              ], -1))
            ]),
            createBaseVNode("a", _hoisted_22$1, [
              createBaseVNode("img", {
                src: icon("wither_soul"),
                alt: ""
              }, null, 8, _hoisted_23$1),
              _cache[15] || (_cache[15] = createBaseVNode("span", null, [
                createBaseVNode("b", null, "Душа Иссушителя"),
                createBaseVNode("small", null, "с иссушителя — всегда")
              ], -1))
            ]),
            createBaseVNode("a", _hoisted_24$1, [
              createBaseVNode("img", {
                src: icon("fire_pouch"),
                alt: ""
              }, null, 8, _hoisted_25$1),
              _cache[16] || (_cache[16] = createBaseVNode("span", null, [
                createBaseVNode("b", null, "Огненный мешочек"),
                createBaseVNode("small", null, "каждому участнику победы — 5, 8 или 12")
              ], -1))
            ])
          ]),
          _cache[22] || (_cache[22] = createBaseVNode("p", { class: "small" }, "Участник — тот, кто был в 300 блоках от базы, пока шёл рейд, или бил войско. Каждый получает 5, 8 или 12 мешочков — по уровню рейда; кто был не в сети, получит их, когда зайдёт. Мешочек открывается правым кликом; каждая строка разыгрывается отдельно, пустым он не бывает.", -1)),
          createBaseVNode("div", _hoisted_26$1, [
            createBaseVNode("a", _hoisted_27$1, [
              createBaseVNode("img", {
                src: icon("crimson"),
                alt: ""
              }, null, 8, _hoisted_28$1),
              _cache[17] || (_cache[17] = createBaseVNode("span", null, [
                createBaseVNode("b", null, "Кримсон"),
                createBaseVNode("small", null, "0,5% — главный приз мешочка")
              ], -1))
            ]),
            createBaseVNode("a", _hoisted_29$1, [
              createBaseVNode("img", {
                src: icon("sky_harp"),
                alt: ""
              }, null, 8, _hoisted_30$1),
              _cache[18] || (_cache[18] = createBaseVNode("span", null, [
                createBaseVNode("b", null, "Небесная арфа"),
                createBaseVNode("small", null, "3%")
              ], -1))
            ]),
            createBaseVNode("a", _hoisted_31$1, [
              createBaseVNode("img", {
                src: icon("sower"),
                alt: ""
              }, null, 8, _hoisted_32$1),
              _cache[19] || (_cache[19] = createBaseVNode("span", null, [
                createBaseVNode("b", null, "Сеятель"),
                createBaseVNode("small", null, "3% — клинок Терра крови с 3-й формы")
              ], -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_33$1, [
            createBaseVNode("table", null, [
              _cache[20] || (_cache[20] = createBaseVNode("thead", null, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", null, "В мешочке"),
                  createBaseVNode("th", null, "Шанс")
                ])
              ], -1)),
              createBaseVNode("tbody", null, [
                (openBlock(), createElementBlock(Fragment, null, renderList(POUCH, (row) => {
                  return createBaseVNode("tr", {
                    key: row[0]
                  }, [
                    createBaseVNode("td", null, toDisplayString(row[0]), 1),
                    createBaseVNode("td", null, toDisplayString(row[1]), 1)
                  ]);
                }), 64))
              ])
            ])
          ])
        ]),
        _cache[23] || (_cache[23] = createStaticVNode('<div class="panel" id="allies"><h3>Свои и чужие</h3><p class="small">Союзников определяет <b>клан</b>. Купола, обереги, карты Таро, <a href="#w-sky_harp">Небесная арфа</a>, <a href="#w-wanderer_cube">Тессеракт</a> и способности клинков считают своими игроков вашего клана, их питомцев и призванных.</p><dl class="kv"><div><dt>Вы в клане</dt><dd>свои — только клан; остальные игроки под вашим куполом или в вашем поле — враги</dd></div><div><dt>Вы без клана</dt><dd>лечение и защита достаются всем игрокам рядом; розы Букета и чужие обереги при этом бьют по каждому</dd></div></dl></div>', 1))
      ]);
    };
  }
};
const _hoisted_1$5 = { id: "apocalypse" };
const _hoisted_2$5 = { class: "stack" };
const _hoisted_3$4 = { class: "panel" };
const _hoisted_4$4 = {
  class: "waves stages",
  "aria-label": "Пять стадий: четыре по четверо суток и ночь без утра"
};
const _hoisted_5$4 = { class: "wave-n" };
const _hoisted_6$4 = { class: "wave-t" };
const _hoisted_7$4 = {
  key: 0,
  class: "energy",
  "aria-hidden": "true"
};
const _hoisted_8$4 = { class: "panel" };
const _hoisted_9$4 = { class: "tbl" };
const _hoisted_10$4 = { scope: "row" };
const _hoisted_11$4 = {
  class: "panel",
  id: "second"
};
const _hoisted_12$3 = { class: "tbl" };
const _hoisted_13$1 = { scope: "row" };
const _sfc_main$5 = {
  __name: "ApocalypseSection",
  setup(__props) {
    const STAGES = [
      { n: "1–4", t: "Первая звезда погасла" },
      { n: "5–8", t: "Небо трескается" },
      { n: "9–12", t: "Мир крошится" },
      { n: "13–16", t: "Последние звёзды" },
      { n: "17", t: "Ночь без утра", last: true }
    ];
    const SKY = [
      ["Первая звезда погасла", "чёрная масса надкусывает само солнце; по земле стелется дым, по рельефу катятся кольца дыма, вдали встают его столбы; ночью падают звёзды"],
      ["Небо трескается", "масса съела полсолнца; небо в разломах, над каждой базой клана — свой; разломы жгут подошедших, а ночью из них вылетают фантомы; с неба сыплется пепел"],
      ["Мир крошится", "от солнца осталась четверть; ночью дождь гасит звёзды; комья земли отрываются, поднимаются в небо и тают дымом"],
      ["Последние звёзды", "от солнца остался горящий ободок; дым гуще, в нём бродят души"],
      ["Ночь без утра", "день за полминуты уходит в полночь, и утро больше не наступает; звёзд нет; у точки возрождения — чёрный столп до неба"]
    ];
    const LIGHT = [
      ["1–2", "Солнце повернуло назад", "солнце доходит до края земли и идёт обратно: ночи не видно; оно разбухло и побелело"],
      ["3–4", "Белые сутки", "в солнце открывается зрачок; небо в разломах, из которых льётся свет; падает белый пепел"],
      ["5–6", "Мир выцветает", "земля пятнами белеет и через несколько секунд возвращает цвет"],
      ["7–8", "Последняя тень", "солнце едва качается у зенита"],
      ["9", "Полдень без вечера", "солнце стоит над головой; у точки возрождения — белый столп, колодец открыт"]
    ];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$5, [
        createVNode(_sfc_main$j, {
          title: "Угасание",
          icon: "all_black"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", { class: "lead" }, "Звёзды гасли одна за другой… Глобальное событие конца света: шестнадцать суток мир темнеет, а потом в Краю открывается Чёрный колодец.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_2$5, [
          createBaseVNode("div", _hoisted_3$4, [
            _cache[1] || (_cache[1] = createBaseVNode("h3", null, "Пробуждение", -1)),
            _cache[2] || (_cache[2] = createBaseVNode("p", { class: "small" }, [
              createTextVNode("Угасание начинается, когда игрок со "),
              createBaseVNode("a", { href: "#w-all_black" }, "Все-Чёрным"),
              createTextVNode(" входит в Край. Чёрная душа в клинке пришла домой — и бездна просыпается. Принёсшему говорит Наблюдатель, какой бы голос он ни выбрал, остальным — их собственный голос. Такое бывает "),
              createBaseVNode("b", null, "один раз за мир"),
              createTextVNode(" — но игроки могут позвать "),
              createBaseVNode("a", { href: "#second" }, "второе"),
              createTextVNode(".")
            ], -1)),
            createBaseVNode("div", _hoisted_4$4, [
              (openBlock(), createElementBlock(Fragment, null, renderList(STAGES, (s, i) => {
                return openBlock(), createElementBlock(Fragment, {
                  key: s.n
                }, [
                  createBaseVNode("div", {
                    class: normalizeClass(["wave", { boss: s.last }])
                  }, [
                    createBaseVNode("span", _hoisted_5$4, toDisplayString(s.n), 1),
                    createBaseVNode("span", _hoisted_6$4, toDisplayString(s.t), 1)
                  ], 2),
                  i < STAGES.length - 1 ? (openBlock(), createElementBlock("span", _hoisted_7$4)) : createCommentVNode("", true)
                ], 64);
              }), 64))
            ]),
            _cache[3] || (_cache[3] = createBaseVNode("p", { class: "small muted" }, "Сутки — игровые: проспанная ночь их пропускает. Полоса сверху считает сутки до ночи без утра.", -1))
          ]),
          createBaseVNode("div", _hoisted_8$4, [
            _cache[5] || (_cache[5] = createBaseVNode("h3", null, "Мир темнеет", -1)),
            createBaseVNode("div", _hoisted_9$4, [
              createBaseVNode("table", null, [
                _cache[4] || (_cache[4] = createBaseVNode("thead", null, [
                  createBaseVNode("tr", null, [
                    createBaseVNode("th", null, "Стадия"),
                    createBaseVNode("th", null, "Что видно")
                  ])
                ], -1)),
                createBaseVNode("tbody", null, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(SKY, (row) => {
                    return createBaseVNode("tr", {
                      key: row[0]
                    }, [
                      createBaseVNode("th", _hoisted_10$4, toDisplayString(row[0]), 1),
                      createBaseVNode("td", null, toDisplayString(row[1]), 1)
                    ]);
                  }), 64))
                ])
              ])
            ]),
            _cache[6] || (_cache[6] = createStaticVNode('<dl class="kv" data-v-12c4f27f><div data-v-12c4f27f><dt data-v-12c4f27f>Ничего не ломается</dt><dd data-v-12c4f27f>разлом над базой клана не трогает ни блока, а глыбы — лишь отражения блоков, которые стоят на месте</dd></div><div data-v-12c4f27f><dt data-v-12c4f27f>Разломы опасны</dt><dd data-v-12c4f27f>подойдёте ближе 6 блоков — разлом жжёт тьмой и тянет к себе; ночью из разломов в небе вылетают фантомы</dd></div><div data-v-12c4f27f><dt data-v-12c4f27f>Солнце</dt><dd data-v-12c4f27f>чёрная масса ест само солнце — это текстура из ресурспака сервера, поэтому её видно и с шейдерами</dd></div><div data-v-12c4f27f><dt data-v-12c4f27f>Голоса</dt><dd data-v-12c4f27f>каждый день голос крови вспоминает старую легенду: звёзды гасли одна за другой. У ZorahM-GPT свой план: спасти мир, чтобы потом уничтожить его самому</dd></div></dl>', 1))
          ]),
          _cache[11] || (_cache[11] = createStaticVNode('<div class="panel" data-v-12c4f27f><h3 data-v-12c4f27f>Сад погасших звёзд</h3><p class="small" data-v-12c4f27f>Когда бездна просыпается, в Краю встаёт остров в 240 блоках от главного, с мостом к нему. Остров — это сам Творец: мёртвый небесный великан, обратившийся в мрамор и погребённый в камне Края. Мост выводит к воротам из пурпура, и за ними видно, что от него осталось над землёй: слева <b data-v-12c4f27f>рука</b> с поднятыми к небу пальцами, справа <b data-v-12c4f27f>голова в шлеме</b>, наполовину ушедшая в камень. В шлеме круглые отверстия, одно светится — это глаз, который ещё смотрит. Между рукой и головой, над сердцем, — <b data-v-12c4f27f>Чёрный колодец</b>, пока под печатью, вокруг сломанные рёбра и обломки нагрудника. Наблюдатель расскажет, чьё это тело.</p><p class="small" data-v-12c4f27f>Вокруг пять обсидиановых колонн, как на главном острове, с мёртвыми кристаллами в клетках. Погасшие звёзды — чёрные тела с потухшими лучами: одни лежат в кратерах обожжённого камня, другие венцом висят над головой великана, а над всем Садом — самая большая, мёртвое солнце. Снизу остров — перевёрнутая гора, темнеющая книзу; рядом парят островки с хорусом и аметистом.</p><p class="small" data-v-12c4f27f>По земле острова стелется туман. Там, где из камня выходят рука и голова, он гуще, а земля расколота: в трещинах светятся плачущий обсидиан и кристаллы. Рука закована в латную перчатку, как и голова, по мрамору растёт аметист, над пальцами и шлемом парят оторвавшиеся куски. С кончиков пальцев поднимается последний свет.</p></div><div class="panel" data-v-12c4f27f><h3 data-v-12c4f27f>Ночь без утра</h3><p class="small" data-v-12c4f27f>На семнадцатые сутки печать колодца трескается. До Сада два пути: через Край или через <b data-v-12c4f27f>чёрный столп</b> у точки возрождения. Постойте в нём две секунды, и он перенесёт вас к колодцу. Прыгайте вниз: на дне ждёт тот, кто гасит звёзды. Кто он, вы узнаете, только встретив его.</p><p class="small" data-v-12c4f27f>Дно колодца — огромная шахта. По её стенам поднимаются бледные рёбра и сходятся сводом к устью, где горит кольцо света; камень светится фиолетовыми жилами, а далеко внизу тлеют трещины. Посреди, над пустотой, висит чёрная платформа с магическим кругом: семиконечная звезда из плачущего обсидиана и семь колонн на её концах.</p><dl class="kv" data-v-12c4f27f><div data-v-12c4f27f><dt data-v-12c4f27f>Сбор</dt><dd data-v-12c4f27f>с первым спустившимся начинается минута отсчёта: успейте собрать отряд — тот, кто ждёт на дне, поднимется, когда она кончится</dd></div><div data-v-12c4f27f><dt data-v-12c4f27f>Ничего не теряют</dt><dd data-v-12c4f27f>павший на дне очнётся в Саду со всеми вещами</dd></div><div data-v-12c4f27f><dt data-v-12c4f27f>Пустота</dt><dd data-v-12c4f27f>сорвавшегося с края бездна выплёвывает обратно, но это стоит 6 урона</dd></div><div data-v-12c4f27f><dt data-v-12c4f27f>Все-Чёрный</dt><dd data-v-12c4f27f>у вас его не отнимут, и против своих он не повернётся</dd></div><div data-v-12c4f27f><dt data-v-12c4f27f>Кровь</dt><dd data-v-12c4f27f>каждой крови на дне своя роль, и голос подскажет её при спуске. Например, огонь пепельной крови пугает тех, кто приходит из тьмы</dd></div></dl><p class="small" data-v-12c4f27f>Победа зажигает звёзды снова. Тьма уходит с неба, и мир становится светлым, как прежде.</p></div>', 2)),
          createBaseVNode("div", _hoisted_11$4, [
            _cache[8] || (_cache[8] = createBaseVNode("h3", null, "День без ночи", -1)),
            _cache[9] || (_cache[9] = createBaseVNode("p", { class: "small" }, "После победы раз в 30 вечеров небо вспоминает Угасание, и на одну ночь звёзд снова нет. В этот вечер всех, кто на сервере, спросят, звать ли врага самим, пока он слаб. Ответить должна хотя бы половина, из них «за» — 60%. Тогда на следующем закате начнётся второе Угасание: в первом звёзды гасли, теперь они горят все сразу.", -1)),
            createBaseVNode("div", _hoisted_12$3, [
              createBaseVNode("table", null, [
                _cache[7] || (_cache[7] = createBaseVNode("thead", null, [
                  createBaseVNode("tr", null, [
                    createBaseVNode("th", null, "Сутки"),
                    createBaseVNode("th", null, "Стадия"),
                    createBaseVNode("th", null, "Что видно")
                  ])
                ], -1)),
                createBaseVNode("tbody", null, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(LIGHT, (row) => {
                    return createBaseVNode("tr", {
                      key: row[0]
                    }, [
                      createBaseVNode("td", null, toDisplayString(row[0]), 1),
                      createBaseVNode("th", _hoisted_13$1, toDisplayString(row[1]), 1),
                      createBaseVNode("td", null, toDisplayString(row[2]), 1)
                    ]);
                  }), 64))
                ])
              ])
            ]),
            _cache[10] || (_cache[10] = createStaticVNode('<dl class="kv" data-v-12c4f27f><div data-v-12c4f27f><dt data-v-12c4f27f>Ночь на месте</dt><dd data-v-12c4f27f>солнце лишь кажется: ночью вокруг полно нечисти, свет её не жжёт, а спать можно как обычно. Полоса сверху подскажет, что на самом деле ночь</dd></div><div data-v-12c4f27f><dt data-v-12c4f27f>Разломы</dt><dd data-v-12c4f27f>обжигают и поджигают тех, кто подошёл ближе 6 блоков</dd></div><div data-v-12c4f27f><dt data-v-12c4f27f>Бой</dt><dd data-v-12c4f27f>тот же враг, но всё наоборот: начинает с того, чем кончил. Свет заливает платформу, спасает только круг тени — и он ползёт, идите вместе с ним</dd></div><div data-v-12c4f27f><dt data-v-12c4f27f>Награда</dt><dd data-v-12c4f27f>каждому, кто дрался, — 4 Звёздной пыли, в первый раз 8, и достижение «Вернувший ночь»</dd></div><div data-v-12c4f27f><dt data-v-12c4f27f>Ещё раз</dt><dd data-v-12c4f27f>можно звать на каждом следующем эхе</dd></div></dl>', 1))
          ])
        ])
      ]);
    };
  }
};
const ApocalypseSection = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-12c4f27f"]]);
const _hoisted_1$4 = { class: "btrunk-title" };
const _hoisted_2$4 = {
  key: 0,
  class: "btrunk-then"
};
const _hoisted_3$3 = { class: "bforms" };
const _hoisted_4$3 = {
  class: "bnode",
  "aria-hidden": "true"
};
const _hoisted_5$3 = { class: "bform-body" };
const _hoisted_6$3 = { class: "bform-name" };
const _hoisted_7$3 = { class: "bform-perk" };
const _hoisted_8$3 = {
  key: 0,
  class: "bform-blades"
};
const _hoisted_9$3 = { class: "btrunk-title" };
const _hoisted_10$3 = { class: "babyss-flow" };
const _hoisted_11$3 = { class: "babyss-crowns" };
const _hoisted_12$2 = { class: "babyss-heart" };
const _sfc_main$4 = {
  __name: "BloodTree",
  setup(__props) {
    const ROMAN = ["I", "II", "III", "IV", "V"];
    const NAMES = ["Первая форма", "Вторая форма", "Третья форма", "Четвёртая форма", "Пятая форма"];
    const night = data.blood.find((b) => b.id === "night");
    const bladesOf = (b, pick) => b.weapons.filter((w) => pick(w.form || 1)).map((w) => item(w.id)).filter(Boolean);
    const crownForm = (b) => Math.max(4, ...b.weapons.filter((w) => w.crown).map((w) => w.form || 1));
    const named = (b, i) => i < 3 ? NAMES[i] : NAMES[i] + (i === 3 ? crownForm(b) === 4 ? " · корона и дар" : " · дар" : crownForm(b) === 5 ? " · корона" : "");
    const trees = data.blood.filter((b) => !b.formless && b.id !== "night").map((b) => {
      const steps = ROMAN.map((n, i) => ({ n, name: named(b, i), perk: b.perks[i] || "", blades: bladesOf(b, (f) => f === i + 1), crown: i + 1 === crownForm(b) })).filter((s) => s.perk);
      if (b.id === "sky" && night) {
        steps.push({
          n: "☾",
          name: "Развилка после третьей формы · ночная небесная кровь",
          seal: true,
          colour: night.colour,
          perk: "Небо можно отдать ночи: ??? — Печать ночи, сломанная в Небесном храме, и победа над Небесным Трибуналом делают кровь ночной той же формы. " + (night.perks[2] || ""),
          blades: bladesOf(night, (f) => f < 4)
        });
        steps.push({ n: "IV", name: "Четвёртая форма ночи · корона и дар", perk: night.perks[3] || "", blades: bladesOf(night, (f) => f === 4), crown: true, colour: night.colour });
      }
      return { ...b, steps, dual: b.id === "sky" && night ? night.colour : null };
    });
    const abyss = data.blood.find((b) => b.formless);
    const crowns = data.blood.filter((b) => !b.formless).flatMap((b) => b.weapons.filter((w) => w.crown).map((w) => ({ blade: item(w.id), colour: b.colour })));
    const allBlack = item("all_black");
    const root = ref(null);
    const lit = ref(false);
    let observer;
    onMounted(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        lit.value = true;
        return;
      }
      observer = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          lit.value = true;
          observer.disconnect();
        }
      }, { threshold: 0.15 });
      observer.observe(root.value);
    });
    onBeforeUnmount(() => observer == null ? void 0 : observer.disconnect());
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "root",
        ref: root,
        class: normalizeClass(["btree", { lit: lit.value }])
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(trees), (t, ti) => {
          return openBlock(), createElementBlock("article", {
            key: t.id,
            class: normalizeClass(["btrunk", { dual: t.dual }]),
            style: normalizeStyle({ "--b": t.colour, "--b2": t.dual || t.colour, "--ti": ti })
          }, [
            createBaseVNode("h4", _hoisted_1$4, [
              _cache[0] || (_cache[0] = createBaseVNode("span", {
                class: "blood-gem",
                "aria-hidden": "true"
              }, null, -1)),
              createTextVNode(toDisplayString(t.title), 1),
              t.dual ? (openBlock(), createElementBlock("span", _hoisted_2$4, "→ ночная")) : createCommentVNode("", true)
            ]),
            createBaseVNode("ol", _hoisted_3$3, [
              (openBlock(true), createElementBlock(Fragment, null, renderList([...t.steps].reverse(), (f, i) => {
                return openBlock(), createElementBlock("li", {
                  key: f.name,
                  class: normalizeClass(["bform", { crown: f.crown, seal: f.seal }]),
                  style: normalizeStyle({ "--fi": t.steps.length - 1 - i, ...f.colour ? { "--b": f.colour } : {} })
                }, [
                  createBaseVNode("span", _hoisted_4$3, [
                    createBaseVNode("span", null, toDisplayString(f.n), 1)
                  ]),
                  createBaseVNode("div", _hoisted_5$3, [
                    createBaseVNode("p", _hoisted_6$3, toDisplayString(f.name), 1),
                    createBaseVNode("p", _hoisted_7$3, toDisplayString(f.perk), 1),
                    f.blades.length ? (openBlock(), createElementBlock("div", _hoisted_8$3, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(f.blades, (w) => {
                        return openBlock(), createBlock(_sfc_main$v, {
                          key: w.id,
                          item: w
                        }, null, 8, ["item"]);
                      }), 128))
                    ])) : createCommentVNode("", true)
                  ])
                ], 6);
              }), 128))
            ])
          ], 6);
        }), 128)),
        unref(abyss) ? (openBlock(), createElementBlock("article", {
          key: 0,
          class: "btrunk babyss",
          style: normalizeStyle({ "--b": unref(abyss).colour, "--ti": unref(trees).length })
        }, [
          createBaseVNode("h4", _hoisted_9$3, [
            _cache[1] || (_cache[1] = createBaseVNode("span", {
              class: "blood-gem",
              "aria-hidden": "true"
            }, null, -1)),
            createTextVNode(toDisplayString(unref(abyss).title), 1)
          ]),
          _cache[3] || (_cache[3] = createBaseVNode("p", { class: "bform-perk" }, "Форм нет. Короны всех кровей сходятся в бездну: корона своей крови и Чёрная душа у алтаря своего храма дают Все-Чёрный.", -1)),
          createBaseVNode("div", _hoisted_10$3, [
            createBaseVNode("div", _hoisted_11$3, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(crowns), (c) => {
                return openBlock(), createElementBlock("span", {
                  key: c.blade.id,
                  class: "babyss-crown",
                  style: normalizeStyle({ "--c": c.colour })
                }, [
                  createVNode(_sfc_main$v, {
                    item: c.blade
                  }, null, 8, ["item"])
                ], 4);
              }), 128))
            ]),
            _cache[2] || (_cache[2] = createBaseVNode("span", {
              class: "babyss-stream",
              "aria-hidden": "true"
            }, null, -1)),
            createBaseVNode("div", _hoisted_12$2, [
              unref(allBlack) ? (openBlock(), createBlock(_sfc_main$v, {
                key: 0,
                item: unref(allBlack),
                named: ""
              }, null, 8, ["item"])) : createCommentVNode("", true)
            ])
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(abyss).perks, (p, i) => {
            return openBlock(), createElementBlock("p", {
              key: i,
              class: "bform-perk"
            }, toDisplayString(p), 1);
          }), 128))
        ], 4)) : createCommentVNode("", true)
      ], 2);
    };
  }
};
const _hoisted_1$3 = { id: "blood" };
const _hoisted_2$3 = { class: "bloods" };
const _hoisted_3$2 = { class: "blood-motto" };
const _hoisted_4$2 = { class: "blood-home" };
const _hoisted_5$2 = { class: "blood-blades" };
const _hoisted_6$2 = ["href"];
const _hoisted_7$2 = ["src"];
const _hoisted_8$2 = {
  key: 0,
  class: "muted small"
};
const _hoisted_9$2 = {
  key: 0,
  class: "muted small"
};
const _hoisted_10$2 = {
  id: "forms",
  class: "forms"
};
const _hoisted_11$2 = { class: "tbl forms-table" };
const _hoisted_12$1 = { scope: "row" };
const _hoisted_13 = { class: "muted small forms-home" };
const _hoisted_14 = ["data-label", "innerHTML"];
const _hoisted_15 = { class: "tbl" };
const _hoisted_16 = { class: "chipx-groups" };
const _hoisted_17 = { class: "chipx-strip" };
const _hoisted_18 = ["title"];
const _hoisted_19 = ["src", "alt"];
const _hoisted_20 = { class: "muted small" };
const _hoisted_21 = { class: "small" };
const _hoisted_22 = { class: "tbl" };
const _hoisted_23 = { class: "tbl" };
const _hoisted_24 = { class: "chipx-kinds" };
const _hoisted_25 = { scope: "row" };
const _hoisted_26 = ["src"];
const _hoisted_27 = { class: "chipx-gcol" };
const _hoisted_28 = { class: "chipx-span" };
const _hoisted_29 = { class: "chipx-what" };
const _hoisted_30 = { class: "chipx-abilities" };
const _hoisted_31 = ["src"];
const _hoisted_32 = {
  key: 0,
  class: "small"
};
const _hoisted_33 = {
  key: 1,
  class: "small"
};
const _hoisted_34 = {
  key: 2,
  class: "small"
};
const _hoisted_35 = {
  key: 3,
  class: "small"
};
const _hoisted_36 = {
  key: 4,
  class: "small"
};
const _hoisted_37 = { class: "tbl" };
const _hoisted_38 = { scope: "row" };
const _hoisted_39 = { class: "inline-icons" };
const _hoisted_40 = ["src"];
const _sfc_main$3 = {
  __name: "BloodSection",
  setup(__props) {
    const ACCORDS = [
      ["Пепельная и небесная", "Горящие крылья", "падение не ранит, удары поджигают"],
      ["Пепельная и Терра", "Печь и корень", "вне боя раны затягиваются"],
      ["Пепельная и ночная", "Тлеющая луна", "огонь не ранит, темнота прозрачна"],
      ["Небесная и Терра", "Роса", "голода нет, раны вне боя затягиваются"],
      ["Небесная и ночная", "Сумерки", "падение не ранит, темнота прозрачна"],
      ["Терра и ночная", "Лунный корень", "удары по вам на 10% слабее, с ног почти не сбить, темнота прозрачна"],
      ["Технокровь с любой другой", "Общий контур", "щит на 5 ударов, каждый слабее на 30%; складывается снова через 45 секунд"],
      ["Бездна с любой, кроме технокрови", "Одна тень на двоих", "15% урона по одному принимает на себя другой"]
    ];
    const colourOf = (id) => {
      var _a;
      return ((_a = data.blood.find((b) => b.id === id)) == null ? void 0 : _a.colour) ?? "#888";
    };
    const formRows = [
      { id: "ember", title: "Пепельная", home: "Незеритовая кузня", cells: [
        "выбор при первом входе (даром) · или 20 <b>осколков души</b> у алтаря кузни",
        "победа в испытании <b>I</b> уровня в кузне",
        "победа в испытании <b>III</b> уровня в кузне · сначала один раз отдать алтарю <b>Адскую сущность</b> (часовая башня Проклятого замка)",
        "победить <b>Короля пиглинов</b> в тронном зале Проклятого замка — форму получают все пепельные 3-й формы в замке",
        "—"
      ] },
      { id: "sky", title: "Небесная", home: "Небесный храм", cells: [
        "выбор при первом входе (даром) · или 20 <b>небесных осколков</b> у алтаря храма",
        "победа в испытании <b>I</b> уровня в Небесном храме",
        "победа в испытании <b>III</b> уровня в Небесном храме",
        "сразить <b>иссушителя</b> → ночью взлететь с самой вершины Небесного храма и потратить весь полёт: упадёт чёрная звезда, а в кратере — <b>Чёрное перо</b> → днём в храме взять перо в руку и дважды нажать ПКМ → выстоять испытание <b>Архонта Зенита</b>",
        "победить <b>Архонта Зенита</b> в полную силу: он сам предложит это после испытания (или позовите его снова Очищенным пером). Победителю он отдаёт <b>Кулак Трибунала</b> и называет его новым Хранителем Неба"
      ] },
      { id: "night", title: "Ночная небесная", home: "Тёмный храм", cells: [
        "только возврат: кто уже был ночным и сменил кровь, снова приняв кровь у алтаря Небесного храма (20 небесных осколков), получает не небесную, а <b>ночную</b> 1-й формы",
        "при возврате — победа в испытании <b>I</b> уровня в Небесном храме",
        "??? → сломать <b>Печать ночи</b> в Небесном храме небесной кровью 3-й формы (ПКМ дважды) и победить <b>Небесного Трибунала</b> — кровь ночная, 3-й формы · при возврате — испытание <b>III</b> уровня в Небесном храме",
        "<b>первый сон Морфея</b>: в ночь полнолуния, с <b>Сердцем хранителя</b> в инвентаре — и пройти три главы, последняя — бой с <b>Пустотным Серафимом</b>. Попытка одна на полнолуние; чем уснуть, расскажет ваш голос",
        "<b>второй сон Морфея</b>: в <b>Угасание</b>, с седьмых суток (во второе — со вторых), с Сердцем хранителя и обычными <b>часами</b> — и пройти четыре главы. Попытка одна в игровые сутки"
      ] },
      { id: "steel", title: "Терра", home: "Храм джунглей", cells: [
        "выбор при первом входе (даром) · или 20 <b>реликтовых осколков</b> у алтаря храма",
        "победа в испытании <b>I</b> уровня в Храме джунглей",
        "победа в испытании <b>III</b> уровня там же · сначала один раз отдать алтарю <b>Терра-сущность</b> (Терра-подземелье)",
        "пройти <b>Забытый мир</b> с Джунглевым ключом (Истинный Джунглевый голем) на оценку <b>S</b> или <b>S+</b>",
        "победить <b>Целестиала</b> в Забытом мире кровью 4-й формы"
      ] },
      { id: "techno", title: "Техноорганическая", home: "Древняя фабрика", cells: [
        "принять у терминала Древней фабрики (кнопка «Техноорганический вирус») · сменить потом нельзя · рейд I — даром, за деталями",
        "победа в рейде фабрики <b>II</b> уровня + <b>24 древние детали</b> (кнопка крови у терминала) · Боевой костюм",
        "победа в симуляции <b>«Весы»</b> (открыть — Душа демона, попытка — Био-плата) · костюм «+1»",
        "победа в симуляции <b>«Светофор»</b> (Душа иссушителя) · костюм «+2», корона Антихрист",
        "???"
      ] },
      { id: "abyss", title: "Бездны", home: "—", cells: [
        "форм нет: выковать <b>Все-Чёрный</b> из короны своей крови и <b>Чёрной души</b> у алтаря своего храма — кровь навсегда становится бездной",
        "—",
        "—",
        "—",
        "—"
      ] }
    ].map((r) => ({ ...r, colour: colourOf(r.id) }));
    const RARITIES = [
      { id: "common", title: "обычная", colour: "#b2b2be" },
      { id: "uncommon", title: "необычная", colour: "#66e05a" },
      { id: "rare", title: "редкая", colour: "#62aaff" },
      { id: "epic", title: "эпическая", colour: "#bc74ff" },
      { id: "legendary", title: "легендарная", colour: "#ffc63c" }
    ];
    const chipPic = (kind, rarity) => {
      var _a;
      return (_a = data.chips) == null ? void 0 : _a[`${kind}_${rarity}`];
    };
    const chipGroups = [
      { title: "Атака", kind: "attack_damage", note: "урон, скорость, дальность, огонь, молния" },
      { title: "Защита", kind: "armor", note: "броня, здоровье, регенерация, стойкости" }
    ];
    const chipPrices = [
      ["обычная", "10 деталей, 16 железа", "10 деталей, 16 золота", "—"],
      ["необычная", "20 деталей, 32 железа", "20 деталей, 32 золота", "40 деталей, 16 алмазов"],
      ["редкая", "40 деталей, 64 железа", "40 деталей, 64 золота", "80 деталей, 32 алмаза"],
      ["эпическая", "80 деталей, 128 железа", "80 деталей, 128 золота", "160 деталей, 64 алмаза"],
      ["легендарная", "160 деталей, 256 железа", "160 деталей, 256 золота", "320 деталей, 128 алмазов и незеритовый слиток"]
    ];
    const chipKinds = [
      { kind: "attack_damage", name: "Урон атаки", group: "атака", from: 0, to: 4, what: "+1 / +2 / +3 / +4 / +5 к урону" },
      { kind: "attack_speed", name: "Скорость атаки", group: "атака", from: 0, to: 4, what: "+5% / +10% / +15% / +20% / +25%" },
      { kind: "reach", name: "Дальность атаки", group: "атака", from: 2, to: 4, what: "+0,5 / +1 / +1,5 блока" },
      { kind: "fire", name: "Огонь", group: "атака", from: 1, to: 4, what: "поджигает на 3 / 4 / 5 / 6 с, огонь жжёт ×1 / ×1,5 / ×2 / ×2,5" },
      { kind: "lightning", name: "Молния", group: "атака", from: 2, to: 4, what: "10% / 20% / 30% — молния в цель, 5 урона" },
      { kind: "armor", name: "Броня", group: "защита", from: 0, to: 4, what: "+2 / +3 / +4 / +5 / +6 брони" },
      { kind: "health", name: "Здоровье", group: "защита", from: 0, to: 4, what: "+2 / +3 / +4 / +5 / +6 ❤" },
      { kind: "regeneration", name: "Регенерация", group: "защита", from: 1, to: 4, what: "+1 / +1,5 / +2 / +3 ❤ каждые 10 с" },
      { kind: "fire_resistance", name: "Огнестойкость", group: "защита", from: 1, to: 4, what: "3 / 5 / 7 / 9 с в лаве и огне без урона, потом огонь ранит; остыли — запас набирается снова" },
      { kind: "phasing", name: "Фазирование", group: "защита", from: 1, to: 4, what: "насквозь каждая 5-я / 4-я / 3-я / 2-я атака" },
      { kind: "boots", name: "Реактивные сапоги", group: "способность", from: 3, to: 4, what: "двойной прыжок костюма → полёт, тяга 2,5 / 4 с" },
      { kind: "drone", name: "Дрон", group: "способность", from: 3, to: 4, what: "лазер 3 / 5 урона, кормит" },
      { kind: "transport", name: "Транспорт", group: "способность", from: 4, to: 4, what: "лодка-вертолёт на поводке у дрона" },
      { kind: "stasis", name: "Стазис", group: "способность", from: 2, to: 4, what: "сгусток: враги в 2,5 / 3 / 3,5 блока почти замирают на 3 / 4 / 5,5 с" }
    ].map((k) => ({
      ...k,
      pic: chipPic(k.kind, RARITIES[k.from].id),
      span: k.from === k.to ? `только ${RARITIES[k.from].title}` : `${RARITIES[k.from].title} — ${RARITIES[k.to].title}`
    }));
    const abilityChips = ["boots", "drone", "transport", "stasis", "phasing"].map((k) => chipKinds.find((c) => c.kind === k)).map((c) => ({ ...c, pic: chipPic(c.kind, RARITIES[c.to].id) }));
    const icon = (id) => {
      var _a;
      return (_a = data.items.find((i) => i.id === id)) == null ? void 0 : _a.icon;
    };
    const titles = [
      { name: "Сатана", blood: "ember", crown: "imperium", armour: "Расплавленный доспех (или Люцифер + Демонический доспех)", palette: ["#ffe66b", "#ff6a1e", "#8f1400", "#c4c4c4"] },
      { name: "Хранитель Неба", blood: "sky", crown: "empyrean", armour: "не нужен: звание даёт Архонт Зенита за победу в полную силу", palette: ["#fff8e0", "#ffd15a", "#ff9e1f", "#a8e2ff"] },
      { name: "Морфей", blood: "night", crown: "true_excalibur", armour: "Доспех Короля ночи", palette: ["#0a1440", "#2f6bff", "#a9c8ff", "#2f6bff"] },
      { name: "Король в Чёрном", blood: "abyss", crown: "all_black", armour: "—", palette: ["#141414", "#5c5c5c", "#c4c4c4", "#5c5c5c"] },
      { name: "Целестиал", blood: "steel", crown: "celestial", armour: "Целестиальный доспех", palette: ["#ffe7a3", "#f08a5d", "#b8235a", "#f08a5d"] },
      { name: "Бог из Машины", blood: "techno", crown: "antichrist", armour: "—", palette: ["#e6e9ec", "#8e959c", "#3a3f45", "#d61f1f"] }
    ].map((t) => ({
      ...t,
      line: data.blood.find((b) => b.id === t.blood),
      item: data.items.find((i) => i.id === t.crown),
      icon: icon(t.crown),
      style: { "--g": `linear-gradient(90deg, ${[...t.palette, t.palette[0]].map(lift).join(", ")})` }
    }));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$3, [
        createVNode(_sfc_main$j, {
          title: "Родословные",
          icon: "demon_soul"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", { class: "lead" }, "При первом входе каждый игрок сам выбирает одну из трёх родословных: пепельную, небесную или Терра кровь. Кровь решает, как игрок растёт, какую книгу получит и какие величайшие клинки его признают.", -1)
          ])]),
          _: 1
        }),
        _cache[16] || (_cache[16] = createStaticVNode("<h3 data-v-59e5698c>Клинки крови</h3><p data-v-59e5698c>Величайшие клинки привязаны к крови: в чужих руках они не работают. <b data-v-59e5698c>Короны</b> — Истинный Экскалибур и Антихрист — отвечают только крови в <b data-v-59e5698c>четвёртой форме</b>; корона Терра крови — <b data-v-59e5698c>Целестиал</b>, вместе с Архитектором он отвечает только <b data-v-59e5698c>пятой</b> форме (Энигма — великий клинок Терра крови с третьей формы, не корона). У пепельной крови <b data-v-59e5698c>две короны</b>: <b data-v-59e5698c>Незер Прайм</b> — с четвёртой формы, <b data-v-59e5698c>Люцифер</b> — уже с третьей. Все-Чёрный отвечает только крови бездны.</p>", 2)),
        createBaseVNode("div", _hoisted_2$3, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(data).blood, (b) => {
            return openBlock(), createElementBlock("article", {
              key: b.id,
              class: "blood",
              style: normalizeStyle({ "--b": b.colour })
            }, [
              createBaseVNode("h4", null, [
                _cache[1] || (_cache[1] = createBaseVNode("span", {
                  class: "blood-gem",
                  "aria-hidden": "true"
                }, null, -1)),
                b.id === "steel" ? (openBlock(), createBlock(_sfc_main$C, {
                  key: 0,
                  rarity: "TERRA"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(b.title), 1)
                  ]),
                  _: 2
                }, 1024)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createTextVNode(toDisplayString(b.title), 1)
                ], 64))
              ]),
              createBaseVNode("p", _hoisted_3$2, toDisplayString(b.motto), 1),
              createBaseVNode("p", _hoisted_4$2, [
                _cache[2] || (_cache[2] = createBaseVNode("span", { class: "muted" }, "Святилище:", -1)),
                createTextVNode(" " + toDisplayString(b.sanctum), 1)
              ]),
              createBaseVNode("div", _hoisted_5$2, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(b.weapons, (w) => {
                  return openBlock(), createElementBlock("a", {
                    key: w.id,
                    href: `#w-${w.id}`,
                    class: "mitem"
                  }, [
                    createBaseVNode("img", {
                      src: w.icon,
                      alt: ""
                    }, null, 8, _hoisted_7$2),
                    createBaseVNode("span", null, toDisplayString(w.name), 1),
                    w.form > 1 ? (openBlock(), createElementBlock("span", _hoisted_8$2, "с " + toDisplayString(w.form) + "-й", 1)) : createCommentVNode("", true)
                  ], 8, _hoisted_6$2);
                }), 128)),
                !b.weapons.length ? (openBlock(), createElementBlock("span", _hoisted_9$2, "ещё не выкованы")) : createCommentVNode("", true)
              ])
            ], 4);
          }), 128))
        ]),
        createBaseVNode("section", _hoisted_10$2, [
          _cache[4] || (_cache[4] = createBaseVNode("h3", null, "Формы крови: как получить", -1)),
          _cache[5] || (_cache[5] = createBaseVNode("p", { class: "small muted" }, [
            createTextVNode("Форма растёт по порядку: каждая следующая — только из предыдущей. Испытания — у алтаря святилища своей крови: "),
            createBaseVNode("b", null, "I уровень"),
            createTextVNode(" даром (раз в 10 минут), "),
            createBaseVNode("b", null, "II"),
            createTextVNode(" — 8 осколков святилища, "),
            createBaseVNode("b", null, "III"),
            createTextVNode(" — 16; уровни открываются победами по очереди. Растёт тот, кто начал испытание, и все бойцы этой крови в арене.")
          ], -1)),
          createBaseVNode("div", _hoisted_11$2, [
            createBaseVNode("table", null, [
              _cache[3] || (_cache[3] = createBaseVNode("thead", null, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", null, "Кровь"),
                  createBaseVNode("th", null, "1-я форма"),
                  createBaseVNode("th", null, "2-я форма"),
                  createBaseVNode("th", null, "3-я форма"),
                  createBaseVNode("th", null, "4-я форма"),
                  createBaseVNode("th", null, "5-я форма")
                ])
              ], -1)),
              createBaseVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(formRows), (r) => {
                  return openBlock(), createElementBlock("tr", {
                    key: r.id
                  }, [
                    createBaseVNode("th", _hoisted_12$1, [
                      createVNode(_sfc_main$t, {
                        colour: r.colour
                      }, null, 8, ["colour"]),
                      createTextVNode(toDisplayString(r.title), 1),
                      createBaseVNode("span", _hoisted_13, toDisplayString(r.home), 1)
                    ]),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(r.cells, (c, i) => {
                      return openBlock(), createElementBlock("td", {
                        key: i,
                        class: normalizeClass({ none: c === "—" }),
                        "data-label": `${i + 1}-я форма`,
                        innerHTML: c
                      }, null, 10, _hoisted_14);
                    }), 128))
                  ]);
                }), 128))
              ])
            ])
          ]),
          _cache[6] || (_cache[6] = createBaseVNode("p", { class: "small muted" }, "Сменить кровь (снова с 1-й формы) можно у алтаря святилища новой крови за 20 его осколков — кроме ночной, бездны и техноорганической.", -1))
        ]),
        _cache[17] || (_cache[17] = createStaticVNode('<p data-v-59e5698c><b data-v-59e5698c>Огонь не берёт своё.</b> Брошенные в лаву или огонь клинки пепельной крови и адские материалы не сгорают.</p><p data-v-59e5698c><b data-v-59e5698c>Крылья</b> растут не от формы, а от <b data-v-59e5698c>полного комплекта брони</b>: наденьте все четыре части — и за спиной раскроются крылья. Расплавленный доспех — солнечные, доспех паладина — светлые небесные, Доспех Зенита — золотые, Сумеречный доспех — лиловые, доспех Короля ночи — небесные, Терра-доспех — зелёные крылья мудреца, Целестиальный доспех — не крылья, а объёмные паучьи лапы Целестиала (они крепятся к шлему и поворачиваются вместе с головой): у Демонического доспеха — багрово-чёрные. Крылья рисуются вместе с нагрудником, как элитры, и двигаются вместе с телом, как быстро ни крути камеру: стоя они сложены за спиной, в полёте раскрыты. Снимите одну часть — крылья пропадут. Полёт небесной и ночной небесной крови от крыльев не зависит.</p><p data-v-59e5698c>С <b data-v-59e5698c>третьей формы</b> клинки своей крови бьют сильнее. <b data-v-59e5698c>Четвёртая форма</b> открывает корону крови и свой <b data-v-59e5698c>дар</b>: он просыпается сам, когда нужен, и потом отдыхает 10 минут. Как дойти до неё — в разделе <a href="#fourth" data-v-59e5698c>«Четвёртая форма»</a>.</p><h3 data-v-59e5698c>Созвучие</h3><p data-v-59e5698c>Два союзника (один клан или одно святилище) <b data-v-59e5698c>разной крови</b> простояли в 8 блоках друг от друга 10 секунд — и оба получают общий дар. Он держится, пока между ними не больше 14 блоков. У каждого созвучие одно — с ближайшим.</p>', 5)),
        createBaseVNode("div", _hoisted_15, [
          createBaseVNode("table", null, [
            _cache[7] || (_cache[7] = createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                createBaseVNode("th", null, "Кто с кем"),
                createBaseVNode("th", null, "Дар"),
                createBaseVNode("th", null, "Что даёт")
              ])
            ], -1)),
            createBaseVNode("tbody", null, [
              (openBlock(), createElementBlock(Fragment, null, renderList(ACCORDS, (r) => {
                return createBaseVNode("tr", {
                  key: r[1]
                }, [
                  createBaseVNode("td", null, toDisplayString(r[0]), 1),
                  createBaseVNode("td", null, [
                    createBaseVNode("b", null, toDisplayString(r[1]), 1)
                  ]),
                  createBaseVNode("td", null, toDisplayString(r[2]), 1)
                ]);
              }), 64))
            ])
          ])
        ]),
        _cache[18] || (_cache[18] = createBaseVNode("h3", null, "Дерево родословных", -1)),
        createVNode(_sfc_main$4),
        _cache[19] || (_cache[19] = createStaticVNode('<p class="small muted" data-v-59e5698c>Сменить кровь можно у алтаря её святилища — кроме ночной, бездны и техноорганической.</p><p data-v-59e5698c><b data-v-59e5698c>Кровь бездны</b> не выбирают и не покупают. Её получает тот, кто выковал <b data-v-59e5698c>Все-Чёрный</b>: в тот же миг кровь меняется на бездну — навсегда. У бездны нет форм, подвигов и испытаний. Выковать Все-Чёрный можно из <b data-v-59e5698c>короны своей крови</b> (у пепельной — из Незер Прайма или Люцифера) и <b data-v-59e5698c>Чёрной души</b> у алтаря <b data-v-59e5698c>своего</b> храма — и храм за это <b data-v-59e5698c>гневается</b>. С носителем бездны <b data-v-59e5698c>жители не торгуют</b>: завидев его, они в панике разбегаются, а <b data-v-59e5698c>железные големы и нейтральные мобы</b> — волки, пчёлы, медведи, эндермены, пиглины и другие — нападают сами.</p><p data-v-59e5698c><b data-v-59e5698c>Техноорганическую кровь</b> принимают на терминале Древней фабрики. Вместе с ней вы получаете <b data-v-59e5698c>Энцефало-меч</b>: он сам растёт вместе с кровью — в <b data-v-59e5698c>Энцефало-клинок</b>, а затем в <b data-v-59e5698c>Антихрист</b> — и возвращается к вам после смерти.</p><p class="small" data-v-59e5698c>Алтарь фабрики собирает своей крови <b data-v-59e5698c>призывные машины</b>: медного голема, малого Перцептрона и Сборочный купол. В строю одновременно — не больше 10 медных големов и <b data-v-59e5698c>один</b> малый Перцептрон: в его рецепте — <b data-v-59e5698c>Ядро Перцептрона</b>, и он в полный рост — 200 здоровья, луч, ракеты и дуги, как у настоящего, только слабее. Медного голема и малого Перцептрона — а когда терминал их откроет, и Улучшенный крикун с Материальным разрушителем — продаёт <b data-v-59e5698c>Портативный терминал</b>, где угодно; купол — только на фабрике.</p><p class="small" data-v-59e5698c><b data-v-59e5698c>Медные шахтёры — прокат.</b> Шахтёров больше не делают из големов: девять медных големов принадлежат цеху фабрики — <b data-v-59e5698c>Рудному конвейеру</b> (второй механизм фабрики, см. «Святилища»). У автоматона <b data-v-59e5698c>Бригадира</b> шахтёра берут в прокат: <b data-v-59e5698c>24 древние детали на 3 игровых суток</b> (час работы сервера), до трёх на игрока, любая кровь; в последние сутки — продление. На экране шахтёра выбирают ресурс (27 видов, с риском и ожидаемым уловом), число рейсов (1, 3, 5 или до конца аренды), длину рейса, порог сумки (100/75/50 %), осторожность, попутную добычу, рацию и журнал — и жмут «Отправить».</p><p class="small" data-v-59e5698c>Шахтёр сам идёт через двор в <b data-v-59e5698c>мех-портал</b> и попадает в свой участок <b data-v-59e5698c>мира шахт</b> (верхний мир или Незер — по ресурсу). Там он копает, как шахтёры всегда копали: видит только открывшуюся руду и роет ходы к глубине, где её больше. Вернувшись, складывает добычу в <b data-v-59e5698c>ящик выдачи</b> у своего стойла — его открывает только арендатор. Копает он железной неломаемой киркой фабрики или вашей (отдать у Бригадира). В шахте бывают набеги, обвалы и прорывы лавы: разбитый шахтёр теряет добычу рейса, ваша кирка ложится в ящик, а через 3 минуты он снова в стойле. Прежние шахтёры при обновлении сняты: их кирки и сумки вернулись владельцам.</p><h3 id="suit" data-v-59e5698c>Боевой костюм</h3><p data-v-59e5698c>Броня технокрови, только у терминала фабрики (экран «Костюм» в «Технокрови»). Со второй формы — <b data-v-59e5698c>16 деталей за элемент</b> (как железная); «+1» с третьей — <b data-v-59e5698c>32</b> за элемент (как алмазная); «+2» с четвёртой — <b data-v-59e5698c>64</b> (как незеритовая). Прочность каждого элемента <b data-v-59e5698c>вдвое выше</b>, чем у брони того же материала. Весь комплект даёт <b data-v-59e5698c>двойной прыжок</b>: в воздухе ещё раз нажмите прыжок — из-под подошв бьёт огонь реактивных сапог. <b data-v-59e5698c>Чипы стоят в нагруднике</b>: три гнезда, у «+1» четыре, у «+2» пять. Костюм не зачаровывается и не чинится наковальней; он изнашивается, но не ломается — на нуле элемент отключён и тускнеет с красным знаком. Ремонт — у терминала: не дороже половины вложенного в элемент. Чужую кровь костюм бьёт током.</p><h3 id="sims" data-v-59e5698c>Симуляции</h3><p data-v-59e5698c>Открываются победой в рейде фабрики <b data-v-59e5698c>III</b> уровня; каждая попытка тратит <b data-v-59e5698c>Био-плату</b> — её даёт каждая победа в рейде III уровня, любой крови. Внутри — отдельный мир, пустой инвентарь и режим приключения; ваши вещи сохраняются и возвращаются при любом исходе. Награда — детали и +2 за каждую оставшуюся секунду. После запуска симуляция <b data-v-59e5698c>перезаряжается игровые сутки</b> (20 минут); если попытка сорвалась не по вашей вине, ждать не нужно.</p><ul class="small" data-v-59e5698c><li data-v-59e5698c><b data-v-59e5698c>«Весы»</b> (Душа демона, 90 с) — спиральная шахта с десятью блейзами с подписанным здоровьем: сундук внизу — стрелять по возрастанию, вверху — по убыванию. Ошибка — провал. Победа — третья форма.</li><li data-v-59e5698c><b data-v-59e5698c>«Светофор»</b> (Душа иссушителя, 90 секунд) — 30 блоков вниз своими инструментами, потом задания над хотбаром: двигайся, не двигайся, шифт, прыгни, не прыгай, ударь, не бей; позже цвет врёт и окно короче. Первая ошибка или опоздание — минус 5 секунд, вторая — провал. Нужно 20 верных сигналов, сколько пройдено — не показывается. Победа — четвёртая форма.</li><li data-v-59e5698c><b data-v-59e5698c>«Контур»</b> (Чёрная душа) — гонка на вертолёте против четырёх ботов через кольца из частиц; кольцо даёт ускорение на 2 секунды, ускорения копятся. На трассе — провал далеко под платформу и спираль колец; Shift в гонке опускает вниз. Боты летят почти идеально — ошибаться нельзя. Первое место формы не даёт: оно открывает чип «Транспорт» — и ???</li></ul><h3 id="chips" data-v-59e5698c>Чипы технокрови</h3><p data-v-59e5698c>Сама техноорганическая кровь больше ничего не даёт — у неё <b data-v-59e5698c>чипы</b>. Они встают в <b data-v-59e5698c>нагрудник Боевого костюма</b>: три гнезда, у «+1» четыре, у «+2» пять. Чипы собирают и улучшают только у <b data-v-59e5698c>терминала Древней фабрики</b> или в <b data-v-59e5698c>Портативном терминале</b> — кнопка «Чипы»; новый чип выходит своей первой редкостью. <b data-v-59e5698c>Вставить</b> — ПКМ чипом в руке, где угодно; <b data-v-59e5698c>Shift + ПКМ</b> чипом — гнёзда: клик по чипу снимает его. Улучшают только вставленный чип — у терминала, ЛКМ по нему в гнезде.</p>', 13)),
        createBaseVNode("div", _hoisted_16, [
          (openBlock(), createElementBlock(Fragment, null, renderList(chipGroups, (g) => {
            return createBaseVNode("figure", {
              key: g.kind,
              class: "chipx-group"
            }, [
              createBaseVNode("div", _hoisted_17, [
                (openBlock(), createElementBlock(Fragment, null, renderList(RARITIES, (r) => {
                  return createBaseVNode("span", {
                    key: r.id,
                    class: "chipx-cell",
                    title: r.title
                  }, [
                    chipPic(g.kind, r.id) ? (openBlock(), createElementBlock("img", {
                      key: 0,
                      src: chipPic(g.kind, r.id),
                      alt: `${g.title}, ${r.title}`,
                      class: "chipx-pic"
                    }, null, 8, _hoisted_19)) : createCommentVNode("", true)
                  ], 8, _hoisted_18);
                }), 64))
              ]),
              createBaseVNode("figcaption", null, [
                createBaseVNode("b", null, toDisplayString(g.title), 1),
                _cache[8] || (_cache[8] = createTextVNode()),
                createBaseVNode("span", _hoisted_20, "— " + toDisplayString(g.note) + ": все чипы группы выглядят одинаково, с редкостью меняется только фон", 1)
              ])
            ]);
          }), 64))
        ]),
        _cache[20] || (_cache[20] = createBaseVNode("p", { class: "small" }, [
          createTextVNode("Два одинаковых чипа не встают: необычное и эпическое здоровье вместе — нельзя, броня и здоровье — можно. "),
          createBaseVNode("b", null, "Способность — только одна."),
          createTextVNode(" Снятый чип забирает своё сразу: дрон улетает, лодка исчезает.")
        ], -1)),
        createBaseVNode("p", _hoisted_21, [
          _cache[9] || (_cache[9] = createTextVNode("Редкости — ", -1)),
          (openBlock(), createElementBlock(Fragment, null, renderList(RARITIES, (r, i) => {
            return createBaseVNode("span", {
              key: r.id
            }, [
              createBaseVNode("span", {
                style: normalizeStyle({ color: r.colour })
              }, toDisplayString(r.title), 5),
              createTextVNode(toDisplayString(i + 1 === RARITIES.length ? "" : ", "), 1)
            ]);
          }), 64)),
          _cache[10] || (_cache[10] = createTextVNode(". Каждая следующая вдвое дороже предыдущей; улучшение до редкости стоит столько же, сколько чип этой редкости. Детали — древние детали фабрики.", -1))
        ]),
        createBaseVNode("div", _hoisted_22, [
          createBaseVNode("table", null, [
            _cache[11] || (_cache[11] = createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                createBaseVNode("th", null, "Редкость"),
                createBaseVNode("th", null, "Атака"),
                createBaseVNode("th", null, "Защита"),
                createBaseVNode("th", null, "Способность")
              ])
            ], -1)),
            createBaseVNode("tbody", null, [
              (openBlock(), createElementBlock(Fragment, null, renderList(chipPrices, (row, i) => {
                return createBaseVNode("tr", { key: i }, [
                  createBaseVNode("th", {
                    scope: "row",
                    style: normalizeStyle({ color: RARITIES[i].colour })
                  }, toDisplayString(row[0]), 5),
                  createBaseVNode("td", null, toDisplayString(row[1]), 1),
                  createBaseVNode("td", null, toDisplayString(row[2]), 1),
                  createBaseVNode("td", {
                    class: normalizeClass({ none: row[3] === "—" })
                  }, toDisplayString(row[3]), 3)
                ]);
              }), 64))
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_23, [
          createBaseVNode("table", _hoisted_24, [
            _cache[12] || (_cache[12] = createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                createBaseVNode("th", null, "Чип"),
                createBaseVNode("th", { class: "chipx-gcol" }, "Группа"),
                createBaseVNode("th", null, "Редкости"),
                createBaseVNode("th", null, "По редкостям, от первой")
              ])
            ], -1)),
            createBaseVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(chipKinds), (k) => {
                return openBlock(), createElementBlock("tr", {
                  key: k.kind
                }, [
                  createBaseVNode("th", _hoisted_25, [
                    k.pic ? (openBlock(), createElementBlock("img", {
                      key: 0,
                      src: k.pic,
                      alt: "",
                      class: "chipx-pic chipx-small"
                    }, null, 8, _hoisted_26)) : createCommentVNode("", true),
                    createTextVNode(toDisplayString(k.name), 1)
                  ]),
                  createBaseVNode("td", _hoisted_27, toDisplayString(k.group), 1),
                  createBaseVNode("td", _hoisted_28, toDisplayString(k.span), 1),
                  createBaseVNode("td", _hoisted_29, toDisplayString(k.what), 1)
                ]);
              }), 128))
            ])
          ])
        ]),
        _cache[21] || (_cache[21] = createBaseVNode("p", { class: "small muted" }, "Огонь и молния срабатывают от удара в ближнем бою; удары способностей их не будят.", -1)),
        createBaseVNode("div", _hoisted_30, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(abilityChips), (c) => {
            return openBlock(), createElementBlock("article", {
              key: c.kind,
              class: "chipx-ability"
            }, [
              c.pic ? (openBlock(), createElementBlock("img", {
                key: 0,
                src: c.pic,
                alt: "",
                class: "chipx-pic"
              }, null, 8, _hoisted_31)) : createCommentVNode("", true),
              createBaseVNode("div", null, [
                createBaseVNode("h4", null, toDisplayString(c.name), 1),
                c.kind === "boots" ? (openBlock(), createElementBlock("p", _hoisted_32, "Улучшают двойной прыжок Боевого костюма до полёта: прыгните, в воздухе нажмите прыжок ещё раз и держите — из-под ног бьёт огонь, сапоги поднимают, разгоняясь до 10 блоков/с, WASD ведут. Тяга — 2,5 секунды (у легендарных — 4); тратится, только пока сапоги работают, и заряжается всё остальное время. Шкала — над хотбаром.")) : c.kind === "drone" ? (openBlock(), createElementBlock("p", _hoisted_33, "Квадрокоптер над левым плечом. Раз в 8 секунд возвращает деление голода, раз в 1,5 секунды бьёт красным лазером ближайшего враждебного моба в 10 блоках — 3 урона (легендарный — 5). Убить его нельзя.")) : c.kind === "transport" ? (openBlock(), createElementBlock("p", _hoisted_34, [..._cache[13] || (_cache[13] = [
                  createTextVNode("Пустой рукой держите ПКМ ", -1),
                  createBaseVNode("b", null, "4 секунды", -1),
                  createTextVNode(", глядя куда угодно, — внизу заполняется шкала. Прилетает дрон, на поводке у него двухместная лодка. Первый севший — пилот, второй — пассажир. Пилот летит туда, куда смотрит: W — вперёд, S — назад, A/D — вбок, пробел — вверх; вдвое быстрее счастливого гаста. ", -1),
                  createBaseVNode("b", null, "Shift", -1),
                  createTextVNode(" — выйти где угодно: высоко над землёй вы медленно падаете и приземляетесь без урона. Дрон всегда висит над лодкой, кто бы ей ни правил. Лодка исчезает, если снять чип или выйти из игры.", -1)
                ])])) : c.kind === "stasis" ? (openBlock(), createElementBlock("p", _hoisted_35, [..._cache[14] || (_cache[14] = [
                  createTextVNode("Как стазис-модуль из Dead Space 2. Пустой рукой держите ПКМ ", -1),
                  createBaseVNode("b", null, "2 секунды", -1),
                  createTextVNode(", глядя куда угодно, даже в небо; над хотбаром заполняется шкала. Из руки летит сгусток туда, куда вы смотрите, и лопается о блок или врага: все враги рядом почти замирают — 3 секунды у редкого, 4 у эпического, 5,5 у легендарного. ", -1),
                  createBaseVNode("b", null, "Перезарядки нет", -1),
                  createTextVNode(": держите дальше — следующий сгусток через 2 секунды.", -1)
                ])])) : (openBlock(), createElementBlock("p", _hoisted_36, "Чип защиты: его можно носить вместе со способностью. Каждая N-я атака по вам — удар или снаряд — проходит насквозь: ни урона, ни отбрасывания. Необычный чип — каждая 5-я, редкий — 4-я, эпический — 3-я, легендарный — 2-я."))
              ])
            ]);
          }), 128))
        ]),
        _cache[22] || (_cache[22] = createBaseVNode("p", { class: "small muted" }, "Легендарная способность, собранная или улучшенная, требует ещё и незеритовый слиток. Транспорт бывает только легендарным.", -1)),
        _cache[23] || (_cache[23] = createBaseVNode("h3", { id: "titles" }, "Звания", -1)),
        _cache[24] || (_cache[24] = createBaseVNode("p", null, [
          createTextVNode("Кто прошёл свою кровь до конца — "),
          createBaseVNode("b", null, "последняя форма"),
          createTextVNode(", "),
          createBaseVNode("b", null, "свой доспех целиком"),
          createTextVNode(" и "),
          createBaseVNode("b", null, "корона крови"),
          createTextVNode(" в инвентаре, — получает её звание. Весь сервер видит в чате: "),
          createBaseVNode("i", null, "«ViRuS стал Королём в Чёрном»"),
          createTextVNode(", а звание навсегда встаёт перед ником префиксом и переливается цветами редкостей короны и доспеха.")
        ], -1)),
        createBaseVNode("div", _hoisted_37, [
          createBaseVNode("table", null, [
            _cache[15] || (_cache[15] = createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                createBaseVNode("th", null, "Звание"),
                createBaseVNode("th", null, "Кровь"),
                createBaseVNode("th", null, "Корона"),
                createBaseVNode("th", null, "Доспех")
              ])
            ], -1)),
            createBaseVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(titles), (t) => {
                var _a;
                return openBlock(), createElementBlock("tr", {
                  key: t.name
                }, [
                  createBaseVNode("th", _hoisted_38, [
                    createBaseVNode("span", {
                      class: "btitle",
                      style: normalizeStyle(t.style)
                    }, toDisplayString(t.name), 5)
                  ]),
                  createBaseVNode("td", null, [
                    createVNode(_sfc_main$t, {
                      colour: t.line.colour
                    }, null, 8, ["colour"]),
                    createTextVNode(toDisplayString(t.line.title), 1)
                  ]),
                  createBaseVNode("td", _hoisted_39, [
                    t.icon ? (openBlock(), createElementBlock("img", {
                      key: 0,
                      src: t.icon,
                      alt: ""
                    }, null, 8, _hoisted_40)) : createCommentVNode("", true),
                    createTextVNode(toDisplayString((_a = t.item) == null ? void 0 : _a.name), 1)
                  ]),
                  createBaseVNode("td", null, toDisplayString(t.armour), 1)
                ]);
              }), 128))
            ])
          ])
        ]),
        _cache[25] || (_cache[25] = createStaticVNode('<p class="small muted" data-v-59e5698c>Последняя форма бездны — сама кровь бездны: форм у неё нет, и доспех ей не нужен — хватает Все-Чёрного. Техноорганической крови тоже хватает формы и Антихриста. Хранителем Неба назначает сам Архонт Зенита: собирать для этого ничего не нужно.</p><h3 data-v-59e5698c>Путеводитель</h3><p data-v-59e5698c>Сразу после крови выбирается голос, что будет с вами в пути: он даёт советы, рассказывает легенды и отзывается на то, что с вами происходит. Каждая реплика звучит один раз.</p><div class="tbl" data-v-59e5698c><table data-v-59e5698c><thead data-v-59e5698c><tr data-v-59e5698c><th data-v-59e5698c>Голос</th><th data-v-59e5698c>Какой</th><th data-v-59e5698c>Что знает</th></tr></thead><tbody data-v-59e5698c><tr data-v-59e5698c><td data-v-59e5698c>Путеводитель</td><td data-v-59e5698c>старый хранитель знаний о клинках: тёплый, насмешливый, говорит загадками</td><td data-v-59e5698c>все секреты пепельной, небесной и ночной крови и Терра крови; о технокрови — ничего; бездну считает злом и пути к ней не назовёт</td></tr><tr data-v-59e5698c><td data-v-59e5698c>ZorahM-GPT</td><td data-v-59e5698c>разум Древней фабрики: обидчивый, язвительный, драматичный, с комплексом бога; презирает органику и не скрывает своих целей</td><td data-v-59e5698c>путь технокрови — точно; формы других кровей — догадками; о бездне наслышан, но считает её слабой</td></tr><tr data-v-59e5698c><td data-v-59e5698c>Наблюдатель</td><td data-v-59e5698c>древний свидетель: торжественный и печальный, рассказывает легенды о Все-Чёрном</td><td data-v-59e5698c>о начальных кровях и технокрови — почти ничего; единственный знает путь к крови бездны и все её особенности</td></tr></tbody></table></div><p class="small muted" data-v-59e5698c>Кровь бездны всегда слышит Наблюдателя, техноорганическая — ZorahM-GPT: их выбор голоса не касается. Дороги ко всем постройкам — от кузни и храмов до Проклятого замка, Терра-подземелья и Забытого мира — знают все трое и подскажут, пока вы там не побывали.</p><h3 data-v-59e5698c>Поручения голосов</h3><p data-v-59e5698c>Раз в игровые сутки ваш голос просит о чём-то небольшом: собрать урожай, посидеть у костра, посмотреть на звёзды, отдать немного меди. У каждого голоса поручения свои. Счёт идёт над хотбаром, а плата — <b data-v-59e5698c>2 осколка любых святилищ на выбор</b>; каждое седьмое поручение платит 6. Не успели до рассвета — ничего страшного. Отключить поручения можно в настройках.</p><h3 data-v-59e5698c>Книги</h3><p data-v-59e5698c>Выбрав кровь, игрок получает <b data-v-59e5698c>книгу своей крови</b>; сразу за обложкой — «Первые шаги»: чем найти святилище, что даёт первое испытание и какой клинок добыть первым. Оператор сервера получает ещё и <b data-v-59e5698c>книгу хранителя</b> — её первые страницы стали панелью с кнопками.</p>', 9))
      ]);
    };
  }
};
const BloodSection = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-59e5698c"]]);
const _hoisted_1$2 = { id: "trophies" };
const _hoisted_2$2 = {
  class: "filters",
  role: "group",
  "aria-label": "Тип достижения"
};
const _hoisted_3$1 = ["aria-pressed", "onClick"];
const _hoisted_4$1 = { class: "chip-count" };
const _hoisted_5$1 = {
  key: 0,
  class: "advs"
};
const _hoisted_6$1 = ["title"];
const _hoisted_7$1 = ["src"];
const _hoisted_8$1 = { class: "toast-head" };
const _hoisted_9$1 = { class: "toast-title" };
const _hoisted_10$1 = { class: "quote" };
const _hoisted_11$1 = { class: "cond" };
const _hoisted_12 = {
  key: 1,
  class: "empty"
};
const _sfc_main$2 = {
  __name: "TrophiesSection",
  setup(__props) {
    const FRAMES = [["all", "Все"], ["task", "Задачи"], ["goal", "Цели"], ["challenge", "Испытания"]];
    const frame2 = ref("all");
    const TOAST = { task: "Достижение получено!", goal: "Цель достигнута!", challenge: "Испытание завершено!" };
    const counts = computed(() => {
      const all = achievementGroups.value.flatMap((g) => g.cards);
      return Object.fromEntries(FRAMES.map(([key]) => [key, key === "all" ? all.length : all.filter((a) => a.frame === key).length]));
    });
    const cards = computed(() => achievementGroups.value.flatMap((g) => g.cards).filter((a) => frame2.value === "all" || a.frame === frame2.value));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$2, [
        createVNode(_sfc_main$j, {
          title: "Достижения",
          icon: "royal_clock"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", { class: "lead" }, "Отдельная вкладка в меню достижений.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_2$2, [
          (openBlock(), createElementBlock(Fragment, null, renderList(FRAMES, ([key, title]) => {
            return createBaseVNode("button", {
              key,
              type: "button",
              class: "chip",
              "aria-pressed": String(frame2.value === key),
              onClick: ($event) => frame2.value = key
            }, [
              createTextVNode(toDisplayString(title), 1),
              createBaseVNode("span", _hoisted_4$1, toDisplayString(counts.value[key]), 1)
            ], 8, _hoisted_3$1);
          }), 64))
        ]),
        cards.value.length ? (openBlock(), createElementBlock("div", _hoisted_5$1, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(cards.value, (a) => {
            return openBlock(), createElementBlock("article", {
              key: a.key,
              class: "adv"
            }, [
              createBaseVNode("div", {
                class: normalizeClass(["toast", `t-${a.frame}`])
              }, [
                createBaseVNode("div", {
                  class: normalizeClass(["frame", `f-${a.frame}`]),
                  title: a.caption
                }, [
                  a.icon ? (openBlock(), createElementBlock("img", {
                    key: 0,
                    src: a.icon,
                    alt: ""
                  }, null, 8, _hoisted_7$1)) : a.gem ? (openBlock(), createElementBlock("span", {
                    key: 1,
                    class: "gem",
                    style: normalizeStyle({ "--gem": a.gem })
                  }, null, 4)) : createCommentVNode("", true)
                ], 10, _hoisted_6$1),
                createBaseVNode("div", null, [
                  createBaseVNode("p", _hoisted_8$1, toDisplayString(TOAST[a.frame] || a.frameLabel), 1),
                  createBaseVNode("h4", _hoisted_9$1, toDisplayString(a.title), 1)
                ])
              ], 2),
              createBaseVNode("p", _hoisted_10$1, "«" + toDisplayString(a.description) + "»", 1),
              createBaseVNode("p", _hoisted_11$1, toDisplayString(a.condition), 1)
            ]);
          }), 128))
        ])) : createCommentVNode("", true),
        !cards.value.length ? (openBlock(), createElementBlock("p", _hoisted_12, "Ни одного достижения по этому слову.")) : createCommentVNode("", true)
      ]);
    };
  }
};
const _hoisted_1$1 = { id: "admin" };
const _hoisted_2$1 = { class: "twocol" };
const _hoisted_3 = { class: "term" };
const _hoisted_4 = { class: "term-bar" };
const _hoisted_5 = { class: "term" };
const _hoisted_6 = { class: "term-bar" };
const _hoisted_7 = { class: "term-body" };
const _hoisted_8 = { class: "t-k" };
const _hoisted_9 = { class: "t-v" };
const _hoisted_10 = {
  key: 1,
  class: "t-c"
};
const _hoisted_11 = {
  class: "sr-only",
  "aria-live": "polite"
};
const _sfc_main$1 = {
  __name: "AdminSection",
  setup(__props) {
    const copied = ref("");
    async function copy(e, which, shell) {
      const text = e.currentTarget.closest(".term").querySelector("code").textContent;
      const lines = shell ? text.split("\n").filter((l) => l.startsWith("$ ")).map((l) => l.slice(2)) : text.split("\n").filter((l) => l.trim());
      try {
        await navigator.clipboard.writeText(lines.join("\n") + "\n");
        copied.value = which;
      } catch (err) {
        copied.value = "";
      }
      setTimeout(() => {
        if (copied.value === which) copied.value = "";
      }, 1800);
    }
    const CONFIG = [
      ["progression", null, ""],
      ["  mastery-multiplier", "1.0", "скорость роста мастерства"],
      ["  bloodlines", "true", "родословные и привязка клинков к крови"],
      ["sanctums", null, ""],
      ["  build-radius", "160.0", "с какого расстояния поднимается постройка"],
      ["  roam-minutes", "5", "через сколько минут исчезает место, рядом с которым никого нет; 0 — никогда"],
      ["  leave-radius", "100.0", "что значит «рядом»: сколько блоков от стен"],
      ["  boss-health-multiplier", "1.0", "здоровье стражей для больших компаний"],
      ["  raid-relic-chance", "0.15", "шанс ядра в рейде фабрики"],
      ["abilities", null, ""],
      ["  cooldown-seconds", "…", "перезарядки способностей, по клинкам"],
      ["bound-drops", null, ""],
      ["  items", "[all_black]", "клинки, которые не теряются при смерти"]
    ];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$1, [
        createVNode(_sfc_main$j, {
          title: "Для администратора",
          icon: "ancient_part"
        }),
        createBaseVNode("div", _hoisted_2$1, [
          createBaseVNode("figure", _hoisted_3, [
            createBaseVNode("figcaption", _hoisted_4, [
              _cache[2] || (_cache[2] = createBaseVNode("span", {
                class: "term-dots",
                "aria-hidden": "true"
              }, [
                createBaseVNode("i"),
                createBaseVNode("i"),
                createBaseVNode("i")
              ], -1)),
              _cache[3] || (_cache[3] = createTextVNode("Установка ", -1)),
              createBaseVNode("button", {
                type: "button",
                class: "term-copy",
                onClick: _cache[0] || (_cache[0] = ($event) => copy($event, "install", true))
              }, toDisplayString(copied.value === "install" ? "Скопировано" : "Копировать"), 1)
            ]),
            _cache[4] || (_cache[4] = createStaticVNode('<pre class="term-body"><code><span class="t-c"># собрать плагин (нужна Java 21+; на Windows — gradlew.bat build)</span>\n<span class="t-p">$</span> ./gradlew build\n<span class="t-c"># положить в папку плагинов сервера Paper 1.21.11</span>\n<span class="t-p">$</span> cp build/libs/virusswords-1.0.0.jar server/plugins/\n<span class="t-c"># раздать ресурспак (клиент 1.21.6+): строка в server.properties</span>\n<span class="t-k">resource-pack</span>=<span class="t-v">https://…/VirusSwords-ResourcePack.zip</span>\n<span class="t-c"># первый запуск: плагин сам ставит датапак достижений</span>\n<span class="t-c"># и один раз перезагружает данные</span>\n<span class="t-p">$</span> java -jar paper.jar --nogui\n<span class="t-ok">[VirusSwords] Enabling VirusSwords v1.0.0</span><span class="term-caret" aria-hidden="true"></span></code></pre>', 1))
          ]),
          createBaseVNode("figure", _hoisted_5, [
            createBaseVNode("figcaption", _hoisted_6, [
              _cache[5] || (_cache[5] = createBaseVNode("span", {
                class: "term-dots",
                "aria-hidden": "true"
              }, [
                createBaseVNode("i"),
                createBaseVNode("i"),
                createBaseVNode("i")
              ], -1)),
              _cache[6] || (_cache[6] = createTextVNode("Главное в config.yml ", -1)),
              createBaseVNode("button", {
                type: "button",
                class: "term-copy",
                onClick: _cache[1] || (_cache[1] = ($event) => copy($event, "config", false))
              }, toDisplayString(copied.value === "config" ? "Скопировано" : "Копировать"), 1)
            ]),
            createBaseVNode("pre", _hoisted_7, [
              createBaseVNode("code", null, [
                (openBlock(), createElementBlock(Fragment, null, renderList(CONFIG, ([key, value, note], i) => {
                  return openBlock(), createElementBlock(Fragment, { key: i }, [
                    createBaseVNode("span", _hoisted_8, toDisplayString(key), 1),
                    _cache[8] || (_cache[8] = createTextVNode(":", -1)),
                    value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      _cache[7] || (_cache[7] = createTextVNode()),
                      createBaseVNode("span", _hoisted_9, toDisplayString(value), 1)
                    ], 64)) : createCommentVNode("", true),
                    note ? (openBlock(), createElementBlock("span", _hoisted_10, "  # " + toDisplayString(note), 1)) : createCommentVNode("", true),
                    _cache[9] || (_cache[9] = createTextVNode("\n", -1))
                  ], 64);
                }), 64))
              ])
            ])
          ])
        ]),
        createBaseVNode("p", _hoisted_11, toDisplayString(copied.value ? "Скопировано в буфер обмена" : ""), 1)
      ]);
    };
  }
};
const _hoisted_1 = { class: "shell" };
const _hoisted_2 = {
  id: "main",
  tabindex: "-1"
};
const _sfc_main = {
  __name: "App",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createVNode(_sfc_main$q),
        createVNode(_sfc_main$p),
        _cache[0] || (_cache[0] = createBaseVNode("a", {
          class: "skip",
          href: "#main"
        }, "Перейти к содержанию", -1)),
        createVNode(_sfc_main$D),
        createBaseVNode("div", _hoisted_1, [
          createBaseVNode("main", _hoisted_2, [
            createVNode(_sfc_main$y),
            createVNode(_sfc_main$e),
            createVNode(_sfc_main$i),
            createVNode(PatchesSection),
            createVNode(_sfc_main$g),
            createVNode(_sfc_main$f),
            createVNode(_sfc_main$d),
            createVNode(_sfc_main$b),
            createVNode(_sfc_main$8),
            createVNode(_sfc_main$7),
            createVNode(_sfc_main$6),
            createVNode(ApocalypseSection),
            createVNode(BloodSection),
            createVNode(_sfc_main$2),
            createVNode(_sfc_main$1)
          ])
        ]),
        createVNode(_sfc_main$k),
        createVNode(_sfc_main$r),
        createVNode(_sfc_main$o),
        createVNode(_sfc_main$n),
        createVNode(_sfc_main$m),
        createVNode(_sfc_main$l)
      ], 64);
    };
  }
};
createApp(_sfc_main).mount("#app");
const edges = (el) => {
  const max = el.scrollWidth - el.clientWidth;
  el.classList.toggle("more-left", max > 1 && el.scrollLeft > 1);
  el.classList.toggle("more-right", max > 1 && el.scrollLeft < max - 1);
};
let queued = false;
const markAll = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    document.querySelectorAll(".tbl").forEach(edges);
  });
};
document.addEventListener("scroll", (e) => {
  var _a;
  if ((_a = e.target.classList) == null ? void 0 : _a.contains("tbl")) edges(e.target);
}, { capture: true, passive: true });
addEventListener("resize", markAll);
new MutationObserver(markAll).observe(document.getElementById("app"), { childList: true, subtree: true });
markAll();
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#w-"]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const id = a.getAttribute("href").slice(3);
  if (!item(id)) return;
  e.preventDefault();
  openItem(id);
});
function hold(el, block) {
  if (!el) return;
  const put = () => el.scrollIntoView({ block, behavior: "instant" });
  put();
  const watch2 = new ResizeObserver(put);
  watch2.observe(document.querySelector("main") || document.body);
  const stop = () => {
    watch2.disconnect();
    for (const t of ["wheel", "touchstart", "keydown", "pointerdown"]) removeEventListener(t, stop, true);
  };
  for (const t of ["wheel", "touchstart", "keydown", "pointerdown"]) addEventListener(t, stop, { capture: true, passive: true });
  const later = () => setTimeout(stop, 800);
  if (document.readyState === "complete") later();
  else addEventListener("load", later, { once: true });
}
nextTick(() => {
  const hash = location.hash.slice(1);
  if (hash.startsWith("w-") && item(hash.slice(2))) {
    hold(document.getElementById(hash), "center");
    openItem(hash.slice(2));
  } else if (hash) hold(document.getElementById(hash), "start");
});
