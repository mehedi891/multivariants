import type { HomeContent } from "@/i18n/content";
import { TOOLS } from "./data";
import { Icon, TOOL_ICON } from "./Icons";
import Reveal from "./Reveal";
import { rich } from "./text";

/** One curve per tool, from its app card down into the hub. */
const BEAMS = [
  { tool: "rest", d: "M141.5 0C141.5 82 590 44 590 128" },
  { tool: "disc", d: "M440.5 0C440.5 70 590 58 590 128" },
  { tool: "opt", d: "M739.5 0C739.5 70 590 58 590 128" },
  { tool: "bulk", d: "M1038.5 0C1038.5 82 590 44 590 128" },
];

/** Four separate apps vs. MultiVariants, side by side. */
export default function WhyOneApp({ why }: { why: HomeContent["why"] }) {
  return (
    <section id="why" className="sec band">
      <div className="wrap">
        <Reveal className="sec-head sec-head--c">
          <h2 className="h2">{why.title}</h2>
          <p className="lead">{why.lead}</p>
        </Reveal>
        {/* Four separate apps flow into one. Decorative: the comparison below says the same in words. */}
        <Reveal className="flow" aria-hidden="true">
          <div className="apps">
            {why.apps.map((app, i) => (
              <div key={app.tag} className={`app t-${TOOLS[i]}`}>
                <span className="ic">
                  <Icon id={TOOL_ICON[TOOLS[i]]} />
                </span>
                <b>{app.name}</b>
                <span className="sub">{app.sub}</span>
                <em>{app.tag}</em>
              </div>
            ))}
          </div>
          <svg className="beams" viewBox="0 0 1180 128" preserveAspectRatio="none">
            {BEAMS.map((b) => [
              <path key={`${b.tool}0`} className={`b0 p-${b.tool}`} d={b.d} />,
              <path key={`${b.tool}1`} className={`b1 p-${b.tool}`} pathLength={700} d={b.d} />,
            ])}
          </svg>
          <div className="hub four-ring">
            <span className="logo" />
          </div>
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
