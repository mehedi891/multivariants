/**
 * Sitemap `lastmod` must be the real time a page last changed, or absent:
 * Google ignores lastmod on a site where it is always "now". So CMS fetchers
 * hand the sitemap whatever dates the CMS list endpoints actually return, and
 * the sitemap leaves lastmod out when there is none.
 */

/** A CMS item's URL slug and the dates its list endpoint returned. */
export type SitemapEntry = {
  slug: string;
  /** Last edit. The posts/clients/recipes list endpoints don't send it yet. */
  updatedAt?: string;
  publishedAt?: string;
  /** Set when the list was requested in a locale this item is published in. */
  isTranslated?: boolean;
};

/** The value as an ISO date string, or undefined if it isn't a valid date. */
export function isoDate(value: unknown): string | undefined {
  if (typeof value !== "string" || !value) return undefined;
  const time = Date.parse(value);
  return Number.isNaN(time) ? undefined : new Date(time).toISOString();
}

/** The latest of the given dates, or undefined when none is known. */
export function newest(dates: (string | undefined)[]): Date | undefined {
  const times = dates.map((d) => (d ? Date.parse(d) : NaN)).filter((t) => !Number.isNaN(t));
  return times.length ? new Date(Math.max(...times)) : undefined;
}
