"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The tilted product window under the hero. On desktop with a mouse it leans a
 * little toward the pointer.
 */
export default function HeroShot({ children }: { children: ReactNode }) {
  const shot = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = shot.current;
    const panel = inner.current;
    if (!el || !panel) return;
    const canTilt =
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      window.matchMedia("(hover:hover) and (min-width:821px)").matches;
    if (!canTilt) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        panel.style.transform = `rotateX(${(11 - y * 3).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)`;
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      panel.style.transform = "";
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="shot" ref={shot}>
      <div className="shot-in four-ring" ref={inner}>
        {children}
      </div>
    </div>
  );
}
