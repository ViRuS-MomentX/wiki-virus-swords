import { S as STARS } from "./stars.js";
import { k as memory } from "./index.js";
import { a as openBlock, c as createElementBlock, F as Fragment, e as renderList, f as normalizeClass, u as unref, b as createBaseVNode } from "./vue.js";
const _hoisted_1 = ["aria-label"];
const _sfc_main = {
  __name: "Seven",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "sky7",
        role: "img",
        "aria-label": `Горит звёзд: ${unref(STARS).filter((s) => unref(memory).stars[s.id]).length} из 7`
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(STARS), (s) => {
          return openBlock(), createElementBlock("svg", {
            key: s.id,
            viewBox: "0 0 11 11",
            width: "33",
            height: "33",
            "shape-rendering": "crispEdges",
            class: normalizeClass({ lit: unref(memory).stars[s.id] }),
            "aria-hidden": "true"
          }, [..._cache[0] || (_cache[0] = [
            createBaseVNode("path", {
              d: "M5 0h1v3H5zM5 8h1v3H5zM0 5h3v1H0zM8 5h3v1H8zM4 3h3v1h1v3H7v1H4V7H3V4h1z",
              fill: "currentColor"
            }, null, -1)
          ])], 2);
        }), 128))
      ], 8, _hoisted_1);
    };
  }
};
export {
  _sfc_main as _
};
