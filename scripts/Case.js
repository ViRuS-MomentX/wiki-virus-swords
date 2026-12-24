import { o as onMounted, w as watch, c as createElementBlock, b as createBaseVNode, j as createCommentVNode, B as createVNode, C as withCtx, F as Fragment, e as renderList, t as toDisplayString, d as withModifiers, x as withDirectives, y as vModelText, p as computed, k as ref, a as openBlock, u as unref, i as createTextVNode } from "./vue.js";
import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$3 } from "./Seven2.js";
import { _ as _sfc_main$2 } from "./T.js";
import { s as sealed, o as open } from "./seal.js";
import { k as memory, u as item, K as tie, h as cases } from "./index.js";
import { S as STARS } from "./stars.js";
import "./codex.js";
const _hoisted_1 = {
  key: 0,
  class: "hero hero-tall"
};
const _hoisted_2 = { class: "hero-pic" };
const _hoisted_3 = ["src", "srcset", "alt"];
const _hoisted_4 = { class: "page" };
const _hoisted_5 = { class: "case-facts" };
const _hoisted_6 = ["src"];
const _hoisted_7 = { class: "struck" };
const _hoisted_8 = { class: "part riddle voice" };
const _hoisted_9 = { class: "part cloth lock" };
const _hoisted_10 = {
  key: 0,
  class: "voice",
  role: "status"
};
const _hoisted_11 = { role: "status" };
const _hoisted_12 = { class: "part lock cloth" };
const _hoisted_13 = {
  key: 0,
  class: "voice"
};
const _hoisted_14 = { class: "part prize" };
const _sfc_main = {
  __name: "Case",
  props: { id: String },
  setup(__props) {
    const props = __props;
    const c = computed(() => cases.find((x) => x.id === props.id));
    const typed = ref(""), wrong = ref(0), second = ref(null), third = ref(null);
    const WRONG = ["Нет. Замок даже не скрипнул.", "Не то. Прочитайте загадку ещё раз.", "Нет. Но вы думаете, а это уже полдела."];
    const lit = computed(() => STARS.filter((s) => memory.stars[s.id]).length);
    function tryOpen(word) {
      for (const s of sealed.answers[props.id]) {
        const t = open(s, word);
        if (t) {
          second.value = JSON.parse(t);
          memory.hints[props.id] = word;
          return true;
        }
      }
      return false;
    }
    function answer() {
      if (typed.value.trim() && !tryOpen(typed.value)) wrong.value++;
    }
    function starry() {
      const t = lit.value === STARS.length && open(sealed.stars[props.id], STARS.map((s) => memory.stars[s.id]).join(""));
      third.value = t ? JSON.parse(t) : null;
    }
    function fresh() {
      typed.value = "";
      wrong.value = 0;
      second.value = null;
      if (memory.hints[props.id]) tryOpen(memory.hints[props.id]);
      starry();
    }
    onMounted(fresh);
    watch(() => [props.id, lit.value], fresh);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        c.value.art ? (openBlock(), createElementBlock("div", _hoisted_1, [
          createBaseVNode("div", _hoisted_2, [
            createBaseVNode("img", {
              src: `pictures/${c.value.art.pic}.webp`,
              srcset: `pictures/${c.value.art.pic}-s.webp 1000w, pictures/${c.value.art.pic}.webp 2000w`,
              sizes: "100vw",
              alt: c.value.art.alt,
              width: "2000",
              height: "1125",
              fetchpriority: "high"
            }, null, 8, _hoisted_3)
          ])
        ])) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_4, [
          createVNode(_sfc_main$1, {
            title: c.value.name,
            up: ["secrets/", "Тайны"]
          }, {
            default: withCtx(() => [
              createBaseVNode("p", null, toDisplayString(c.value.lead), 1),
              createBaseVNode("p", _hoisted_5, [
                createBaseVNode("img", {
                  class: "pixel",
                  src: unref(item)(c.value.icon).icon,
                  alt: "",
                  width: "64",
                  height: "64"
                }, null, 8, _hoisted_6),
                createBaseVNode("span", null, [
                  createTextVNode("Для кого: " + toDisplayString(unref(tie)(c.value.who)) + ".", 1),
                  _cache[1] || (_cache[1] = createBaseVNode("br", null, null, -1)),
                  _cache[2] || (_cache[2] = createTextVNode("Кто за этим стоит: ", -1)),
                  createBaseVNode("span", _hoisted_7, toDisplayString(c.value.struck), 1)
                ])
              ])
            ]),
            _: 1
          }, 8, ["title"]),
          createBaseVNode("section", _hoisted_8, [
            _cache[3] || (_cache[3] = createBaseVNode("h2", { class: "hide" }, "Загадка", -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(c.value.riddle, (r) => {
              return openBlock(), createElementBlock("p", { key: r }, toDisplayString(r), 1);
            }), 128))
          ]),
          createBaseVNode("section", _hoisted_9, [
            _cache[6] || (_cache[6] = createBaseVNode("h2", null, "Первый замок", -1)),
            second.value ? (openBlock(), createElementBlock("div", _hoisted_10, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(second.value, (t) => {
                return openBlock(), createElementBlock("p", { key: t }, toDisplayString(t), 1);
              }), 128))
            ])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createBaseVNode("h3", null, toDisplayString(c.value.ask), 1),
              createBaseVNode("form", {
                onSubmit: withModifiers(answer, ["prevent"])
              }, [
                _cache[4] || (_cache[4] = createBaseVNode("label", {
                  class: "hide",
                  for: "answer"
                }, "Ответ", -1)),
                withDirectives(createBaseVNode("input", {
                  id: "answer",
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => typed.value = $event),
                  autocomplete: "off",
                  placeholder: "Ваш ответ"
                }, null, 512), [
                  [vModelText, typed.value]
                ]),
                _cache[5] || (_cache[5] = createBaseVNode("button", { class: "tag" }, "Открыть", -1))
              ], 32),
              createBaseVNode("p", _hoisted_11, toDisplayString(wrong.value ? WRONG[(wrong.value - 1) % WRONG.length] : ""), 1),
              createVNode(_sfc_main$2, {
                as: "p",
                class: "soft",
                t: c.value.where
              }, null, 8, ["t"])
            ], 64))
          ]),
          createBaseVNode("section", _hoisted_12, [
            _cache[8] || (_cache[8] = createBaseVNode("h2", null, "Второй замок", -1)),
            third.value ? (openBlock(), createElementBlock("div", _hoisted_13, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(third.value, (t) => {
                return openBlock(), createElementBlock("p", { key: t }, toDisplayString(t), 1);
              }), 128))
            ])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              _cache[7] || (_cache[7] = createBaseVNode("p", null, "Откроется, когда на этом сайте загорятся семь погасших звёзд.", -1)),
              createVNode(_sfc_main$3)
            ], 64))
          ]),
          createBaseVNode("p", _hoisted_14, toDisplayString(c.value.prize), 1),
          _cache[9] || (_cache[9] = createBaseVNode("p", { class: "soft" }, "Нашли решение? Не пишите его в общий чат: пусть другие тоже поломают голову.", -1))
        ])
      ], 64);
    };
  }
};
export {
  _sfc_main as default
};
