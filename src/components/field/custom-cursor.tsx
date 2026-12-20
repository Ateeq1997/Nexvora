"use client";

import * as React from "react";

/**
 * Ring + dot cursor. The ring trails the pointer, grows over links and
 * buttons, and shows a short label from the nearest `data-cursor` attribute
 * (e.g. "Next" on the home stage). Only for fine pointers (mouse/trackpad);
 * touch devices and reduced-motion visitors keep the normal cursor.
 */
function CustomCursor() {
  const ringRef = React.useRef<HTMLDivElement>(null);
  const dotRef = React.useRef<HTMLDivElement>(null);
  const labelRef = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!fine || reduced || !ring || !dot || !label) return;

    document.documentElement.classList.add("has-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let visible = false;
    let raf = 0;

    const update = (target: Element | null) => {
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      const interactive = target?.closest("a, button, [role='button'], label, select, summary");
      const text = labelled?.dataset.cursor ?? "";
      if (label.textContent !== text) label.textContent = text;
      ring.dataset.state = interactive ? "hover" : text ? "label" : "idle";
    };
    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        visible = true;
        rx = x;
        ry = y;
        ring.dataset.visible = dot.dataset.visible = "true";
      }
      update(event.target as Element | null);
    };
    // The page under a still pointer can change after a click (intro ->
    // scenes, panels opening), so look again shortly afterwards.
    let recheck = 0;
    const onClick = () => {
      window.clearTimeout(recheck);
      recheck = window.setTimeout(() => update(document.elementFromPoint(x, y)), 1200);
    };
    const onLeave = () => {
      visible = false;
      ring.dataset.visible = dot.dataset.visible = "false";
    };
    const onDown = () => (ring.dataset.pressed = "true");
    const onUp = () => (ring.dataset.pressed = "false");

    const tick = () => {
      raf = requestAnimationFrame(tick);
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("click", onClick);
    return () => {
      window.clearTimeout(recheck);
      window.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} aria-hidden="true" className="cursor-ring" data-visible="false">
        <span ref={labelRef} className="cursor-label" />
      </div>
      <div ref={dotRef} aria-hidden="true" className="cursor-dot" data-visible="false" />
    </>
  );
}

export { CustomCursor };
