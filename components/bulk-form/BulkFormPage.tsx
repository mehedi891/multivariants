import Link from "next/link";
import { Host_Grotesk } from "next/font/google";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { BulkFormContent, HomeContent } from "@/i18n/content";
import { CALENDLY_URL, REVIEWS_URL, appStoreUrl } from "@/components/home/data";
import { DEMO_STORE } from "@/components/features/data";
import DemoModal from "@/components/home/DemoModal";
import HomeFooter from "@/components/home/HomeFooter";
import HomeHeader from "@/components/home/HomeHeader";
import { Bfs, Icon, IconSprite, Stars } from "@/components/home/Icons";
import MobileCta from "@/components/home/MobileCta";
import { fillNodes, rich } from "@/components/home/text";
import { PLAN_SPECS } from "@/lib/pricing";
import ApparelDemo from "./ApparelDemo";
import "@/components/home/home.css";
import "./bulk-form.css";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-host-grotesk",
});

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const PAGE = "bulk-order-form";
export const BULK_FORM_PATH = "/features/bulk-order-form";

/** Demo store products and guides this page points to. */
const LINKS = {
  gridDemo: `${DEMO_STORE}products/variants-grid-matrix-layout-2-options`,
  incrementDemo: `${DEMO_STORE}products/interval-incremental-quantity-list-style`,
  mixDemo: `${DEMO_STORE}products/box-of-12-items`,
  incrementGuide: "/academy/incremental-quantity",
  mixGuide: "/academy/mix-n-match",
  cartGuide: "/academy/how-to-apply-the-restrictions-on-cart-page-too",
  foodGuide: "/blog/food-beverage-wholesale-ordering-shopify",
  nativeGuide: "/blog/shopify-b2b-bulk-ordering",
};

type Shared = Pick<HomeContent, "a11y" | "header" | "mobileBar" | "modal">;
type Props = { locale: Locale; dict: Dictionary; t: BulkFormContent; shared: Shared };

function Hero({ locale, dict, t, a11y }: { locale: Locale; dict: Dictionary; t: BulkFormContent; a11y: Shared["a11y"] }) {
  const { hero } = t;
  return (
    <section className="hero bhero" id="top">
      <div className="wrap">
        <nav className="crumbs" aria-label={t.crumbs.label}>
          <Link href={localizePath("/features", locale)}>{dict.nav.features}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{dict.nav.bulkOrderForm}</span>
        </nav>
        <h1 className="h1">
          <span>{hero.title}</span> <span className="bhero-2">{hero.titleColor}</span>
        </h1>
        <p className="lead">{hero.lead}</p>
        <div className="hero-act">
          <a className="btn" data-cta="bulk-form-hero" href={appStoreUrl("hero", PAGE)} {...ext}>
            {hero.install}
            <span className="vh">{a11y.newTabAppStore}</span>
          </a>
          <a className="btn btn--ghost" href="#apparel-demo" data-cta="bulk-form-hero-demo">
            {hero.demo}
          </a>
        </div>
        <p className="hero-trust">
          <a href={REVIEWS_URL} {...ext}>
            <Stars label={a11y.fiveStars} />
            <span>{rich(hero.rating)}</span>
          </a>
          <span>
            <Bfs />
            {hero.bfs}
          </span>
          <span>{hero.plans}</span>
        </p>
      </div>
    </section>
  );
}

