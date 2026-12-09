import type { HomeContent } from "@/i18n/content";
import { REVIEWS_URL, TOOLS, appStoreUrl } from "./data";
import { Bfs, Icon, Stars, TOOL_ICON } from "./Icons";
import HeroMark from "./HeroMark";
import HeroShot from "./HeroShot";
import MockGrid from "./MockGrid";
import { rich } from "./text";

/** One curve per tool, from its app card down into the hub. */
const BEAMS = [
  { tool: "rest", d: "M141.5 0C141.5 82 590 44 590 128" },
  { tool: "disc", d: "M440.5 0C440.5 70 590 58 590 128" },
  { tool: "opt", d: "M739.5 0C739.5 70 590 58 590 128" },
  { tool: "bulk", d: "M1038.5 0C1038.5 82 590 44 590 128" },
];

export default function HomeHero({
  hero,
  grid,
  a11y,
}: {
  hero: HomeContent["hero"];
  grid: HomeContent["grid"];
  a11y: HomeContent["a11y"];
}) {
  const { mock, proof } = hero;
  return (
    <section className="hero" id="top">
      <HeroMark />
      <div className="wrap">
        <a className="pill" href="#live-demo" data-cta="hero-pill">
          <b>{hero.pillBadge}</b>
          <span>{hero.pill}</span>
        </a>
        {/* Leads with the result merchants buy; the four-apps animation below
            the buttons keeps the "four tools in one app" story in the hero. */}
        <h1 className="h1 h1--result">
          <span>{hero.title}</span> <span className="h1-color">{hero.titleColor}</span>
        </h1>
        <p className="lead">{rich(hero.lead)}</p>
        <div className="hero-act">
          <a className="btn" data-cta="hero" href={appStoreUrl("hero")} target="_blank" rel="noopener noreferrer">
            {hero.ctaInstall}
            <span className="vh">{a11y.newTabAppStore}</span>
          </a>
          <a className="btn btn--ghost" href="#live-demo" data-cta="hero-demo">
            {hero.ctaDemo}
          </a>
        </div>
        <p className="hero-trust">
          <a href="#reviews">
            <Stars label={a11y.fiveStars} />
            <span>{rich(hero.trustRating)}</span>
          </a>
          <span>
            <Bfs />
            {hero.trustBfs}
          </span>
          <span>{hero.trustTrial}</span>
        </p>
      </div>

      <div className="wrap">
        {/* Four separate apps flow into one product. */}
        <div className="stage" aria-hidden="true">
          <div className="apps">
            {hero.apps.map((app, i) => (
              <div key={app.tag} className={`app t-${TOOLS[i]}`}>
                <span className="ic">
                  <Icon id={TOOL_ICON[TOOLS[i]]} />
                </span>
                <b>{app.name}</b>
                <span className="sub">{app.sub}</span>
                <em>{app.tag}</em>
              </div>
            ))}
          </div>
          <svg className="beams" viewBox="0 0 1180 128" preserveAspectRatio="none">
            {BEAMS.map((b) => [
              <path key={`${b.tool}0`} className={`b0 p-${b.tool}`} d={b.d} />,
              <path key={`${b.tool}1`} className={`b1 p-${b.tool}`} pathLength={700} d={b.d} />,
            ])}
          </svg>
          <div className="hub four-ring">
            <span className="logo" />
          </div>
          <HeroShot>
            <div className="win-bar">
              <i />
              <i />
              <i />
              <span>{mock.url}</span>
            </div>
            <div className="win-body">
              <div className="m-head">
                <span className="ph ph-navy m-thumb" />
                <div>
                  <b>{mock.title}</b>
                  <span>{mock.sub}</span>
                </div>
                <div className="m-tags">
                  {mock.tags.map((tag, i) => (
                    <span key={tag} className={`tg t-${TOOLS[i]}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="m-grid">
                <div>
                  <MockGrid grid={grid} tableClass="mt" qtyClass="q" />
                  <div className="m-rest">
                    <Icon id="i-check" />
                    <b>{mock.limitsMet}</b>
                    <span>{mock.limitsNote}</span>
                  </div>
                </div>
                <div className="m-side">
                  <div className="m-box t-disc">
                    <b>
                      {mock.tier} <em>{mock.tierUnlocked}</em>
                    </b>
                    <div className="m-bar">
                      <i />
                    </div>
                  </div>
                  <div className="m-box t-opt">
                    <b>{mock.customise}</b>
                    <div className="m-cks">
                      {mock.checks.map((c) => (
                        <span key={c} className="on">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="m-total">
                    <span>
                      {mock.totalUnits} <b>120</b>
                    </span>
                    <span>
                      {mock.total}{" "}
                      <b>
                        <s>{mock.was}</s>
                        {mock.now}
                      </b>
                    </span>
                    <div className="m-btn">{mock.add}</div>
                  </div>
                </div>
              </div>
            </div>
          </HeroShot>
        </div>
      </div>

      <div className="wrap">
        <div className="proof">
          <div>
            <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" data-cta="proof-reviews">
              <p className="proof-v">
                <Stars label={a11y.fiveStars} />
                {proof.score}
              </p>
              <p className="proof-d">{proof.rating}</p>
            </a>
          </div>
          <div>
            <p className="proof-v">
              <Bfs />
              {proof.bfs}
            </p>
            <p className="proof-d">{proof.bfsNote}</p>
          </div>
          <div>
            <p className="proof-v">{proof.merchants}</p>
            <p className="proof-d">{proof.merchantsNote}</p>
          </div>
          <div>
            <p className="proof-v">{proof.countries}</p>
            <p className="proof-d">{proof.countriesNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
