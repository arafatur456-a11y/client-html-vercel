"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLang } from "./LangContext";
import { Icon, SocialSvg } from "./Icons";
import ThemeToggle from "./ThemeToggle";
import NavContact from "./NavContact";
import { BRAND, IMG, INTEREST_PATH, SITE, tx } from "@/lib/data";

export default function Navbar() {
  const { lang, t, href } = useLang();
  const pathname = usePathname() || `/${lang}`;
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const other = lang === "ar" ? "en" : "ar";
  // Same page in the other language: /ar/projects/model-a -> /en/projects/model-a
  const rest = pathname.replace(/^\/(ar|en)(?=\/|$)/, "");

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const links: [string, string][] = [
    ["/", t.nav.home],
    ["/about", t.nav.about],
    ["/projects", t.nav.projects],
    ["/blog", t.nav.blog],
    ["/contact", t.nav.contact],
  ];
  /**
   * Next.js does not navigate (or scroll) when a link points at the URL already open,
   * so a click on the current page's own item scrolls back to the top by hand.
   */
  const go = (target: string) => () => {
    setOpen(false);
    if (target === pathname && !window.location.search && !window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };
  const isActive = (p: string) => (p === "/" ? rest === "" : rest === p || rest.startsWith(p + "/"));

  return (
    <header className={"nav" + (solid || open ? " is-solid" : "")}>
      <div className="wrap nav-in">
        <Link className="nav-brand" href={href("/")} aria-label={tx(BRAND.name, lang)} onClick={go(href("/"))}>
          <img src={IMG.symbol} alt="" width={64} height={36} />
          <img className="nav-word" src={IMG.wordmark} alt={tx(BRAND.name, lang)} width={171} height={22} />
        </Link>
        <nav className={"nav-links" + (open ? " is-open" : "")} aria-label={t.menu}>
          {links.map(([p, label]) => (
            <Link key={p} href={href(p)} aria-current={isActive(p) ? "page" : undefined} onClick={go(href(p))}>
              {label}
            </Link>
          ))}
          {/* Small screens hide the header button, so the menu carries it. */}
          <Link className="btn btn-brass nav-menu-cta" href={href(INTEREST_PATH)} onClick={go(href(INTEREST_PATH))}>
            <Icon name="calendar" size={16} />
            {t.bookCta}
          </Link>
        </nav>
        <div className="nav-tools">
          <NavContact onOpen={() => setOpen(false)} />
          {SITE.social.facebook && (
            <a className="nav-ic nav-fb" href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" aria-label={t.social.facebook}>
              <SocialSvg name="facebook" size={18} />
            </a>
          )}
          <ThemeToggle />
          <a
            className="nav-lang"
            href={`/${other}${rest}`}
            hrefLang={other}
            lang={other}
            aria-label={t.otherLabel}
            onClick={(e) => {
              // Full navigation so <html lang/dir> switch too; keep the query string and #section.
              e.currentTarget.href = `/${other}${rest}${window.location.search}${window.location.hash}`;
            }}
          >
            {t.other}
          </a>
          <Link className="btn btn-brass btn-sm nav-cta" href={href(INTEREST_PATH)} onClick={go(href(INTEREST_PATH))}>
            <Icon name="calendar" size={16} />
            {t.bookCta}
          </Link>
          <button type="button" className="nav-ic nav-burger" aria-expanded={open} aria-label={open ? t.close : t.menu} onClick={() => setOpen(!open)}>
            <Icon name={open ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
