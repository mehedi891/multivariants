import Link from "next/link";
import { localizePath, type Locale } from "@/i18n/config";
import type { HomeContent } from "@/i18n/content";
import { TOOLS, appStoreUrl } from "./data";
import Reveal from "./Reveal";

type PlanKey = keyof HomeContent["pricing"]["plans"];

const PLANS: { key: PlanKey; name: string; className?: string; primary?: boolean; monthly: boolean }[] = [
  { key: "starter", name: "Starter", monthly: false },
  { key: "standard", name: "Standard", monthly: true },
  { key: "professional", name: "Professional", className: "plan--pro four-ring", primary: true, monthly: true },
  { key: "max", name: "Max", className: "plan--max", monthly: true },
];

export default function Pricing({
  locale,
  pricing,
  a11y,
}: {
  locale: Locale;
  pricing: HomeContent["pricing"];
  a11y: HomeContent["a11y"];
}) {
  return (
    <section id="pricing" className="sec offer band">
      <div className="wrap">
        <Reveal className="sec-head sec-head--c">
          <h2 className="h2">{pricing.title}</h2>
          <p className="lead">{pricing.lead}</p>
        </Reveal>
        <div className="plans">
          {PLANS.map((p) => {
            const plan = pricing.plans[p.key];
            return (
              <Reveal key={p.key} as="article" spot className={`plan card spot ${p.className ?? ""}`.trim()}>
                <h3>
                  {p.name}
                  {p.key === "professional" && (
                    <span className="plan-badge">
                      {TOOLS.map((tool) => (
                        <i key={tool} className={`t-${tool}`} aria-hidden="true" />
                      ))}
                      <em>{pricing.allFour}</em>
                    </span>
                  )}
                  {p.key === "max" && <span className="plan-new">{pricing.new}</span>}
                </h3>
                <p className="plan-price">
                  <b>{plan.price}</b>
                  {p.monthly && <small>{pricing.perMonth}</small>}
                </p>
                <p className="plan-note">{plan.note}</p>
                <p className="plan-inc">{plan.inc}</p>
                {"soon" in plan && (
                  <p className="plan-soon">
                    <b>{pricing.soon}</b> {plan.soon}
                  </p>
                )}
                <a
                  className={`btn${p.primary ? "" : " btn--ghost"} btn--wide plan-cta`}
                  href={appStoreUrl(`pricing-${p.key}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta={`pricing-${p.key}`}
                >
                  {plan.cta}
                  <span className="vh">{a11y.newTabAppStore}</span>
                </a>
              </Reveal>
            );
          })}
        </div>
        <p className="price-note">
          {pricing.note}{" "}
          <Link className="tlink" href={localizePath("/pricing", locale)}>
            {pricing.compare}
          </Link>
        </p>
      </div>
    </section>
  );
}
