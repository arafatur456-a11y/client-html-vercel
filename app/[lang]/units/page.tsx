import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import UnitsBoard from "@/components/UnitsBoard";
import LeadBanner from "@/components/LeadBanner";
import { Icon } from "@/components/Icons";
import { IMG, SHATT, tx } from "@/lib/data";
import { langOf, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps) {
  const { lang, t } = await langOf(params);
  return pageMeta(lang, "/units", t.pages.units.title, t.pages.units.lead, IMG.floor);
}

export default async function UnitsPage({ params }: PageProps) {
  const { lang, t } = await langOf(params);
  return (
    <>
      <PageHeader lang={lang} title={t.pages.units.title} lead={t.pages.units.lead} crumbs={[["/projects", t.nav.projects], [`/projects/${SHATT.slug}`, tx(SHATT.name, lang)], [null, t.nav.units]]} image={IMG.kitchen} />
      <section className="sec">
        <div className="wrap">
          <div className="head head-row">
            <div>
              <span className="eyebrow">{t.projects.board}</span>
              <h2>{t.pages.units.title}</h2>
            </div>
            <Link className="link" href={`/${lang}/projects/${SHATT.slug}#list`}>
              {t.projects.viewAll} <Icon name="arrow" size={16} className="flip" />
            </Link>
          </div>
          <UnitsBoard />
          <div className="plans2">
            <figure>
              <img src={IMG.floor} alt={lang === "ar" ? "مخطط الدور المتكرر" : "Typical floor plan"} width={900} height={892} loading="lazy" />
              <figcaption>{lang === "ar" ? "الدور المتكرر: النماذج A–G" : "Typical floor: models A–G"}</figcaption>
            </figure>
            <figure>
              <img src={IMG.roofs} alt={lang === "ar" ? "مخطط الملحق والروفات" : "Annex and roof homes plan"} width={1000} height={983} loading="lazy" />
              <figcaption>{lang === "ar" ? "الملحق: روف 1–4" : "Annex: Roof 1–4"}</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <LeadBanner />
    </>
  );
}
