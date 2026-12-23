import { w as watch, c as createElementBlock, B as createVNode, C as withCtx, b as createBaseVNode, F as Fragment, e as renderList, i as createTextVNode, x as withDirectives, G as vModelSelect, u as unref, j as createCommentVNode, y as vModelText, t as toDisplayString, k as ref, p as computed, a as openBlock } from "./vue.js";
import { _ as _sfc_main$1 } from "./PageHead.js";
import { b as bloods, O as ORDER, z as plural, B as thing, m as materials, w as weapons, c as armour, d as brief } from "./index.js";
import { s as shelves } from "./howto.js";
import { f as find } from "./words.js";
import { c as codex } from "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = {
  class: "rack-tabs",
  role: "group",
  "aria-label": "Что показать"
};
const _hoisted_3 = ["aria-pressed", "onClick"];
const _hoisted_4 = { class: "ask-line" };
const _hoisted_5 = ["value"];
const _hoisted_6 = { key: 0 };
const _hoisted_7 = ["value"];
const _hoisted_8 = { class: "ask-word" };
const _hoisted_9 = {
  class: "soft",
  role: "status"
};
const _hoisted_10 = {
  key: 0,
  class: "deep"
};
const _hoisted_11 = ["data-field"];
const _hoisted_12 = { class: "rack-name" };
const _hoisted_13 = ["src"];
const _hoisted_14 = { class: "rack-row" };
const _hoisted_15 = ["href"];
const _hoisted_16 = ["src"];
const _hoisted_17 = { key: 0 };
const tab = ref("blades"), blood = ref(""), ability = ref(""), ask = ref("");
const _sfc_main = {
  __name: "Catalog",
  props: { hash: String },
  setup(__props) {
    const props = __props;
    const TABS = [["blades", "Клинки"], ["armour", "Доспехи"], ["things", "Вещи"]];
    watch(() => props.hash, (h) => {
      const id = (h || "").slice(1);
      if (TABS.some((t) => t[0] === id)) tab.value = id;
    }, { immediate: true });
    const order = codex.items.map((i) => i.id);
    const rank = Object.keys(codex.rarities);
    const KINDS = [["", "умеют что угодно"], ["f", "переносят меня"], ["h", "лечат"], ["s", "держат врага"], ["b", "жгут"], ["r", "бьют издалека"], ["c", "хороши против толпы"]];
    const all = (i) => {
      var _a;
      return [i.name, ((_a = brief[i.id]) == null ? void 0 : _a[1]) || "", ...i.lore, ...i.abilities.map((a) => a.name + " " + a.text)].join(" ");
    };
    const fits = (i) => {
      var _a;
      return (!blood.value || (blood.value === "any" ? !i.blood : i.blood === blood.value || ((_a = i.alsoBlood) == null ? void 0 : _a.includes(blood.value)))) && (!ability.value || brief[i.id][0].includes(ability.value)) && (!ask.value.trim() || find(ask.value, all(i)));
    };
    const racks = computed(() => {
      if (tab.value === "things") return shelves.concat([["Карты таро", materials.filter((m) => m.id.startsWith("tarot_")).map((m) => m.id)]]).map(([name, ids]) => ({ name, items: ids.map((id) => materials.find((m) => m.id === id)).filter((m) => m && (!ask.value.trim() || find(ask.value, all(m)))) })).filter((r) => r.items.length);
      const list = (tab.value === "blades" ? weapons : armour).filter(fits);
      return [...ORDER, ""].map((id) => ({
        id,
        name: id ? bloods[id].full : "Для любой крови",
        items: list.filter((i) => (i.blood || "") === id).sort((a, b) => (a.form || 0) - (b.form || 0) || rank.indexOf(a.rarity) - rank.indexOf(b.rarity) || order.indexOf(a.id) - order.indexOf(b.id))
      })).filter((r) => r.items.length);
    });
    const count = computed(() => racks.value.reduce((n, r) => n + r.items.length, 0));
    const reset = () => {
      blood.value = ability.value = ask.value = "";
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, { title: "Каталог" }, {
          default: withCtx(() => [..._cache[3] || (_cache[3] = [
            createBaseVNode("p", null, "Всё, что можно взять в руки. Нажмите на вещь — там по шагам написано, как её получить.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_2, [
          (openBlock(), createElementBlock(Fragment, null, renderList(TABS, ([id, name]) => {
            return createBaseVNode("button", {
              key: id,
              type: "button",
              class: "pick",
              "aria-pressed": tab.value === id,
              onClick: ($event) => tab.value = id
            }, toDisplayString(name), 9, _hoisted_3);
          }), 64))
        ]),
        createBaseVNode("div", _hoisted_4, [
          tab.value !== "things" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            createBaseVNode("label", null, [
              _cache[6] || (_cache[6] = createTextVNode("Моя кровь ", -1)),
              withDirectives(createBaseVNode("select", {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => blood.value = $event)
              }, [
                _cache[4] || (_cache[4] = createBaseVNode("option", { value: "" }, "любая", -1)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(ORDER), (id) => {
                  return openBlock(), createElementBlock("option", {
                    key: id,
                    value: id
                  }, toDisplayString(unref(bloods)[id].name.toLowerCase()), 9, _hoisted_5);
                }), 128)),
                _cache[5] || (_cache[5] = createBaseVNode("option", { value: "any" }, "без крови", -1))
              ], 512), [
                [vModelSelect, blood.value]
              ]),
              tab.value === "blades" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createTextVNode(", ")
              ], 64)) : createCommentVNode("", true)
            ]),
            tab.value === "blades" ? (openBlock(), createElementBlock("label", _hoisted_6, [
              _cache[7] || (_cache[7] = createTextVNode("нужны клинки, которые ", -1)),
              withDirectives(createBaseVNode("select", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => ability.value = $event)
              }, [
                (openBlock(), createElementBlock(Fragment, null, renderList(KINDS, ([id, name]) => {
                  return createBaseVNode("option", {
                    key: id,
                    value: id
                  }, toDisplayString(name), 9, _hoisted_7);
                }), 64))
              ], 512), [
                [vModelSelect, ability.value]
              ])
            ])) : createCommentVNode("", true)
          ], 64)) : createCommentVNode("", true),
          createBaseVNode("label", _hoisted_8, [
            _cache[8] || (_cache[8] = createBaseVNode("span", { class: "hide" }, "Название или слово из описания", -1)),
            withDirectives(createBaseVNode("input", {
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => ask.value = $event),
              type: "search",
              placeholder: "Название или слово"
            }, null, 512), [
              [vModelText, ask.value]
            ])
          ])
        ]),
        createBaseVNode("p", _hoisted_9, [
          createTextVNode(toDisplayString(count.value ? `На стойке ${count.value} ${unref(plural)(count.value, "вещь", "вещи", "вещей")}.` : "") + " ", 1),
          blood.value || ability.value || ask.value ? (openBlock(), createElementBlock("button", {
            key: 0,
            type: "button",
            class: "link",
            onClick: reset
          }, "Показать всё")) : createCommentVNode("", true)
        ]),
        !count.value ? (openBlock(), createElementBlock("p", _hoisted_10, "Ничего такого нет. Попробуйте другое слово или уберите фильтр.")) : createCommentVNode("", true),
        (openBlock(true), createElementBlock(Fragment, null, renderList(racks.value, (r) => {
          return openBlock(), createElementBlock("section", {
            key: r.name,
            class: "rack",
            "data-field": r.id ? `blood-${r.id}` : null
          }, [
            createBaseVNode("h2", _hoisted_12, [
              r.id ? (openBlock(), createElementBlock("img", {
                key: 0,
                class: "pixel",
                src: `images/crests/${r.id}.png`,
                alt: "",
                width: "40",
                height: "40"
              }, null, 8, _hoisted_13)) : createCommentVNode("", true),
              createTextVNode(toDisplayString(r.name), 1)
            ]),
            createBaseVNode("ul", _hoisted_14, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(r.items, (i) => {
                return openBlock(), createElementBlock("li", {
                  key: i.id
                }, [
                  createBaseVNode("a", {
                    href: `item/${i.id}/`
                  }, [
                    createBaseVNode("img", {
                      class: "pixel",
                      src: unref(thing)(i.id).icon,
                      alt: "",
                      width: "96",
                      height: "96",
                      loading: "lazy"
                    }, null, 8, _hoisted_16),
                    createBaseVNode("b", null, toDisplayString(i.name), 1),
                    i.form > 1 ? (openBlock(), createElementBlock("span", _hoisted_17, "с " + toDisplayString(i.form) + "-й формы", 1)) : createCommentVNode("", true)
                  ], 8, _hoisted_15)
                ]);
              }), 128))
            ])
          ], 8, _hoisted_11);
        }), 128))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
