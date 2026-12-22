"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLang } from "./LangContext";
import { Icon, SocialSvg, WhatsAppSvg } from "./Icons";
import ThemeToggle from "./ThemeToggle";
import { BRAND, IMG, SITE, fmtPhone, tx, waUrl } from "@/lib/data";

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
    ["/units", t.nav.units],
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
        </nav>
        <div className="nav-tools">
          <a className="nav-ic" href={"tel:+" + SITE.phone} aria-label={`${t.call}: ${fmtPhone(SITE.phone)}`} title={fmtPhone(SITE.phone)}>
            <Icon name="phone" size={18} />
          </a>
          <a className="nav-ic" href={waUrl(t.waHello)} target="_blank" rel="noopener" aria-label={`${t.whatsapp}: ${fmtPhone(SITE.whatsapp)}`} title={fmtPhone(SITE.whatsapp)}>
            <WhatsAppSvg size={18} />
          </a>
          {SITE.social.facebook && (
            <a className="nav-ic nav-fb" href={SITE.social.facebook} target="_blank" rel="noopener" aria-label={t.social.facebook}>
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
          <Link className="btn btn-brass btn-sm nav-cta" href={href("/contact")} onClick={go(href("/contact"))}>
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
