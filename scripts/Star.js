import { S as STARS } from "./stars.js";
import { k as memory, M as say } from "./index.js";
import { a as openBlock, c as createElementBlock, b as createBaseVNode, f as normalizeClass, p as computed } from "./vue.js";
const _hoisted_1 = ["aria-label"];
const _sfc_main = {
  __name: "Star",
  props: { id: String },
  setup(__props) {
    const props = __props;
    const lit = computed(() => !!memory.stars[props.id]);
    function light() {
      if (lit.value) {
        say("Эта звезда уже горит.");
        return;
      }
      memory.stars[props.id] = STARS.find((s) => s.id === props.id).word;
      const n = Object.keys(memory.stars).length;
      say(n === STARS.length ? "Семь из семи. Загляните в «Тайны»: замки открылись." : `Звезда загорелась. Горит ${n} из ${STARS.length}.`);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        type: "button",
        class: normalizeClass(["dead-star", { lit: lit.value }]),
        "aria-label": lit.value ? "Горящая звезда" : "Погасшая звезда",
        onClick: light
      }, [..._cache[0] || (_cache[0] = [
        createBaseVNode("svg", {
          viewBox: "0 0 11 11",
          width: "33",
          height: "33",
          "shape-rendering": "crispEdges",
          "aria-hidden": "true"
        }, [
          createBaseVNode("path", {
            d: "M5 0h1v3H5zM5 8h1v3H5zM0 5h3v1H0zM8 5h3v1H8zM4 3h3v1h1v3H7v1H4V7H3V4h1z",
            fill: "currentColor"
          })
        ], -1)
      ])], 10, _hoisted_1);
    };
  }
};
export {
  _sfc_main as _
};
