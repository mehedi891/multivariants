"use client";

import { useEffect, useState } from "react";
import type { HomeContent } from "@/i18n/content";
import { appStoreUrl } from "./data";

/**
 * Sticky install bar on phones. Appears once the hero has scrolled away and
 * steps aside over the live demo (so it never covers the form) and at the
 * closing call to action, which has its own buttons.
 */
export default function MobileCta({ bar, cta }: { bar: HomeContent["mobileBar"]; cta: string }) {
  const [pastHero, setPastHero] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const [overDemo, setOverDemo] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const watch = (id: string, set: (v: boolean) => void, invert = false) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const io = new IntersectionObserver(([e]) => set(invert ? !e.isIntersecting : e.isIntersecting));
      io.observe(el);
      return io;
    };
    const observers = [
      watch("top", setPastHero, true),
      watch("install", setAtEnd),
      watch("live-demo", setOverDemo),
    ];
    return () => observers.forEach((io) => io?.disconnect());
  }, []);

  const show = pastHero && !atEnd && !overDemo;
  return (
    <div id="mcta" className={show ? "show" : undefined} aria-hidden={!show}>
      <span>
        <b>{bar.title}</b>
        <small>{bar.sub}</small>
      </span>
      <a className="btn" data-cta="sticky-mobile" href={appStoreUrl("sticky-mobile")} target="_blank" rel="noopener noreferrer" tabIndex={show ? 0 : -1}>
        {cta}
      </a>
    </div>
  );
}
