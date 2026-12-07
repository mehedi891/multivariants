import type { CSSProperties, ReactNode } from "react";
import type { FeaturesContent } from "@/i18n/content";
import Reveal from "@/components/home/Reveal";

type Mock = FeaturesContent["builtIn"]["mock"];

type ScreenProps = {
  t: Mock["device"];
  /** Content box: left edge and width. */
  x: number;
  w: number;
  /** Baseline and font size of the title, font size of the "Min 12" label. */
  title: [y: number, size: number, minSize: number];
  /** Top of each row, row height, thumbnail size. */
  rows: [ys: number[], h: number, thumb: number];
  /** Quantity stepper: width and height. */
  stepper: [w: number, h: number];
  fs: number;
  total: [y: number, h: number];
  button: [y: number, h: number];
  items: [color: string, qty: number][];
  units: number;
};

/** The same small order form, drawn at the size of one device's screen. */
function Screen({ t, x, w, title, rows, stepper, fs, total, button, items, units }: ScreenProps) {
  const right = x + w;
  const [ys, h, thumb] = rows;
  const [sw, sh] = stepper;
  const sx = right - sw - 3;
  const lineX = x + 6 + thumb;
  return (
    <>
      <text x={x} y={title[0]} fontSize={title[1]} fontWeight="800" fill="#1B1F27">
        {t.title}
      </text>
      <text x={right} y={title[0]} fontSize={title[2]} fontWeight="700" fill="#2C5C4D" textAnchor="end">
        {t.min}
      </text>
      {items.map(([color, qty], i) => {
        const y = ys[i];
        const base = y + h / 2 + 2;
        return (
          <g key={color}>
            <rect x={x} y={y} width={w} height={h} rx="3" fill="#fff" stroke={qty ? "#9DBFB2" : "#E6EAE8"} strokeWidth=".7" />
            <rect x={x + 2.5} y={y + (h - thumb) / 2} width={thumb} height={thumb} rx="2" fill={color} />
            <rect x={lineX} y={y + (h - 3) / 2} width={Math.max(8, sx - 5 - lineX)} height="3" rx="1.5" fill="#DDE3E1" />
            <rect x={sx} y={y + (h - sh) / 2} width={sw} height={sh} rx={sh / 2} fill={qty ? "#E8F1ED" : "#fff"} stroke={qty ? "#2C5C4D" : "#D5DCD9"} strokeWidth=".7" />
            <text x={sx + 4} y={base} fontSize={fs} fill="#667">
              −
            </text>
            <text x={sx + sw / 2} y={base + 0.1} fontSize={fs} fontWeight="700" fill="#1B1F27" textAnchor="middle">
              {qty}
            </text>
            <text x={sx + sw - 4} y={base} fontSize={fs} fill="#667" textAnchor="end">
              +
            </text>
          </g>
        );
      })}
      <rect x={x} y={total[0]} width={w} height={total[1]} rx="3" fill="#EEF2F1" />
      <text x={x + 4} y={total[0] + total[1] / 2 + 2.1} fontSize={fs} fill="#4A5250" fontWeight="600">
        {t.total}
      </text>
      <text x={right - 4} y={total[0] + total[1] / 2 + 2.3} fontSize={fs + 1} fill="#1B1F27" fontWeight="800" textAnchor="end">
        {units}
      </text>
      <rect x={x} y={button[0]} width={w} height={button[1]} rx="3.5" fill="#2C5C4D" />
      <text x={x + w / 2} y={button[0] + button[1] / 2 + 2.3} fontSize={fs} fill="#fff" fontWeight="700" textAnchor="middle">
        {t.add}
      </text>
    </>
  );
}

