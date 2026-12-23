import { A as ADDRESS, l as copy } from "./index.js";
import { a as openBlock, c as createElementBlock, b as createBaseVNode, t as toDisplayString, u as unref, k as ref } from "./vue.js";
const _hoisted_1 = { "aria-live": "polite" };
const _sfc_main = {
  __name: "Address",
  setup(__props) {
    const done = ref(false);
    async function take() {
      await copy(ADDRESS);
      done.value = true;
      setTimeout(() => {
        done.value = false;
      }, 2500);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        type: "button",
        class: "address",
        onClick: take
      }, [
        createBaseVNode("b", null, toDisplayString(unref(ADDRESS)), 1),
        createBaseVNode("span", _hoisted_1, toDisplayString(done.value ? "Адрес скопирован" : "Скопировать адрес"), 1)
      ]);
    };
  }
};
export {
  _sfc_main as _
};
