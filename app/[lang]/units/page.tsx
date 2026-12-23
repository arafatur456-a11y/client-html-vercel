import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import UnitsBoard from "@/components/UnitsBoard";
import FloorPlans from "@/components/FloorPlans";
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
          <FloorPlans lang={lang} />
        </div>
      </section>
      <LeadBanner />
    </>
  );
}
