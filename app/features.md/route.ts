// Markdown version of /features for AI agents, linked at the foot of that page.
// Same sections as the features.md supplied with the design, but built from the
// page's own copy so the two can't drift apart.

import { fill } from "@/components/home/text";
import { CALENDLY_URL } from "@/components/home/data";
import { DEMO_STORE, GROUPS, USE_CASES } from "@/components/features/data";
import { PLAN_FACTS } from "@/lib/plan-facts";
import t from "@/messages/features/en.json";

export const dynamic = "force-static";

const SITE = "https://multivariants.com";
const APP_STORE = "https://apps.shopify.com/multivariants";

const ids = GROUPS.flatMap((group) => group.features.map((f) => f.id));

const features = GROUPS.map((group) => {
  const items = group.features.map(({ id, demo }) => {
    const f = t.features[id];
    return `${ids.indexOf(id) + 1}. **${f.name}**: ${f.desc}
   - ${t.block.best}: ${f.best}
   - Try it: ${demo}
   - On the page: ${SITE}/features#${id}`;
  });
  const { name, title, lead } = t.groups[group.tool];
  return `### ${name}\n\n**${title}** ${lead}\n\n${items.join("\n\n")}`;
});

const builtIn = Object.values(t.builtIn.items).map((item) => `- **${item.title}**: ${item.text}`);

const useCases = USE_CASES.map(({ tool }) => {
  const { title, text, links } = t.uses.items[tool];
  return `- **${title}**: ${text} Start with: ${links.join(", ")}.`;
});

const faqLinks = {
  pricing: `[${t.faq.pricing}](${SITE}/pricing)`,
  store: `[${t.faq.store}](${DEMO_STORE})`,
  demo: `[${t.faq.demo}](${CALENDLY_URL})`,
};
const faq = t.faq.items.map(({ q, a }) => `**${q}**\n\n${fill(a, faqLinks)}`);

const body = `# MultiVariants features

> MultiVariants (Bulk Order B2B) is a Shopify app by EFOLI, LLC that adds a bulk order form to product pages, with wholesale/B2B rules: min/max quantities, mix and match, incremental quantities, order value limits, quantity tier discounts, product options, file uploads, a bulk order table and customer eligibility.

This file is the agent-readable version of ${SITE}/features.

## Key facts

- App Store: ${APP_STORE}
- Rating: ${t.hero.rating.replaceAll("**", "")} on the Shopify App Store
- Built for Shopify badge: yes
- Works with all Shopify themes and with GemPages, PageFly and Shogun, on desktop, tablet and mobile
- No coding: install, create a ruleset, switch on the features you need
- Live demo store: ${DEMO_STORE}
- How the bulk order form works, with a worked apparel order: ${SITE}/features/bulk-order-form
- Book a demo: ${CALENDLY_URL}
- Support: support@multivariants.com

## Features

${features.join("\n\n")}

## ${t.builtIn.title}

${builtIn.join("\n")}

## Plans

${PLAN_FACTS}

Current prices: ${SITE}/pricing

## Which features fit which business

${useCases.join("\n")}

## FAQ

${faq.join("\n\n")}

## Get started

${t.last.steps.map((step, i) => `${i + 1}. ${step}${i === 0 ? `: ${APP_STORE}` : ""}`).join("\n")}

More: [Pricing](${SITE}/pricing) · [Help Center](${SITE}/academy) · [Changelog](${SITE}/changelog) · [llms.txt](${SITE}/llms.txt)
`;

export function GET() {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      // Search engines should index the page, not this copy of it.
      Link: `<${SITE}/features>; rel="canonical"`,
    },
  });
}
