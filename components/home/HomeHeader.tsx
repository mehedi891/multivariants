"use client";

import Link from "next/link";
import { useEffect, useState, type FocusEvent, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import { localeMeta, locales, localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { HomeContent } from "@/i18n/content";
import { CALENDLY_URL, appStoreUrl, type Medium } from "./data";

type Menu = "res" | "lang";

const RESOURCES = [
  { key: "partners", path: "/partners" },
  { key: "blog", path: "/blog" },
  { key: "docs", path: "/academy" },
  { key: "changelog", path: "/changelog" },
] as const;

const MAIN = [
  { key: "home", path: "/" },
  { key: "features", path: "/features" },
  { key: "pricing", path: "/pricing" },
  { key: "clients", path: "/clients-showcase" },
  { key: "spillTheSauce", path: "/spill-the-sauce" },
  { key: "contact", path: "/contact" },
] as const;

/** Recipe Contents ("Is it for me?") — drawn as a pill with a pulsing dot so it stands out (home.css `.top-hl`). */
const HIGHLIGHT = "spillTheSauce";

function Chevron() {
  return (
    <svg className="chev" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Dropdown({
  id,
  open,
  onToggle,
  onClose,
  className = "",
  ariaLabel,
  label,
  children,
}: {
  id: string;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  className?: string;
  ariaLabel?: string;
  label: ReactNode;
  children: ReactNode;
}) {
  // Focus leaving the menu (Tab past its last link) closes it.
  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onClose();
  };
  return (
    <div className={`dd ${className}${open ? " open" : ""}`} onBlur={onBlur}>
      <button type="button" className="dd-btn" aria-expanded={open} aria-controls={id} aria-label={ariaLabel} onClick={onToggle}>
        {label}
        <Chevron />
      </button>
      <div className="dd-menu" id={id}>
        {children}
      </div>
    </div>
  );
}

/** The dark header of the redesigned pages: nav, Resources and language menus, mobile menu. */
export default function HomeHeader({
  locale,
  dict,
  labels,
  a11y,
  path = "/",
  medium,
}: {
  locale: Locale;
  dict: Pick<Dictionary, "nav" | "cta" | "common" | "langSwitcher">;
  /** Short button labels for the desktop bar (the mobile menu has room for the full ones). */
  labels: HomeContent["header"];
  a11y: HomeContent["a11y"];
  /** The page this header is on, without the locale prefix. */
  path?: string;
  medium?: Medium;
}) {
  const [menu, setMenu] = useState<Menu | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const href = (path: string) => localizePath(path, locale);

  // Clicks outside a dropdown close it; Escape closes everything.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.(".dd")) setMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        setMobileOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1180) setMobileOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // The open mobile menu stops the page behind it from scrolling.
  useEffect(() => {
    document.body.classList.toggle("mvh-menu-open", mobileOpen);
    return () => document.body.classList.remove("mvh-menu-open");
  }, [mobileOpen]);

  const toggle = (m: Menu) => setMenu((cur) => (cur === m ? null : m));
  const closeMobile = (e: ReactMouseEvent<HTMLElement>) => {
    if ((e.target as Element).closest("a")) setMobileOpen(false);
  };

  const langLinks = locales.map((l) => (
    <Link
      key={l}
      href={localizePath(path, l)}
      lang={localeMeta[l].hreflang}
      hrefLang={localeMeta[l].hreflang}
      aria-current={l === locale ? "true" : undefined}
    >
      {localeMeta[l].name}
    </Link>
  ));

  return (
    <header className="top">
      <div className="wrap top-in">
        <Link className="brand" href={href("/")}>
          <span className="logo" aria-hidden="true" />
          MultiVariants
        </Link>
        <nav className="top-nav" aria-label={a11y.mainNav}>
          {MAIN.map((l) => (
            <Link
              key={l.key}
              href={href(l.path)}
              aria-current={l.path === path ? "page" : undefined}
              className={l.key === HIGHLIGHT ? "top-hl" : undefined}
            >
              {l.key === HIGHLIGHT && <span className="hl-dot" aria-hidden="true" />}
              {dict.nav[l.key]}
            </Link>
          ))}
          <Dropdown id="dd-res" open={menu === "res"} onToggle={() => toggle("res")} onClose={() => setMenu(null)} label={dict.nav.resources}>
            {RESOURCES.map((l) => (
              <Link key={l.key} href={href(l.path)}>
                {dict.nav[l.key]}
              </Link>
            ))}
          </Dropdown>
        </nav>
        <div className="top-act">
          <Dropdown
            id="dd-lang"
            className="dd--lang"
            open={menu === "lang"}
            onToggle={() => toggle("lang")}
            onClose={() => setMenu(null)}
            ariaLabel={`${dict.langSwitcher.label}: ${localeMeta[locale].name}`}
            label={locale.toUpperCase()}
          >
            {langLinks}
          </Dropdown>
          <a className="btn btn--sm btn--ghost top-demo" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" data-demo="" data-cta="nav-demo">
            {labels.demo}
          </a>
          <a className="btn btn--sm" href={appStoreUrl("nav", medium)} target="_blank" rel="noopener noreferrer" data-cta="nav-install">
            {labels.install}
            <span className="vh">{a11y.newTabAppStore}</span>
          </a>
          <button
            type="button"
            className="burger"
            aria-expanded={mobileOpen}
            aria-controls="mnav"
            aria-label={mobileOpen ? dict.common.closeMenu : dict.common.openMenu}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span />
          </button>
        </div>
      </div>
      <nav className="mnav" id="mnav" aria-label={a11y.mobileNav} hidden={!mobileOpen} onClick={closeMobile}>
        <div className="wrap">
          {MAIN.map((l) => (
            <Link
              key={l.key}
              href={href(l.path)}
              aria-current={l.path === path ? "page" : undefined}
              className={l.key === HIGHLIGHT ? "top-hl" : undefined}
            >
              {l.key === HIGHLIGHT && <span className="hl-dot" aria-hidden="true" />}
              {dict.nav[l.key]}
            </Link>
          ))}
          <p className="mnav-h">{dict.nav.resources}</p>
          {RESOURCES.map((l) => (
            <Link key={l.key} href={href(l.path)}>
              {dict.nav[l.key]}
            </Link>
          ))}
          <p className="mnav-lang">{langLinks}</p>
          <div className="mnav-act">
            <a className="btn btn--ghost" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" data-demo="">
              {dict.cta.bookDemo}
            </a>
            <a className="btn" href={appStoreUrl("mobile-menu", medium)} target="_blank" rel="noopener noreferrer" data-cta="mobile-menu-install">
              {dict.cta.getAppShopify}
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
