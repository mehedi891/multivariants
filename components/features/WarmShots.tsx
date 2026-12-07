"use client";

import { useEffect } from "react";

/**
 * Once the page has loaded and gone idle, fetches the feature screenshots that
 * are still waiting for a scroll, so they are ready before you get to them.
 */
export default function WarmShots() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const warm = () =>
      document.querySelectorAll<HTMLImageElement>('.fblock-shot img[loading="lazy"]').forEach((img) => {
        img.loading = "eager";
      });
    const onLoad = () => {
      // Safari has no requestIdleCallback.
      if ("requestIdleCallback" in window) window.requestIdleCallback(warm, { timeout: 1500 });
      else timer = setTimeout(warm, 200);
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(timer);
    };
  }, []);
  return null;
}
