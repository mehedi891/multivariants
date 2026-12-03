import { Host_Grotesk } from "next/font/google";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { HomeContent } from "@/i18n/content";
import { FeatureBelt, LogoBelt } from "./Belts";
import DemoModal from "./DemoModal";
import { Faq, LastCall } from "./FaqAndInstall";
import HomeFooter from "./HomeFooter";
import HomeHeader from "./HomeHeader";
import HomeHero from "./HomeHero";
import { IconSprite } from "./Icons";
import LiveDemo from "./LiveDemo";
import MobileCta from "./MobileCta";
import Pricing from "./Pricing";
import Reviews from "./Reviews";
import ToolsSection from "./ToolsSection";
import WhyOneApp from "./WhyOneApp";
import "./home.css";

// The homepage design's typeface. Loaded here only, so other pages keep Inter.
const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-host-grotesk",
});

/**
 * The dark homepage: its own header and footer (other pages keep the shared
 * Navbar and Footer). Styles come from ./home.css and apply only inside the
 * `.mvh` wrapper.
 */
export default function HomePage({
  locale,
  dict,
  home,
}: {
  locale: Locale;
  dict: Dictionary;
  home: HomeContent;
}) {
  return (
    <div className={`mvh ${hostGrotesk.variable}`}>
      <IconSprite />
      <HomeHeader
        locale={locale}
        dict={{ nav: dict.nav, cta: dict.cta, common: dict.common, langSwitcher: dict.langSwitcher }}
        labels={home.header}
        a11y={home.a11y}
      />
      <main id="main-content">
        <HomeHero hero={home.hero} grid={home.grid} a11y={home.a11y} />
        <LogoBelt locale={locale} logos={home.logos} />
        <FeatureBelt cols={home.tools.panel.cols} />
        <LiveDemo locale={locale} demo={home.demo} />
        <ToolsSection tools={home.tools} grid={home.grid} />
        <WhyOneApp why={home.why} />
        <Reviews reviews={home.reviews} a11y={home.a11y} />
        <Pricing locale={locale} pricing={home.pricing} a11y={home.a11y} />
        <Faq faq={home.faq} />
        <LastCall last={home.last} a11y={home.a11y} />
      </main>
      <HomeFooter locale={locale} dict={dict} a11y={home.a11y} />
      <MobileCta bar={home.mobileBar} cta={dict.cta.getApp} />
      <DemoModal modal={home.modal} />
    </div>
  );
}
