import type { HomeContent } from "@/i18n/content";
import { CALENDLY_URL, appStoreUrl } from "./data";
import { Icon, Stars } from "./Icons";
import Reveal from "./Reveal";
import { fillNodes, rich } from "./text";

export function Faq({ faq }: { faq: HomeContent["faq"] }) {
  return (
    <section id="faq" className="sec">
      <div className="wrap faq-grid">
        <Reveal as="h2" className="h2">
          {faq.title}
        </Reveal>
        <div className="faq">
          {faq.items.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <p>
                {"demo" in item
                  ? fillNodes(item.a, {
                      demo: (
                        <a className="tlink" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" data-demo="">
                          {item.demo}
                        </a>
                      ),
                    })
                  : item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The closing call to action: install in three steps. */
export function LastCall({
  last,
  a11y,
}: {
  last: HomeContent["last"];
  a11y: HomeContent["a11y"];
}) {
  return (
    <section id="install" className="sec last">
      <div className="wrap">
        <div className="last-in four-ring">
          <div>
            <h2 className="h2">{last.title}</h2>
            <p className="lead">{rich(last.lead)}</p>
          </div>
          <div className="last-do">
            <h3>{last.stepsTitle}</h3>
            <ol>
              {last.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <a className="btn btn--wide" data-cta="final-install" href={appStoreUrl("final")} target="_blank" rel="noopener noreferrer">
              <Icon id="i-shopify" />
              {last.install}
              <Icon id="i-ext" />
              <span className="vh">{a11y.newTab}</span>
            </a>
            <a className="btn btn--ghost btn--wide last-demo" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" data-demo="" data-cta="final-demo">
              {last.demo}
            </a>
            <p className="last-trust">
              <Stars label={a11y.fiveStars} />
              {last.trust}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
