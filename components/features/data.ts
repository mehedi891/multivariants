/**
 * Features page data that is the same in every language: the order of the
 * features, their screenshots and demo products. Translated copy lives in
 * `messages/features/<locale>.json`, keyed by the same ids.
 */
import type { FeaturesContent } from "@/i18n/content";
import type { Tool } from "@/components/home/data";

export const DEMO_STORE = "https://multivariant.myshopify.com/";

const MEDIA = "https://media.efoli.io/uploads/multivariants/2026-12/";

/** Also the feature's anchor on the page (`/features#mix-and-match`). */
export type FeatureId = keyof FeaturesContent["features"];

export type Feature = {
  id: FeatureId;
  /** Product on the demo store that shows the feature. */
  demo: string;
  image: string;
  width: number;
  height: number;
  /** Full-width block with the text beside the screenshot. */
  wide?: boolean;
};

export type Group = { id: string; tool: Tool; features: Feature[] };

const product = (handle: string) => `${DEMO_STORE}products/${handle}`;

export const GROUPS: Group[] = [
  {
    id: "quantity-rules",
    tool: "rest",
    features: [
      { id: "variant-limits", demo: product("cage-wall-sticker"), image: `${MEDIA}1796409473882-multivariants-feature-variant-limits.webp`, width: 1520, height: 1584 },
      { id: "product-limits", demo: product("per-variant-restrictions-demo"), image: `${MEDIA}1796409475787-multivariants-feature-product-limits.webp`, width: 1520, height: 1582 },
      { id: "mix-and-match", demo: product("box-of-12-items"), image: `${MEDIA}1796409477398-multivariants-feature-mix-and-match.webp`, width: 1520, height: 1462 },
      { id: "incremental-quantity", demo: product("interval-incremental-quantity-list-style"), image: `${MEDIA}1796409478858-multivariants-feature-incremental-quantity.webp`, width: 1520, height: 1462 },
      { id: "bundle-dropdown", demo: product("bundle-bulk-quantity-drop-down"), image: `${MEDIA}1796409480454-multivariants-feature-bundle-dropdown.webp`, width: 1520, height: 1323 },
    ],
  },
  {
    id: "order-value-pricing",
    tool: "disc",
    features: [
      { id: "minimum-order-value", demo: product("minimum-order-quantity-6-and-minimun-order-value-60"), image: `${MEDIA}1796409482088-multivariants-feature-minimum-order-value.webp`, width: 1520, height: 1344 },
      { id: "order-value-limits", demo: product("list-variant-display-style-with-maximum-order-value"), image: `${MEDIA}1796409483714-multivariants-feature-order-value-limits.webp`, width: 1520, height: 1344 },
      { id: "tier-discounts", demo: product("usecase-pla-filament-175"), image: `${MEDIA}1796409485499-multivariants-feature-tier-discounts.webp`, width: 1520, height: 1410 },
    ],
  },
  {
    id: "personalisation",
    tool: "opt",
    features: [
      { id: "product-options", demo: product("64000-unisex-softstyle%C2%AE-t-shirt"), image: `${MEDIA}1796409487339-multivariants-feature-product-options.webp`, width: 1520, height: 1252 },
      { id: "image-upload", demo: product("jersey"), image: `${MEDIA}1796409488855-multivariants-feature-image-upload.webp`, width: 1520, height: 1252 },
      { id: "multi-image-upload", demo: product("usecase-custom-print-soft-tee"), image: `${MEDIA}1796409490530-multivariants-feature-multi-image-upload.webp`, width: 1520, height: 1140 },
    ],
  },
  {
    id: "bulk-ordering",
    tool: "bulk",
    features: [
      { id: "bulk-order-table", demo: product("variants-grid-matrix-layout-2-options"), image: `${MEDIA}1796409492021-multivariants-feature-bulk-order-table.webp`, width: 1920, height: 1396, wide: true },
      // TODO: link to the customer eligibility demo product once it exists.
      { id: "customer-eligibility", demo: DEMO_STORE, image: `${MEDIA}1796409493610-multivariants-feature-customer-eligibility.webp`, width: 1520, height: 1190, wide: true },
    ],
  },
];

/**
 * Each group's heading is a buyer's question; this is where its answer
 * points: the feature to try on the demo store, the setup guide (the bulk
 * group links to its product page instead) and the first plan that has it
 * (lib/pricing.ts, messages/pricing).
 */
export const ASK: Record<Tool, { demo: FeatureId; guide: string; plan: "Starter" | "Standard" | "Professional" | "Max" }> = {
  rest: { demo: "incremental-quantity", guide: "/academy/incremental-quantity", plan: "Professional" },
  disc: { demo: "tier-discounts", guide: "/academy/how-to-create-a-tiered-discount-set-in-multivariants", plan: "Professional" },
  opt: { demo: "image-upload", guide: "/academy/how-to-set-up-the-custom-file-attachment-option", plan: "Professional" },
  bulk: { demo: "bulk-order-table", guide: "/features/bulk-order-form", plan: "Starter" },
};

/** "Built for how you sell": which features each kind of store starts with. */
export const USE_CASES: { tool: Tool; links: FeatureId[] }[] = [
  { tool: "bulk", links: ["bulk-order-table", "variant-limits", "tier-discounts", "customer-eligibility"] },
  { tool: "opt", links: ["product-options", "image-upload", "multi-image-upload", "tier-discounts"] },
  { tool: "rest", links: ["mix-and-match", "incremental-quantity", "bundle-dropdown", "tier-discounts"] },
  { tool: "disc", links: ["minimum-order-value", "order-value-limits", "product-limits", "tier-discounts"] },
];

/** Quoted word for word from the Shopify App Store, so it is not translated. */
export const REVIEW = {
  quote: "We are using MultiVariants for long now, and there was never any issue.",
  store: "Balali’s Vishalam",
  initials: "BV",
};
