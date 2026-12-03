import Image from "next/image";
import Link from "next/link";
import { localizePath, type Locale } from "@/i18n/config";
import type { HomeContent } from "@/i18n/content";
import { CLIENT_LOGOS, type ClientLogo, type Tool } from "./data";

function LogoGroup({ locale }: { locale: Locale }) {
  return (
    <div className="logos-g">
      {CLIENT_LOGOS.map((logo: ClientLogo) => {
        const img = (
          <Image
            src={logo.src}
            alt=""
            width={logo.width}
            height={logo.height}
            className={logo.tone}
            style={{ height: logo.height, width: logo.width }}
          />
        );
        return logo.story ? (
          <Link key={logo.name} href={localizePath(`/clients-showcase/${logo.story}`, locale)} tabIndex={-1}>
            {img}
          </Link>
        ) : (
          <span key={logo.name}>{img}</span>
        );
      })}
    </div>
  );
}

/** Client logos, drifting left to right. Screen readers get the plain list. */
export function LogoBelt({ locale, logos }: { locale: Locale; logos: HomeContent["logos"] }) {
  return (
    <div className="logos" role="region" aria-labelledby="logos-h">
      <h2 className="vh" id="logos-h">
        {logos.heading}
      </h2>
      <ul className="vh">
        {CLIENT_LOGOS.map((logo) => (
          <li key={logo.name}>
            {logo.story ? (
              <Link href={localizePath(`/clients-showcase/${logo.story}`, locale)}>{logo.name}</Link>
            ) : (
              logo.name
            )}
          </li>
        ))}
        <li>
          <Link href={localizePath("/clients-showcase", locale)}>{logos.seeAll}</Link>
        </li>
      </ul>
      {/* Two identical groups so the loop is seamless. */}
      <div className="logos-track" aria-hidden="true">
        <LogoGroup locale={locale} />
        <LogoGroup locale={locale} />
      </div>
    </div>
  );
}

/** The feature belt repeats "Everything on the form", in this mixed order. */
const BELT: [Tool, number][] = [
  ["rest", 0], ["rest", 1], ["rest", 2], ["rest", 4],
  ["disc", 0], ["disc", 1], ["disc", 2],
  ["opt", 0],
  ["bulk", 0], ["bulk", 1],
  ["rest", 3],
  ["opt", 1], ["opt", 2],
  ["bulk", 2],
];

/** Feature names scrolling right to left. Hidden from screen readers: the same list is in the tools section. */
export function FeatureBelt({ cols }: { cols: HomeContent["tools"]["panel"]["cols"] }) {
  const group = (
    <div className="belt-g">
      {BELT.map(([tool, i]) => (
        <span key={`${tool}${i}`} className={`t-${tool}`}>
          {cols[tool].items[i]}
        </span>
      ))}
    </div>
  );
  return (
    <div className="belt" aria-hidden="true">
      <div className="belt-track">
        {group}
        {group}
      </div>
    </div>
  );
}
