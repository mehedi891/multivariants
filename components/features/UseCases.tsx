import type { ReactNode } from "react";
import type { FeaturesContent } from "@/i18n/content";
import type { Tool } from "@/components/home/data";
import Reveal from "@/components/home/Reveal";
import { USE_CASES } from "./data";

/** Line drawings: pallet of boxes, printed T-shirt, crate of bottles, gear and bolts. */
const ART: Record<Tool, ReactNode> = {
  bulk: (
    <>
      <rect x="10" y="70" width="100" height="6" rx="1.5" />
      <path d="M16 76v5h10v-5M55 76v5h10v-5M94 76v5h10v-5" />
      <rect x="14" y="40" width="44" height="30" rx="2" className="f" />
      <rect x="62" y="40" width="44" height="30" rx="2" className="f" />
      <rect x="37" y="11" width="46" height="29" rx="2" className="f2" />
      <path d="M30 40v10l6-3 6 3V40M78 40v10l6-3 6 3V40M54 11v10l6-3 6 3V11" />
      <path d="M20 63h12M68 63h12M43 34h12" />
    </>
  ),
  opt: (
    <>
      <path className="f" d="M32 16 48 9c3 6 21 6 24 0l16 7 14 17-13 7-3-4v46H34V36l-3 4-13-7Z" />
      <path d="M48 9c3 6 21 6 24 0" />
      <circle cx="60" cy="48" r="11" className="f2" />
      <path d="m60 41 2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7Z" />
      <circle cx="99" cy="64" r="10" className="f2" />
      <path d="M99 69v-9M95 63.5l4-4 4 4" />
    </>
  ),
  rest: (
    <>
      <path className="f2" d="M27 12h6v9c3 1.5 4 4 4 7v20H23V28c0-3 1-5.5 4-7Z" />
      <path className="f2" d="M45 8h6v11c3 1.5 4 4 4 7v22H41V26c0-3 1-5.5 4-7Z" />
      <path className="f2" d="M63 12h6v9c3 1.5 4 4 4 7v20H59V28c0-3 1-5.5 4-7Z" />
      <rect x="78" y="26" width="22" height="22" rx="4" className="f2" />
      <rect x="76" y="21" width="26" height="6" rx="2" />
      <rect x="14" y="46" width="92" height="30" rx="3" className="f" />
      <path d="M14 56h92M14 66h92M30 46v30M90 46v30" />
    </>
  ),
  disc: (
    <>
      <path className="f" d="M44 14h8l1.5 6.5 5 2.1 5.6-3.6 5.7 5.7-3.6 5.6 2.1 5 6.5 1.5v8l-6.5 1.5-2.1 5 3.6 5.6-5.7 5.7-5.6-3.6-5 2.1L52 70h-8l-1.5-6.5-5-2.1-5.6 3.6-5.7-5.7 3.6-5.6-2.1-5L22 46v-8l6.5-1.5 2.1-5-3.6-5.6 5.7-5.7 5.6 3.6 5-2.1Z" />
      <circle cx="48" cy="42" r="9" className="f2" />
      <path className="f2" d="m88 12 9 5.2v10.4L88 32.8l-9-5.2V17.2Z" />
      <path d="M84 33v38c0 2 8 2 8 0V33M84 41l8-3M84 48l8-3M84 55l8-3M84 62l8-3" />
      <path className="f2" d="m104 52 6.5 3.75v7.5L104 67l-6.5-3.75v-7.5Z" />
      <circle cx="104" cy="59.5" r="2.8" />
    </>
  ),
};

/** "Built for how you sell": four kinds of store and the features they start with. */
export default function UseCases({ t }: { t: FeaturesContent["uses"] }) {
  return (
    <section className="sec uses" id="use-cases" aria-labelledby="uc-h">
      <div className="wrap">
        <Reveal className="sec-head sec-head--c">
          <h2 className="h2" id="uc-h">
            {t.title}
          </h2>
          <p className="lead">{t.lead}</p>
        </Reveal>
        <ul className="ucs">
          {USE_CASES.map(({ tool, links }) => {
            const copy = t.items[tool];
            return (
              <li key={tool} className={`uc t-${tool}`}>
                <div className="uc-ball">
                  <svg className="uc-art" viewBox="0 0 120 84" aria-hidden="true">
                    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
                      {ART[tool]}
                    </g>
                  </svg>
                  <h3>{copy.title}</h3>
                  <p>{copy.text}</p>
                </div>
                <ul className="uc-links">
                  {links.map((id, i) => (
                    <li key={id}>
                      <a href={`#${id}`}>{copy.links[i]}</a>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
