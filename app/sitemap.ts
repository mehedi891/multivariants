import type { MetadataRoute } from "next";
import { getPublicAcademyCategories } from "@/lib/academy/public-api";
import { flattenDocs } from "@/lib/academy/topics";
import { getPublicBlogSitemapEntries } from "@/lib/blog/public-api";
import { getPublicChangelogs } from "@/lib/changelog/public-api";
import { getPublicRecipeSitemapEntries } from "@/lib/recipes/public-api";
import { RECIPES_PATH } from "@/lib/recipes/config";
import { getPublicClientSitemapEntries } from "@/lib/clients-showcase/public-api";
import { getPublicLandingPages } from "@/lib/landing-pages/public-api";
import { newest, type SitemapEntry } from "@/lib/sitemap-dates";
import { cmsLocale, locales, localizePath } from "@/i18n/config";

// Build the sitemap on every request, from fresh CMS data, so a new post is
// listed as soon as it is published and a one-off failed generation is gone on
// the next request (C11). It used to be cached with `revalidate = 900`, but on
// production it stayed frozen at the last deploy. `fetchCache` is needed too:
// without it the CMS fetchers' own `revalidate` still applies, and an expired
// entry is served stale once more before it refreshes.
export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

const SITE_URL = "https://multivariants.com";

type ChangeFrequency = MetadataRoute.Sitemap[number]["changeFrequency"];

/**
 * Absolute URL for a bare path in a locale. A sitemap must list only CANONICAL
 * URLs — the home path is "" rather than "/" so the English home stays
 * `https://multivariants.com` with no trailing slash.
 */
function absUrl(barePath: string, locale: (typeof locales)[number]): string {
  const p = localizePath(barePath || "/", locale);
  return `${SITE_URL}${p === "/" ? "" : p}`;
}

/**
 * `lastModified` only when a real date is known. Every URL used to carry the
 * build time, so 245 of 246 entries shared one timestamp and Google had no
 * reason to trust any of them. Unknown is left out rather than guessed.
 */
const lastMod = (date: Date | undefined) => (date ? { lastModified: date } : {});

/** When a CMS item last changed, if the list endpoint said (it may only send publishedAt). */
const itemDate = (entry: SitemapEntry) => newest([entry.updatedAt]);

/** An index page changes when an item on it is published or edited. */
const indexDate = (entries: SitemapEntry[]) =>
  newest(entries.flatMap((e) => [e.updatedAt, e.publishedAt]));

/**
 * The CMS items under `basePath` published in another language, whose localized
 * URL is its own canonical. `fetchEntries` lists them all in one CMS locale.
 */
async function translatedItems(
  basePath: string,
  fetchEntries: (locale: string) => Promise<SitemapEntry[]>,
) {
  const perLocale = await Promise.all(
    locales.map(async (locale) => {
      const requested = cmsLocale(locale);
      if (!requested) return [];
      const entries = await fetchEntries(requested);
      return entries
        .filter((entry) => entry.isTranslated)
        .map((entry) => ({
          url: absUrl(`${basePath}/${entry.slug}`, locale),
          ...lastMod(itemDate(entry)),
          changeFrequency: "monthly" as const,
          priority: 0.7,
        }));
    }),
  );
  return perLocale.flat();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [
    { categories: academyTopics },
    posts,
    recipes,
    clients,
    landingPages,
    { changelogs },
    ...translated
  ] = await Promise.all([
    getPublicAcademyCategories(),
    getPublicBlogSitemapEntries(1000),
    getPublicRecipeSitemapEntries(1000),
    getPublicClientSitemapEntries(1000),
    getPublicLandingPages(),
    getPublicChangelogs({ page: 1, limit: 5 }),
    translatedItems("/academy", async (locale) =>
      flattenDocs((await getPublicAcademyCategories(locale)).categories),
    ),
    translatedItems("/blog", (locale) => getPublicBlogSitemapEntries(1000, locale)),
    translatedItems(RECIPES_PATH, (locale) => getPublicRecipeSitemapEntries(1000, locale)),
    translatedItems("/clients-showcase", (locale) => getPublicClientSitemapEntries(1000, locale)),
  ]);

  // Help docs, once each, with their last edit (the docs list does send updatedAt).
  const docDates = new Map<string, Date | undefined>();
  for (const topic of academyTopics) {
    for (const doc of topic.docs) {
      if (doc.slug && !docDates.has(doc.slug)) docDates.set(doc.slug, newest([doc.updatedAt]));
    }
  }
  const newestOf = (dates: (Date | undefined)[]) => newest(dates.map((d) => d?.toISOString()));

  // Static pages exist in every locale, so each expands to one <url> per
  // locale. Pages whose content lives in code have no lastmod (it isn't
  // tracked); list pages take the date of their newest item.
  const staticRoutes: { path: string; priority: number; changeFrequency: ChangeFrequency; modified?: Date }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/features", priority: 0.9, changeFrequency: "monthly" },
    { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
    { path: "/partners", priority: 0.6, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/academy", priority: 0.8, changeFrequency: "weekly", modified: newestOf([...docDates.values()]) },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly", modified: indexDate(posts) },
    { path: RECIPES_PATH, priority: 0.7, changeFrequency: "weekly", modified: indexDate(recipes) },
    {
      path: "/changelog",
      priority: 0.7,
      changeFrequency: "weekly",
      modified: newest(changelogs.map((c) => c.publishedAt)),
    },
    { path: "/clients-showcase", priority: 0.8, changeFrequency: "weekly", modified: indexDate(clients) },
  ];

  // Help Center topic pages: their page copy is translated, like /academy.
  const topics = academyTopics
    .filter((topic) => topic.docs.length > 0)
    .map((topic) => ({
      path: `/academy/category/${topic.slug}`,
      modified: newest(topic.docs.map((doc) => doc.updatedAt)),
    }));

  // CMS items (help docs, blog posts, recipes, client stories) are listed in
  // English, plus in each other language they are published in. An untranslated
  // item's localized URL canonicals back to English, and a sitemap must never
  // list a non-canonical URL.
  return [
    ...staticRoutes.flatMap((r) =>
      locales.map((locale) => ({
        url: absUrl(r.path, locale),
        ...lastMod(r.modified),
        changeFrequency: r.changeFrequency,
        priority: r.priority,
      })),
    ),
    // The bulk order form product page is written in English only for now;
    // its /pt-br URL canonicals to this one.
    {
      url: `${SITE_URL}/features/bulk-order-form`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    ...topics.flatMap((topic) =>
      locales.map((locale) => ({
        url: absUrl(topic.path, locale),
        ...lastMod(topic.modified),
        changeFrequency: "weekly" as const,
        priority: 0.6,
      })),
    ),
    ...[...docDates].map(([docSlug, modified]) => ({
      url: `${SITE_URL}/academy/${docSlug}`,
      ...lastMod(modified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      ...lastMod(itemDate(post)),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // Recipe Contents (Spill The Sauce).
    ...recipes.map((recipe) => ({
      url: `${SITE_URL}${RECIPES_PATH}/${recipe.slug}`,
      ...lastMod(itemDate(recipe)),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...clients.map((client) => ({
      url: `${SITE_URL}/clients-showcase/${client.slug}`,
      ...lastMod(itemDate(client)),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...translated.flat(),
    // CMS landing pages at the site root — English only; noIndex pages are left out.
    ...landingPages
      .filter((page) => !page.noIndex)
      .map((page) => ({
        url: `${SITE_URL}/${page.slug}`,
        ...lastMod(newest([page.updatedAt, page.publishedAt])),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
  ];
}
