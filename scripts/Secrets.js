import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./Seven2.js";
import { u as item, k as memory, h as cases } from "./index.js";
import { S as STARS } from "./stars.js";
import { c as createElementBlock, B as createVNode, C as withCtx, b as createBaseVNode, F as Fragment, e as renderList, u as unref, i as createTextVNode, t as toDisplayString, p as computed, a as openBlock, j as createCommentVNode } from "./vue.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part" };
const _hoisted_3 = { class: "cases" };
const _hoisted_4 = ["href"];
const _hoisted_5 = ["src"];
const _hoisted_6 = { class: "cases-lead" };
const _hoisted_7 = { class: "cases-who" };
const _hoisted_8 = { key: 0 };
const _hoisted_9 = { class: "part cloth" };
const _hoisted_10 = {
  class: "sky-says",
  role: "status"
};
const _sfc_main = {
  __name: "Secrets",
  setup(__props) {
    const lit = computed(() => STARS.filter((s) => memory.stars[s.id]).length);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Тайны",
          pic: "lab",
          alt: "Лаборатория: за стеклом капсулы летописец с раскрытой книгой"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "Пять квестов, про которые сервер молчит. Здесь нет решений. Есть загадка, замок и ещё один замок.", -1)
          ])]),
          _: 1
        }),
        createBaseVNode("section", _hoisted_2, [
          _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Дела", -1)),
          createBaseVNode("ol", _hoisted_3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(cases), (c) => {
              return openBlock(), createElementBlock("li", {
                key: c.id
              }, [
                createBaseVNode("a", {
                  href: `secrets/${c.id}/`
                }, [
                  createBaseVNode("img", {
                    class: "pixel",
                    src: unref(item)(c.icon).icon,
                    alt: "",
                    width: "72",
                    height: "72",
                    loading: "lazy"
                  }, null, 8, _hoisted_5),
                  createBaseVNode("b", null, toDisplayString(c.name), 1),
                  createBaseVNode("span", _hoisted_6, toDisplayString(c.lead), 1),
                  createBaseVNode("span", _hoisted_7, toDisplayString(c.who), 1),
                  unref(memory).hints[c.id] ? (openBlock(), createElementBlock("i", _hoisted_8, "замок открыт")) : createCommentVNode("", true)
                ], 8, _hoisted_4)
              ]);
            }), 128))
          ])
        ]),
        _cache[6] || (_cache[6] = createBaseVNode("section", { class: "part" }, [
          createBaseVNode("h2", null, "Как это устроено"),
          createBaseVNode("ul", { class: "tips-plain" }, [
            createBaseVNode("li", null, "Загадку видно сразу."),
            createBaseVNode("li", null, "Вторая подсказка откроется, если ответить на вопрос."),
            createBaseVNode("li", null, [
              createTextVNode("Третья — когда загорятся все семь звёзд этого сайта. Они погасли и лежат там, где их не ждёшь. Одну спросите у "),
              createBaseVNode("a", { href: "./" }, "глаза на главной"),
              createTextVNode(".")
            ])
          ])
        ], -1)),
        createBaseVNode("section", _hoisted_9, [
          _cache[5] || (_cache[5] = createBaseVNode("h2", null, "Ваше небо", -1)),
          createVNode(_sfc_main$2),
          createBaseVNode("p", _hoisted_10, [
            lit.value === 7 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              _cache[2] || (_cache[2] = createTextVNode("Все семь горят. Замки открыты, а ", -1)),
              _cache[3] || (_cache[3] = createBaseVNode("a", { href: "seven/" }, "за ними есть ещё одна дверь", -1)),
              _cache[4] || (_cache[4] = createTextVNode(".", -1))
            ], 64)) : lit.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createTextVNode("Горит " + toDisplayString(lit.value) + " из 7.", 1)
            ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
              createTextVNode("Пока темно.")
            ], 64))
          ])
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
