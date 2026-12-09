"use client";

import { useRef, useState, type ChangeEvent, type SyntheticEvent } from "react";
import type { BulkFormContent } from "@/i18n/content";
import { fill } from "@/components/home/text";
import { currentPage, track } from "@/components/home/track";

/* ---------- the sample setup: one tee, two colours, four sizes ---------- */

type Color = "black" | "navy";
const COLORS: Color[] = ["black", "navy"];
const SIZES = ["S", "M", "L", "XL"] as const;
type Size = (typeof SIZES)[number];
type Key = `${Color}-${Size}`;

const PRICE = 12;
const PRINT = 2;
/** Every variant moves in packs of 2. */
const STEP = 2;
/** Order minimum across all variants. */
const MIN = 24;
/** Tier discount on total quantity: every variant counts. */
const TIERS = [
  { m: 24, pct: 5 },
  { m: 48, pct: 10 },
];
const STOCK: Record<Key, number> = {
  "black-S": 40,
  "black-M": 60,
  "black-L": 36,
  "black-XL": 12,
  "navy-S": 30,
  "navy-M": 48,
  "navy-L": 20,
  "navy-XL": 0,
};
/** The 24-unit sample order the form starts with. */
const SAMPLE: Record<Key, number> = {
  "black-S": 4,
  "black-M": 6,
  "black-L": 4,
  "black-XL": 2,
  "navy-S": 2,
  "navy-M": 4,
  "navy-L": 2,
  "navy-XL": 0,
};
const EMPTY = Object.fromEntries(Object.keys(SAMPLE).map((k) => [k, 0])) as Record<Key, number>;
const FILE_OK = /\.(svg|pdf|png)$/i;

const usd = (n: number) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/**
 * A worked bulk order: the size × colour grid a buyer fills on a product
 * page, the rules acting on it, and the cart it builds. It is an
 * illustration (nothing is added to a real cart); the demo store has the real
 * form. It renders with the 24-unit sample filled in, so the proof is visible
 * before any script runs.
 */
