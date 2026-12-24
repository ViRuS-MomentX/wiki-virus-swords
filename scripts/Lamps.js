import { o as onMounted, v as onBeforeUnmount, a as openBlock, c as createElementBlock, b as createBaseVNode, u as unref, i as createCommentVNode, k as ref } from "./vue.js";
const _hoisted_1 = ["aria-label"];
const _hoisted_2 = { key: 0 };
const _hoisted_3 = ["src", "alt"];
const REACH = 118;
const _sfc_main = {
  __name: "Lamps",
  props: { art: String, alt: String, x: { type: Number, default: 0.5 }, y: { type: Number, default: 0.5 }, across: { type: Number, default: 240 }, least: { type: Number, default: 3.5 } },
  setup(__props) {
    const WALLS = { hall: { power: 0.6, boost: 3, from: [0.5, 0.3] }, dream: { power: 0.7, boost: 2.4, from: [0.5, 0.3] }, lab: { power: 0.66, boost: 2.8, from: [0.5, 0.45] } };
    const props = __props;
    const canvas = ref(null);
    const written = false;
    let ctx, whole, wctx, pic, lamps = [], wide = 0, high = 0, q = 0, k = 1, raf = 0, sizer, seen, gone = false, lit = false, started = 0;
    const glow = { x: 0, y: 0, on: 0, want: 0, old: null };
    function place() {
      const c = canvas.value, r = c.getBoundingClientRect();
      if (!r.width || !pic) return;
      k = Math.min(devicePixelRatio || 1, 2);
      wide = r.width;
      high = r.height;
      c.width = whole.width = Math.round(r.width * k);
      c.height = whole.height = Math.round(r.height * k);
      q = Math.max(props.least, Math.round(r.width / props.across * k) / k);
      hang(r);
      ctx.setTransform(k, 0, 0, k, 0, 0);
      wctx.setTransform(k, 0, 0, k, 0, 0);
      for (const l of lamps) dot(wctx, l, l.size * q, l.paint);
      if (lit) show();
    }
    function hang(box) {
      const { power, boost, from } = WALLS[props.art], { width: aw, height: ah, data } = pic;
      const zoom = Math.max(box.width / aw, box.height / ah), left = (aw - box.width / zoom) * props.x, top = (ah - box.height / zoom) * props.y, s = q / zoom;
      const cols = Math.ceil(box.width / q), rows = Math.ceil(box.height / q);
      lamps = [];
      for (let row = 0; row < rows; row++) for (let c = 0; c < cols; c++) {
        const x0 = Math.min(aw - 1, Math.floor(left + c * s)), x1 = Math.min(aw, Math.max(x0 + 1, Math.round(left + (c + 1) * s)));
        const y0 = Math.min(ah - 1, Math.floor(top + row * s)), y1 = Math.min(ah, Math.max(y0 + 1, Math.round(top + (row + 1) * s)));
        let r = 0, g = 0, b = 0;
        for (let y2 = y0; y2 < y1; y2++) for (let x2 = x0, i = (y2 * aw + x2) * 4; x2 < x1; x2++, i += 4) {
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
        }
        const n = (x1 - x0) * (y1 - y0), light = ((0.3 * r + 0.59 * g + 0.11 * b) / n / 255) ** power;
        if (light < 0.045) continue;
        const up = Math.min(255 / Math.max(r / n, g / n, b / n, 1), boost), rgb = [r, g, b].map((v) => Math.round(v / n * up));
        const x = (c + 0.5) * q, y = (row + 0.5) * q;
        lamps.push({ x, y, rgb, paint: `rgb(${rgb.join(" ")})`, size: Math.min(0.5, 0.51 * Math.sqrt(light)), wait: Math.hypot(x / box.width - from[0], (y / box.height - from[1]) * 0.7) * 1500 + Math.random() * 130 });
      }
    }
    function dot(g, l, radius, paint) {
      g.fillStyle = paint;
      g.beginPath();
      g.arc(l.x, l.y, radius, 0, 6.2832);
      g.fill();
    }
    function show() {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.value.width, canvas.value.height);
      ctx.drawImage(whole, 0, 0);
      ctx.setTransform(k, 0, 0, k, 0, 0);
    }
    function wave(now) {
      started || (started = now);
      const t = now - started;
      let left = false;
      for (const l of lamps) {
        if (l.done) continue;
        const own = (t - l.wait) / 260;
        if (own <= 0) {
          left = true;
          continue;
        }
        dot(ctx, l, l.size * q * Math.min(1, own) ** 0.6, l.paint);
        if (own >= 1) l.done = true;
        else left = true;
      }
      if (left) raf = requestAnimationFrame(wave);
      else {
        lit = true;
        raf = 0;
        show();
      }
    }
    function warm() {
      raf = 0;
      glow.on += (glow.want - glow.on) * 0.16;
      const boxes = [glow.old, [glow.x - REACH - q, glow.y - REACH - q, (REACH + q) * 2, (REACH + q) * 2]].filter(Boolean);
      for (const [x, y, w, h] of boxes) {
        ctx.clearRect(x, y, w, h);
        ctx.drawImage(whole, x * k, y * k, w * k, h * k, x, y, w, h);
      }
      glow.old = boxes.at(-1);
      if (glow.on > 0.02) for (const l of lamps) {
        const dx = l.x - glow.x, dy = l.y - glow.y;
        if (Math.abs(dx) > REACH || Math.abs(dy) > REACH) continue;
        const near = (1 - Math.hypot(dx, dy) / REACH) * glow.on;
        if (near <= 0) continue;
        const m = near * 0.6, [r, g, b] = l.rgb;
        dot(ctx, l, Math.min(0.5, Math.max(l.size, 0.16) + near * 0.16) * q, `rgb(${r + (255 - r) * m | 0} ${g + (238 - g) * m | 0} ${b + (220 - b) * m | 0})`);
      }
      if (glow.want || glow.on > 0.02) {
        if (Math.abs(glow.want - glow.on) > 0.01) raf = requestAnimationFrame(warm);
      } else glow.old = null;
    }
    const move = (e) => {
      if (!lit || e.pointerType === "touch") return;
      const r = canvas.value.getBoundingClientRect();
      glow.x = e.clientX - r.left;
      glow.y = e.clientY - r.top;
      glow.want = 1;
      raf || (raf = requestAnimationFrame(warm));
    };
    const leave = () => {
      glow.want = 0;
      if (lit) raf || (raf = requestAnimationFrame(warm));
    };
    onMounted(async () => {
      const img = new Image();
      img.src = `lamps/${props.art}.webp`;
      try {
        await img.decode();
      } catch {
        return;
      }
      if (gone) return;
      const small = Object.assign(document.createElement("canvas"), { width: img.width, height: img.height }), s = small.getContext("2d", { willReadFrequently: true });
      s.drawImage(img, 0, 0);
      pic = s.getImageData(0, 0, img.width, img.height);
      whole = document.createElement("canvas");
      wctx = whole.getContext("2d");
      ctx = canvas.value.getContext("2d");
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      lit = calm;
      place();
      sizer = new ResizeObserver(() => {
        const r = canvas.value.getBoundingClientRect();
        if (Math.abs(r.width - wide) < 1 && Math.abs(r.height - high) < 1) return;
        if (!lit && started) {
          cancelAnimationFrame(raf);
          raf = 0;
          lit = true;
        }
        place();
      });
      sizer.observe(canvas.value);
      if (calm) return;
      seen = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        if (!lit) raf = requestAnimationFrame(wave);
      }, { threshold: 0.15 });
      seen.observe(canvas.value);
    });
    onBeforeUnmount(() => {
      gone = true;
      cancelAnimationFrame(raf);
      sizer == null ? void 0 : sizer.disconnect();
      seen == null ? void 0 : seen.disconnect();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "lamps",
        onPointermove: move,
        onPointerleave: leave
      }, [
        createBaseVNode("canvas", {
          ref_key: "canvas",
          ref: canvas,
          role: "img",
          "aria-label": __props.alt
        }, null, 8, _hoisted_1),
        unref(written) ? (openBlock(), createElementBlock("noscript", _hoisted_2, [
          createBaseVNode("img", {
            src: `lamps/${__props.art}-still.webp`,
            alt: __props.alt
          }, null, 8, _hoisted_3)
        ])) : createCommentVNode("", true)
      ], 32);
    };
  }
};
export {
  _sfc_main as _
};
