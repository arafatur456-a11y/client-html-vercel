import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import LeadBanner from "@/components/LeadBanner";
import ProjectDetails from "@/components/ProjectDetails";
import { Icon } from "@/components/Icons";
import { LANGS, POI, PROJECTS, money, projectBySlug, range, tx } from "@/lib/data";
import { langOf, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";

type P = PageProps<{ project: string }>;

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.flatMap((lang) => PROJECTS.map((p) => ({ lang, project: p.slug })));
}

export async function generateMetadata({ params }: P) {
  const { lang, project, t } = await langOf(params);
  const p = projectBySlug(project);
  if (!p) return {};
  return pageMeta(lang, `/projects/${p.slug}`, tx(p.name, lang), `${t.homeHero.overview} ${tx(p.address, lang)}`, p.img);
}

export default async function ProjectPage({ params }: P) {
  const { lang, project, t } = await langOf(params);
  const p = projectBySlug(project);
  if (!p) notFound();
  const s = t.pages.summary;
  const summary: [string | number, string][] = [
    [p.units, s.units],
    [p.available, s.available],
    [p.layouts, s.layouts],
    [range(p.areaMin, p.areaMax, lang), s.area],
    [money(p.priceFrom, lang), s.from],
  ];
  return (
    <>
      <PageHeader
        lang={lang}
        title={tx(p.name, lang)}
        lead={t.homeHero.overview}
        crumbs={[["/projects", t.nav.projects], [null, tx(p.name, lang)]]}
        image={p.img}
      />
      <section className="summary" aria-label={tx(p.name, lang)}>
        <div className="wrap">
          <dl className="sumgrid">
            {summary.map(([v, l]) => (
              <div key={l}>
                <dd>{v}</dd>
                <dt>{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>
      {/* Shatt's story, features and guarantees (the copy is Shatt's, so only on its page). */}
      {p.slug === "shatt" && <ProjectDetails lang={lang} />}
      <section className={p.slug === "shatt" ? "sec" : "sec sec-top"}>
        <div className="wrap">
          <div className="head">
            <span className="eyebrow">{t.projects.eyebrow}</span>
            <h2>{t.pages.layouts.title}</h2>
            <p>{t.pages.layouts.lead}</p>
          </div>
          <ProjectsExplorer />
        </div>
      </section>
      <section className="sec sec-alt" id="location">
        <div className="wrap ploc">
          <div>
            <span className="eyebrow">{t.pages.project.location}</span>
            <h2>{tx(p.address, lang)}</h2>
            <p className="ploc-lead">{t.map.lead}</p>
            <a className="btn btn-dark" href={p.mapUrl} target="_blank" rel="noopener">
              <Icon name="pin" size={18} /> {t.pages.project.directions}
            </a>
          </div>
          <div>
            <h3 className="ploc-h">{t.map.nearby}</h3>
            <ul className="ploc-list">
              {POI.map((x) => (
                <li key={x.name.en}>
                  <a href={x.url} target="_blank" rel="noopener">
                    <span className="ploc-name">{tx(x.name, lang)}</span>
                    <span className="ploc-time">{tx(x.time, lang)} {t.map.drive}</span>
                    <Icon name="arrow" size={16} className="flip" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <LeadBanner />
    </>
  );
}
