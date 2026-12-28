import type { Metadata } from "next";
import BulkFormPage, { BULK_FORM_PATH } from "@/components/bulk-form/BulkFormPage";
import { fill } from "@/components/home/text";
import { localizePath, toLocale } from "@/i18n/config";
import { getBulkFormContent, getHomeContent, type BulkFormContent } from "@/i18n/content";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
import { APP_ID } from "@/lib/app-schema";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ lang: string }> };

/** Written in English only so far: /pt-br serves the English copy and canonicals here. */
const AVAILABLE = ["en"] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const locale = toLocale(lang);
  const { meta } = await getBulkFormContent(locale);
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: BULK_FORM_PATH,
    locale,
    availableLocales: AVAILABLE,
  });
}

/**
 * Breadcrumbs and the page's questions. The app itself is the root layout's
 * SoftwareApplication node; this page only points at it, so Google sees one
 * app with one rating.
 */
function buildJsonLd(dict: Dictionary, t: BulkFormContent) {
  const url = (path: string) => `https://multivariants.com${localizePath(path, "en")}`;
  const { items, guide, store, demo } = t.faq;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        url: url(BULK_FORM_PATH),
        inLanguage: "en",
        about: { "@id": APP_ID },
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: fill(item.a, { guide, store, demo }) },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: dict.nav.home, item: url("/") },
          { "@type": "ListItem", position: 2, name: dict.nav.features, item: url("/features") },
          { "@type": "ListItem", position: 3, name: dict.nav.bulkOrderForm, item: url(BULK_FORM_PATH) },
        ],
      },
    ],
  };
}

export default async function BulkOrderForm({ params }: PageProps) {
  const { lang } = await params;
  const locale = toLocale(lang);
  const [dict, t, home, enDict] = await Promise.all([
    getDictionary(locale),
    getBulkFormContent(locale),
    getHomeContent(locale),
    getDictionary("en"),
  ]);
  const { a11y, header, mobileBar, modal } = home;
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(buildJsonLd(enDict, t)).replace(/</g, "\\u003c")}
      </script>
      <BulkFormPage locale={locale} dict={dict} t={t} shared={{ a11y, header, mobileBar, modal }} />
    </>
  );
}
