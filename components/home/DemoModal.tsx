"use client";

import { useEffect, useRef, useState } from "react";
import type { HomeContent } from "@/i18n/content";
import { CALENDLY_URL } from "./data";
import { track } from "./track";

/**
 * Page-wide click handling for the redesigned pages:
 * - any `[data-demo]` link opens the Calendly booking page in this popup
 *   instead of a new tab (the link still works without JavaScript);
 * - any link with `data-cta` is reported to analytics: links to the app's App
 *   Store listing as an install click, everything else (demo store, reviews,
 *   email) as a CTA click.
 */
export default function DemoModal({ modal }: { modal: HomeContent["modal"] }) {
  const [open, setOpen] = useState(false);
  // The iframe loads on first open only, so Calendly costs nothing until asked for.
  const [loaded, setLoaded] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      if (target.closest?.("[data-demo]")) {
        e.preventDefault();
        lastFocus.current = document.activeElement as HTMLElement | null;
        setLoaded(true);
        setOpen(true);
        track("book_demo_open", {});
        return;
      }
      const a = target.closest?.("a");
      const cta = a?.getAttribute("data-cta");
      if (!a || !cta) return;
      const href = a.getAttribute("href") || "";
      const install = href.startsWith("https://apps.shopify.com/multivariants?");
      track(install ? "install_click" : "cta_click", {
        cta_position: cta,
        method: install ? "app_store" : undefined,
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    document.body.classList.add("mvh-modal-open");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("mvh-modal-open");
      lastFocus.current?.focus?.();
    };
  }, [open]);

  return (
    <div
      className="modal"
      id="demo-modal"
      role="dialog"
      aria-modal="true"
      aria-label={modal.label}
      hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="modal-box">
        <button type="button" className="modal-x" aria-label={modal.close} ref={closeBtn} onClick={() => setOpen(false)}>
          ×
        </button>
        <iframe title={modal.iframeTitle} src={loaded ? CALENDLY_URL : undefined} />
      </div>
    </div>
  );
}
