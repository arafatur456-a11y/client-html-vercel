import ProjectsHero from "@/components/ProjectsHero";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import LeadBanner from "@/components/LeadBanner";
import { IMG, MAX_AREA, MIN_AREA, MIN_PRICE, MODELS, TOTAL_UNITS, countBy, money } from "@/lib/data";
import { langOf, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps) {
  const { lang, t } = await langOf(params);
  return pageMeta(lang, "/projects", t.pages.projects.title, t.pages.projects.lead, IMG.angle);
}

export default async function ProjectsPage({ params }: PageProps) {
  const { lang, t } = await langOf(params);
  const p = t.pages;
  const summary: [string | number, string][] = [
    [TOTAL_UNITS, p.summary.units],
    [countBy("available"), p.summary.available],
    [MODELS.length, p.summary.layouts],
    [`${MIN_AREA}–${MAX_AREA}`, p.summary.area],
    [money(MIN_PRICE, lang), p.summary.from],
  ];
  return (
    <>
      <ProjectsHero />
      <section className="summary" aria-label={p.projects.title}>
        <div className="wrap">
          <dl className="sumgrid">
            {summary.map(([v, l]) => (
              <div key={l}>
                <dd dir={typeof v === "string" && /^\d+–\d+$/.test(v) ? "ltr" : undefined}>{v}</dd>
                <dt>{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="sec sec-top">
        <div className="wrap">
          <div className="head">
            <span className="eyebrow">{t.projects.eyebrow}</span>
            <h2>{p.projects.title}</h2>
            <p>{p.projects.lead}</p>
          </div>
          <ProjectsExplorer />
        </div>
      </section>
      <LeadBanner />
    </>
  );
}