function Demo({ t, a11y }: { t: BulkFormContent["demo"]; a11y: Shared["a11y"] }) {
  return (
    <section className="sec band bdemo" id="apparel-demo" aria-labelledby="ad-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="h2" id="ad-h">
              {t.title}
            </h2>
          </div>
          <div>
            <p className="lead">{t.lead}</p>
            <p className="bnote">
              {fillNodes(t.note, {
                store: (
                  <a className="tlink" href={LINKS.gridDemo} {...ext} data-cta="bulk-form-demo-store">
                    {t.store}
                    <span className="vh"> {a11y.newTab}</span>
                  </a>
                ),
              })}
            </p>
          </div>
        </div>
        <div className="brules">
          <h3 className="vh">{t.rulesTitle}</h3>
          <ul aria-label={t.rulesTitle}>
            {t.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
        <ApparelDemo t={t} />
        <p className="bplan">{t.plan}</p>
      </div>
    </section>
  );
}

function Cases({ locale, t, a11y }: { locale: Locale; t: BulkFormContent["cases"]; a11y: Shared["a11y"] }) {
  const demos = [LINKS.incrementDemo, LINKS.mixDemo];
  const guides = [LINKS.incrementGuide, LINKS.mixGuide];
  return (
    <section className="sec bcases" id="case-packs" aria-labelledby="cases-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="h2" id="cases-h">
              {t.title}
            </h2>
          </div>
          <p className="lead">{t.lead}</p>
        </div>
        <ul className="bcase-list">
          {t.items.map((item, i) => {
            const cart = item.cart as [string, number][];
            const total = cart.reduce((sum, [, n]) => sum + n, 0);
            return (
              <li key={item.title} className="bcase card">
                <h3>{item.title}</h3>
                <p className="bcase-rule">{item.rule}</p>
                <div className={`bcase-cart${item.ok ? " ok" : " locked"}`}>
                  <ul>
                    {cart.map(([flavor, n]) => (
                      <li key={flavor}>
                        <span>{flavor}</span>
                        <b>{n}</b>
                      </li>
                    ))}
                  </ul>
                  <p>
                    <b>{t.cans.replace("{n}", String(total))}</b>
                    <span className="bcase-state">
                      <Icon id={item.ok ? "i-check" : "i-lock"} />
                      {item.ok ? t.ready : t.locked}
                    </span>
                  </p>
                </div>
                <p className="bcase-note">{item.note}</p>
                <p className="bcase-links">
                  <a href={demos[i]} {...ext} data-cta={`bulk-form-case-${i + 1}`}>
                    {item.demo}
                    <Icon id="i-ext" className="barr" />
                    <span className="vh">{a11y.newTab}</span>
                  </a>
                  <Link href={localizePath(guides[i], locale)}>{item.guide}</Link>
                </p>
              </li>
            );
          })}
        </ul>
        <p className="bplan">
          {fillNodes(t.plan, {
            guide: (
              <Link className="tlink" href={localizePath(LINKS.foodGuide, locale)}>
                {t.guide}
              </Link>
            ),
          })}
        </p>
      </div>
    </section>
  );
}

function Where({ locale, t }: { locale: Locale; t: BulkFormContent["where"] }) {
  return (
    <section className="sec band bwhere" id="where" aria-labelledby="where-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="h2" id="where-h">
              {t.title}
            </h2>
          </div>
        </div>
        <div className="btable-wrap">
          <table className="btable">
            <thead>
              <tr>
                <th scope="col">{t.cols.set}</th>
                <th scope="col">{t.cols.sees}</th>
                <th scope="col">{t.cols.plan}</th>
              </tr>
            </thead>
            <tbody>
              {t.rows.map((row) => (
                <tr key={row.set}>
                  <th scope="row">{row.set}</th>
                  <td>{row.sees}</td>
                  <td className="btable-plan">{row.plan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="bplan">
          {fillNodes(t.cart, {
            guide: (
              <Link className="tlink" href={localizePath(LINKS.cartGuide, locale)}>
                {t.cartGuide}
              </Link>
            ),
          })}
        </p>
      </div>
    </section>
  );
}

function Fit({ locale, t }: { locale: Locale; t: BulkFormContent["fit"] }) {
  const native = (
    <Link className="tlink" href={localizePath(LINKS.nativeGuide, locale)}>
      {t.nativeLink}
    </Link>
  );
  return (
    <section className="sec bfit" id="fit" aria-labelledby="fit-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="h2" id="fit-h">
              {t.title}
            </h2>
          </div>
          <p className="lead">{t.lead}</p>
        </div>
        <div className="bfit-cols">
          <div className="card bfit-col bfit-col--yes">
            <h3>{t.yesTitle}</h3>
            <ul>
              {t.yes.map((item) => (
                <li key={item}>
                  <Icon id="i-check" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card bfit-col bfit-col--no">
            <h3>{t.noTitle}</h3>
            <ul>
              {t.no.map((item) => (
                <li key={item}>
                  <Icon id="i-x" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="bplan">{fillNodes(t.native, { native })}</p>
        <p className="bplan">{t.csv}</p>
      </div>
    </section>
  );
}

function Plans({ locale, t }: { locale: Locale; t: BulkFormContent["plans"] }) {
  const native = (
    <Link className="tlink" href={localizePath(LINKS.nativeGuide, locale)}>
      {t.nativeLink}
    </Link>
  );
  return (
    <section className="sec band bplans" id="plans" aria-labelledby="plans-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="h2" id="plans-h">
              {t.title}
            </h2>
          </div>
        </div>
        <div className="bplans-grid">
          <div>
            <h3 className="bplans-h">{t.appTitle}</h3>
            <ul className="bplan-list">
              {PLAN_SPECS.map((spec) => (
                <li key={spec.id}>
                  <b>{spec.id.charAt(0).toUpperCase() + spec.id.slice(1)}</b>
                  <span className="bplan-price">
                    {spec.free ? (
                      t.free
                    ) : (
                      <>
                        {spec.monthly}
                        <small>{t.perMonth}</small>
                      </>
                    )}
                  </span>
                  <p>{t.items[spec.id]}</p>
                </li>
              ))}
            </ul>
            <p className="bplan">
              {t.appNote}{" "}
              <Link className="tlink" href={localizePath("/pricing", locale)}>
                {t.pricing}
              </Link>
            </p>
          </div>
          <div className="card bshop">
            <h3 className="bplans-h">{t.shopTitle}</h3>
            <p>{fillNodes(t.shop, { native })}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq({ locale, faq }: { locale: Locale; faq: BulkFormContent["faq"] }) {
  const links = {
    guide: (
      <Link className="tlink" href={localizePath(LINKS.cartGuide, locale)}>
        {faq.guide}
      </Link>
    ),
    store: (
      <a className="tlink" href={DEMO_STORE} {...ext}>
        {faq.store}
      </a>
    ),
    demo: (
      <a className="tlink" href={CALENDLY_URL} {...ext} data-demo="" data-cta="bulk-form-faq-demo">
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

function Guides({ locale, t }: { locale: Locale; t: BulkFormContent["guides"] }) {
  return (
    <section className="sec bguides" aria-labelledby="guides-h">
      <div className="wrap">
        <h2 className="h3" id="guides-h">
          {t.title}
        </h2>
        <ul className="bguide-list">
          {t.items.map((g) => (
            <li key={g.href}>
              <Link href={localizePath(g.href, locale)} className="card">
                <b>{g.title}</b>
                <span>{g.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function LastCall({ locale, last, a11y }: { locale: Locale; last: BulkFormContent["last"]; a11y: Shared["a11y"] }) {
  return (
    <section id="install" className="sec last">
      <div className="wrap">
        <div className="last-in four-ring">
          <div>
            <h2 className="h2">{last.title}</h2>
            <p className="lead">{last.lead}</p>
          </div>
          <div className="last-do">
            <h3>{last.stepsTitle}</h3>
            <ol>
              {last.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <a className="btn btn--wide" data-cta="bulk-form-final-install" href={appStoreUrl("final", PAGE)} {...ext}>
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
                  <a href={CALENDLY_URL} {...ext} data-demo="" data-cta="bulk-form-final-demo">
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

/**
 * /features/bulk-order-form: the commercial page for product-page variant
 * ordering. Shares the dark homepage's header, footer and base styles
 * (home.css, under `.mvh`); its own styles are in ./bulk-form.css, under `.mvb`.
 */
export default function BulkFormPage({ locale, dict, t, shared }: Props) {
  const { a11y } = shared;
  return (
    <div className={`mvh mvb ${hostGrotesk.variable}`}>
      <IconSprite />
      <HomeHeader
        locale={locale}
        dict={{ nav: dict.nav, cta: dict.cta, common: dict.common, langSwitcher: dict.langSwitcher }}
        labels={shared.header}
        a11y={a11y}
        path={BULK_FORM_PATH}
        medium="bulk-order-form"
      />
      {/* The copy is English only for now, also under /pt-br. */}
      <main id="main-content" lang="en">
        <Hero locale={locale} dict={dict} t={t} a11y={a11y} />
        <Demo t={t.demo} a11y={a11y} />
        <Cases locale={locale} t={t.cases} a11y={a11y} />
        <Where locale={locale} t={t.where} />
        <Fit locale={locale} t={t.fit} />
        <Plans locale={locale} t={t.plans} />
        <Faq locale={locale} faq={t.faq} />
        <Guides locale={locale} t={t.guides} />
        <LastCall locale={locale} last={t.last} a11y={a11y} />
      </main>
      <HomeFooter locale={locale} dict={dict} a11y={a11y} />
      <MobileCta bar={shared.mobileBar} cta={dict.cta.getApp} medium="bulk-order-form" demoId="apparel-demo" />
      <DemoModal modal={shared.modal} />
    </div>
  );
}
