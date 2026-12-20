"use client";

import * as React from "react";

import { currentField, subscribeField, type FieldRequest } from "@/lib/field-store";

import { sampleShape, type ShapeName } from "./shapes";

/** Spectrum for "brand" particles, left to right: cyan -> blue -> violet. */
const SPECTRUM: [number, number, number][] = [
  [94, 226, 255],
  [79, 125, 255],
  [155, 107, 255],
];
const LIGHT_RGB: [number, number, number] = [236, 244, 255];

type Particle = {
  // Current position in viewport px (absolute while dust, else relative to anchor).
  x: number;
  y: number;
  // Morph from/to (anchor-local px) and timing.
  fx: number;
  fy: number;
  tx: number;
  ty: number;
  bend: number;
  start: number;
  dur: number;
  light: boolean;
  phase: number;
  speed: number;
  size: number;
  drift: number;
};

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function spectrumAt(t: number): [number, number, number] {
  const scaled = Math.min(Math.max(t, 0), 1) * (SPECTRUM.length - 1);
  const i = Math.min(Math.floor(scaled), SPECTRUM.length - 2);
  const f = scaled - i;
  const [a, b] = [SPECTRUM[i], SPECTRUM[i + 1]];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}

/**
 * Site-wide canvas of glittering particles that morph into line drawings.
 * Purely decorative (aria-hidden); pages request shapes via `pushField`.
 */
