import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./T.js";
import { G as signs, e as bosses, H as placeOf, I as bossOrder } from "./index.js";
import { c as createElementBlock, B as createVNode, G as withCtx, b as createBaseVNode, F as Fragment, f as renderList, e as createTextVNode, t as toDisplayString, u as unref, p as computed, a as openBlock, E as normalizeStyle, i as createCommentVNode } from "./vue.js";
import "./Lamps.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "part boss-key" };
const _hoisted_3 = { class: "part" };
const _hoisted_4 = ["title"];
const _hoisted_5 = {
  key: 1,
  class: "hide"
};
const _hoisted_6 = { class: "part half" };
const _hoisted_7 = ["href"];
const _hoisted_8 = { class: "part" };
const _hoisted_9 = ["href"];
const _sfc_main = {
  __name: "Boss",
  props: { id: String },
  setup(__props) {
    const props = __props;
    const b = computed(() => bosses[props.id]);
    const at = computed(() => placeOf(b.value.place));
    const next = computed(() => bossOrder[(bossOrder.indexOf(props.id) + 1) % bossOrder.length]);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: b.value.name,
          up: ["bosses/", "Боссы"],
          pic: at.value.pic,
          inside: at.value.inside,
          alt: at.value.name
        }, {
          default: withCtx(() => [
            createBaseVNode("p", null, toDisplayString(b.value.who) + ". На вид — " + toDisplayString(b.value.look) + ".", 1),
            createBaseVNode("p", null, "Здоровье: " + toDisplayString(b.value.hp) + ".", 1)
          ]),
          _: 1
        }, 8, ["title", "pic", "inside", "alt"]),
        createBaseVNode("section", _hoisted_2, [
          _cache[0] || (_cache[0] = createBaseVNode("h2", null, "Главное", -1)),
          createVNode(_sfc_main$2, {
            as: "p",
            t: b.value.key
          }, null, 8, ["t"])
        ]),
        createBaseVNode("section", _hoisted_3, [
          _cache[1] || (_cache[1] = createBaseVNode("h2", null, "Видите — делайте", -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(b.value.phases, (ph) => {
            return openBlock(), createElementBlock("div", {
              key: ph.name,
              class: "phase"
            }, [
              createBaseVNode("h3", null, toDisplayString(ph.name), 1),
              createBaseVNode("dl", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(ph.moves, (x) => {
                  var _a;
                  return openBlock(), createElementBlock("div", {
                    key: x.name,
                    style: normalizeStyle({ "--sign": (_a = unref(signs)[x.sign]) == null ? void 0 : _a.colour })
                  }, [
                    createBaseVNode("dt", null, [
                      x.sign ? (openBlock(), createElementBlock("i", {
                        key: 0,
                        title: unref(signs)[x.sign].name + " знак"
                      }, null, 8, _hoisted_4)) : createCommentVNode("", true),
                      createTextVNode(toDisplayString(x.name), 1),
                      x.sign ? (openBlock(), createElementBlock("span", _hoisted_5, ", " + toDisplayString(unref(signs)[x.sign].name.toLowerCase()) + " знак", 1)) : createCommentVNode("", true)
                    ]),
                    createVNode(_sfc_main$2, {
                      as: "dd",
                      t: x.act
                    }, null, 8, ["t"])
                  ], 4);
                }), 128))
              ])
            ]);
          }), 128)),
          _cache[2] || (_cache[2] = createBaseVNode("p", { class: "mute" }, [
            createTextVNode("Что значат цвета, написано "),
            createBaseVNode("a", { href: "bosses/" }, "в начале раздела"),
            createTextVNode(".")
          ], -1))
        ]),
        createBaseVNode("section", _hoisted_6, [
          createBaseVNode("div", null, [
            _cache[5] || (_cache[5] = createBaseVNode("h2", null, "Как его встретить", -1)),
            createVNode(_sfc_main$2, {
              as: "p",
              t: b.value.when
            }, null, 8, ["t"]),
            createBaseVNode("p", null, [
              _cache[3] || (_cache[3] = createTextVNode("Место: ", -1)),
              createBaseVNode("a", {
                href: at.value.path
              }, toDisplayString(at.value.name), 9, _hoisted_7),
              _cache[4] || (_cache[4] = createTextVNode(".", -1))
            ])
          ]),
          createBaseVNode("div", null, [
            _cache[6] || (_cache[6] = createBaseVNode("h2", null, "Что он отдаст", -1)),
            createVNode(_sfc_main$2, {
              as: "p",
              t: b.value.gives
            }, null, 8, ["t"])
          ])
        ]),
        createBaseVNode("p", _hoisted_8, [
          _cache[7] || (_cache[7] = createTextVNode("Следующий: ", -1)),
          createBaseVNode("a", {
            href: `bosses/${next.value}/`
          }, toDisplayString(unref(bosses)[next.value].name), 9, _hoisted_9)
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
