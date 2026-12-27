import { w as watch, c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, F as Fragment, f as renderList, x as withDirectives, y as vModelText, e as createTextVNode, i as createCommentVNode, k as ref, p as computed, a as openBlock, t as toDisplayString } from "./vue.js";
import { _ as _sfc_main$1 } from "./PageHead.js";
import { m as materials, w as weapons, c as armour, O as ORDER, b as bloods, d as brief } from "./index.js";
import { s as shelves } from "./howto.js";
import { f as find } from "./words.js";
import { c as codex } from "./codex.js";
import "./Lamps.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "arms-bar" };
const _hoisted_3 = {
  class: "picks",
  role: "group",
  "aria-label": "Что показать"
};
const _hoisted_4 = ["aria-pressed", "onClick"];
const _hoisted_5 = { class: "arms-ask" };
const _hoisted_6 = {
  key: 0,
  class: "part",
  role: "status"
};
const _hoisted_7 = ["data-tint"];
const _hoisted_8 = { class: "rack-name" };
const _hoisted_9 = ["src"];
const _hoisted_10 = { class: "rack-row" };
const _hoisted_11 = ["href"];
const _hoisted_12 = ["src"];
const _hoisted_13 = {
  key: 0,
  class: "mute"
};
const _hoisted_14 = { key: 0 };
const _hoisted_15 = ["href"];
const tab = ref("blades"), ask = ref("");
const _sfc_main = {
  __name: "Arsenal",
  props: { hash: String },
  setup(__props) {
    const props = __props;
    const TABS = [["blades", "Клинки"], ["armour", "Доспехи"], ["things", "Вещи"]];
    watch(() => props.hash, (h) => {
      const id = (h || "").slice(1);
      if (TABS.some((t) => t[0] === id)) tab.value = id;
    }, { immediate: true });
    const PAGES = { "Карты таро": ["arsenal/tarot/", "Разложить всю колоду"], "Забытые реликвии": ["arsenal/keepsakes/", "Сравнить их и узнать, как улучшить"] };
    const order = codex.items.map((i) => i.id);
    const all = (i) => {
      var _a;
      return [i.name, ((_a = brief[i.id]) == null ? void 0 : _a[1]) || "", ...i.lore, ...i.abilities.map((a) => a.name + " " + a.text)].join(" ");
    };
    const fits = (i) => !ask.value.trim() || find(ask.value, all(i));
    const racks = computed(() => {
      if (tab.value === "things") return shelves.concat([["Карты таро", materials.filter((m) => m.id.startsWith("tarot_")).map((m) => m.id)]]).map(([name, ids]) => ({ name, items: ids.map((id) => materials.find((m) => m.id === id)).filter((m) => m && fits(m)) })).filter((r) => r.items.length);
      const list = (tab.value === "blades" ? weapons : armour).filter(fits);
      return [...ORDER, ""].map((id) => ({
        id,
        name: id ? bloods[id].full : "Отвечают любой крови",
        items: list.filter((i) => (i.blood || "") === id).sort((a, b) => (a.form || 0) - (b.form || 0) || order.indexOf(a.id) - order.indexOf(b.id))
      })).filter((r) => r.items.length);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Арсенал",
          arts: ["blades"]
        }, {
          default: withCtx(() => [..._cache[2] || (_cache[2] = [
            createBaseVNode("p", null, "Всё, что можно взять в руки или надеть. Нажмите на вещь: там по шагам написано, как её получить.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            (openBlock(), createElementBlock(Fragment, null, renderList(TABS, ([id, name]) => {
              return createBaseVNode("button", {
                key: id,
                type: "button",
                class: "pick",
                "aria-pressed": tab.value === id,
                onClick: ($event) => tab.value = id
              }, toDisplayString(name), 9, _hoisted_4);
            }), 64))
          ]),
          createBaseVNode("label", _hoisted_5, [
            _cache[3] || (_cache[3] = createBaseVNode("span", { class: "hide" }, "Название или слово из описания", -1)),
            withDirectives(createBaseVNode("input", {
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => ask.value = $event),
              type: "search",
              placeholder: "Название или слово"
            }, null, 512), [
              [vModelText, ask.value]
            ])
          ])
        ]),
        !racks.value.length ? (openBlock(), createElementBlock("p", _hoisted_6, [
          _cache[4] || (_cache[4] = createTextVNode("Ничего такого нет. Попробуйте другое слово или загляните в соседнюю вкладку. ", -1)),
          createBaseVNode("button", {
            type: "button",
            class: "link",
            onClick: _cache[1] || (_cache[1] = ($event) => ask.value = "")
          }, "Показать всё")
        ])) : createCommentVNode("", true),
        (openBlock(true), createElementBlock(Fragment, null, renderList(racks.value, (r) => {
          return openBlock(), createElementBlock("section", {
            key: r.name,
            class: "rack",
            "data-tint": r.id || null
          }, [
            createBaseVNode("h2", _hoisted_8, [
              r.id ? (openBlock(), createElementBlock("img", {
                key: 0,
                src: `banners/${r.id}-mark.webp`,
                alt: "",
                width: "54",
                height: "54"
              }, null, 8, _hoisted_9)) : createCommentVNode("", true),
              createTextVNode(toDisplayString(r.name), 1)
            ]),
            createBaseVNode("ul", _hoisted_10, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(r.items, (i) => {
                return openBlock(), createElementBlock("li", {
                  key: i.id
                }, [
                  createBaseVNode("a", {
                    href: `item/${i.id}/`
                  }, [
                    createBaseVNode("img", {
                      class: "pixel",
                      src: i.icon,
                      alt: "",
                      width: "128",
                      height: "128",
                      loading: "lazy"
                    }, null, 8, _hoisted_12),
                    createBaseVNode("b", null, toDisplayString(i.name), 1),
                    i.form > 1 ? (openBlock(), createElementBlock("span", _hoisted_13, "с " + toDisplayString(i.form) + "-й формы", 1)) : createCommentVNode("", true)
                  ], 8, _hoisted_11)
                ]);
              }), 128))
            ]),
            PAGES[r.name] ? (openBlock(), createElementBlock("p", _hoisted_14, [
              createBaseVNode("a", {
                href: PAGES[r.name][0]
              }, toDisplayString(PAGES[r.name][1]), 9, _hoisted_15)
            ])) : createCommentVNode("", true)
          ], 8, _hoisted_7);
        }), 128))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
