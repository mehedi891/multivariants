import type { CSSProperties, ReactNode } from "react";
import type { HomeContent } from "@/i18n/content";
import { TOOLS, type Tool } from "./data";
import FeaturePanel from "./FeaturePanel";
import { Icon } from "./Icons";
import MockGrid from "./MockGrid";
import Reveal from "./Reveal";
import { fill, fillNodes } from "./text";

type Tools = HomeContent["tools"];

const SHEET_ID: Record<Tool, string> = { rest: "restrictions", disc: "discounts", opt: "options", bulk: "bulk" };

function Qty({ n }: { n: number }) {
  return (
    <span className="qty">
      <span>−</span>
      <span>{n}</span>
      <span>+</span>
    </span>
  );
}

function ShopBar({ url }: { url: string }) {
  return (
    <div className="shop-bar">
      <span className="shop-dots">
        <i />
        <i />
        <i />
      </span>
      <span className="shop-url">{url}</span>
    </div>
  );
}

/** Restrictions card: a locked product page. */
function RestSpec({ tools }: { tools: Tools }) {
  const t = tools.rest;
  const imgs = ["navy", "navy", "red", "pink"];
  return (
    <div className="spec" aria-hidden="true">
      <div className="spec-cap">
        <span>{tools.specCap}</span>
        <span>{t.cap}</span>
      </div>
      <div className="spec-lock">
        <Icon id="i-lock" />
        <span>
          <b>{t.lockTitle}</b>
          {t.lockText}
        </span>
        <em>{t.lockCount}</em>
      </div>
      {t.rows.map((row, i) => (
        <div key={row.n} className="spec-row">
          <span className={`ph ph-${imgs[i]}`} />
          <span>
            <b>{row.n}</b>
            <span className="chip chip-r">{row.chip}</span>
          </span>
          <Qty n={0} />
        </div>
      ))}
      <div className="spec-btn off">
        <Icon id="i-lock" />
        {t.btn}
      </div>
    </div>
  );
}

const DISC_TIERS = [
  { pct: "7%", q: "10+" },
  { pct: "10%", q: "15+", on: true },
  { pct: "15%", q: "25+" },
];
const DISC_SCALE = [
  { left: "40%", q: "10", pct: "7%" },
  { left: "60%", q: "15", pct: "10%" },
  { left: "100%", q: "25", pct: "15%", off: true },
];

