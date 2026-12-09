import Link from "next/link";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { HomeContent } from "@/i18n/content";
import { CALENDLY_URL } from "./data";
import { fill } from "./text";

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/MultiVariantsApp",
    d: "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/multivariants/",
    d: "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  },
  {
    label: "X (Twitter)",
    href: "https://twitter.com/multivariants",
    d: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z",
  },
];

/** Other eFoli apps. Product names stay in English; the one-liners are translated. */
const MORE_APPS = [
  { name: "DiscountRay", key: "discountray", href: "https://discountray.com/" },
  { name: "QuotWay", key: "quotway", href: "https://www.quotway.com/" },
  { name: "OrderRules", key: "orderrules", href: "https://orderrules.com/" },
  { name: "EmbedUp", key: "embedup", href: "https://embedup.com/" },
  { name: "Push Bundle", key: "pushbundle", href: "https://pushbundle.com/" },
] as const;

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function HomeFooter({
  locale,
  dict,
  a11y,
  tagline,
  integrations,
}: {
  locale: Locale;
  dict: Dictionary;
  a11y: HomeContent["a11y"];
  /** Page-specific wording; the site-wide footer copy when left out. */
  tagline?: string;
  integrations?: string;
}) {
  const f = dict.footer;
  const href = (path: string) => localizePath(path, locale);
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link className="brand" href={href("/")} aria-label={dict.common.homeAriaLabel}>
              <span className="logo" aria-hidden="true" />
              MultiVariants
            </Link>
            <p className="foot-blurb">{tagline ?? f.tagline}</p>
            <div className="foot-soc">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} {...ext} aria-label={s.label}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <nav className="foot-col" aria-labelledby="fh-links">
            <h3 id="fh-links">{f.usefulLinks}</h3>
            <Link href={href("/features/bulk-order-form")}>{dict.nav.bulkOrderForm}</Link>
            <Link href={href("/changelog")}>{dict.nav.changelog}</Link>
            <Link href={href("/faq")}>{dict.nav.faq}</Link>
            <a href={CALENDLY_URL} {...ext} data-demo="" data-cta="footer-demo">
              {dict.cta.bookDemo}
            </a>
            <a href="mailto:support@multivariants.com" data-cta="footer-support">
              {f.support}
            </a>
            <a href="https://shopexperts.com/partners/multivariants-shopify-experts" {...ext}>
              {dict.nav.hireExpert}
            </a>
            <Link href={href("/privacy-policy")}>{dict.nav.privacy}</Link>
          </nav>
          <nav className="foot-col" aria-labelledby="fh-int">
            <h3 id="fh-int">{integrations ?? f.integration}</h3>
            <a href="https://discountray.com/" {...ext}>
              Discount Ray
            </a>
            <a href="https://www.shopify.com/" {...ext}>
              Shopify
            </a>
          </nav>
          <nav className="foot-col foot-more" aria-labelledby="fh-more">
            <h3 id="fh-more">{f.moreByEfoli}</h3>
            {MORE_APPS.map((app) => (
              <a key={app.key} href={app.href} {...ext}>
                <b>{app.name}</b>
                <span>{f.apps[app.key]}</span>
              </a>
            ))}
          </nav>
        </div>
        <div className="foot-base">
          <p>
            {fill(f.copyright, { year: new Date().getFullYear() })} <b>eFoli</b>
          </p>
          <nav aria-label={a11y.legalNav}>
            <Link href={href("/privacy-policy")}>{dict.nav.privacy}</Link>
            <Link href={href("/changelog")}>{dict.nav.changelog}</Link>
            <a href="/llms.txt">llms.txt</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
