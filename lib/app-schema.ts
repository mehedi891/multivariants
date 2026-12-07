import type { Dictionary } from "@/i18n/dictionaries";

/** The app as schema.org data. Every page carries it; /features repeats it with its feature list. */
export function softwareAppSchema(dict: Dictionary) {
  return {
    "@type": "SoftwareApplication",
    "@id": "https://multivariants.com/#app",
    name: dict.schemaApp.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Shopify",
    url: "https://multivariants.com",
    description: dict.schemaApp.description,
    inLanguage: dict.schemaApp.inLanguage,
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
      reviewCount: "377",
      bestRating: "5",
      worstRating: "1",
    },
    publisher: { "@id": "https://multivariants.com/#organization" },
  };
}
