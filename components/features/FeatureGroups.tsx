import Image from "next/image";
import Link from "next/link";
import { localizePath, type Locale } from "@/i18n/config";
import type { FeaturesContent } from "@/i18n/content";
import { Icon, TOOL_ICON } from "@/components/home/Icons";
import Reveal from "@/components/home/Reveal";
import { fill } from "@/components/home/text";
import { ASK, GROUPS, type Feature } from "./data";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** The two screenshots nearest the top load right away; the rest wait (see WarmShots). */
const EAGER = new Set(GROUPS[0].features.slice(0, 2).map((f) => f.id));

function Block({ feature, side, t }: { feature: Feature; side: boolean; t: FeaturesContent }) {
  const { id, demo, image, width, height, wide } = feature;
  const copy = t.features[id];
  return (
    <article className={`fblock${side ? " fblock--side" : ""}${wide ? " fblock--wide" : ""}`} id={id} aria-labelledby={`${id}-h`}>
      <div className="fblock-demo">
        <h3 className="fblock-tag" id={`${id}-h`}>
          <span>{copy.name}</span>
        </h3>
        <a className="fblock-shot" href={demo} {...ext} tabIndex={-1}>
          <Image
            src={image}
            width={width}
            height={height}
            alt={copy.alt}
            sizes={`(max-width: 680px) calc(100vw - 60px), (max-width: 1280px) ${side ? 66 : 46}vw, ${side ? 800 : 566}px`}
            {...(EAGER.has(id) ? { loading: "eager", fetchPriority: "high" } : { loading: "lazy" })}
          />
        </a>
      </div>
      <p className="fblock-cap">{copy.desc}</p>
      <p className="fblock-meta">
        <span className="fblock-best">
          <b>{t.block.best}</b> {copy.best}
        </span>
        <a href={demo} {...ext} data-cta={`features-try-${id}`}>
          {t.block.try}
          <Icon id="i-ext" className="fblock-arr" />
          <span className="vh">{fill(t.block.tryLabel, { name: copy.name })}</span>
        </a>
      </p>
    </article>
  );
}

/**
 * The 13 features in their four groups, each with a screenshot and a demo
 * link. Each group opens with the buyer's question it answers, then the demo,
 * the guide and the first plan that includes it.
 */
export default function FeatureGroups({ t, locale }: { t: FeaturesContent; locale: Locale }) {
  return GROUPS.map((group) => {
    const copy = t.groups[group.tool];
    const last = group.features.length - 1;
    const ask = ASK[group.tool];
    const demo = group.features.find((f) => f.id === ask.demo)?.demo;
    return (
      <section key={group.id} className={`sec fgroup t-${group.tool}`} id={group.id} aria-labelledby={`${group.id}-h`}>
        <div className="wrap">
          <Reveal className="sec-head">
            <div>
              <p className="fgroup-eye">
                <span className="feat-ic">
                  <Icon id={TOOL_ICON[group.tool]} />
                </span>
                {copy.name}
              </p>
              <h2 className="h2" id={`${group.id}-h`}>
                {copy.title}
              </h2>
            </div>
            <div>
              <p className="lead">{copy.lead}</p>
              <ul className="fgroup-ask" aria-label={t.ask.label}>
                {demo && (
                  <li>
                    <a href={demo} {...ext} data-cta={`features-ask-${group.tool}`}>
                      {t.ask.demo}
                      <Icon id="i-ext" className="fblock-arr" />
                      <span className="vh">{fill(t.block.tryLabel, { name: t.features[ask.demo].name })}</span>
                    </a>
                  </li>
                )}
                <li>
                  <Link href={localizePath(ask.guide, locale)}>
                    {group.tool === "bulk" ? t.ask.page : t.ask.guide}
                  </Link>
                </li>
                <li>
                  <Link href={localizePath("/pricing", locale)}>
                    {ask.plan === "Starter" ? t.ask.planFree : fill(t.ask.plan, { plan: ask.plan })}
                  </Link>
                </li>
              </ul>
            </div>
          </Reveal>
          <div className="fblocks">
            {group.features.map((feature, i) => (
              // A block left alone on the last row gets the side-by-side layout too.
              <Block key={feature.id} feature={feature} side={!!feature.wide || (i === last && i % 2 === 0)} t={t} />
            ))}
          </div>
        </div>
      </section>
    );
  });
}
