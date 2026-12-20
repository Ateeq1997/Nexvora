/**
 * Line drawings the particle field can form.
 *
 * Each shape is drawn once onto an offscreen canvas and the lit pixels are
 * sampled as particle targets. Two "inks" are used:
 *   BRAND (red channel)  -> particles in the cyan / blue / violet spectrum
 *   LIGHT (green channel) -> bright white highlight particles
 */

export const BRAND = "rgb(255,0,0)";
export const LIGHT = "rgb(0,255,0)";

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

function line(ctx: CanvasRenderingContext2D, points: [number, number][], color: string, width: number) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

function ellipse(ctx: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number, color: string, width: number, start = 0, end = Math.PI * 2) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, Math.max(rx, 0.1), Math.max(ry, 0.1), 0, start, end);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, color: string, width: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function text(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, size: number, color: string, mode: "fill" | "stroke" = "fill", weight = 800, family = "Arial, Helvetica, sans-serif") {
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (mode === "fill") {
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  } else {
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2, size * 0.045);
    ctx.strokeText(value, x, y);
  }
}

/** Fit a square drawing area of side `s` centred in the box. */
function square(w: number, h: number, scale = 0.86) {
  const s = Math.min(w, h) * scale;
  return { s, x: (w - s) / 2, y: (h - s) / 2, cx: w / 2, cy: h / 2 };
}

