import "server-only";
import { defaultLocale, type Locale } from "./config";

/**
 * Per-page / shared static content loader.
 *
 * Marketing copy that used to be hardcoded in JSX lives in
 * `messages/<namespace>/<locale>.json` — one JSON file per language, so a
 * translator can work through a page at a time. Every loader falls back to
 * English, so a missing or partial translation renders English rather than
 * blank.
 *
 * Only STATIC copy lives here. CMS-driven content (blog posts, academy docs,
 * changelog entries, client stories, partners) is translated in the CMS, not in
 * this folder — these files cover the surrounding page chrome only.
 *
 * Structural data that is not language-dependent (icons, image paths, prices,
 * feature flags) deliberately stays in the component/page and is merged with
 * the translated text by index, so there is exactly one source of truth for it.
 */
function makeLoader<T>(loaders: Record<Locale, () => Promise<{ default: T }>>) {
  return async (locale: Locale): Promise<T> => {
    try {
      return (await loaders[locale]()).default;
    } catch {
      return (await loaders[defaultLocale]()).default;
    }
  };
}

// --- common (shared sections reused across pages) --------------------------
import type commonEn from "@/messages/common/en.json";
export type CommonContent = typeof commonEn;
export const getCommonContent = makeLoader<CommonContent>({
  en: () => import("@/messages/common/en.json"),
  pt: () => import("@/messages/common/pt.json"),
});

// --- home -------------------------------------------------------------------
import type homeEn from "@/messages/home/en.json";
export type HomeContent = typeof homeEn;
export const getHomeContent = makeLoader<HomeContent>({
  en: () => import("@/messages/home/en.json"),
  pt: () => import("@/messages/home/pt.json"),
});

// --- pricing ----------------------------------------------------------------
import type pricingEn from "@/messages/pricing/en.json";
export type PricingContent = typeof pricingEn;
export const getPricingContent = makeLoader<PricingContent>({
  en: () => import("@/messages/pricing/en.json"),
  pt: () => import("@/messages/pricing/pt.json"),
});

// --- bulk order form (/features/bulk-order-form) ----------------------------
// English only for now: the Portuguese URL serves the English copy and
// canonicals to the English page (see its generateMetadata).
import type bulkFormEn from "@/messages/bulk-order-form/en.json";
export type BulkFormContent = typeof bulkFormEn;
export const getBulkFormContent = makeLoader<BulkFormContent>({
  en: () => import("@/messages/bulk-order-form/en.json"),
  pt: () => import("@/messages/bulk-order-form/en.json"),
});

// --- features ---------------------------------------------------------------
import type featuresEn from "@/messages/features/en.json";
export type FeaturesContent = typeof featuresEn;
export const getFeaturesContent = makeLoader<FeaturesContent>({
  en: () => import("@/messages/features/en.json"),
  pt: () => import("@/messages/features/pt.json"),
});

// --- contact ----------------------------------------------------------------
import type contactEn from "@/messages/contact/en.json";
export type ContactContent = typeof contactEn;
export const getContactContent = makeLoader<ContactContent>({
  en: () => import("@/messages/contact/en.json"),
  pt: () => import("@/messages/contact/pt.json"),
});

// --- faq ---
import type faqEn from "@/messages/faq/en.json";
export type FaqContent = typeof faqEn;
export const getFaqContent = makeLoader<FaqContent>({
  en: () => import("@/messages/faq/en.json"),
  pt: () => import("@/messages/faq/pt.json"),
});

// --- academy ---
import type academyEn from "@/messages/academy/en.json";
export type AcademyContent = typeof academyEn;
export const getAcademyContent = makeLoader<AcademyContent>({
  en: () => import("@/messages/academy/en.json"),
  pt: () => import("@/messages/academy/pt.json"),
});

// --- blog ---
import type blogEn from "@/messages/blog/en.json";
export type BlogContent = typeof blogEn;
export const getBlogContent = makeLoader<BlogContent>({
  en: () => import("@/messages/blog/en.json"),
  pt: () => import("@/messages/blog/pt.json"),
});

// --- recipes (Spill The Sauce) ---
// Recipe Contents reuse the blog's page UI: only the headings, meta and empty
// state are overridden; the explorer/pagination strings come from the blog.
type RecipeOverrides = Pick<BlogContent, "meta" | "badge" | "title" | "subtitle" | "empty">;
const loadRecipeOverrides = makeLoader<RecipeOverrides>({
  en: () => import("@/messages/recipes/en.json"),
  pt: () => import("@/messages/recipes/pt.json"),
});
export async function getRecipeContent(locale: Locale): Promise<BlogContent> {
  const [blog, recipes] = await Promise.all([getBlogContent(locale), loadRecipeOverrides(locale)]);
  return { ...blog, ...recipes };
}

// --- changelog ---
import type changelogEn from "@/messages/changelog/en.json";
export type ChangelogContent = typeof changelogEn;
export const getChangelogContent = makeLoader<ChangelogContent>({
  en: () => import("@/messages/changelog/en.json"),
  pt: () => import("@/messages/changelog/pt.json"),
});

// --- partners ---
import type partnersEn from "@/messages/partners/en.json";
export type PartnersContent = typeof partnersEn;
export const getPartnersContent = makeLoader<PartnersContent>({
  en: () => import("@/messages/partners/en.json"),
  pt: () => import("@/messages/partners/pt.json"),
});

// --- clients ---
import type clientsEn from "@/messages/clients/en.json";
export type ClientsContent = typeof clientsEn;
export const getClientsContent = makeLoader<ClientsContent>({
  en: () => import("@/messages/clients/en.json"),
  pt: () => import("@/messages/clients/pt.json"),
});

// --- privacy ---
import type privacyEn from "@/messages/privacy/en.json";
export type PrivacyContent = typeof privacyEn;
export const getPrivacyContent = makeLoader<PrivacyContent>({
  en: () => import("@/messages/privacy/en.json"),
  pt: () => import("@/messages/privacy/pt.json"),
});
