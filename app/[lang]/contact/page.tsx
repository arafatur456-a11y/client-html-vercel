import PageHeader from "@/components/PageHeader";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import { Icon, WhatsAppSvg } from "@/components/Icons";
import { IMG, SITE, fmtPhone, tx, waUrl } from "@/lib/data";
import { langOf, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps) {
  const { lang, t } = await langOf(params);
  return pageMeta(lang, "/contact", t.pages.contact.title, t.pages.contact.lead, IMG.angle);
}

export default async function ContactPage({ params }: PageProps) {
  const { lang, t } = await langOf(params);
  const c = t.pages.contact;
  return (
    <>
      <PageHeader lang={lang} title={c.title} lead={c.lead} crumbs={[[null, t.nav.contact]]} image={IMG.angle} />
      <Contact id="book" />
      <section className="sec sec-alt sec-tight">
        <div className="wrap hq">
          <a className="hq-map" href={SITE.mapUrl} target="_blank" rel="noopener" aria-label={t.footer.directions}>
            <img src={IMG.map} alt={c.hqTitle} width={1000} height={562} loading="lazy" />
          </a>
          <div className="hq-txt">
            <span className="eyebrow">{c.hq}</span>
            <h2>{c.hqTitle}</h2>
            <ul>
              <li><Icon name="pin" size={18} /> {tx(SITE.address, lang)}</li>
              <li><Icon name="phone" size={18} /> <a href={"tel:+" + SITE.phone} dir="ltr">{fmtPhone(SITE.phone)}</a></li>
              <li><WhatsAppSvg size={18} /> <a href={waUrl(t.waHello)} target="_blank" rel="noopener" dir="ltr">{fmtPhone(SITE.whatsapp)}</a></li>
              {SITE.email && <li><Icon name="mail" size={18} /> <a href={"mailto:" + SITE.email}>{SITE.email}</a></li>}
            </ul>
            <a className="btn btn-dark" href={SITE.mapUrl} target="_blank" rel="noopener">
              {t.footer.directions} <Icon name="arrow" size={18} className="flip" />
            </a>
          </div>
        </div>
      </section>
      <Faq />
    </>
  );
}
