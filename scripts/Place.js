import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./T.js";
import { e as bosses, p as places, H as placeOrder } from "./index.js";
import { c as createElementBlock, B as createVNode, C as withCtx, b as createBaseVNode, F as Fragment, e as renderList, j as createCommentVNode, i as createTextVNode, t as toDisplayString, u as unref, p as computed, a as openBlock, g as createBlock } from "./vue.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part cloth find-it" };
const _hoisted_3 = { class: "part place" };
const _hoisted_4 = { class: "steps" };
const _hoisted_5 = { class: "notes" };
const _hoisted_6 = { key: 0 };
const _hoisted_7 = { key: 1 };
const _hoisted_8 = { key: 2 };
const _hoisted_9 = ["href"];
const _hoisted_10 = { class: "part" };
const _hoisted_11 = ["href"];
const _sfc_main = {
  __name: "Place",
  props: { id: String },
  setup(__props) {
    const props = __props;
    const p = computed(() => places[props.id]);
    const next = computed(() => placeOrder[(placeOrder.indexOf(props.id) + 1) % placeOrder.length]);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: p.value.name,
          up: ["world/", "Мир"],
          pic: p.value.pic,
          alt: p.value.name
        }, {
          default: withCtx(() => [
            createBaseVNode("p", null, toDisplayString(p.value.short), 1)
          ]),
          _: 1
        }, 8, ["title", "pic", "alt"]),
        createBaseVNode("section", _hoisted_2, [
          _cache[0] || (_cache[0] = createBaseVNode("h2", null, "Как попасть", -1)),
          createVNode(_sfc_main$2, {
            as: "p",
            t: p.value.find
          }, null, 8, ["t"])
        ]),
        createBaseVNode("section", _hoisted_3, [
          createBaseVNode("div", null, [
            _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Что делать", -1)),
            createBaseVNode("ol", _hoisted_4, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(p.value.steps, (s) => {
                return openBlock(), createElementBlock("li", { key: s }, [
                  createVNode(_sfc_main$2, {
                    as: "p",
                    t: s
                  }, null, 8, ["t"])
                ]);
              }), 128))
            ])
          ]),
          createBaseVNode("div", _hoisted_5, [
            p.value.bad.length ? (openBlock(), createElementBlock("div", _hoisted_6, [
              _cache[2] || (_cache[2] = createBaseVNode("h3", null, "Осторожно", -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(p.value.bad, (b) => {
                return openBlock(), createBlock(_sfc_main$2, {
                  key: b,
                  as: "p",
                  t: b
                }, null, 8, ["t"]);
              }), 128))
            ])) : createCommentVNode("", true),
            p.value.good.length ? (openBlock(), createElementBlock("div", _hoisted_7, [
              _cache[3] || (_cache[3] = createBaseVNode("h3", null, "Полезно", -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(p.value.good, (g) => {
                return openBlock(), createBlock(_sfc_main$2, {
                  key: g,
                  as: "p",
                  t: g
                }, null, 8, ["t"]);
              }), 128))
            ])) : createCommentVNode("", true),
            p.value.bosses.length ? (openBlock(), createElementBlock("div", _hoisted_8, [
              _cache[4] || (_cache[4] = createBaseVNode("h3", null, "Кто ждёт", -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(p.value.bosses, (b) => {
                return openBlock(), createElementBlock("p", { key: b }, [
                  createBaseVNode("a", {
                    href: `bosses/${b}/`
                  }, toDisplayString(unref(bosses)[b].name), 9, _hoisted_9),
                  createTextVNode(", " + toDisplayString(unref(bosses)[b].look) + ".", 1)
                ]);
              }), 128))
            ])) : createCommentVNode("", true)
          ])
        ]),
        (openBlock(true), createElementBlock(Fragment, null, renderList(p.value.more, (m) => {
          return openBlock(), createElementBlock("section", {
            key: m.t,
            class: "part"
          }, [
            createBaseVNode("h2", null, toDisplayString(m.t), 1),
            createBaseVNode("table", null, [
              createBaseVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(m.rows, ([a, b]) => {
                  return openBlock(), createElementBlock("tr", { key: a }, [
                    createVNode(_sfc_main$2, {
                      as: "th",
                      scope: "row",
                      t: a
                    }, null, 8, ["t"]),
                    createVNode(_sfc_main$2, {
                      as: "td",
                      t: b
                    }, null, 8, ["t"])
                  ]);
                }), 128))
              ])
            ])
          ]);
        }), 128)),
        createBaseVNode("p", _hoisted_10, [
          _cache[5] || (_cache[5] = createTextVNode("Дальше: ", -1)),
          createBaseVNode("a", {
            href: `world/${next.value}/`
          }, toDisplayString(unref(places)[next.value].name), 9, _hoisted_11)
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
