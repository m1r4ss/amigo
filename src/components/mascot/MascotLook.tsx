"use client";

import { useEffect } from "react";

/** Маскоты следят глазами за курсором (только на устройствах с мышью). */
export function MascotLook() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<SVGSVGElement>("svg.mascot"));
    if (!els.length) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const update = () => {
      raf = 0;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) continue;
        const dx = x - (r.left + r.width / 2);
        const dy = y - (r.top + r.height / 3);
        const dist = Math.hypot(dx, dy) || 1;
        const k = Math.min(dist / 260, 1) * 5; // до 5 единиц SVG
        el.style.setProperty("--lx", `${((dx / dist) * k).toFixed(2)}px`);
        el.style.setProperty("--ly", `${((dy / dist) * k * 0.7).toFixed(2)}px`);
      }
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
