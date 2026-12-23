import { _ as _sfc_main$1 } from "./Address.js";
import { _ as _sfc_main$3 } from "./Banners.js";
import { _ as _sfc_main$2 } from "./T.js";
import { a as answers } from "./answers.js";
import { V as VERSION, n as nav } from "./index.js";
import { e as eyeLines } from "./stars.js";
import { c as createElementBlock, b as createBaseVNode, t as toDisplayString, u as unref, j as createCommentVNode, B as createVNode, i as createTextVNode, F as Fragment, e as renderList, k as ref, a as openBlock } from "./vue.js";
import "./codex.js";
const _hoisted_1 = { class: "hero" };
const _hoisted_2 = { class: "page" };
const _hoisted_3 = { class: "intro" };
const _hoisted_4 = { class: "intro-act" };
const _hoisted_5 = { class: "soft" };
const _hoisted_6 = { class: "part" };
const _hoisted_7 = { class: "qa" };
const _hoisted_8 = { class: "qa-a" };
const _hoisted_9 = ["href"];
const _hoisted_10 = { class: "part" };
const _hoisted_11 = { class: "page" };
const _hoisted_12 = { class: "part" };
const _hoisted_13 = { class: "index" };
const _hoisted_14 = ["href"];
const _sfc_main = {
  __name: "Home",
  setup(__props) {
    const search = () => dispatchEvent(new Event("open-search"));
    const said = ref(-1);
    const look = () => {
      said.value = (said.value + 1) % eyeLines.length;
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createBaseVNode("div", _hoisted_1, [
          createBaseVNode("div", { class: "hero-pic" }, [
            _cache[0] || (_cache[0] = createBaseVNode("img", {
              src: "pictures/hall.webp",
              srcset: "pictures/hall-s.webp 1000w, pictures/hall.webp 2000w",
              sizes: "100vw",
              alt: "Двое игроков со светящимися клинками перед троном Проклятого короля",
              width: "2000",
              height: "1125",
              fetchpriority: "high"
            }, null, -1)),
            createBaseVNode("button", {
              type: "button",
              class: "hero-eye",
              "aria-label": "Глаз над троном",
              onClick: look
            })
          ]),
          said.value >= 0 ? (openBlock(), createElementBlock("p", {
            key: said.value,
            class: "hero-said voice",
            role: "status"
          }, toDisplayString(unref(eyeLines)[said.value]), 1)) : createCommentVNode("", true)
        ]),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("section", _hoisted_3, [
            _cache[2] || (_cache[2] = createBaseVNode("div", null, [
              createBaseVNode("h1", null, "VirusSwords"),
              createBaseVNode("p", { class: "intro-lead" }, "Сервер, где клинки растут вместе с вами, а кровь решает, кто вы. Здесь всё, что нужно знать, и немного того, о чём лучше догадаться самим.")
            ], -1)),
            createBaseVNode("div", _hoisted_4, [
              createVNode(_sfc_main$1),
              createBaseVNode("p", _hoisted_5, [
                createTextVNode("Minecraft " + toDisplayString(unref(VERSION)) + ". ", 1),
                _cache[1] || (_cache[1] = createBaseVNode("a", { href: "start/" }, "Как зайти", -1))
              ])
            ])
          ]),
          createBaseVNode("section", _hoisted_6, [
            _cache[3] || (_cache[3] = createBaseVNode("h2", null, "Что вы хотите узнать?", -1)),
            createBaseVNode("button", {
              type: "button",
              class: "ask",
              onClick: search
            }, "Найти клинок, босса или ответ"),
            createBaseVNode("div", _hoisted_7, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(answers), (a) => {
                return openBlock(), createElementBlock("details", {
                  key: a.q,
                  name: "qa"
                }, [
                  createBaseVNode("summary", null, toDisplayString(a.q), 1),
                  createBaseVNode("div", _hoisted_8, [
                    createVNode(_sfc_main$2, {
                      as: "p",
                      t: a.a
                    }, null, 8, ["t"]),
                    createBaseVNode("a", {
                      href: a.to
                    }, toDisplayString(a.more), 9, _hoisted_9)
                  ])
                ]);
              }), 128))
            ])
          ]),
          createBaseVNode("section", _hoisted_10, [
            _cache[4] || (_cache[4] = createBaseVNode("h2", null, "Кровь решает, кто вы", -1)),
            createVNode(_sfc_main$3)
          ])
        ]),
        _cache[6] || (_cache[6] = createBaseVNode("section", {
          class: "lab",
          "data-field": "ink"
        }, [
          createBaseVNode("img", {
            src: "pictures/lab.webp",
            srcset: "pictures/lab-s.webp 1000w, pictures/lab.webp 2000w",
            sizes: "100vw",
            alt: "Вид изнутри капсулы: лаборатория за стеклом, учёные у пультов и летописец с раскрытой книгой",
            width: "2000",
            height: "1125",
            loading: "lazy"
          }),
          createBaseVNode("div", { class: "lab-in" }, [
            createBaseVNode("h2", null, "О чём этот сайт молчит"),
            createBaseVNode("p", null, "На сервере пять секретных квестов. Решений здесь нет. Есть загадки, замки и подсказки для тех, кто умеет смотреть."),
            createBaseVNode("a", {
              class: "tag",
              href: "secrets/"
            }, "Открыть «Тайны»")
          ])
        ], -1)),
        createBaseVNode("div", _hoisted_11, [
          createBaseVNode("section", _hoisted_12, [
            _cache[5] || (_cache[5] = createBaseVNode("h2", null, "Все разделы", -1)),
            createBaseVNode("ul", _hoisted_13, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(nav), (n) => {
                return openBlock(), createElementBlock("li", {
                  key: n.path
                }, [
                  createBaseVNode("a", {
                    href: n.path
                  }, [
                    createBaseVNode("b", null, toDisplayString(n.name), 1),
                    createBaseVNode("span", null, toDisplayString(n.about), 1)
                  ], 8, _hoisted_14)
                ]);
              }), 128))
            ])
          ])
        ])
      ], 64);
    };
  }
};
export {
  _sfc_main as default
};
