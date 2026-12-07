// Markdown version of /features for AI agents, linked at the foot of that page.
// Built from the page's own copy, so the two can't drift apart.

import { DEMO_STORE, GROUPS } from "@/components/features/data";
import { PLAN_FACTS } from "@/lib/plan-facts";
import t from "@/messages/features/en.json";

export const dynamic = "force-static";

const SITE = "https://multivariants.com";

const groups = GROUPS.map((group) => {
  const { name, title, lead } = t.groups[group.tool];
  const features = group.features.map(({ id, demo }) => {
    const f = t.features[id];
    return `### ${f.name}\n\n${f.desc}\n\n- ${t.block.best}: ${f.best}\n- [Live demo](${demo})\n- [On the features page](${SITE}/features#${id})`;
  });
  return `## ${name}\n\n${title} ${lead}\n\n${features.join("\n\n")}`;
});

const builtIn = Object.values(t.builtIn.items).map((item) => `- **${item.title}**: ${item.text}`);

const body = `# MultiVariants features

> ${t.meta.description}

This is the Markdown version of the [features page](${SITE}/features). Every feature can be tried on the [demo store](${DEMO_STORE}).

${groups.join("\n\n")}

## ${t.builtIn.title}

${builtIn.join("\n")}

## Plans

${PLAN_FACTS}

Full comparison: [pricing page](${SITE}/pricing).

## Links

- [Install from the Shopify App Store](https://apps.shopify.com/multivariants)
- [Help Center](${SITE}/academy)
- [Contact](${SITE}/contact)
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
