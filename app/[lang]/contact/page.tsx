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
          <div className="hq-txt">
            <span className="eyebrow">{c.hq}</span>
            <h2>{c.hqTitle}</h2>
            <ul>
              <li><Icon name="pin" size={18} /> <a href={SITE.office.mapUrl} target="_blank" rel="noopener noreferrer">{tx(SITE.office.address, lang)}</a></li>
              <li><Icon name="phone" size={18} /> <a href={"tel:+" + SITE.phone}><bdi dir="ltr">{fmtPhone(SITE.phone)}</bdi></a></li>
              <li><WhatsAppSvg size={18} /> <a href={waUrl(t.waHello)} target="_blank" rel="noopener noreferrer"><bdi dir="ltr">{fmtPhone(SITE.whatsapp)}</bdi></a></li>
              {SITE.email && <li><Icon name="mail" size={18} /> <a href={"mailto:" + SITE.email}>{SITE.email}</a></li>}
            </ul>
            <a className="btn btn-dark" href={SITE.office.mapUrl} target="_blank" rel="noopener noreferrer">
              {t.footer.directions} <Icon name="arrow" size={18} className="flip" />
            </a>
          </div>
          <div className="hq-txt hq-site">
            <a className="hq-map" href={SITE.site.mapUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.pages.project.directions}: ${c.siteTitle}`}>
              <img src={IMG.map} alt={c.siteTitle} width={1000} height={562} loading="lazy" />
            </a>
            <span className="eyebrow">{c.site}</span>
            <h2>{c.siteTitle}</h2>
            <ul>
              <li><Icon name="pin" size={18} /> <a href={SITE.site.mapUrl} target="_blank" rel="noopener noreferrer">{tx(SITE.site.address, lang)}</a></li>
            </ul>
            <a className="btn btn-line" href={SITE.site.mapUrl} target="_blank" rel="noopener noreferrer">
              {t.pages.project.directions} <Icon name="arrow" size={18} className="flip" />
            </a>
          </div>
        </div>
      </section>
      <Faq />
    </>
  );
}
