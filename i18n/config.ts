/**
 * i18n configuration — the single source of truth for locales.
 *
 * Native Next.js 16 approach (no next-intl): next-intl relies on edge
 * middleware, which Next 16's `proxy` no longer supports. Routing lives in
 * `proxy.ts`; copy lives in `messages/**` and is loaded through
 * `i18n/dictionaries.ts` (site chrome) and `i18n/content.ts` (per-page copy).
 *
 * Adding or removing a language is a one-file change here — this drives
 * routing, the switcher, hreflang, and the sitemap.
 */

export const locales = ["en", "pt-br"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/**
 * Per-locale metadata: native name (for the switcher) + the hreflang code.
 *
 * The locale is the URL segment (`/pt-br/pricing`) and the code the CMS stores
 * translations under. Keep it lowercase and identical to the CMS's: the CMS
 * answers any other spelling (`pt`, `pt-BR`) with English and no error, and its
 * "View live" links use the code as the URL prefix. hreflang uses the standard
 * casing (`pt-BR`).
 */
export const localeMeta: Record<
  Locale,
  { name: string; hreflang: string; ogLocale: string; flag: string }
> = {
  en: { name: "English", hreflang: "en", ogLocale: "en_US", flag: "🇺🇸" },
  "pt-br": { name: "Português (BR)", hreflang: "pt-BR", ogLocale: "pt_BR", flag: "🇧🇷" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * URL path for a route in a given locale. The default locale is unprefixed
 * (`/pricing`); every other locale is prefixed (`/pt-br/pricing`).
 */
export function localizePath(path: string, locale: Locale): string {
  const clean = path === "/" ? "" : path;
  return locale === defaultLocale ? clean || "/" : `/${locale}${clean}`;
}

/** Strips any locale prefix from a pathname, returning the bare route. */
export function barePathOf(pathname: string): string {
  const segments = pathname.split("/");
  const bare = isLocale(segments[1] ?? "")
    ? `/${segments.slice(2).join("/")}`
    : pathname;
  return bare === "" ? "/" : bare;
}

/** The `locale` to request from the CMS; none for English, its base language. */
export function cmsLocale(locale: Locale): string | undefined {
  return locale === defaultLocale ? undefined : locale;
}

/** Coerces a raw `[lang]` route param to a known locale (falls back to English). */
export function toLocale(lang: string): Locale {
  return isLocale(lang) ? lang : defaultLocale;
}
