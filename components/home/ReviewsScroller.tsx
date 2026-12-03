"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A fixed-height window that scrolls its (duplicated) review columns slowly
 * upward. The duration follows the content height so the speed stays the same
 * (about 24px a second) at every screen width.
 */
export default function ReviewsScroller({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const setDuration = () => {
      const h = el.scrollHeight / 2;
      if (h) el.style.setProperty("--rv-dur", `${Math.max(40, Math.round(h / 24))}s`);
    };
    setDuration();
    window.addEventListener("resize", setDuration);
    window.addEventListener("load", setDuration);
    return () => {
      window.removeEventListener("resize", setDuration);
      window.removeEventListener("load", setDuration);
    };
  }, []);

  return (
    <div className="rv-auto" id="rv-auto">
      <div className="rv-track" ref={track}>
        {children}
      </div>
    </div>
  );
}
