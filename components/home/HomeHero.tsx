import type { HomeContent } from "@/i18n/content";
import { REVIEWS_URL, TOOLS, appStoreUrl } from "./data";
import { Bfs, Icon, Stars } from "./Icons";
import HeroMark from "./HeroMark";
import HeroShot from "./HeroShot";
import MockGrid from "./MockGrid";
import { rich } from "./text";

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
        {/* Leads with the result merchants buy; the "four tools in one app"
            story and its four-apps animation sit below the live demo (WhyOneApp). */}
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
        {/* The result: one size × colour order with limits, a tier and options applied. */}
        <div className="stage" aria-hidden="true">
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
