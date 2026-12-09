/**
 * Links to the app's Shopify App Store listing, tagged the same way on every
 * page so installs can be traced back to where the click came from:
 *
 *   utm_source=multivariants · utm_medium=<page> · utm_content=<placement>
 *
 * `page` names the page the link sits on (see `pageFromPath`) and `placement`
 * names the spot on it ("hero", "nav", "pricing-standard" …). The click
 * tracker (components/ClickTracker.tsx) reports the same two values to
 * analytics as `app_store_click`.
 */

export const APP_STORE_LISTING = "https://apps.shopify.com/multivariants";

/** Pages that link to the App Store. Anything else falls back to its first path segment. */
export type StorePage =
  | "homepage"
  | "features"
  | "bulk-order-form"
  | "pricing"
  | "faq"
  | "contact"
  | "blog"
  | "spill-the-sauce";

export function appStoreUrl(placement: string, page: StorePage | string = "homepage"): string {
  const params = new URLSearchParams({
    ref: "efolillc",
    utm_source: "multivariants",
    utm_medium: page,
    utm_content: placement,
  });
  return `${APP_STORE_LISTING}?${params}`;
}

/**
 * The page name used in App Store links and analytics events, from a bare
 * (locale-free) path: "/" → "homepage", "/features/bulk-order-form" →
 * "bulk-order-form", "/blog/some-post" → "blog".
 */
export function pageFromPath(barePath: string): string {
  const [first = "", second = ""] = barePath.split("/").filter(Boolean);
  if (!first) return "homepage";
  if (first === "features" && second) return second;
  return first;
}

/** True for a link to the listing itself (not its reviews page). */
export function isAppStoreInstallLink(href: string): boolean {
  return href === APP_STORE_LISTING || href.startsWith(`${APP_STORE_LISTING}?`);
}
