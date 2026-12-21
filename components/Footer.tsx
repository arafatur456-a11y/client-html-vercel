"use client";

import Link from "next/link";
import { useLang } from "./LangContext";
import { Icon, SocialSvg, WhatsAppSvg } from "./Icons";
import { BRAND, IMG, SITE, fmtPhone, tx, waUrl, type SocialKey } from "@/lib/data";

const SOCIAL: SocialKey[] = ["x", "instagram", "snapchat", "tiktok"];
const SOCIAL_LABEL: Record<SocialKey, string> = { x: "X", instagram: "Instagram", snapchat: "Snapchat", tiktok: "TikTok" };

export default function Footer() {
  const { t, lang, href } = useLang();
  const quick: [string, string][] = [
    [href("/about"), t.nav.about],
    [href("/projects"), t.nav.projects],
    [href("/units"), t.nav.units],
    [href("/blog"), t.nav.blog],
    [href("/contact"), t.nav.contact],
  ];
  const services: [string, string, boolean][] = [
    [href("/contact?tab=0") + "#book", t.footer.serviceLinks[0], false],
    [href("/contact?tab=1") + "#book", t.footer.serviceLinks[1], false],
    [href("/") + "#faq", t.footer.serviceLinks[2], false],
    [SITE.tourUrl || href("/contact"), t.footer.serviceLinks[3], !!SITE.tourUrl],
  ];
  const wa = waUrl(t.waHello);

  return (
    <>
      <footer className="foot">
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-brand">
              <img src={IMG.logo} alt={tx(BRAND.name, lang)} width={168} height={80} loading="lazy" />
              <p>{tx(BRAND.about, lang)}</p>
              <div className="socials">
                {SOCIAL.map((k) =>
                  SITE.social[k] ? (
                    <a key={k} className="soc" href={SITE.social[k]} target="_blank" rel="noopener" aria-label={SOCIAL_LABEL[k]}>
                      <SocialSvg name={k} />
                    </a>
                  ) : (
                    <span key={k} className="soc is-off" aria-label={`${SOCIAL_LABEL[k]} — ${t.footer.soon}`} title={t.footer.soon} role="img">
                      <SocialSvg name={k} />
                    </span>
                  ),
                )}
                <a className="soc" href={wa} target="_blank" rel="noopener" aria-label={t.whatsapp}>
                  <WhatsAppSvg size={18} />
                </a>
              </div>
            </div>
            <nav aria-label={t.footer.quick}>
              <h3>{t.footer.quick}</h3>
              <ul>{quick.map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul>
            </nav>
            <nav aria-label={t.footer.services}>
              <h3>{t.footer.services}</h3>
              <ul>
                {services.map(([h, l, ext]) => (
                  <li key={l}>{ext ? <a href={h} target="_blank" rel="noopener">{l}</a> : <Link href={h}>{l}</Link>}</li>
                ))}
              </ul>
            </nav>
            <div>
              <h3>{t.footer.contact}</h3>
              <ul>
                <li>{tx(SITE.address, lang)}</li>
                <li><a href={"tel:+" + SITE.phone} dir="ltr">{fmtPhone(SITE.phone)}</a></li>
                <li><a href={wa} target="_blank" rel="noopener" dir="ltr">{fmtPhone(SITE.whatsapp)}</a></li>
                {SITE.email && <li><a href={"mailto:" + SITE.email}>{SITE.email}</a></li>}
                <li><a className="link link-light" href={SITE.mapUrl} target="_blank" rel="noopener">{t.footer.directions} <Icon name="arrow" size={14} className="flip" /></a></li>
              </ul>
            </div>
          </div>
          <p className="foot-note">{t.footer.disclaimer}</p>
        </div>
        <div className="watermark" aria-hidden="true">{BRAND.watermark}</div>
        <div className="wrap foot-bar">
          <span>© 2026 {tx(BRAND.name, lang)}. {t.footer.rights}</span>
          <span>{t.footer.fal}: {SITE.fal} · {t.footer.wafi}: {SITE.wafi}</span>
        </div>
      </footer>
      <a className="wa-float" href={wa} target="_blank" rel="noopener" aria-label={t.waFloat}>
        <WhatsAppSvg size={28} />
      </a>
    </>
  );
}
