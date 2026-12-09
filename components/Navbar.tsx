"use client";

import { useState, useEffect, useId } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import BookDemoButton from "./BookDemoButton";
import LocaleSwitcher from "./LocaleSwitcher";
import { barePathOf, localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { RECIPES_PATH } from "@/lib/recipes/config";
import { appStoreUrl, pageFromPath } from "@/lib/app-store";

export default function Navbar({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname();
  // App Store links carry the page they sit on (utm_medium) and the spot (utm_content).
  const page = pageFromPath(barePathOf(pathname));
  // Nav carries the localized href for the link plus the BARE path for the
  // active state — usePathname() may return the rewritten "/en/…" form.
  const navItems = [
    { bare: "/", label: dict.nav.home },
    { bare: "/features", label: dict.nav.features },
    { bare: "/pricing", label: dict.nav.pricing },
    { bare: "/clients-showcase", label: dict.nav.clients },
    // Recipe Contents (ticket z8tvbhymz4) — right after Clients, labelled
    // "Is it for me?" and highlighted (sparkle + gradient text, HighlightLabel).
    { bare: RECIPES_PATH, label: dict.nav.spillTheSauce, highlight: true },
    { bare: "/contact", label: dict.nav.contact },
  ].map((i) => ({ ...i, href: localizePath(i.bare, locale) }));

  const resourceItems = [
    { bare: "/partners", label: dict.nav.partners },
    { bare: "/blog", label: dict.nav.blog },
    { bare: "/academy", label: dict.nav.docs },
    { bare: "/changelog", label: dict.nav.changelog },
  ].map((i) => ({ ...i, href: localizePath(i.bare, locale) }));

  const barePath = barePathOf(pathname);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        background: "linear-gradient(135deg, #1a1040 0%, #0f172a 45%, #0a1628 100%)",
      }}
      className={`sticky top-0 z-50 px-[5%] transition-all duration-300 backdrop-blur-xl ${
        scrolled
          ? "shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
          : ""
      }`}
    >
      <nav
        className="max-w-6xl mx-auto flex items-center justify-between h-[68px] gap-6"
        aria-label={dict.common.mainNavigation}
      >

        {/* Logo */}
        <Link
          href={localizePath("/", locale)}
          className="flex items-center flex-shrink-0"
          aria-label={dict.common.homeAriaLabel}
        >
          <Image
            src="/images/logo.webp"
            alt="MultiVariants logo"
            width={140}
            height={48}
            className="h-10 w-auto object-contain brightness-0 invert"
            priority
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-0.5 xl:gap-1 flex-1 justify-center list-none" role="list">
          {navItems.map(({ href, bare, label, highlight }) => {
            const isActive = barePath === bare;
            return (
              <li key={bare}>
                <Link
                  href={href}
                  className={
                    highlight
                      ? // Same box as the other links; the label carries the highlight.
                        `inline-flex text-sm font-semibold px-1.5 xl:px-3 py-1.5 rounded-lg transition-all duration-200 ${
                          isActive ? "bg-primary/20" : "hover:bg-white/10"
                        }`
                      : // Tighter between 1024 and 1279px (padding and gaps) so the bar and "Get the App" fit.
                        `text-sm font-medium px-1.5 xl:px-3 py-1.5 rounded-lg transition-all duration-200 ${
                          isActive
                            ? "text-primary-light bg-primary/20 font-semibold"
                            : "text-white/60 hover:text-white hover:bg-white/10"
                        }`
                  }
                >
                  {highlight ? <HighlightLabel>{label}</HighlightLabel> : label}
                </Link>
              </li>
            );
          })}

          <li className="relative group">
            <button
              type="button"
              className="inline-flex items-center gap-1 text-sm font-medium px-3 py-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              {dict.nav.resources}
              <svg
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M5 7.5L10 12.5L15 7.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="pointer-events-none invisible absolute left-0 top-full z-50 w-44 translate-y-2 rounded-xl border border-white/20 bg-[#111a2f]/95 p-1.5 opacity-0 shadow-[0_16px_35px_rgba(0,0,0,0.45)] transition-all duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {resourceItems.map((item) => (
                <Link
                  key={item.bare}
                  href={item.href}
                  className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </li>
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
          <LocaleSwitcher label={dict.langSwitcher.label} />
          <BookDemoButton placement="nav-demo" className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold border border-white/20 text-white/70 hover:border-primary hover:text-primary transition-all cursor-pointer">
            {dict.cta.bookDemo}
          </BookDemoButton>
          <Link
            href={appStoreUrl("nav", page)}
            className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold bg-primary text-white hover:bg-primary-dark hover:-translate-y-px hover:shadow-[0_0_20px_rgba(92,106,196,0.5)] transition-all"
            target="_blank"
            rel="noopener noreferrer"
          >
            {dict.cta.getApp}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-[5px] p-2 rounded-lg hover:bg-white/10 transition-colors"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? dict.common.closeMenu : dict.common.openMenu}
          aria-expanded={open}
        >
          <span className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? "-rotate-45 -translate-y-[7px]" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="glass rounded-2xl mx-0 mb-4 p-4 shadow-xl border-white/15">
          <ul className="flex flex-col gap-1 list-none mb-4" role="list">
            {navItems.map(({ href, bare, label, highlight }) => (
              <li key={bare}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className={
                    highlight
                      ? "flex text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-white/10 transition-all"
                      : "block text-sm font-medium px-4 py-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all"
                  }
                >
                  {highlight ? <HighlightLabel>{label}</HighlightLabel> : label}
                </Link>
              </li>
            ))}

            <li>
              <details className="group rounded-xl">
                <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-2.5 text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all">
                  {dict.nav.resources}
                  <svg
                    className="h-4 w-4 transition-transform duration-200 group-open:rotate-180"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M5 7.5L10 12.5L15 7.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <div className="mt-1 flex flex-col gap-1 pl-3">
                  {resourceItems.map((item) => (
                    <Link
                      key={item.bare}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="rounded-lg px-4 py-2 text-sm text-white/65 hover:bg-white/10 hover:text-white transition-all"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </details>
            </li>
          </ul>
          <div className="flex flex-col gap-2 pt-3 border-t border-white/10">
            <div className="lg:hidden pb-1">
              <LocaleSwitcher label={dict.langSwitcher.label} className="w-full" />
            </div>
            <BookDemoButton placement="mobile-menu-demo" className="block w-full text-center py-2.5 rounded-xl text-sm font-semibold border border-white/20 text-white/70 hover:border-primary hover:text-primary transition-all cursor-pointer">
              {dict.cta.bookDemo}
            </BookDemoButton>
            <Link
              href={appStoreUrl("mobile-menu", page)}
              className="block text-center py-2.5 rounded-xl text-sm font-semibold bg-primary text-white hover:bg-primary-dark transition-all"
              target="_blank"
              rel="noopener noreferrer"
            >
              {dict.cta.getAppShopify}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

/**
 * The highlighted menu label ("Is it for me?"): a small sparkle and the text in
 * a teal → soft-indigo gradient (both ≥6.8:1 on the dark header), so it catches
 * the eye while still reading as an ordinary menu link — no pill, no motion.
 * The sparkle is decorative; the text is the accessible name.
 */
function HighlightLabel({ children }: { children: React.ReactNode }) {
  const id = useId();
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#47C1BF" />
            <stop offset="1" stopColor="#8b97ff" />
          </linearGradient>
        </defs>
        <path fill={`url(#${id})`} d="M10 3.5l1.6 4.9a2 2 0 0 0 1.3 1.3l4.9 1.6-4.9 1.6a2 2 0 0 0-1.3 1.3L10 19.1l-1.6-4.9a2 2 0 0 0-1.3-1.3L2.2 11.3l4.9-1.6a2 2 0 0 0 1.3-1.3zM19 2l.7 2.1a1 1 0 0 0 .6.6l2.1.7-2.1.7a1 1 0 0 0-.6.6L19 8.8l-.7-2.1a1 1 0 0 0-.6-.6l-2.1-.7 2.1-.7a1 1 0 0 0 .6-.6z" />
      </svg>
      <span className="bg-gradient-to-r from-accent to-hc-link bg-clip-text text-transparent">{children}</span>
    </span>
  );
}
