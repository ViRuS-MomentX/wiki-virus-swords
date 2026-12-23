import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./Banners.js";
import { o as quiz, b as bloods, O as ORDER, s as accordOf } from "./index.js";
import { c as createElementBlock, B as createVNode, C as withCtx, b as createBaseVNode, F as Fragment, t as toDisplayString, u as unref, e as renderList, i as createTextVNode, p as computed, k as ref, a as openBlock, j as createCommentVNode } from "./vue.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part" };
const _hoisted_3 = { class: "part choose" };
const _hoisted_4 = {
  id: "quiz",
  class: "quiz cloth",
  tabindex: "-1"
};
const _hoisted_5 = { class: "soft" };
const _hoisted_6 = { class: "quiz-a" };
const _hoisted_7 = ["onClick"];
const _hoisted_8 = {
  key: 1,
  class: "quiz-end",
  role: "status"
};
const _hoisted_9 = ["src"];
const _hoisted_10 = ["href"];
const _hoisted_11 = { class: "best" };
const _hoisted_12 = ["href"];
const _hoisted_13 = { class: "part" };
const _hoisted_14 = { class: "accord" };
const _hoisted_15 = ["aria-pressed", "aria-label", "onClick"];
const _hoisted_16 = ["src"];
const _hoisted_17 = {
  class: "accord-is cloth",
  role: "status"
};
const _sfc_main = {
  __name: "Bloods",
  setup(__props) {
    const picked = ref([]);
    const step = computed(() => picked.value.length);
    const result = computed(() => {
      if (step.value < quiz.length) return null;
      const points = {};
      for (const id of picked.value) points[id] = (points[id] || 0) + 1;
      return [...picked.value].reverse().sort((a, b) => points[b] - points[a])[0];
    });
    const one = ref("ember"), two = ref("sky");
    const accord = computed(() => accordOf(one.value, two.value));
    const rows = [
      ["Урон вблизи", "ember"],
      ["Полёт", "sky", "night"],
      ["Живучесть", "steel"],
      ["Помощь отряду", "sky"],
      ["Своя машина и чипы", "techno"],
      ["Один удар вместо тысячи слов", "abyss"]
    ];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, { title: "Кровь" }, {
          default: withCtx(() => [..._cache[1] || (_cache[1] = [
            createBaseVNode("p", null, "Кровь — это ваш класс. От неё зависит, что вы умеете, какой храм ваш дом и какие клинки вас слушаются. Выберите знамя, и про эту кровь расскажет её путеводитель.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          _cache[2] || (_cache[2] = createBaseVNode("h2", { class: "hide" }, "Шесть кровей", -1)),
          createVNode(_sfc_main$2)
        ]),
        createBaseVNode("div", _hoisted_3, [
          createBaseVNode("section", _hoisted_4, [
            _cache[4] || (_cache[4] = createBaseVNode("h2", null, "Какая кровь моя?", -1)),
            !result.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createBaseVNode("p", _hoisted_5, "Вопрос " + toDisplayString(step.value + 1) + " из " + toDisplayString(unref(quiz).length), 1),
              createBaseVNode("h3", null, toDisplayString(unref(quiz)[step.value].q), 1),
              createBaseVNode("div", _hoisted_6, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(quiz)[step.value].a, ([text, id]) => {
                  return openBlock(), createElementBlock("button", {
                    key: text,
                    type: "button",
                    class: "pick",
                    onClick: ($event) => picked.value.push(id)
                  }, toDisplayString(text), 9, _hoisted_7);
                }), 128))
              ])
            ], 64)) : (openBlock(), createElementBlock("div", _hoisted_8, [
              createBaseVNode("img", {
                class: "pixel",
                src: `images/crests/${result.value}.png`,
                alt: "",
                width: "128",
                height: "128"
              }, null, 8, _hoisted_9),
              createBaseVNode("div", null, [
                createBaseVNode("h3", null, toDisplayString(unref(bloods)[result.value].full), 1),
                createBaseVNode("p", null, toDisplayString(unref(bloods)[result.value].short) + " " + toDisplayString(unref(bloods)[result.value].fits), 1),
                createBaseVNode("p", null, [
                  createBaseVNode("a", {
                    class: "tag",
                    href: `blood/${result.value}/`
                  }, "Узнать про неё всё", 8, _hoisted_10),
                  _cache[3] || (_cache[3] = createTextVNode()),
                  createBaseVNode("button", {
                    type: "button",
                    class: "tag quiet",
                    onClick: _cache[0] || (_cache[0] = ($event) => picked.value = [])
                  }, "Заново")
                ])
              ])
            ]))
          ]),
          createBaseVNode("section", null, [
            _cache[5] || (_cache[5] = createBaseVNode("h2", null, "За что её берут", -1)),
            createBaseVNode("ul", _hoisted_11, [
              (openBlock(), createElementBlock(Fragment, null, renderList(rows, ([what, ...who]) => {
                return createBaseVNode("li", { key: what }, [
                  createBaseVNode("span", null, toDisplayString(what), 1),
                  createBaseVNode("b", null, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(who, (id, i) => {
                      return openBlock(), createElementBlock(Fragment, { key: id }, [
                        i ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                          createTextVNode(" и ")
                        ], 64)) : createCommentVNode("", true),
                        createBaseVNode("a", {
                          href: `blood/${id}/`
                        }, toDisplayString(unref(bloods)[id].name), 9, _hoisted_12)
                      ], 64);
                    }), 128))
                  ])
                ]);
              }), 64))
            ])
          ])
        ]),
        createBaseVNode("section", _hoisted_13, [
          _cache[8] || (_cache[8] = createBaseVNode("h2", null, "Созвучие", -1)),
          _cache[9] || (_cache[9] = createBaseVNode("p", null, "Два союзника разной крови простояли рядом 10 секунд — и получили общий дар. Он держится, пока вы не дальше 14 блоков друг от друга.", -1)),
          createBaseVNode("div", _hoisted_14, [
            (openBlock(true), createElementBlock(Fragment, null, renderList([one.value, two.value], (m, i) => {
              return openBlock(), createElementBlock("fieldset", { key: i }, [
                createBaseVNode("legend", null, toDisplayString(i ? "Кровь друга" : "Ваша кровь"), 1),
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(ORDER), (id) => {
                  return openBlock(), createElementBlock("button", {
                    key: id,
                    type: "button",
                    class: "crest-pick",
                    "aria-pressed": m === id,
                    "aria-label": unref(bloods)[id].name,
                    onClick: ($event) => i ? two.value = id : one.value = id
                  }, [
                    createBaseVNode("img", {
                      class: "pixel",
                      src: `images/crests/${id}.png`,
                      alt: "",
                      width: "56",
                      height: "56"
                    }, null, 8, _hoisted_16),
                    createBaseVNode("span", null, toDisplayString(unref(bloods)[id].name), 1)
                  ], 8, _hoisted_15);
                }), 128))
              ]);
            }), 128)),
            createBaseVNode("div", _hoisted_17, [
              accord.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createBaseVNode("h3", null, toDisplayString(accord.value.name), 1),
                createBaseVNode("p", null, toDisplayString(accord.value.gives), 1)
              ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                _cache[6] || (_cache[6] = createBaseVNode("h3", null, "Ничего", -1)),
                _cache[7] || (_cache[7] = createBaseVNode("p", null, "Одинаковая кровь не звучит. Найдите друга с другой.", -1))
              ], 64))
            ])
          ])
        ]),
        _cache[10] || (_cache[10] = createBaseVNode("section", { class: "part" }, [
          createBaseVNode("h2", null, "Можно ли сменить кровь?"),
          createBaseVNode("p", null, "Да. Правый клик по алтарю чужого храма, кнопка крови, 20 его осколков. Новая кровь начинается с первой формы, а клинки прежней перестанут вас слушаться."),
          createBaseVNode("p", null, [
            createTextVNode("Две крови насовсем: "),
            createBaseVNode("a", { href: "blood/techno/" }, "техно"),
            createTextVNode(" и "),
            createBaseVNode("a", { href: "blood/abyss/" }, "бездна"),
            createTextVNode(". Из них дороги назад нет.")
          ])
        ], -1))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
