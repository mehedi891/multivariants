"use client";

import { useEffect } from "react";
import { isAppStoreInstallLink } from "@/lib/app-store";
import { currentPage, track } from "@/components/home/track";

/**
 * The one click handler for outbound calls to action, mounted once in the root
 * layout so every page reports clicks the same way and none is counted twice:
 *
 * - a link to the App Store listing sends `app_store_click` with `page` and
 *   `placement` (the link's `utm_content`, so analytics and the listing's
 *   install attribution use the same names);
 * - any other link with `data-cta` sends `cta_click` with `page` and
 *   `placement` (the `data-cta` value).
 *
 * `[data-demo]` links are left to DemoModal, which opens the booking popup and
 * reports `book_demo_open` itself.
 */
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // Middle-click opens a new tab too; right-click doesn't count.
      if (e.type === "auxclick" && e.button !== 1) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.hasAttribute("data-demo")) return;
      const href = a.getAttribute("href") ?? "";
      const cta = a.getAttribute("data-cta");
      if (isAppStoreInstallLink(href)) {
        let placement = cta ?? "unlabelled";
        try {
          placement = new URL(href).searchParams.get("utm_content") || placement;
        } catch {
          // keep the data-cta value
        }
        track("app_store_click", { page: currentPage(), placement });
      } else if (cta) {
        track("cta_click", { page: currentPage(), placement: cta });
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("auxclick", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("auxclick", onClick);
    };
  }, []);

  return null;
}
