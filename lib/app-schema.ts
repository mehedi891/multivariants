import type { Dictionary } from "@/i18n/dictionaries";
import { APP_STORE_LISTING } from "@/lib/app-store";

/**
 * The app as schema.org data — the ONE SoftwareApplication node on every page,
 * emitted by the root layout. No page may repeat it: two nodes with this @id
 * (each with its own AggregateRating) made Google report "Review has multiple
 * aggregate ratings" on /features. Page-specific JSON-LD links to it with
 * `{ "@id": APP_ID }` instead.
 *
 * Keep the rating and review count in sync with the App Store listing.
 */
export const APP_ID = "https://multivariants.com/#app";

export function softwareAppSchema(dict: Dictionary, featureList: string[] = []) {
  return {
    "@type": "SoftwareApplication",
    "@id": APP_ID,
    name: dict.schemaApp.name,
    // The listing's full name. EFOLI is the developer, never a product name.
    alternateName: "MultiVariants Bulk Order B2B",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Shopify app",
    operatingSystem: "Shopify",
    url: "https://multivariants.com",
    installUrl: APP_STORE_LISTING,
    description: dict.schemaApp.description,
    inLanguage: dict.schemaApp.inLanguage,
    ...(featureList.length > 0 ? { featureList } : {}),
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: "0",
      highPrice: "63.99",
      offerCount: "4",
      description: dict.schema.offerDescription,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "379",
      bestRating: "5",
      worstRating: "1",
    },
    author: { "@type": "Organization", name: "EFOLI, LLC", url: "https://efoli.com" },
    publisher: { "@id": "https://multivariants.com/#organization" },
  };
}
