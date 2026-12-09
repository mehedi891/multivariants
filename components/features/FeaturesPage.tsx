import Link from "next/link";
import { Host_Grotesk } from "next/font/google";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { FeaturesContent, HomeContent } from "@/i18n/content";
import { CALENDLY_URL, REVIEWS_URL, appStoreUrl } from "@/components/home/data";
import DemoModal from "@/components/home/DemoModal";
import HomeFooter from "@/components/home/HomeFooter";
import HomeHeader from "@/components/home/HomeHeader";
import { Bfs, Icon, IconSprite, Stars } from "@/components/home/Icons";
import MobileCta from "@/components/home/MobileCta";
import { fillNodes, rich } from "@/components/home/text";
import AllFeatures from "./AllFeatures";
import BuiltIn from "./BuiltIn";
import { DEMO_STORE, REVIEW } from "./data";
import FeatureGroups from "./FeatureGroups";
import UseCases from "./UseCases";
import WarmShots from "./WarmShots";
import "@/components/home/home.css";
import "./features.css";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-host-grotesk",
});

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

type Shared = Pick<HomeContent, "a11y" | "header" | "mobileBar" | "modal">;
type Props = { locale: Locale; dict: Dictionary; t: FeaturesContent; shared: Shared };

function Hero({ t, a11y }: { t: FeaturesContent; a11y: Shared["a11y"] }) {
  const { hero } = t;
  return (
    <section className="hero fhero" id="top">
      <div className="wrap">
        <a className="pill" href="#inv">
          <b>{hero.pillBadge}</b>
          <span>{hero.pill}</span>
        </a>
        <h1 className="h1">
          <span>{hero.title}</span> <span className="fhero-2">{hero.titleColor}</span>
        </h1>
        <p className="lead">{rich(hero.lead)}</p>
        <div className="hero-act">
          <a className="btn" data-cta="features-hero" href={appStoreUrl("hero", "features")} {...ext}>
            {hero.install}
            <span className="vh">{a11y.newTabAppStore}</span>
          </a>
          <a className="btn btn--ghost" href={CALENDLY_URL} {...ext} data-demo="" data-cta="features-hero-demo">
            {hero.demo}
          </a>
        </div>
        <p className="hero-live">
          <a className="tlink" href={DEMO_STORE} {...ext} data-cta="features-hero-demo-store">
            {hero.store}
            <span className="vh"> {a11y.newTab}</span>
          </a>
        </p>
        <p className="hero-trust">
          <a href={REVIEWS_URL} {...ext}>
            <Stars label={a11y.fiveStars} />
            <span>{rich(hero.rating)}</span>
          </a>
          <span>
            <Bfs />
            {hero.bfs}
          </span>
          <span>{hero.free}</span>
        </p>
      </div>
      <div className="inv-zone">
        <div className="wrap">
          <AllFeatures panel={t.panel} groups={t.groups} features={t.features} />
        </div>
      </div>
    </section>
  );
}