function ParticleField() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const COUNT = mobile ? 1500 : 3000;
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);

    let width = 0;
    let height = 0;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * DPR);
      canvas.height = Math.round(height * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };
    resize();

    // Anchor state: particles are stored relative to the anchor's box so the
    // drawing follows its element while the page scrolls.
    let anchor: HTMLElement | null = null;
    let shape: ShapeName = "dust";
    let anchorW = 0;
    let anchorH = 0;
    // Origin used for the particles' stored coordinates, updated every frame.
    let curOx = 0;
    let curOy = 0;

    const particles: Particle[] = Array.from({ length: COUNT }, () => {
      const x = Math.random() * width;
      const y = Math.random() * height;
      return {
        x, y, fx: x, fy: y, tx: x, ty: y, bend: 0, start: 0, dur: 1,
        light: Math.random() < 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.8,
        size: 0.8 + Math.random() * 1.3,
        drift: Math.random() * Math.PI * 2,
      };
    });

    const readOrigin = () => {
      if (anchor && anchor.isConnected) {
        const rect = anchor.getBoundingClientRect();
        return { x: rect.left, y: rect.top, w: rect.width, h: rect.height };
      }
      return { x: 0, y: 0, w: width, h: height };
    };

    /** Retarget every particle to the current request. */
    const retarget = (request: FieldRequest | null, instant = false) => {
      const prevX = curOx;
      const prevY = curOy;
      shape = request?.shape ?? "dust";
      anchor = shape === "dust" ? null : request?.el ?? null;
      const box = readOrigin();
      anchorW = box.w;
      anchorH = box.h;
      const originX = anchor ? box.x : 0;
      const originY = anchor ? box.y : 0;
      curOx = originX;
      curOy = originY;

      const points = sampleShape(shape, anchorW, anchorH, COUNT);
      const now = performance.now();

      particles.forEach((p, i) => {
        // Current absolute position, re-expressed relative to the new origin.
        const absX = p.x + prevX;
        const absY = p.y + prevY;
        p.fx = absX - originX;
        p.fy = absY - originY;
        p.x = p.fx;
        p.y = p.fy;

        const point = points[i];
        if (point) {
          p.tx = point.x;
          p.ty = point.y;
          p.light = point.light;
        } else {
          // Dust: scatter across the viewport.
          p.tx = Math.random() * width - originX;
          p.ty = Math.random() * height - originY;
          p.light = Math.random() < 0.25;
        }
        p.bend = (Math.random() - 0.5) * 160;
        p.start = now + (instant || reduced ? 0 : Math.random() * 450);
        p.dur = instant || reduced ? 1 : 1100 + Math.random() * 900;
      });
    };

    retarget(currentField(), true);

    let resizeTimer = 0;
    const onResize = () => {
      resize();
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => retarget(currentField(), true), 120);
    };
    window.addEventListener("resize", onResize);

    const unsubscribe = subscribeField(() => retarget(currentField()));

    // Re-sample when the anchor itself changes size (layout shifts, fonts).
    let observed: HTMLElement | null = null;
    const ro = new ResizeObserver(() => {
      if (!anchor) return;
      const rect = anchor.getBoundingClientRect();
      if (Math.abs(rect.width - anchorW) > 4 || Math.abs(rect.height - anchorH) > 4) {
        retarget(currentField(), true);
      }
    });

    let raf = 0;
    let running = true;
    const frame = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(frame);

      if (anchor !== observed) {
        if (observed) ro.unobserve(observed);
        if (anchor) ro.observe(anchor);
        observed = anchor;
      }

      // Follow the anchor (scroll) without re-sampling.
      const box = readOrigin();
      const ox = anchor ? box.x : 0;
      const oy = anchor ? box.y : 0;
      curOx = ox;
      curOy = oy;
      const dust = shape === "dust";

      ctx.clearRect(0, 0, width, height);

      // Soft glow behind the drawing.
      if (!dust && anchor) {
        const gx = ox + anchorW / 2;
        const gy = oy + anchorH / 2;
        const gr = Math.max(anchorW, anchorH) * 0.75;
        const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
        glow.addColorStop(0, "rgba(79,125,255,0.14)");
        glow.addColorStop(0.5, "rgba(155,107,255,0.04)");
        glow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
      }

      ctx.globalCompositeOperation = "lighter";
      const t = now / 1000;
      for (const p of particles) {
        let k = (now - p.start) / p.dur;
        k = k < 0 ? 0 : k > 1 ? 1 : k;
        const e = easeInOut(k);
        // Quadratic bend: particles swirl a little on their way.
        const arc = Math.sin(e * Math.PI) * p.bend;
        p.x = p.fx + (p.tx - p.fx) * e + arc * 0.6;
        p.y = p.fy + (p.ty - p.fy) * e - arc * 0.4;

        let jx = 0;
        let jy = 0;
        if (!reduced) {
          const amp = dust ? 14 : 0.9;
          jx = Math.sin(t * 0.35 * p.speed + p.drift) * amp;
          jy = Math.cos(t * 0.27 * p.speed + p.phase) * amp;
        }
        const x = ox + p.x + jx;
        const y = oy + p.y + jy;
        if (x < -4 || y < -4 || x > width + 4 || y > height + 4) continue;

        const twinkle = reduced ? 0.8 : 0.55 + 0.45 * Math.sin(t * p.speed * 2 + p.phase);
        let alpha: number;
        let rgb: [number, number, number];
        if (p.light) {
          rgb = LIGHT_RGB;
          alpha = (dust ? 0.16 : 0.95) * twinkle;
        } else {
          rgb = spectrumAt(dust ? x / width : (p.tx / Math.max(anchorW, 1)) * 0.8 + (p.ty / Math.max(anchorH, 1)) * 0.2);
          alpha = (dust ? 0.2 : 0.9) * twinkle;
        }
        ctx.fillStyle = `rgba(${rgb[0] | 0},${rgb[1] | 0},${rgb[2] | 0},${alpha.toFixed(3)})`;
        const size = p.size * (p.light && !dust ? 1.15 : 1);
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }
      ctx.globalCompositeOperation = "source-over";
    };
    raf = requestAnimationFrame(frame);

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      unsubscribe();
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearTimeout(resizeTimer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="field-canvas pointer-events-none fixed inset-0 z-[-1] size-full print:hidden"
    />
  );
}

export { ParticleField };
