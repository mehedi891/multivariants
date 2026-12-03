"use client";

import { useEffect, useRef } from "react";
import type { HomeContent } from "@/i18n/content";
import { TOOLS } from "./data";
import { Icon, TOOL_ICON } from "./Icons";

/**
 * "Everything on the form": one column of switches per tool. When the panel
 * scrolls into view its rows fly in from scattered directions, settle into
 * their columns, and the switches flip on one by one. Once the panel is fully
 * off screen it jumps (without animating) to a new scattered state, so the
 * effect replays on every visit.
 */
export default function FeaturePanel({ panel }: { panel: HomeContent["tools"]["panel"] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const inv = ref.current;
    if (!inv) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const grid = inv.querySelector<HTMLElement>(".feat-grid")!;
    const rows = Array.from(inv.querySelectorAll<HTMLElement>(".feat-col li"));
    let seed = 11;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const scatter = () => {
      const r = grid.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const far = Math.max(window.innerWidth * 0.42, 300);
      rows.forEach((li) => {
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
      });
      // Switches flip after the rows have landed, column by column.
      inv.querySelectorAll(".feat-col").forEach((col, c) => {
        col.querySelectorAll<HTMLElement>("li").forEach((li, i) => {
          li.style.setProperty("--sd", `${1050 + c * 110 + i * 130}ms`);
        });
      });
    };

    scatter();
    inv.classList.add("armed");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.3) inv.classList.add("in");
        else if (!e.isIntersecting && inv.classList.contains("in")) {
          inv.classList.add("snap");
          inv.classList.remove("in");
          scatter();
          void inv.offsetWidth; // apply the scattered state before transitions return
          inv.classList.remove("snap");
        }
      },
      { threshold: [0, 0.3] },
    );
    io.observe(inv);
    return () => {
      io.disconnect();
      inv.classList.remove("armed", "in", "snap");
    };
  }, []);

  return (
    <div className="feat" id="inv" ref={ref}>
      <div className="feat-head">
        <h3>{panel.title}</h3>
        <p>{panel.sub}</p>
      </div>
      <div className="feat-grid">
        {TOOLS.map((tool) => {
          const col = panel.cols[tool];
          return (
            <section key={tool} className={`feat-col t-${tool}`}>
              <header>
                <span className="feat-ic">
                  <Icon id={TOOL_ICON[tool]} />
                </span>
                <h4>{col.title}</h4>
                <em>{String(col.items.length).padStart(2, "0")}</em>
              </header>
              <ul>
                {col.items.map((item) => (
                  <li key={item}>
                    <span>{item}</span>
                    <i className="sw" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
