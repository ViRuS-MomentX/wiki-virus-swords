import { _ as _sfc_main$1 } from "./PageHead.js";
import { _ as _sfc_main$2 } from "./Sites.js";
import { z as sanctumOrder } from "./index.js";
import { c as createElementBlock, B as createVNode, G as withCtx, u as unref, C as createStaticVNode, a as openBlock, b as createBaseVNode } from "./vue.js";
import "./Lamps.js";
import "./codex.js";
const _hoisted_1 = { class: "page" };
const _sfc_main = {
  __name: "Sanctums",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          title: "Святилища",
          arts: ["compass"]
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createBaseVNode("p", null, "У каждой крови есть дом. Там стоит алтарь: у него куют и точат клинки, проходят испытания и поднимают форму.", -1)
          ])]),
          _: 1
        }),
        createVNode(_sfc_main$2, { ids: unref(sanctumOrder) }, null, 8, ["ids"]),
        _cache[1] || (_cache[1] = createStaticVNode('<section class="part"><h2>Что в них делают</h2><ul class="rows"><li><a class="name" href="sanctums/trials/">Испытания</a><span>Пять волн стражи и страж храма. Победа поднимает форму крови.</span></li><li><a class="name" href="sanctums/growth/">Заточка и мастерство</a><span>Как усилить клинок и во сколько это обойдётся.</span></li><li><a class="name" href="sanctums/machines/">Механизмы фабрики</a><span>Материальный разрушитель, улучшенный крикун, порталы и медные шахтёры. Работают для любой крови.</span></li><li><a class="name" href="sanctums/dreams/">Сны Морфея</a><span>Два сна ночной крови: что взять и что делать в каждой главе.</span></li><li><a class="name" href="sanctums/base/">База клана</a><span>Маяк на ней делает своих сильнее и мешает чужим.</span></li></ul></section><section class="part"><h2>Правила для всех</h2><ul class="notes"><li>Стражу убивают один раз. После этого алтарь открыт для всех.</li><li>Внутри игроки не ранят друг друга.</li><li>Храмы могут переехать. Компас сам повернётся к новому месту, а фабрика не переезжает никогда.</li><li>Кровь меняют у алтаря чужого храма за 20 его осколков.</li></ul></section>', 2))
      ]);
    };
  }
};
export {
  _sfc_main as default
};
