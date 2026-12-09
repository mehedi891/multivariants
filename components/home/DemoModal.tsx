"use client";

import { useEffect, useRef, useState } from "react";
import type { HomeContent } from "@/i18n/content";
import { CALENDLY_URL } from "./data";
import { currentPage, track } from "./track";

/**
 * Any `[data-demo]` link opens the Calendly booking page in this popup instead
 * of a new tab (the link still works without JavaScript), and reports
 * `book_demo_open`. Every other click is reported by the site-wide
 * ClickTracker, so this handler doesn't track it again.
 */
export default function DemoModal({ modal }: { modal: HomeContent["modal"] }) {
  const [open, setOpen] = useState(false);
  // The iframe loads on first open only, so Calendly costs nothing until asked for.
  const [loaded, setLoaded] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("[data-demo]");
      if (!link) return;
      e.preventDefault();
      lastFocus.current = document.activeElement as HTMLElement | null;
      setLoaded(true);
      setOpen(true);
      track("book_demo_open", { page: currentPage(), placement: link.getAttribute("data-cta") ?? "unlabelled" });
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