/** Tiered discounts card: a storefront with a tier table and progress bar. */
function DiscShop({ tools }: { tools: Tools }) {
  const t = tools.disc;
  return (
    <div className="shop" aria-hidden="true">
      <ShopBar url={t.url} />
      <div className="shop-body">
        <span className="shop-img ph-shirt-lg" />
        <div className="shop-info">
          <p className="shop-t">{t.title}</p>
          <p className="shop-price">
            <s>{t.was}</s>
            {t.now}
          </p>
          <p className="shop-lbl">{t.label}</p>
          <div className="shop-tiers">
            {DISC_TIERS.map((tier) => (
              <div key={tier.q} className={tier.on ? "on" : undefined}>
                <span className="h">
                  <b>{tier.pct}</b>
                  <em>{t.discount}</em>
                </span>
                <span className="f">
                  <small>{t.forQty}</small>
                  {tier.q}
                </span>
              </div>
            ))}
          </div>
          <p className="shop-fn">{t.note}</p>
          <p className="shop-l">{t.color}</p>
          <div className="shop-pills">
            {t.colors.map((c, i) => (
              <span key={c} className={i === 0 ? "on" : undefined}>
                {c}
              </span>
            ))}
          </div>
          <p className="shop-l">{t.size}</p>
          <div className="shop-pills">
            {t.sizes.map((c, i) => (
              <span key={c} className={i === 0 ? "on" : undefined}>
                {c}
              </span>
            ))}
          </div>
          <div className="shop-prog">
            <p>{fillNodes(t.progress, { n: <b>1</b>, pct: <b className="g">15%</b> })}</p>
            <div className="shop-track">
              <i />
              {DISC_SCALE.map((p) => (
                <b key={p.q} className={p.off ? "off" : undefined} style={{ left: p.left }} />
              ))}
            </div>
            <div className="shop-scale">
              {DISC_SCALE.map((p) => (
                <span key={p.q} className={p.off ? "off" : undefined} style={{ left: p.left }}>
                  <b>{p.q}</b>
                  {p.pct}
                </span>
              ))}
            </div>
          </div>
          <div className="shop-buy">
            <div className="shop-qty">
              <span>−</span>
              <span>24</span>
              <span>+</span>
            </div>
            <div className="shop-cta">{t.cta}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

const SHIRT_FRONT = "M8.5 3 5 4.5 3 9l-.6 11h3.1L7 11.5V21h10v-9.5l1.5 8.5h3.1L21 9l-2-4.5L15.5 3a3.5 3.5 0 0 1-7 0Z";
const SHIRT_BACK = "M8.5 3 5 4.5 3 9l-.6 11h3.1L7 11.5V21h10v-9.5l1.5 8.5h3.1L21 9l-2-4.5L15.5 3Q12 4.2 8.5 3Z";
/** Print area on the shirt icon for each location: left chest, right chest, full front, full back. */
const LOCS = [
  { on: true, d: SHIRT_FRONT, x: 13.3, y: 7, w: 2.2, h: 2.2 },
  { on: false, d: SHIRT_FRONT, x: 8.5, y: 7, w: 2.2, h: 2.2 },
  { on: true, d: SHIRT_FRONT, x: 9, y: 7, w: 6, h: 9.5 },
  { on: false, d: SHIRT_BACK, x: 9, y: 6.4, w: 6, h: 10.5 },
];

/** Product options card: placements, print type and an upload field. */
function OptShop({ tools }: { tools: Tools }) {
  const t = tools.opt;
  return (
    <div className="shop" aria-hidden="true">
      <ShopBar url={t.url} />
      <div className="shop-body shop-body--opt">
        <div className="shop-gal">
          <span className="shop-img ph-hoodie-lg" />
          <div className="shop-thumbs">
            <span className="ph ph-navy on" />
            <span className="ph ph-red" />
            <span className="ph ph-pink" />
            <span className="ph ph-brown" />
          </div>
        </div>
        <div className="shop-info">
          <p className="shop-t shop-t--row">
            <span>{t.title}</span>
            <span>{t.price}</span>
          </p>
          <p className="shop-l">
            {t.locsLabel} <span className="req">*</span>
          </p>
          <div className="shop-locs">
            {t.locs.map((loc, i) => {
              const l = LOCS[i];
              return (
                <span key={loc.b} className={l.on ? "on" : undefined}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#2F5FD0" strokeWidth="1" strokeLinejoin="round">
                    <path d={l.d} fill="#fff" />
                    <rect x={l.x} y={l.y} width={l.w} height={l.h} fill="#3DB4F2" />
                  </svg>
                  <b>{loc.b}</b>
                  <i>{loc.i}</i>
                </span>
              );
            })}
          </div>
          <p className="shop-l">
            {t.typeLabel} <span className="req">*</span>
          </p>
          <div className="shop-radios">
            {t.types.map((type, i) => (
              <span key={type.b} className={i === 0 ? "on" : undefined}>
                <i />
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                  <path d="M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3a4 4 0 0 1-8 0Z" />
                </svg>
                <b>{type.b}</b>
                <em>{type.em}</em>
              </span>
            ))}
          </div>
          <div className="shop-up">
            <Icon id="i-up" />
            <span>
              <b>{t.upload}</b> {t.uploadTypes}
            </span>
          </div>
          <div className="shop-sum">
            <span>{t.sumLabel}</span>
            <b>{t.sum}</b>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Bulk order form card: the colour × size grid with a tier unlocked. */
function BulkSpec({ tools, grid }: { tools: Tools; grid: HomeContent["grid"] }) {
  const t = tools.bulk;
  return (
    <div className="spec" aria-hidden="true">
      <div className="spec-cap">
        <span>{tools.specCap}</span>
        <span>{t.cap}</span>
      </div>
      <div className="grid-wrap">
        <MockGrid grid={grid} tableClass="bulk-grid" qtyClass="qty" />
      </div>
      <div className="spec-foot">
        <span>
          {fillNodes(t.totalUnits, { n: <b>120</b> })}
          <span className="hl">{t.tierUnlocked}</span>
        </span>
        <span className="amt">
          <s>{t.was}</s>
          {t.now}
        </span>
      </div>
      <div className="spec-btn">{t.btn}</div>
    </div>
  );
}

/** The four tools as cards that stack on top of each other while scrolling (desktop). */
export default function ToolsSection({ tools, grid }: { tools: Tools; grid: HomeContent["grid"] }) {
  const mocks: Record<Tool, ReactNode> = {
    rest: <RestSpec tools={tools} />,
    disc: <DiscShop tools={tools} />,
    opt: <OptShop tools={tools} />,
    bulk: <BulkSpec tools={tools} grid={grid} />,
  };
  return (
    <section id="tools" className="sec">
      <Reveal className="wrap sec-head">
        <h2 className="h2">{tools.title}</h2>
        <p className="lead">{tools.lead}</p>
      </Reveal>

      <div className="wrap stack">
        {TOOLS.map((tool, i) => {
          const sheet = tools.sheets[tool];
          return (
            <article key={tool} className={`sheet t-${tool}`} id={SHEET_ID[tool]} style={{ "--i": i } as CSSProperties}>
              <header className="sheet-tab">
                <span className="sheet-n">
                  <i className="dot" aria-hidden="true" />
                  {fill(tools.of, { i: i + 1 })}
                </span>
                <h3>{sheet.title}</h3>
                {tool === "bulk" && <span className="new">{tools.new}</span>}
                <span className="sheet-tag">{sheet.tag}</span>
              </header>
              <div className="sheet-body">
                <div className="sheet-copy">
                  <p>{sheet.copy}</p>
                  <ul className="ticks">
                    {sheet.ticks.map((tick) => (
                      <li key={tick}>{tick}</li>
                    ))}
                  </ul>
                  <a className="tlink" href="#live-demo" data-ld-tab={tool}>
                    {sheet.link}
                  </a>
                </div>
                {mocks[tool]}
              </div>
            </article>
          );
        })}
      </div>

      <div className="inv-zone">
        <div className="wrap">
          <FeaturePanel panel={tools.panel} />
        </div>
      </div>
    </section>
  );
}
