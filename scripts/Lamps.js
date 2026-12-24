import { o as onMounted, v as onBeforeUnmount, a as openBlock, c as createElementBlock, b as createBaseVNode, k as ref } from "./vue.js";
const _hoisted_1 = ["aria-label"];
const _hoisted_2 = ["src", "alt"];
const REACH = 118;
const _sfc_main = {
  __name: "Lamps",
  props: { art: String, alt: String, x: { type: Number, default: 0.5 }, y: { type: Number, default: 0.5 }, least: { type: Number, default: 6 } },
  setup(__props) {
    const WALLS = { hall: { power: 0.62, boost: 3, from: [0.5, 0.3] }, dream: { power: 0.7, boost: 2.4, from: [0.5, 0.3] }, lab: { power: 0.66, boost: 2.8, from: [0.5, 0.45] } };
    const props = __props;
    const canvas = ref(null);
    let ctx, whole, wctx, lamps, cols, rows, wide = 0, high = 0, q = 0, k = 1, raf = 0, sizer, seen, gone = false, lit = false, started = 0;
    const glow = { x: 0, y: 0, on: 0, want: 0, old: null };
    function place() {
      const c = canvas.value, r = c.getBoundingClientRect();
      if (!r.width || !lamps) return;
      k = Math.min(devicePixelRatio || 1, 2);
      wide = r.width;
      high = r.height;
      q = Math.max(r.width / cols, r.height / rows, props.least);
      c.width = whole.width = Math.round(r.width * k);
      c.height = whole.height = Math.round(r.height * k);
      const ox = (r.width - cols * q) * props.x, oy = (r.height - rows * q) * props.y;
      for (const l of lamps) {
        l.x = ox + (l.c + 0.5) * q;
        l.y = oy + (l.r + 0.5) * q;
        l.seen = l.x > -q && l.y > -q && l.x < r.width + q && l.y < r.height + q;
      }
      ctx.setTransform(k, 0, 0, k, 0, 0);
      wctx.setTransform(k, 0, 0, k, 0, 0);
      for (const l of lamps) if (l.seen && l.size) dot(wctx, l, l.size * q, l.paint);
      if (lit) show();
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
        if (!l.seen || !l.size || l.done) continue;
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
      const wall = WALLS[props.art], img = new Image();
      img.src = `lamps/${props.art}.webp`;
      try {
        await img.decode();
      } catch {
        return;
      }
      if (gone) return;
      cols = img.width;
      rows = img.height;
      const small = Object.assign(document.createElement("canvas"), { width: cols, height: rows }), s = small.getContext("2d", { willReadFrequently: true });
      s.drawImage(img, 0, 0);
      const data = s.getImageData(0, 0, cols, rows).data;
      lamps = Array.from({ length: cols * rows }, (_, i) => {
        const [r, g, b] = data.subarray(i * 4, i * 4 + 3), light = ((0.3 * r + 0.59 * g + 0.11 * b) / 255) ** wall.power, up = Math.min(255 / Math.max(r, g, b, 1), wall.boost);
        const rgb = [r, g, b].map((v) => Math.round(v * up)), c = i % cols, row = Math.floor(i / cols);
        return { c, r: row, rgb, paint: `rgb(${rgb.join(" ")})`, size: light < 0.045 ? 0 : Math.min(0.48, 0.47 * Math.sqrt(light)), wait: Math.hypot(c - cols * wall.from[0], (row - rows * wall.from[1]) * 1.3) * 11 + Math.random() * 130 };
      });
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
        createBaseVNode("noscript", null, [
          createBaseVNode("img", {
            src: `lamps/${__props.art}-still.webp`,
            alt: __props.alt
          }, null, 8, _hoisted_2)
        ])
      ], 32);
    };
  }
};
export {
  _sfc_main as _
};
