import { cmsLocale, locales, type Locale } from "@/i18n/config";

/**
 * The languages a CMS item (blog post, recipe, help doc, client story) is
 * published in. `fetchItem` requests it in one CMS locale.
 *
 * Only these are advertised in hreflang; any other localized URL shows the
 * English item and canonicals back to it. Costs no extra request on a localized
 * URL: it is the page's own fetch.
 */
export async function publishedLocales(
  fetchItem: (locale: string) => Promise<{ isTranslated?: boolean } | null>
): Promise<Locale[]> {
  const published = await Promise.all(
    locales.map(async (locale) => {
      const requested = cmsLocale(locale);
      if (!requested) return true;
      return (await fetchItem(requested))?.isTranslated === true;
    })
  );
  return locales.filter((_, i) => published[i]);
}
