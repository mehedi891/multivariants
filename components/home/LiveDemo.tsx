"use client";

import Link from "next/link";
import { useEffect, useReducer, useRef, useState, type KeyboardEvent, type ReactNode, type SyntheticEvent } from "react";
import { localizePath, type Locale } from "@/i18n/config";
import type { HomeContent } from "@/i18n/content";
import { GUIDES, TOOLS, appStoreUrl, type Tool } from "./data";
import Reveal from "./Reveal";
import { fill, rich } from "./text";
import { currentPage, track } from "./track";

/* ---------- the demo store: one bulk order form, four tools ---------- */

type RowKey = "ns" | "nm" | "rl" | "ps" | "bm";
type Rule = { min: number; max: number; step: number };
type Row = Rule & { k: RowKey; img: "navy" | "red" | "pink" | "brown"; price: number };

const ROWS: Row[] = [
  { k: "ns", img: "navy", price: 10, min: 2, max: 10, step: 1 },
  { k: "nm", img: "navy", price: 10, min: 2, max: 20, step: 2 },
  { k: "rl", img: "red", price: 10, min: 1, max: 6, step: 1 },
  { k: "ps", img: "pink", price: 12, min: 3, max: 9, step: 1 },
  { k: "bm", img: "brown", price: 12, min: 1, max: 1, step: 1 },
];
/** Variants allowed per order while restrictions are on. */
const VMIN = 2;
const VMAX = 4;
/** Stock per variant: the only cap when restrictions are off. */
const STOCK = 50;
const TIERS = [
  { m: 10, pct: 7 },
  { m: 15, pct: 10 },
  { m: 25, pct: 15 },
];
const PLACES = [
  { k: "lc", price: 1.5 },
  { k: "ff", price: 3 },
] as const;
const STYLES = [
  { k: "pr", price: 3 },
  { k: "em", price: 4.5 },
] as const;
const SAMPLE: Record<RowKey, number> = { ns: 4, nm: 6, rl: 6, ps: 5, bm: 0 };

type Fx = "r" | "d" | "o";
type On = Record<Fx, boolean>;
/** Which tools each tab switches on. */
const DEFAULTS: Record<Tool, On> = {
  rest: { r: true, d: false, o: false },
  disc: { r: false, d: true, o: false },
  opt: { r: false, d: false, o: true },
  bulk: { r: true, d: true, o: true },
};
/** The part of the form each tab highlights. */
const FOCUS: Record<Tool, string> = { rest: "L-r", disc: "L-d", opt: "L-o", bulk: "L-rows" };

type Place = (typeof PLACES)[number]["k"];
type Style = (typeof STYLES)[number]["k"];
type HintKey = keyof HomeContent["demo"]["store"]["hints"];
type Hint = { key: HintKey; n: number; warn: boolean } | null;

type State = {
  tab: Tool;
  q: Record<RowKey, number>;
  hint: Partial<Record<RowKey, Hint>>;
  on: On;
  place: Record<Place, boolean>;
  style: Style;
  file: { name: string; size: number } | null;
  fileStatus: "none" | "ok" | "bad";
  /** Set by Add to cart; any other change clears it. */
  added: { u: number; s: number } | null;
};

type Action =
  | { type: "tab"; tab: Tool }
  | { type: "step"; k: RowKey; inc: boolean }
  | { type: "toggle"; fx: Fx }
  | { type: "fill" }
  | { type: "clear" }
  | { type: "place"; k: Place; checked: boolean }
  | { type: "style"; k: Style }
  | { type: "file"; file: File }
  | { type: "add" };

const rule = (on: On, r: Row): Rule => (on.r ? r : { min: 1, max: STOCK, step: 1 });
const selected = (q: State["q"]) => ROWS.filter((r) => q[r.k] > 0).length;
const units = (q: State["q"]) => ROWS.reduce((u, r) => u + q[r.k], 0);
const tierIdx = (u: number) => TIERS.reduce((a, t, i) => (u >= t.m ? i : a), -1);
function addon(s: State) {
  if (!s.on.o) return 0;
  let a = 0;
  PLACES.forEach((p) => {
    if (s.place[p.k]) a += p.price;
  });
  STYLES.forEach((x) => {
    if (x.k === s.style) a += x.price;
  });
  return a;
}

