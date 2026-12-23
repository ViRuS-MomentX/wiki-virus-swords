import { _ as _sfc_main$1 } from "./Seven2.js";
import { o as open, s as sealed } from "./seal.js";
import { S as STARS } from "./stars.js";
import { k as memory } from "./index.js";
import { o as onMounted, w as watch, c as createElementBlock, b as createBaseVNode, B as createVNode, F as Fragment, e as renderList, k as ref, p as computed, a as openBlock, t as toDisplayString } from "./vue.js";
import "./codex.js";
const _hoisted_1 = { class: "page alone" };
const _hoisted_2 = { class: "voice riddle-end" };
const _hoisted_3 = { key: 1 };
const _sfc_main = {
  __name: "Seven",
  setup(__props) {
    const lit = computed(() => STARS.filter((s) => memory.stars[s.id]).length);
    const text = ref(null);
    const read = () => {
      const t = lit.value === STARS.length && open(sealed.stars.last, STARS.map((s) => memory.stars[s.id]).join(""));
      text.value = t ? JSON.parse(t) : null;
    };
    onMounted(read);
    watch(lit, read);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[0] || (_cache[0] = createBaseVNode("h1", null, "Семь", -1)),
        createVNode(_sfc_main$1),
        createBaseVNode("div", _hoisted_2, [
          text.value ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(text.value, (t) => {
            return openBlock(), createElementBlock("p", { key: t }, toDisplayString(t), 1);
          }), 128)) : (openBlock(), createElementBlock("p", _hoisted_3, "Ещё темно. Вернись, когда загорятся все."))
        ]),
        _cache[1] || (_cache[1] = createBaseVNode("p", null, [
          createBaseVNode("a", { href: "secrets/" }, "Назад к тайнам")
        ], -1))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
