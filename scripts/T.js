import { L as rich } from "./index.js";
import { a as openBlock, g as createBlock, h as resolveDynamicComponent, p as computed } from "./vue.js";
const _sfc_main = {
  __name: "T",
  props: { t: String, as: { type: String, default: "span" } },
  setup(__props) {
    const props = __props;
    const html = computed(() => rich(props.t));
    return (_ctx, _cache) => {
      return openBlock(), createBlock(resolveDynamicComponent(__props.as), { innerHTML: html.value }, null, 8, ["innerHTML"]);
    };
  }
};
export {
  _sfc_main as _
};