/** When restrictions switch on, bring the current order inside the rules. */
function sanitize(s: State): State {
  if (!s.on.r) return s;
  const q = { ...s.q };
  const hint = { ...s.hint };
  let kept = 0;
  ROWS.forEach((r) => {
    const cur = q[r.k];
    if (!cur) return;
    if (kept >= VMAX) {
      q[r.k] = 0;
      hint[r.k] = { key: "removedMax", n: VMAX, warn: true };
      return;
    }
    let n = Math.max(cur, r.min);
    if (n % r.step) n += r.step - (n % r.step);
    n = Math.min(n, r.max);
    if (n !== cur) hint[r.k] = { key: "adjusted", n, warn: false };
    q[r.k] = n;
    kept++;
  });
  return { ...s, q, hint };
}

function step(s: State, k: RowKey, inc: boolean): State {
  const r = ROWS.find((x) => x.k === k)!;
  const R = rule(s.on, r);
  const cur = s.q[k];
  const q = { ...s.q };
  const hint = { ...s.hint };
  if (inc) {
    if (cur === 0 && s.on.r && selected(s.q) >= VMAX) {
      hint[k] = { key: "maxVariants", n: VMAX, warn: true };
    } else {
      const next = cur === 0 ? Math.max(R.min, R.step) : cur + R.step;
      if (next > R.max) hint[k] = { key: "maxThis", n: R.max, warn: true };
      else {
        q[k] = next;
        hint[k] =
          s.on.r && cur === 0 && R.min > 1
            ? { key: "jumped", n: R.min, warn: false }
            : s.on.r && R.step > 1
              ? { key: "packs", n: R.step, warn: false }
              : null;
      }
    }
  } else if (cur > 0) {
    const next = cur - R.step;
    if (next < R.min) {
      q[k] = 0;
      hint[k] = s.on.r && R.min > 1 ? { key: "removedMin", n: R.min, warn: true } : null;
    } else {
      q[k] = next;
      hint[k] = null;
    }
  }
  return { ...s, q, hint };
}

const zero = (): State["q"] => ({ ns: 0, nm: 0, rl: 0, ps: 0, bm: 0 });

function reducer(state: State, action: Action): State {
  const s = { ...state, added: null };
  switch (action.type) {
    case "tab": {
      if (action.tab === state.tab) return state;
      const next = { ...s, tab: action.tab, on: DEFAULTS[action.tab] };
      return next.on.r && !state.on.r ? sanitize(next) : next;
    }
    case "step":
      return step(s, action.k, action.inc);
    case "toggle": {
      const next = { ...s, on: { ...s.on, [action.fx]: !s.on[action.fx] } };
      return action.fx === "r" && next.on.r ? sanitize(next) : next;
    }
    case "fill":
      return sanitize({ ...s, q: { ...SAMPLE }, hint: {} });
    case "clear":
      return { ...s, q: zero(), hint: {} };
    case "place":
      return { ...s, place: { ...s.place, [action.k]: action.checked } };
    case "style":
      return { ...s, style: action.k };
    case "file": {
      const ok = /\.(svg|pdf|png)$/i.test(action.file.name);
      return {
        ...s,
        file: ok ? { name: action.file.name, size: action.file.size } : null,
        fileStatus: ok ? "ok" : "bad",
      };
    }
    case "add":
      return { ...state, added: { u: units(state.q), s: selected(state.q) } };
  }
}

const INITIAL: State = {
  tab: "rest",
  q: zero(),
  hint: {},
  on: DEFAULTS.rest,
  place: { lc: true, ff: false },
  style: "pr",
  file: null,
  fileStatus: "none",
  added: null,
};

/* ---------- inline icons ---------- */