function Devices({ t }: { t: Mock["device"] }) {
  return (
    <svg className="m-devsvg" viewBox="0 0 340 172" fontFamily="inherit">
      <defs>
        <linearGradient id="dvB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A404C" />
          <stop offset="1" stopColor="#1A1D24" />
        </linearGradient>
        <linearGradient id="dvD" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9CED6" />
          <stop offset=".45" stopColor="#9BA2AD" />
          <stop offset="1" stopColor="#5E646E" />
        </linearGradient>
        <linearGradient id="dvG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="dvS" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000" floodOpacity=".45" />
        </filter>
      </defs>
      <ellipse cx="170" cy="160" rx="150" ry="7" fill="#000" opacity=".35" />
      {/* Laptop */}
      <g filter="url(#dvS)">
        <rect x="78" y="6" width="184" height="126" rx="9" fill="url(#dvB)" />
        <rect x="78.5" y="6.5" width="183" height="125" rx="8.5" fill="none" stroke="#5A616E" strokeWidth=".8" />
        <circle cx="170" cy="11" r="1.4" fill="#0D0F13" />
        <circle cx="170" cy="11" r=".5" fill="#3B5A8A" />
        <rect x="84" y="15" width="172" height="111" rx="2.5" fill="#fff" />
        <Screen t={t} x={96} w={148} title={[29, 7, 6]} rows={[[34, 51, 68], 15, 11]} stepper={[30, 11]} fs={6.5} total={[86, 12]} button={[101, 13]} items={[["#8E2A33", 12], ["#3B8FD9", 0], ["#5D5A23", 6]]} units={18} />
        <rect x="84" y="15" width="172" height="111" rx="2.5" fill="url(#dvG)" />
        <path d="M60 132 H280 L292 141 Q292 145 287 145 H53 Q48 145 48 141 Z" fill="url(#dvD)" />
        <rect x="150" y="132" width="40" height="3.4" rx="1.7" fill="#6D737D" />
        <rect x="48" y="143" width="244" height="2" rx="1" fill="#3E434B" />
      </g>
      {/* Tablet */}
      <g filter="url(#dvS)">
        <rect x="10" y="62" width="88" height="104" rx="10" fill="url(#dvB)" />
        <rect x="10.5" y="62.5" width="87" height="103" rx="9.5" fill="none" stroke="#5A616E" strokeWidth=".8" />
        <circle cx="54" cy="66.5" r="1.1" fill="#0D0F13" />
        <rect x="15" y="70" width="78" height="91" rx="4" fill="#fff" />
        <Screen t={t} x={20} w={68} title={[81, 6, 4.7]} rows={[[86, 101, 116], 13, 9]} stepper={[24, 9]} fs={5.2} total={[132, 10]} button={[145, 11]} items={[["#E2A83B", 4], ["#3B8FD9", 0], ["#8E2A33", 8]]} units={12} />
        <rect x="15" y="70" width="78" height="91" rx="4" fill="url(#dvG)" />
      </g>
      {/* Phone */}
      <g filter="url(#dvS)">
        <rect x="268" y="56" width="58" height="110" rx="12" fill="url(#dvB)" />
        <rect x="268.5" y="56.5" width="57" height="109" rx="11.5" fill="none" stroke="#5A616E" strokeWidth=".8" />
        <rect x="266.6" y="78" width="1.6" height="12" rx=".8" fill="#4A505C" />
        <rect x="325.8" y="82" width="1.6" height="18" rx=".8" fill="#4A505C" />
        <rect x="271.5" y="59.5" width="51" height="103" rx="9" fill="#fff" />
        <rect x="289" y="62.5" width="16" height="4.6" rx="2.3" fill="#0D0F13" />
        <Screen t={t} x={276} w={42} title={[77, 5.4, 4.1]} rows={[[82, 97, 112], 13, 8]} stepper={[21, 8.5]} fs={4.6} total={[128, 9]} button={[140, 10]} items={[["#5D5A23", 6], ["#E2A83B", 0], ["#8E2A33", 12]]} units={18} />
        <rect x="291" y="158.5" width="12" height="1.3" rx=".65" fill="#1B1F27" opacity=".5" />
        <rect x="271.5" y="59.5" width="51" height="103" rx="9" fill="url(#dvG)" />
      </g>
    </svg>
  );
}