const shapes = {
  /** Wireframe globe: the web. */
  globe: (ctx, w, h) => {
    const { s, cx, cy } = square(w, h);
    const r = s / 2;
    const lw = s * 0.012;
    ellipse(ctx, cx, cy, r, r, LIGHT, lw * 1.6);
    for (const k of [0.32, 0.68]) ellipse(ctx, cx, cy, r * k, r, BRAND, lw);
    for (const k of [-0.55, 0.55]) {
      const y = cy + r * k;
      const half = Math.sqrt(1 - k * k) * r;
      ellipse(ctx, cx, y, half, half * 0.18, BRAND, lw);
    }
    ellipse(ctx, cx, cy, r, r * 0.22, LIGHT, lw * 1.2);
    line(ctx, [[cx, cy - r], [cx, cy + r]], BRAND, lw);
  },

  /** A chip with an AI core. */
  chip: (ctx, w, h) => {
    const { s, x, y, cx, cy } = square(w, h, 0.8);
    const lw = s * 0.014;
    const inset = s * 0.2;
    roundRect(ctx, x + inset, y + inset, s - inset * 2, s - inset * 2, s * 0.06, BRAND, lw * 1.6);
    roundRect(ctx, x + inset * 1.55, y + inset * 1.55, s - inset * 3.1, s - inset * 3.1, s * 0.03, BRAND, lw);
    const pins = 5;
    for (let i = 0; i < pins; i++) {
      const t = x + inset + ((s - inset * 2) * (i + 0.5)) / pins;
      line(ctx, [[t, y + inset * 0.35], [t, y + inset]], BRAND, lw);
      line(ctx, [[t, y + s - inset], [t, y + s - inset * 0.35]], BRAND, lw);
      const u = y + inset + ((s - inset * 2) * (i + 0.5)) / pins;
      line(ctx, [[x + inset * 0.35, u], [x + inset, u]], BRAND, lw);
      line(ctx, [[x + s - inset, u], [x + s - inset * 0.35, u]], BRAND, lw);
    }
    text(ctx, "AI", cx, cy + s * 0.01, s * 0.2, LIGHT, "fill", 900);
  },

  /** Wordmark inside a glowing ellipse (the brand moment). */
  logo: (ctx, w, h) => {
    const lw = Math.min(w, h) * 0.02;
    ellipse(ctx, w / 2, h / 2, w * 0.47, h * 0.42, BRAND, lw);
    const size = Math.min(h * 0.36, w * 0.14);
    text(ctx, "MAXNET", w / 2, h / 2, size, LIGHT, "stroke", 900);
  },

  /** Browser window with code brackets: web & app development. */
  code: (ctx, w, h) => {
    const { s, x, y, cx, cy } = square(w, h, 0.9);
    const lw = s * 0.013;
    const top = y + s * 0.14;
    const height = s * 0.72;
    roundRect(ctx, x, top, s, height, s * 0.04, BRAND, lw * 1.5);
    line(ctx, [[x, top + s * 0.11], [x + s, top + s * 0.11]], BRAND, lw);
    for (let i = 0; i < 3; i++) ellipse(ctx, x + s * (0.06 + i * 0.05), top + s * 0.055, s * 0.012, s * 0.012, LIGHT, lw);
    text(ctx, "</>", cx, cy + s * 0.07, s * 0.26, LIGHT, "fill", 900);
  },

  /** Shopping bag: ecommerce. */
  cart: (ctx, w, h) => {
    const { s, x, y, cx } = square(w, h, 0.84);
    const lw = s * 0.015;
    const top = y + s * 0.3;
    line(ctx, [[x + s * 0.18, top], [x + s * 0.82, top], [x + s * 0.9, y + s], [x + s * 0.1, y + s], [x + s * 0.18, top]], BRAND, lw * 1.6);
    ctx.beginPath();
    ctx.arc(cx, top, s * 0.17, Math.PI, 0);
    ctx.strokeStyle = LIGHT;
    ctx.lineWidth = lw * 1.4;
    ctx.stroke();
    ellipse(ctx, cx - s * 0.17, top + s * 0.08, s * 0.02, s * 0.02, LIGHT, lw);
    ellipse(ctx, cx + s * 0.17, top + s * 0.08, s * 0.02, s * 0.02, LIGHT, lw);
    text(ctx, "$", cx, y + s * 0.7, s * 0.24, LIGHT, "fill", 800);
  },

  /** Neural network: AI solutions. */
  network: (ctx, w, h) => {
    const { s, x, y } = square(w, h, 0.9);
    const lw = s * 0.008;
    const layers = [3, 5, 5, 2];
    const nodes: [number, number][][] = layers.map((count, li) =>
      Array.from({ length: count }, (_, ni) => [
        x + (s * (li + 0.5)) / layers.length,
        y + (s * (ni + 0.5)) / count,
      ])
    );
    for (let li = 0; li < nodes.length - 1; li++)
      for (const a of nodes[li]) for (const b of nodes[li + 1]) line(ctx, [a, b], BRAND, lw);
    for (const layer of nodes)
      for (const [nx, ny] of layer) {
        ctx.beginPath();
        ctx.arc(nx, ny, s * 0.035, 0, Math.PI * 2);
        ctx.fillStyle = LIGHT;
        ctx.fill();
      }
  },

  /** Magnifier over rising bars: SEO & search. */
  search: (ctx, w, h) => {
    const { s, x, y } = square(w, h, 0.88);
    const lw = s * 0.015;
    const cx = x + s * 0.42;
    const cy = y + s * 0.42;
    const r = s * 0.3;
    ellipse(ctx, cx, cy, r, r, LIGHT, lw * 1.8);
    line(ctx, [[cx + r * 0.72, cy + r * 0.72], [x + s * 0.95, y + s * 0.95]], LIGHT, lw * 3.2);
    const bars = [0.35, 0.55, 0.8];
    bars.forEach((k, i) => {
      const bw = r * 0.32;
      const bx = cx - r * 0.62 + i * bw * 1.35;
      const bh = r * 1.1 * k;
      roundRect(ctx, bx, cy + r * 0.5 - bh, bw, bh, 2, BRAND, lw);
    });
    ellipse(ctx, cx, cy, r * 1.35, r * 1.35, BRAND, lw * 0.6, Math.PI * 0.9, Math.PI * 1.6);
  },

  /** Rising growth line with arrow: digital marketing. */
  growth: (ctx, w, h) => {
    const { s, x, y } = square(w, h, 0.88);
    const lw = s * 0.014;
    line(ctx, [[x, y + s * 0.05], [x, y + s], [x + s, y + s]], BRAND, lw);
    const pts: [number, number][] = [
      [x + s * 0.05, y + s * 0.85],
      [x + s * 0.3, y + s * 0.62],
      [x + s * 0.48, y + s * 0.72],
      [x + s * 0.72, y + s * 0.36],
      [x + s * 0.92, y + s * 0.12],
    ];
    line(ctx, pts, LIGHT, lw * 2);
    line(ctx, [[x + s * 0.78, y + s * 0.1], [x + s * 0.93, y + s * 0.11], [x + s * 0.92, y + s * 0.26]], LIGHT, lw * 2);
    for (const [px, py] of pts.slice(0, -1)) ellipse(ctx, px, py, s * 0.022, s * 0.022, BRAND, lw);
    [0.25, 0.45, 0.65, 0.85].forEach((k, i) =>
      line(ctx, [[x + s * k, y + s], [x + s * k, y + s * (0.95 - i * 0.12)]], BRAND, lw * 0.8)
    );
  },

  /** Bezier curve with handles and a pen nib: design. */
  pen: (ctx, w, h) => {
    const { s, x, y } = square(w, h, 0.9);
    const lw = s * 0.012;
    ctx.beginPath();
    ctx.moveTo(x + s * 0.05, y + s * 0.75);
    ctx.bezierCurveTo(x + s * 0.3, y + s * 0.05, x + s * 0.6, y + s * 1.0, x + s * 0.95, y + s * 0.3);
    ctx.strokeStyle = LIGHT;
    ctx.lineWidth = lw * 1.8;
    ctx.stroke();
    line(ctx, [[x + s * 0.05, y + s * 0.75], [x + s * 0.3, y + s * 0.05]], BRAND, lw * 0.8);
    line(ctx, [[x + s * 0.95, y + s * 0.3], [x + s * 0.6, y + s * 1.0]], BRAND, lw * 0.8);
    for (const [px, py] of [[0.05, 0.75], [0.95, 0.3]] as const)
      roundRect(ctx, x + s * px - s * 0.035, y + s * py - s * 0.035, s * 0.07, s * 0.07, 1, LIGHT, lw);
    for (const [px, py] of [[0.3, 0.05], [0.6, 1.0]] as const) ellipse(ctx, x + s * px, y + s * py, s * 0.025, s * 0.025, BRAND, lw);
  },

  /** Three ascending steps with an arrow: ways to work with us. */
  steps: (ctx, w, h) => {
    const { s, x, y } = square(w, h, 0.9);
    const lw = s * 0.013;
    const base = y + s;
    const bw = s * 0.3;
    [0.25, 0.48, 0.74].forEach((k, i) => {
      roundRect(ctx, x + s * 0.03 + i * bw, base - s * k, bw, s * k, 1, i === 2 ? LIGHT : BRAND, lw * 1.4);
    });
    line(ctx, [[x, base], [x + s, base]], LIGHT, lw * 1.2);
    const ax = x + s * 0.03 + 2.5 * bw;
    line(ctx, [[ax, y + s * 0.2], [ax, y]], LIGHT, lw * 1.6);
    line(ctx, [[ax - s * 0.05, y + s * 0.05], [ax, y], [ax + s * 0.05, y + s * 0.05]], LIGHT, lw * 1.6);
  },

  /** Chat bubble with typing dots: AI assistants. */
  chat: (ctx, w, h) => {
    const { s, x, y } = square(w, h, 0.88);
    const lw = s * 0.015;
    roundRect(ctx, x, y + s * 0.1, s * 0.8, s * 0.55, s * 0.12, BRAND, lw * 1.5);
    line(ctx, [[x + s * 0.18, y + s * 0.65], [x + s * 0.12, y + s * 0.82], [x + s * 0.34, y + s * 0.65]], BRAND, lw * 1.5);
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(x + s * (0.24 + i * 0.16), y + s * 0.375, s * 0.035, 0, Math.PI * 2);
      ctx.fillStyle = LIGHT;
      ctx.fill();
    }
    roundRect(ctx, x + s * 0.5, y + s * 0.55, s * 0.48, s * 0.32, s * 0.09, LIGHT, lw);
    // Sparkle.
    const sx = x + s * 0.9;
    const sy = y + s * 0.12;
    const r = s * 0.08;
    line(ctx, [[sx, sy - r], [sx, sy + r]], LIGHT, lw);
    line(ctx, [[sx - r, sy], [sx + r, sy]], LIGHT, lw);
  },

  /** Two overlapping circles: partnership / one team. */
  rings: (ctx, w, h) => {
    const { s, cx, cy } = square(w, h, 0.95);
    const r = s * 0.3;
    const lw = s * 0.013;
    ellipse(ctx, cx - r * 0.55, cy, r, r, BRAND, lw * 1.4);
    ellipse(ctx, cx + r * 0.55, cy, r, r, BRAND, lw * 1.4);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx - r * 0.55, cy, r, 0, Math.PI * 2);
    ctx.clip();
    ellipse(ctx, cx + r * 0.55, cy, r, r, LIGHT, lw * 2);
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx + r * 0.55, cy, r, 0, Math.PI * 2);
    ctx.clip();
    ellipse(ctx, cx - r * 0.55, cy, r, r, LIGHT, lw * 2);
    ctx.restore();
  },

  /** Big filled monogram for the finale. */
  monogram: (ctx, w, h) => {
    const size = Math.min(w, h) * 0.95;
    text(ctx, "M", w / 2, h / 2 + size * 0.04, size, BRAND, "stroke", 900);
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.font = `900 ${size}px Arial, Helvetica, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.strokeStyle = LIGHT;
    ctx.lineWidth = Math.max(1.5, size * 0.012);
    ctx.strokeText("M", w / 2 - size * 0.02, h / 2 + size * 0.02);
    ctx.restore();
  },

  /** Rectangle tracing the anchor's edge (the Apply panel frame). */
  frame: (ctx, w, h) => {
    const lw = 5;
    ctx.strokeStyle = LIGHT;
    ctx.lineWidth = lw;
    ctx.strokeRect(lw, lw, w - lw * 2, h - lw * 2);
    ctx.strokeStyle = BRAND;
    ctx.lineWidth = 3;
    ctx.strokeRect(lw * 2.4, lw * 2.4, w - lw * 4.8, h - lw * 4.8);
  },
} satisfies Record<string, Draw>;

export type ShapeName = keyof typeof shapes | "dust";

export type SampledPoint = { x: number; y: number; light: boolean };

/**
 * Draw a shape at the given size and sample `count` points from its ink.
 * Returns points in the shape's local coordinates (0..w, 0..h).
 */
export function sampleShape(name: ShapeName, w: number, h: number, count: number): SampledPoint[] {
  if (name === "dust" || w < 4 || h < 4) return [];

  // Sample on a reduced canvas for speed, then scale back up.
  const scale = Math.min(1, 520 / Math.max(w, h));
  const cw = Math.max(8, Math.round(w * scale));
  const ch = Math.max(8, Math.round(h * scale));
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];

  shapes[name](ctx, cw, ch);
  const data = ctx.getImageData(0, 0, cw, ch).data;

  const brand: number[] = [];
  const light: number[] = [];
  for (let i = 0; i < cw * ch; i++) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    if (g > 110) light.push(i);
    else if (r > 110) brand.push(i);
  }
  if (!brand.length && !light.length) return [];

  const points: SampledPoint[] = [];
  const lightShare = light.length ? (brand.length ? 0.38 : 1) : 0;
  for (let k = 0; k < count; k++) {
    const useLight = Math.random() < lightShare;
    const pool = useLight ? light : brand;
    const index = pool[(Math.random() * pool.length) | 0];
    const px = (index % cw) + Math.random();
    const py = Math.floor(index / cw) + Math.random();
    points.push({ x: px / scale, y: py / scale, light: useLight });
  }
  return points;
}