export default function ApparelDemo({ t }: { t: BulkFormContent["demo"] }) {
  const [q, setQ] = useState<Record<Key, number>>(SAMPLE);
  const [print, setPrint] = useState(true);
  const [file, setFile] = useState<{ name: string; ok: boolean } | null>(null);
  const [added, setAdded] = useState<string | null>(null);
  const started = useRef(false);

  // The first click or input inside the demo counts as starting it (once per visit).
  const markStarted = (e: SyntheticEvent) => {
    if (started.current || (e.target as Element).closest?.("a")) return;
    started.current = true;
    track("demo_started", { page: currentPage(), placement: "apparel-demo" }, { pixel: false });
  };

  const name = (c: Color, s: Size) => fill(t.variant, { color: t.colors[c], size: s });
  const step = (key: Key, dir: 1 | -1) => {
    setAdded(null);
    setQ((cur) => ({ ...cur, [key]: Math.min(STOCK[key], Math.max(0, cur[key] + dir * STEP)) }));
  };

  /* ---------- derived values ---------- */
  const keys = Object.keys(q) as Key[];
  const units = keys.reduce((sum, k) => sum + q[k], 0);
  const variants = keys.filter((k) => q[k] > 0).length;
  const tierIdx = TIERS.reduce((idx, tier, i) => (units >= tier.m ? i : idx), -1);
  const pct = tierIdx >= 0 ? TIERS[tierIdx].pct : 0;
  const next = TIERS[tierIdx + 1];
  const garments = units * PRICE;
  const printTotal = print ? units * PRINT : 0;
  const discount = (garments * pct) / 100;
  const total = garments + printTotal - discount;
  const minMet = units >= MIN;

  const tierText =
    tierIdx < 0
      ? fill(t.tierNone, { m: TIERS[0].m, pct: TIERS[0].pct })
      : next
        ? fill(t.tierNext, { pct, n: next.m - units, next: next.pct })
        : fill(t.tierTop, { pct });

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    setFile(f ? { name: f.name, ok: FILE_OK.test(f.name) } : null);
  };

  const addToCart = () => {
    setAdded(fill(t.added, { u: units, s: variants }));
    track(
      "demo_add_to_cart",
      { page: currentPage(), placement: "apparel-demo", units, variants, print },
      { pixel: false },
    );
  };

  return (
    <div className="ad" onClickCapture={markStarted} onChangeCapture={markStarted}>
      <div className="ad-form four-ring">
        <div className="ad-head">
          <span className="ad-thumb" aria-hidden="true" />
          <div>
            <b>{t.product}</b>
            <span>{t.productNote}</span>
          </div>
        </div>

        <div className="ad-scroll">
          <table className="ad-grid">
            <thead>
              <tr>
                <th scope="col">{t.color}</th>
                {SIZES.map((s) => (
                  <th key={s} scope="col">
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COLORS.map((c) => (
                <tr key={c}>
                  <th scope="row">
                    <span className={`ad-sw ad-sw--${c}`} aria-hidden="true" />
                    {t.colors[c]}
                  </th>
                  {SIZES.map((s) => {
                    const key: Key = `${c}-${s}`;
                    const v = name(c, s);
                    if (STOCK[key] === 0) {
                      return (
                        <td key={s} className="ad-out">
                          <span className="ad-badge">{t.soldOut}</span>
                        </td>
                      );
                    }
                    return (
                      <td key={s}>
                        <span className="ad-step">
                          <button
                            type="button"
                            aria-label={fill(t.decrease, { v })}
                            disabled={q[key] === 0}
                            onClick={() => step(key, -1)}
                          >
                            −
                          </button>
                          <output aria-label={v}>{q[key]}</output>
                          <button
                            type="button"
                            aria-label={fill(t.increase, { v })}
                            disabled={q[key] + STEP > STOCK[key]}
                            onClick={() => step(key, 1)}
                          >
                            +
                          </button>
                        </span>
                        <small>{fill(t.inStock, { n: STOCK[key] })}</small>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="ad-checks" aria-live="polite">
          <p className={minMet ? "ok" : "warn"}>
            {minMet
              ? fill(t.minOk, { u: units, min: MIN })
              : fill(t.minShort, { n: MIN - units, min: MIN })}
          </p>
          <p className={tierIdx >= 0 ? "ok" : undefined}>{tierText}</p>
        </div>

        <fieldset className="ad-addon">
          <legend>{t.addonTitle}</legend>
          <label className="ad-ck">
            <input
              type="checkbox"
              checked={print}
              onChange={(e) => {
                setAdded(null);
                setPrint(e.target.checked);
              }}
            />
            <span>{t.addon}</span>
            <em>{t.addonPrice}</em>
          </label>
          {print && (
            <label className="ad-file">
              <span>{t.upload}</span>
              <input type="file" accept=".svg,.pdf,.png,image/svg+xml,application/pdf,image/png" onChange={onFile} />
              <small>{file && !file.ok ? t.badFile : t.uploadNote}</small>
            </label>
          )}
        </fieldset>

        <div className="ad-act">
          <button type="button" className="btn btn--wide" disabled={!minMet} onClick={addToCart}>
            {minMet ? fill(t.add, { u: units }) : fill(t.addLocked, { min: MIN })}
          </button>
          <div className="ad-act-sm">
            <button
              type="button"
              className="tlink"
              onClick={() => {
                setAdded(null);
                setQ(SAMPLE);
              }}
            >
              {t.fill}
            </button>
            <button
              type="button"
              className="tlink"
              onClick={() => {
                setAdded(null);
                setQ(EMPTY);
              }}
            >
              {t.clear}
            </button>
          </div>
          <p className="ad-added" role="status">
            {added}
          </p>
        </div>
      </div>

      <aside className="ad-cart" aria-labelledby="ad-cart-h">
        <h3 id="ad-cart-h">{t.cartTitle}</h3>
        {units === 0 ? (
          <p className="ad-empty">{t.cartEmpty}</p>
        ) : (
          <>
            <ul className="ad-lines">
              {COLORS.flatMap((c) =>
                SIZES.filter((s) => q[`${c}-${s}`] > 0).map((s) => {
                  const n = q[`${c}-${s}`];
                  return (
                    <li key={`${c}-${s}`}>
                      <span>
                        {name(c, s)} <em>× {n}</em>
                      </span>
                      <b>{usd(n * PRICE)}</b>
                    </li>
                  );
                }),
              )}
              {print && (
                <li className="ad-line-opt">
                  <span>
                    {fill(t.printLine, { u: units })}
                    {file?.ok && <small>{fill(t.file, { name: file.name })}</small>}
                  </span>
                  <b>{usd(printTotal)}</b>
                </li>
              )}
            </ul>
            <dl className="ad-sum">
              <div>
                <dt>{t.subtotal}</dt>
                <dd>{usd(garments + printTotal)}</dd>
              </div>
              {pct > 0 && (
                <div className="ad-disc">
                  <dt>{fill(t.discount, { pct })}</dt>
                  <dd>−{usd(discount)}</dd>
                </div>
              )}
              <div className="ad-total">
                <dt>{t.total}</dt>
                <dd>{usd(total)}</dd>
              </div>
            </dl>
          </>
        )}
        <p className="ad-note">{t.cartNote}</p>
        <p className="ad-note ad-note--warn">{t.untested}</p>
      </aside>
    </div>
  );
}