function Layouts({ t }: { t: Mock["layouts"] }) {
  return (
    <div className="m-lay">
      <div className="ui m-l">
        <em>{t.list}</em>
        <span className="m-ln" />
        <span className="m-ln" />
        <span className="m-ln s" />
      </div>
      <div className="ui m-l">
        <em>{t.grid}</em>
        <div className="m-gr">
          {Array.from({ length: 6 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
      </div>
      <div className="ui m-l">
        <em>{t.swatches}</em>
        <div className="m-sw">
          {["#8E1F2C", "#3A9BE0", "#5B5A1E", "#E8B04B"].map((background) => (
            <i key={background} style={{ background }} />
          ))}
        </div>
      </div>
      <div className="ui m-l">
        <em>{t.dropdown}</em>
        <div className="m-dd">
          24 <span>▾</span>
        </div>
      </div>
    </div>
  );
}

function Themes({ t }: { t: Mock["themes"] }) {
  const rows = [
    ["#45E0A0", t.os2],
    ["#5AA9FF", "GemPages"],
    ["#FF7A93", "PageFly"],
    ["#FFB84D", "Shogun"],
  ];
  return (
    <div className="ui m-card">
      <div className="m-hd">
        {t.head}
        <span>{t.status}</span>
      </div>
      {rows.map(([background, name]) => (
        <div key={name} className="m-li">
          <span className="m-dot" style={{ background }} />
          <b>{name}</b>
          <span className="m-ok">
            <svg viewBox="0 0 12 12" width="10" height="10">
              <path d="M2.5 6.2l2.2 2.2 4.8-5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </svg>{" "}
            {t.works}
          </span>
        </div>
      ))}
    </div>
  );
}

function NoCode({ t }: { t: Mock["noCode"] }) {
  return (
    <>
      <div className="m-bub ui">{t.tip}</div>
      <div className="ui m-card">
        {t.rows.map((row, i) => (
          <div key={row} className="m-li">
            <b>{row}</b>
            <span className={i < t.rows.length - 1 ? "m-tg on" : "m-tg"}>
              <i />
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

function Analytics({ t }: { t: Mock["analytics"] }) {
  return (
    <div className="ui m-card m-an">
      <div className="m-hd">
        {t.head}
        <span>{t.period}</span>
      </div>
      <div className="m-kpi">
        <b>{t.value}</b>
        <span className="m-up">+18%</span>
      </div>
      <div className="m-bars">
        {[35, 48, 42, 60, 55, 72, 68, 86].map((h) => (
          <i key={h} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

function Dashboard({ t }: { t: Mock["dashboard"] }) {
  return (
    <div className="ui ad">
      <div className="ad-side">
        <div className="ad-app">
          <span className="ad-ic" />
          MultiVariants
        </div>
        {t.nav.map((item, i) => (
          <i key={item} className={i === 0 ? "a" : undefined}>
            {item}
          </i>
        ))}
      </div>
      <div className="ad-main">
        <div className="ad-top">
          <span className="ad-ic" />
          MultiVariants - Bulk Order B2B
        </div>
        <div className="ad-card">
          <div className="ad-h">
            <b>{t.title}</b>
            <span className="ad-btn">{t.create}</span>
          </div>
          <div className="ad-tr ad-th">
            {t.cols.map((col) => (
              <span key={col}>{col}</span>
            ))}
            <span />
          </div>
          {t.rows.map((row, i) => (
            <div key={row[0]} className="ad-tr">
              {row.map((cell) => (
                <span key={cell}>{cell}</span>
              ))}
              <span>
                <em className={i < 2 ? "ad-st" : "ad-st off"}>{i < 2 ? t.active : t.off}</em>
              </span>
              <span className="ad-dots">···</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const tint = (color: string) => ({ "--c": `var(--${color})`, "--c-rgb": `var(--${color}-rgb)` }) as CSSProperties;

/** "Built in, whatever you switch on": six cards, each with a small drawn mock-up. */
export default function BuiltIn({ t }: { t: FeaturesContent["builtIn"] }) {
  const { items, mock } = t;
  const cards: [keyof typeof items, color: string, art: ReactNode][] = [
    ["device", "rose", <Devices key="art" t={mock.device} />],
    ["layouts", "amber", <Layouts key="art" t={mock.layouts} />],
    ["themes", "mint", <Themes key="art" t={mock.themes} />],
    ["noCode", "azure", <NoCode key="art" t={mock.noCode} />],
    ["analytics", "rose", <Analytics key="art" t={mock.analytics} />],
    ["dashboard", "amber", <Dashboard key="art" t={mock.dashboard} />],
  ];
  return (
    <section className="sec band" id="built-in" aria-labelledby="bi-h">
      <div className="wrap">
        <Reveal className="sec-head sec-head--c">
          <h2 className="h2" id="bi-h">
            {t.title}
          </h2>
          <p className="lead">{t.lead}</p>
        </Reveal>
        <ul className="fbase">
          {cards.map(([key, color, art]) => (
            <li key={key} className="card">
              <div className="fb-art" style={tint(color)} aria-hidden="true">
                {art}
              </div>
              <b>{items[key].title}</b>
              <span>{items[key].text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
