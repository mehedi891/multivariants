import type { HomeContent } from "@/i18n/content";
import { TOOLS } from "./data";
import { Icon } from "./Icons";
import Reveal from "./Reveal";
import { rich } from "./text";

/** Four separate apps vs. MultiVariants, side by side. */
export default function WhyOneApp({ why }: { why: HomeContent["why"] }) {
  return (
    <section id="why" className="sec band">
      <div className="wrap">
        <Reveal className="sec-head sec-head--c">
          <h2 className="h2">{why.title}</h2>
          <p className="lead">{why.lead}</p>
        </Reveal>
        <div className="vs">
          <Reveal className="vs-col vs-old">
            <div className="vs-h">
              <h3>{why.old.title}</h3>
              <span>{why.old.badge}</span>
            </div>
            <p className="vs-sub">{why.old.sub}</p>
            <p className="vs-cost">
              <b>{why.old.cost}</b> {why.old.costNote}
            </p>
            <ul className="vs-apps">
              {why.old.apps.map((app) => (
                <li key={app}>
                  <b>{app}</b>
                  <span>{why.old.appNote}</span>
                </li>
              ))}
            </ul>
            <ul className="vs-list">
              {why.old.list.map((item) => (
                <li key={item}>
                  <Icon id="i-x" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="vs-col vs-new four-ring">
            <div className="vs-h">
              <h3>{why.new.title}</h3>
              <span>{why.new.badge}</span>
            </div>
            <p className="vs-sub">{why.new.sub}</p>
            <p className="vs-cost">
              <b>{why.new.cost}</b> {why.new.costNote}
            </p>
            <div className="vs-one">
              <div className="vs-one-h">
                <span className="logo" aria-hidden="true" />
                MultiVariants
              </div>
              <ul>
                {why.new.tools.map((tool, i) => (
                  <li key={tool} className={`t-${TOOLS[i]}`}>
                    <i className="dot" aria-hidden="true" />
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
            <ul className="vs-list">
              {why.new.list.map((item) => (
                <li key={item}>
                  <Icon id="i-check" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal as="p" className="vs-foot">
          {why.foot.map((f) => (
            <span key={f}>{rich(f)}</span>
          ))}
        </Reveal>
        <p className="vs-note">{why.note}</p>
      </div>
    </section>
  );
}
