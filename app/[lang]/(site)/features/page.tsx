import type { Metadata } from "next";
import FeaturesPage from "@/components/features/FeaturesPage";
import { GROUPS } from "@/components/features/data";
import { fill } from "@/components/home/text";
import { localizePath, toLocale, type Locale } from "@/i18n/config";
import { getFeaturesContent, getHomeContent, type FeaturesContent } from "@/i18n/content";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
import { softwareAppSchema } from "@/lib/app-schema";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const locale = toLocale(lang);
  const { meta } = await getFeaturesContent(locale);
  return {
    ...pageMetadata({
      title: meta.title,
      description: meta.description,
      path: "/features",
      locale,
      ogTitle: meta.title,
    }),
    // The title already has the brand in it, so skip the "| MultiVariants" suffix.
    title: { absolute: meta.title },
  };
}

function buildJsonLd(locale: Locale, dict: Dictionary, t: FeaturesContent) {
  const url = (path: string) => `https://multivariants.com${localizePath(path, locale)}`;
  const { items, pricing, store, demo } = t.faq;
  return {
    "@context": "https://schema.org",
    "@graph": [
      // Repeats the root layout's app data in full (same @id), because
      // validators check each block on its own.
      {
        ...softwareAppSchema(dict),
        applicationSubCategory: "Shopify app",
        installUrl: "https://apps.shopify.com/multivariants",
        featureList: GROUPS.flatMap((g) => g.features.map((f) => t.features[f.id].name)),
      },
      {
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: fill(item.a, { pricing, store, demo }) },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: dict.nav.home, item: url("/") },
          { "@type": "ListItem", position: 2, name: dict.nav.features, item: url("/features") },
        ],
      },
    ],
  };
}

export default async function Features({ params }: PageProps) {
  const { lang } = await params;
  const locale = toLocale(lang);
  const [dict, t, home] = await Promise.all([getDictionary(locale), getFeaturesContent(locale), getHomeContent(locale)]);
  const { a11y, header, mobileBar, modal } = home;
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(buildJsonLd(locale, dict, t)).replace(/</g, "\\u003c")}
      </script>
      <FeaturesPage locale={locale} dict={dict} t={t} shared={{ a11y, header, mobileBar, modal }} />
    </>
  );
}
