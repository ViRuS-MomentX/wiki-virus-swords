import { c as createElementBlock, B as createVNode, D as withCtx, b as createBaseVNode, F as Fragment, e as renderList, u as unref, h as createTextVNode, a as openBlock, t as toDisplayString, j as normalizeClass, x as withDirectives, E as vModelCheckbox } from "./vue.js";
import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./Address.js";
import { _ as _sfc_main$3 } from "./T.js";
import { p as pvp } from "./growth2.js";
import { j as join, e as evening, w as words } from "./start2.js";
import { k as memory } from "./index.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "start-at" };
const _hoisted_3 = { class: "part" };
const _hoisted_4 = { class: "steps" };
const _hoisted_5 = { class: "part" };
const _hoisted_6 = { class: "todo" };
const _hoisted_7 = ["id", "onUpdate:modelValue"];
const _hoisted_8 = ["for"];
const _hoisted_9 = {
  id: "pvp",
  class: "part",
  tabindex: "-1"
};
const _hoisted_10 = { class: "notes" };
const _hoisted_11 = {
  id: "words",
  class: "part",
  tabindex: "-1"
};
const _hoisted_12 = { class: "rows" };
const _sfc_main = {
  __name: "Start",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, { title: "Начало" }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Пять минут, чтобы зайти, и один вечер, чтобы встать на ноги.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("p", _hoisted_2, [
          createVNode(_sfc_main$2)
        ]),
        createBaseVNode("section", _hoisted_3, [
          _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Как зайти", -1)),
          createBaseVNode("ol", _hoisted_4, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(join), (s) => {
              return openBlock(), createElementBlock("li", {
                key: s.t
              }, [
                createBaseVNode("div", null, [
                  createBaseVNode("h3", null, toDisplayString(s.t), 1),
                  createVNode(_sfc_main$3, {
                    as: "p",
                    t: s.d
                  }, null, 8, ["t"])
                ])
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_5, [
          _cache[2] || (_cache[2] = createBaseVNode("h2", null, "Первый вечер", -1)),
          _cache[3] || (_cache[3] = createBaseVNode("p", { class: "mute" }, "Отмечайте сделанное: галочки останутся в этом браузере.", -1)),
          createBaseVNode("ul", _hoisted_6, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(evening), (s) => {
              return openBlock(), createElementBlock("li", {
                key: s.id,
                class: normalizeClass({ done: unref(memory).steps[s.id] })
              }, [
                withDirectives(createBaseVNode("input", {
                  id: `do-${s.id}`,
                  "onUpdate:modelValue": ($event) => unref(memory).steps[s.id] = $event,
                  type: "checkbox"
                }, null, 8, _hoisted_7), [
                  [vModelCheckbox, unref(memory).steps[s.id]]
                ]),
                createBaseVNode("div", null, [
                  createBaseVNode("h3", null, [
                    createBaseVNode("label", {
                      for: `do-${s.id}`
                    }, toDisplayString(s.t), 9, _hoisted_8)
                  ]),
                  createVNode(_sfc_main$3, {
                    as: "p",
                    t: s.d
                  }, null, 8, ["t"])
                ])
              ], 2);
            }), 128))
          ]),
          _cache[4] || (_cache[4] = createBaseVNode("p", null, [
            createTextVNode("Всё сделано? Откройте "),
            createBaseVNode("a", { href: "blood/" }, "свою кровь"),
            createTextVNode(": там расписан весь её путь.")
          ], -1))
        ]),
        _cache[7] || (_cache[7] = createBaseVNode("section", { class: "part" }, [
          createBaseVNode("h2", null, "Дальше — вместе"),
          createBaseVNode("p", { class: "lead" }, [
            createTextVNode("Найдите друзей и заведите клан. У клана есть база, а на базе — "),
            createBaseVNode("a", { href: "start/base/" }, "маяк"),
            createTextVNode(", который делает своих сильнее.")
          ])
        ], -1)),
        createBaseVNode("section", _hoisted_9, [
          _cache[5] || (_cache[5] = createBaseVNode("h2", null, "В бою с игроками", -1)),
          createBaseVNode("ul", _hoisted_10, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(pvp), (p) => {
              return openBlock(), createElementBlock("li", { key: p }, [
                createVNode(_sfc_main$3, { t: p }, null, 8, ["t"])
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("section", _hoisted_11, [
          _cache[6] || (_cache[6] = createBaseVNode("h2", null, "Слова, которые здесь говорят", -1)),
          createBaseVNode("dl", _hoisted_12, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(words), (w) => {
              return openBlock(), createElementBlock("div", {
                key: w.w
              }, [
                createBaseVNode("dt", null, toDisplayString(w.w), 1),
                createVNode(_sfc_main$3, {
                  as: "dd",
                  t: w.d
                }, null, 8, ["t"])
              ]);
            }), 128))
          ])
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