function Faq({ locale, faq }: { locale: Locale; faq: FeaturesContent["faq"] }) {
  const links = {
    pricing: (
      <Link className="tlink" href={localizePath("/pricing", locale)}>
        {faq.pricing}
      </Link>
    ),
    store: (
      <a className="tlink" href={DEMO_STORE} {...ext}>
        {faq.store}
      </a>
    ),
    demo: (
      <a className="tlink" href={CALENDLY_URL} {...ext} data-demo="">
        {faq.demo}
      </a>
    ),
  };
  return (
    <section id="faq" className="sec faq" aria-labelledby="faq-h">
      <div className="wrap faq-grid">
        <h2 className="h2" id="faq-h">
          {faq.title[0]}
          <br />
          {faq.title[1]}
        </h2>
        <div>
          {/* Sharing a name lets only one answer be open at a time. */}
          {faq.items.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0}>
              <summary>{item.q}</summary>
              <p>{fillNodes(item.a, links)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Review({ t, a11y }: { t: FeaturesContent; a11y: Shared["a11y"] }) {
  return (
    <section className="sec rv" id="review" aria-labelledby="rv-h">
      <div className="wrap">
        <figure className="rvq four-ring">
          <h2 className="vh" id="rv-h">
            {t.review.title}
          </h2>
          <svg className="rvq-mark" viewBox="0 0 48 36" aria-hidden="true">
            <path fill="currentColor" d="M0 36V22C0 9.6 6.4 2.3 19.2 0l2 5.2C14 7 10.6 11 10.2 17H19v19H0Zm27 0V22C27 9.6 33.4 2.3 46.2 0l2 5.2C41 7 37.6 11 37.2 17H46v19H27Z" />
          </svg>
          <blockquote>
            <p lang="en">{REVIEW.quote}</p>
          </blockquote>
          <figcaption>
            <span className="rvq-av" aria-hidden="true">
              {REVIEW.initials}
            </span>
            <span>
              <b>{REVIEW.store}</b>
              <small>{t.review.meta}</small>
            </span>
            <a className="rvq-all" href={REVIEWS_URL} {...ext} data-cta="features-review-all">
              <Stars label={a11y.fiveStars} />
              <span>{rich(t.hero.rating)}</span>
              <Icon id="i-ext" className="fblock-arr" />
              <span className="vh">{a11y.newTabAppStore}</span>
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function LastCall({ locale, last, a11y }: { locale: Locale; last: FeaturesContent["last"]; a11y: Shared["a11y"] }) {
  return (
    <section id="install" className="sec last">
      <div className="wrap">
        <div className="last-in four-ring">
          <div>
            <h2 className="h2">{last.title}</h2>
            <p className="lead">{rich(last.lead)}</p>
          </div>
          <div className="last-do">
            <h3>{last.stepsTitle}</h3>
            <ol>
              {last.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <a className="btn btn--wide" data-cta="features-final-install" href={appStoreUrl("final", "features")} {...ext}>
              <Icon id="i-shopify" />
              {last.install}
              <Icon id="i-ext" />
              <span className="vh">{a11y.newTab}</span>
            </a>
            <Link className="btn btn--ghost btn--wide last-demo" href={localizePath("/pricing", locale)}>
              {last.compare}
            </Link>
            <p className="last-trust">
              <Stars label={a11y.fiveStars} />
              {fillNodes(last.trust, {
                demo: (
                  <a href={CALENDLY_URL} {...ext} data-demo="" data-cta="features-final-demo">
                    {last.demo}
                  </a>
                ),
              })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Points AI agents at the plain Markdown version of the page (app/features.md). */
function AgentNote({ t }: { t: FeaturesContent["agent"] }) {
  return (
    <aside className="agent" aria-label={t.label}>
      <div className="wrap agent-in">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="8" width="16" height="12" rx="3" />
            <path d="M12 8V4M9 13.5h.01M15 13.5h.01M9.5 17h5M2 13v3M22 13v3" />
            <circle cx="12" cy="3.5" r="1" />
          </g>
        </svg>
        <p>
          {t.ask}{" "}
          <a href="/features.md" rel="alternate" type="text/markdown" data-cta="features-agent-md">
            {t.read}
          </a>
          <span>{t.note}</span>
        </p>
      </div>
    </aside>
  );
}

/**
 * The dark features page. Shares the homepage's header, footer and base styles
 * (home.css, under `.mvh`); its own styles are in ./features.css, under `.mvf`.
 */
export default function FeaturesPage({ locale, dict, t, shared }: Props) {
  const { a11y } = shared;
  return (
    <div className={`mvh mvf ${hostGrotesk.variable}`}>
      <IconSprite />
      <HomeHeader
        locale={locale}
        dict={{ nav: dict.nav, cta: dict.cta, common: dict.common, langSwitcher: dict.langSwitcher }}
        labels={shared.header}
        a11y={a11y}
        path="/features"
        medium="features"
      />
      <main id="main-content">
        <Hero t={t} a11y={a11y} />
        <FeatureGroups t={t} locale={locale} />
        <UseCases t={t.uses} />
        <BuiltIn t={t.builtIn} />
        <Faq locale={locale} faq={t.faq} />
        <Review t={t} a11y={a11y} />
        <LastCall locale={locale} last={t.last} a11y={a11y} />
      </main>
      <AgentNote t={t.agent} />
      <HomeFooter locale={locale} dict={dict} a11y={a11y} tagline={t.footer.tagline} integrations={t.footer.integrations} />
      <MobileCta bar={shared.mobileBar} cta={dict.cta.getApp} medium="features" />
      <DemoModal modal={shared.modal} />
      <WarmShots />
    </div>
  );
}
