"use client";

import { useEffect, useRef } from "react";
import type { FeaturesContent } from "@/i18n/content";
import { Icon, TOOL_ICON } from "@/components/home/Icons";
import { GROUPS } from "./data";

/**
 * "All features": a jump list with one column per group. When the page opens,
 * its rows fly in from scattered directions, settle into their columns, and
 * the switches flip on one by one. Plays once per visit.
 *
 * The server renders it with `wait`, which hides the rows until this script
 * has scattered them, so they never flash in place first. (features.css shows
 * them anyway if the script doesn't run.)
 */
export default function AllFeatures({
  panel,
  groups,
  features,
}: {
  panel: FeaturesContent["panel"];
  groups: FeaturesContent["groups"];
  features: FeaturesContent["features"];
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const inv = ref.current;
    if (!inv) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      inv.classList.remove("wait");
      return;
    }

    let seed = 11;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const r = inv.querySelector(".feat-grid")!.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const far = Math.max(window.innerWidth * 0.42, 300);
    inv.querySelectorAll(".feat-col").forEach((col, c) => {
      col.querySelectorAll<HTMLElement>("li").forEach((li, i) => {
        const b = li.getBoundingClientRect();
        const x = b.left + b.width / 2 - cx;
        const y = b.top + b.height / 2 - cy;
        const ang = Math.atan2(y + (rnd() - 0.5) * 40, x + (rnd() - 0.5) * 40) + (rnd() - 0.5) * 1.2;
        const d = far * (0.65 + rnd() * 0.6);
        const delay = Math.round(rnd() * 420);
        li.style.setProperty("--dx", `${Math.round(Math.cos(ang) * d)}px`);
        li.style.setProperty("--dy", `${Math.round(Math.sin(ang) * d * 0.7)}px`);
        li.style.setProperty("--r", `${Math.round((rnd() - 0.5) * 50)}deg`);
        li.style.setProperty("--d", `${delay}ms`);
        // Switches flip after the rows have landed, column by column.
        li.style.setProperty("--sd", `${1050 + c * 110 + i * 130}ms`);
      });
    });

    // Jump to the scattered state without animating, then let the rows fly home.
    inv.classList.add("snap", "armed");
    inv.classList.remove("wait");
    void inv.offsetWidth;
    inv.classList.remove("snap");
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => inv.classList.add("in"));
    });
    return () => {
      cancelAnimationFrame(raf);
      inv.classList.remove("armed", "in", "snap");
    };
  }, []);

  return (
    <div className="feat wait" id="inv" ref={ref}>
      <div className="feat-head">
        <h2>{panel.title}</h2>
        <p>{panel.sub}</p>
      </div>
      <div className="feat-grid">
        {GROUPS.map((group) => (
          <section key={group.id} className={`feat-col t-${group.tool}`}>
            <header>
              <span className="feat-ic">
                <Icon id={TOOL_ICON[group.tool]} />
              </span>
              <h3>{groups[group.tool].name}</h3>
              <em>{String(group.features.length).padStart(2, "0")}</em>
            </header>
            <ul>
              {group.features.map(({ id }) => (
                <li key={id}>
                  <a href={`#${id}`}>
                    <span>{features[id].name}</span>
                    <i className="sw" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
