"use client";

import { useEffect, useState } from "react";
import { useHome } from "./HomeContext";
import { Icon, WhatsAppSvg } from "./Icons";
import { BRAND, IMG, SITE, tx, waUrl } from "@/lib/data";

export default function Navbar() {
  const { lang, t } = useHome();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const other = lang === "ar" ? "en" : "ar";

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const links: [string, string][] = [
    ["#top", t.nav.home],
    ["#about", t.nav.about],
    ["#projects", t.nav.projects],
    ["#units", t.nav.units],
    ["#articles", t.nav.blog],
    ["#contact", t.nav.contact],
  ];

  return (
    <header className={"nav" + (solid || open ? " is-solid" : "")}>
      <div className="wrap nav-in">
        <a className="nav-brand" href="#top" aria-label={tx(BRAND.name, lang)}>
          <img src={IMG.symbol} alt="" width={64} height={36} />
          <img className="nav-word" src={IMG.wordmark} alt={tx(BRAND.name, lang)} width={171} height={22} />
        </a>
        <nav className={"nav-links" + (open ? " is-open" : "")} aria-label={t.menu}>
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-tools">
          <a className="nav-ic" href={"tel:+" + SITE.phone} aria-label={t.call}>
            <Icon name="phone" size={18} />
          </a>
          <a className="nav-ic" href={waUrl(t.waHello)} target="_blank" rel="noopener" aria-label={t.whatsapp}>
            <WhatsAppSvg size={18} />
          </a>
          <a
            className="nav-lang"
            href={"/" + other}
            hrefLang={other}
            lang={other}
            aria-label={t.otherLabel}
            onClick={(e) => {
              // Keep the reader's place: carry the current #section over to the other language.
              e.currentTarget.href = "/" + other + window.location.hash;
            }}
          >
            {t.other}
          </a>
          <a className="btn btn-brass btn-sm nav-cta" href="#contact">
            <Icon name="calendar" size={16} />
            {t.bookCta}
          </a>
          <button type="button" className="nav-ic nav-burger" aria-expanded={open} aria-label={open ? t.close : t.menu} onClick={() => setOpen(!open)}>
            <Icon name={open ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