function Lock({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function Check({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

/* ---------- the section ---------- */

export default function LiveDemo({ locale, demo }: { locale: Locale; demo: HomeContent["demo"] }) {
  const t = demo.store;
  const [s, dispatch] = useReducer(reducer, INITIAL);
  const [drag, setDrag] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Partial<Record<Tool, HTMLButtonElement | null>>>({});
  const firstTab = useRef(true);
  const started = useRef(false);

  // The first click or input inside the demo counts as starting it (once per
  // visit). Links out of the demo (install, setup guide) don't.
  const markStarted = (e: SyntheticEvent) => {
    if (started.current || (e.target as Element).closest?.("a")) return;
    started.current = true;
    track("demo_started", { page: currentPage(), placement: "live-demo", demo: s.tab }, { pixel: false });
  };

  const numberLocale = locale === "pt-br" ? "pt-BR" : "en-IE";
  const eur = (n: number) =>
    "€" + n.toLocaleString(numberLocale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // A new tab scrolls the form back to the top and records the view.
  useEffect(() => {
    if (firstTab.current) firstTab.current = false;
    else {
      if (body.current) body.current.scrollTop = 0;
      tabRefs.current[s.tab]?.scrollIntoView({ inline: "nearest", block: "nearest" });
    }
    track("demo_tab_view", { demo: s.tab }, { pixel: false });
  }, [s.tab]);

  // "Try … in the demo" links elsewhere on the page open their tab here.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a[data-ld-tab]");
      const tab = a?.getAttribute("data-ld-tab") as Tool | null | undefined;
      if (tab && TOOLS.includes(tab)) dispatch({ type: "tab", tab });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = TOOLS[(i + d + TOOLS.length) % TOOLS.length];
    dispatch({ type: "tab", tab: next });
    tabRefs.current[next]?.focus();
  };

  const toggle = (fx: Fx) => {
    dispatch({ type: "toggle", fx });
    track("demo_feature_toggle", { feature: fx, on: !s.on[fx] }, { pixel: false });
  };

  const addToCart = () => {
    dispatch({ type: "add" });
    track("demo_add_to_cart", { demo: s.tab, restrictions: s.on.r, discounts: s.on.d, options: s.on.o }, { pixel: false });
  };

  /* ---------- derived values ---------- */
  const u = units(s.q);
  const sel = selected(s.q);
  const a = addon(s);
  const ti = s.on.d ? tierIdx(u) : -1;
  const pct = ti >= 0 ? TIERS[ti].pct : 0;
  const items = ROWS.reduce((sum, r) => sum + s.q[r.k] * r.price, 0);
  const rok = sel >= VMIN && sel <= VMAX;
  const nextTier = TIERS[tierIdx(u) + 1];
  const opts = u * a;
  const pre = items + opts;
  const disc = (pre * pct) / 100;
  const tot = pre - disc;
  const canAdd = u > 0 && (!s.on.r || rok);
  const info = demo.info[s.tab];
  const focus = (id: string) => (FOCUS[s.tab] === id ? " focus" : "");

  const hintFor = (r: Row): Hint => {
    const R = rule(s.on, r);
    const q = s.q[r.k];
    let h = s.on.r ? (s.hint[r.k] ?? null) : null;
    if (s.on.r && q === 0 && sel >= VMAX) h = { key: "maxVariants", n: VMAX, warn: true };
    else if (s.on.r && q > 0 && q + R.step > R.max && !h) h = { key: "maxReached", n: R.max, warn: false };
    return h;
  };

  const optionParts = [
    ...PLACES.filter((p) => s.place[p.k]).map((p) => t.places[p.k]),
    t.styles[s.style],
  ].join(", ");

  const optionsLayer = (
    <div className={`lay${focus("L-o")}`} id="L-o" hidden={!s.on.o}>
      <span className="lay-t">
        {t.customise} <em>{t.customiseNote}</em>
      </span>
      <span className="sf-lbl">{t.placement}</span>
      <div className="mvck">
        {PLACES.map((p) => (
          <label key={p.k}>
            <input type="checkbox" checked={s.place[p.k]} onChange={(e) => dispatch({ type: "place", k: p.k, checked: e.target.checked })} />
            {t.places[p.k]}
            <span className="add">+{eur(p.price)}</span>
          </label>
        ))}
      </div>
      <span className="sf-lbl">{t.style}</span>
      <div className="mvck">
        {STYLES.map((x) => (
          <label key={x.k}>
            <input type="radio" name="o-style" checked={s.style === x.k} onChange={() => dispatch({ type: "style", k: x.k })} />
            {t.styles[x.k]}
            <span className="add">+{eur(x.price)}</span>
          </label>
        ))}
      </div>
      <span className="sf-lbl">
        {t.upload} <em>{t.uploadNote}</em>
      </span>
      <label
        className={`up${s.fileStatus === "bad" ? " err" : ""}${drag ? " drag" : ""}`}
        id="o-up"
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          const f = e.dataTransfer.files[0];
          if (f) dispatch({ type: "file", file: f });
        }}
      >
        <span className="ic">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 16V4M7 9l5-5 5 5M5 20h14" />
          </svg>
        </span>
        <span>
          <b id="o-fn">{s.fileStatus === "ok" && s.file ? s.file.name : s.fileStatus === "bad" ? t.badType : t.chooseFile}</b>
          <span id="o-fs">
            {s.fileStatus === "ok" && s.file
              ? fill(t.uploaded, { kb: (s.file.size / 1024).toFixed(0) })
              : s.fileStatus === "bad"
                ? t.useTypes
                : t.orDrop}
          </span>
        </span>
        <input
          type="file"
          id="o-file"
          accept=".svg,.pdf,.png,image/svg+xml,application/pdf,image/png"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) dispatch({ type: "file", file: f });
          }}
        />
      </label>
    </div>
  );

  let addLabel: ReactNode;
  if (canAdd) addLabel = fill(t.addOk, { u, tot: eur(tot) });
  else if (u === 0) addLabel = t.addEmpty;
  else
    addLabel = (
      <>
        <Lock /> {t.addLocked}
      </>
    );

  return (
    <section
      id="live-demo"
      className="demo sec band"
      data-cur={s.tab}
      aria-labelledby="ld-h"
      onClickCapture={markStarted}
      onInputCapture={markStarted}
    >
      <div className="wrap">
        <Reveal className="sec-head">
          <h2 id="ld-h" className="h2">
            {demo.title}
          </h2>
          <p className="lead">{demo.lead}</p>
        </Reveal>
        <div className="ld-tabs" role="tablist" aria-label={demo.tabsAria}>
          {TOOLS.map((tool, i) => (
            <button
              key={tool}
              ref={(el) => {
                tabRefs.current[tool] = el;
              }}
              type="button"
              className={`ld-tab t-${tool}`}
              role="tab"
              id={`ldt-${tool}`}
              aria-selected={s.tab === tool}
              aria-controls="ld-panel"
              tabIndex={s.tab === tool ? 0 : -1}
              onClick={() => dispatch({ type: "tab", tab: tool })}
              onKeyDown={(e) => onTabKey(e, i)}
            >
              <i className="dot" aria-hidden="true" />
              {demo.tabs[tool]}
              {(tool === "disc" || tool === "opt") && <span className="new">{demo.new}</span>}
            </button>
          ))}
        </div>
        <div className="ld-grid">
          <div className="ld-fwrap">
            {/* "Live, try it" swing tag tied to the corner of the frame */}
            <div className="ld-hang" aria-hidden="true">
              <span className="ld-eyelet" />
              <div className="ld-sway">
                <svg className="ld-string" viewBox="0 0 40 80" width="40" height="80">
                  <path d="M2 40 C 7.8 31, 14.4 47, 23.4 35 S 32.4 28, 34.8 30" fill="none" stroke="#E7DBC0" strokeWidth="2.6" strokeLinecap="round">
                    <animate
                      attributeName="d"
                      dur="2.6s"
                      repeatCount="indefinite"
                      calcMode="spline"
                      keySplines=".45 0 .55 1;.45 0 .55 1"
                      values="M2 40 C 7.8 31, 14.4 47, 23.4 35 S 32.4 28, 34.8 30;M2 40 C 9 46, 15 30, 24 38 S 32.4 36, 34.8 34;M2 40 C 7.8 31, 14.4 47, 23.4 35 S 32.4 28, 34.8 30"
                    />
                  </path>
                </svg>
                <div className="ld-tag">
                  <span className="ld-hole" />
                  <i />
                  <b>{demo.live}</b>
                  <span className="ld-tt">{demo.tryIt}</span>
                </div>
              </div>
            </div>
            <div className="ld-frame">
              <div className="ld-bar">
                <span className="ld-title" id="ld-ftitle">
                  {fill(demo.frameTitle, { f: info.f })}
                </span>
              </div>
              <div className="ld-body" id="ld-panel" role="tabpanel" aria-labelledby={`ldt-${s.tab}`} tabIndex={0} ref={body}>
                <div className={`sf${s.on.r ? "" : " r-off"}`} id="sf">
                  <div className="sf-head">
                    <div className="sf-img ph ph-navy" role="img" aria-label={t.product} />
                    <div>
                      <div className="sf-store">{t.storeName}</div>
                      <p className="sf-name">{t.product}</p>
                      <div className="sf-price">
                        {fill(t.from, { price: eur(10) })} <small>{t.fromNote}</small>
                      </div>
                    </div>
                  </div>
                  <div className="fx" role="group" aria-label={t.fxAria}>
                    <span className="fx-l">{t.fxLabel}</span>
                    {(["r", "d", "o"] as const).map((fx) => (
                      <button key={fx} type="button" className="fx-b" data-fx={fx} aria-pressed={s.on[fx]} onClick={() => toggle(fx)}>
                        <i>{s.on[fx] && <Check size={11} />}</i>
                        {t.fx[fx]}
                      </button>
                    ))}
                  </div>
                  <div className={`lay${focus("L-d")}`} id="L-d" hidden={!s.on.d}>
                    <span className="lay-t">
                      {t.tiersTitle} <em>{t.tiersNote}</em>
                    </span>
                    <div className="tiers">
                      {TIERS.map((tier, i) => (
                        <div key={tier.m} className={`tier${i === ti ? " on" : ""}`}>
                          <b>{fill(t.tierUnits, { m: tier.m })}</b>
                          <span>{fill(t.tierOff, { pct: tier.pct })}</span>
                        </div>
                      ))}
                    </div>
                    <div className="prog">
                      <p id="d-msg">
                        {nextTier
                          ? u === 0
                            ? t.dEmpty
                            : rich(fill(t.dNext, { n: nextTier.m - u, pct: nextTier.pct }))
                          : rich(fill(t.dTop, { pct: TIERS[TIERS.length - 1].pct }))}
                      </p>
                      <div className="bar">
                        <i id="d-bar" style={{ width: `${nextTier ? Math.min(100, (u / nextTier.m) * 100) : 100}%` }} />
                      </div>
                    </div>
                  </div>
                  <div className={`lay lay-flat${focus("L-r")}`} id="L-r" hidden={!s.on.r}>
                    <div className={`rb${rok ? " ok" : ""}`} id="rb">
                      <span className="rb-ic">{rok ? <Check /> : <Lock />}</span>
                      <div>
                        <b id="rb-t">{rok ? t.rbOkTitle : t.rbTitle}</b>
                        <span id="rb-s">
                          {rok ? fill(t.rbOkSub, { s: sel, min: VMIN, max: VMAX }) : fill(t.rbSub, { min: VMIN, max: VMAX })}
                        </span>
                      </div>
                      <div className="rb-cnt" id="rb-c">
                        <strong>{sel}</strong> {fill(t.rbCount, { min: VMIN, max: VMAX })}
                      </div>
                    </div>
                  </div>
                  {s.tab === "opt" && optionsLayer}
                  <div className="bk-tools">
                    <button type="button" id="b-fill" onClick={() => dispatch({ type: "fill" })}>
                      {t.fill}
                    </button>
                    <button type="button" id="b-clr" onClick={() => dispatch({ type: "clear" })}>
                      {t.clear}
                    </button>
                    <span>{t.oneClick}</span>
                  </div>
                  <div className={`rl${focus("L-rows")}`} id="L-rows">
                    {ROWS.map((r) => {
                      const q = s.q[r.k];
                      const R = rule(s.on, r);
                      const unit = r.price + a;
                      const net = unit * (1 - pct / 100);
                      const h = hintFor(r);
                      const name = t.rows[r.k].n;
                      return (
                        <div key={r.k} className={`rr${q > 0 ? " on" : ""}`} data-row={r.k}>
                          <span className={`th ph ph-${r.img}`} />
                          <span className="nm">
                            <b>{name}</b>
                            <span className="chip chip-r">
                              <Lock size={11} />
                              {t.rows[r.k].chip}
                            </span>
                            <span className={`hint${h?.warn ? " warn" : ""}`} id={`h-${r.k}`}>
                              {h ? fill(t.hints[h.key], { n: h.n }) : ""}
                            </span>
                          </span>
                          <span className="mvq">
                            <button type="button" aria-label={fill(t.decrease, { n: name })} disabled={q === 0} onClick={() => dispatch({ type: "step", k: r.k, inc: false })}>
                              −
                            </button>
                            <output id={`q-${r.k}`} aria-live="polite">
                              {q}
                            </output>
                            <button
                              type="button"
                              aria-label={fill(t.increase, { n: name })}
                              disabled={(s.on.r && q === 0 && sel >= VMAX) || (q > 0 && q + R.step > R.max)}
                              onClick={() => dispatch({ type: "step", k: r.k, inc: true })}
                            >
                              +
                            </button>
                          </span>
                          <span className="pr" id={`p-${r.k}`}>
                            {eur(q * net)}
                            <small>
                              {pct > 0 && (
                                <>
                                  <s style={{ textDecoration: "line-through" }}>{eur(unit)}</s>{" "}
                                </>
                              )}
                              {fill(t.each, { price: eur(net) })}
                            </small>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  {s.tab !== "opt" && optionsLayer}
                  <div className="sum" id="sum">
                    <div>
                      <span>
                        {fill(u === 1 ? t.itemOne : t.itemMany, { n: u })}, {fill(sel === 1 ? t.variantOne : t.variantMany, { n: sel })}
                      </span>
                      <span>{eur(items)}</span>
                    </div>
                    {s.on.o && (
                      <div>
                        <span>{fill(t.options, { parts: optionParts, a: eur(a), u })}</span>
                        <span>+{eur(opts)}</span>
                      </div>
                    )}
                    {s.on.o && s.file && (
                      <div>
                        <span>{fill(t.file, { name: s.file.name })}</span>
                        <span>{t.included}</span>
                      </div>
                    )}
                    {s.on.d && (
                      <div className="save">
                        <span>
                          {t.tierDiscount}
                          {pct ? ` (${pct}%)` : ""}
                        </span>
                        <span>{pct ? `−${eur(disc)}` : t.noneYet}</span>
                      </div>
                    )}
                    <div className="tot">
                      <span>{t.total}</span>
                      <span>{eur(tot)}</span>
                    </div>
                  </div>
                  <button type="button" className="sf-btn" id="add" style={{ marginTop: 14 }} disabled={!canAdd} onClick={addToCart}>
                    {addLabel}
                  </button>
                  <div className="sf-ok" id="ok" role="status">
                    {s.added && (
                      <>
                        <Check size={13} /> {fill(t.added, { u: s.added.u, s: s.added.s })}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="ld-info" id="ld-info">
            <div className="ld-fade" key={s.tab}>
              <h3 className="h3">{info.t}</h3>
              <span className="lbl">{demo.howLabel}</span>
              <p>{info.how}</p>
              <span className="lbl">{demo.benLabel}</span>
              <p>{info.ben}</p>
              <span className="lbl">{demo.flexLabel}</span>
              <p>{info.flex}</p>
              <div className="ld-cta">
                <a className="btn" data-cta={`demo-${s.tab}`} href={appStoreUrl(`demo-${s.tab}`)} target="_blank" rel="noopener noreferrer">
                  {demo.installTry}
                </a>
                <Link className="tlink" href={localizePath(GUIDES[s.tab], locale)}>
                  {info.guide}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
