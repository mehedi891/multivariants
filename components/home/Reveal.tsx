"use client";

import { useEffect, useRef, type ElementType, type PointerEvent, type ReactNode } from "react";

/**
 * Fades its element up the first time it scrolls into view (the design's
 * `.reveal`). Server-rendered visible; hidden only once this script runs, so
 * the content never depends on JavaScript. With `spot`, a soft highlight
 * follows the pointer across the card.
 */
export default function Reveal({
  as: Tag = "div",
  className = "",
  spot = false,
  children,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  spot?: boolean;
  children: ReactNode;
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);

  // Classes are set straight on the element: the observer is the only thing
  // that changes them, so there is nothing for React to re-render.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen (a reload part-way down the page): leave it be.
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    el.classList.add("armed");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.classList.remove("armed", "in");
    };
  }, []);

  const onPointerMove = spot
    ? (e: PointerEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    : undefined;

  return (
    <Tag ref={ref} className={`${className} reveal`.trim()} onPointerMove={onPointerMove} {...rest}>
      {children}
    </Tag>
  );
}
