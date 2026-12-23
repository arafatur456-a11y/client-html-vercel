import ProjectsHero from "@/components/ProjectsHero";
import ProjectsList from "@/components/ProjectsList";
import LeadBanner from "@/components/LeadBanner";
import ProjectDetails from "@/components/ProjectDetails";
import About from "@/components/About";
import { IMG } from "@/lib/data";
import { langOf, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps) {
  const { lang, t } = await langOf(params);
  return pageMeta(lang, "/projects", t.pages.projects.title, t.pages.projects.lead, IMG.angle);
}

export default async function ProjectsPage({ params }: PageProps) {
  const { lang, t } = await langOf(params);
  const p = t.pages;
  return (
    <>
      <ProjectsHero />
      <About />
      <ProjectDetails lang={lang} />
      <section className="sec">
        <div className="wrap">
          <div className="head">
            <span className="eyebrow">{t.map.projects}</span>
            <h2>{p.projects.title}</h2>
            <p>{p.projects.lead}</p>
          </div>
          <ProjectsList />
        </div>
      </section>
      <LeadBanner />
    </>
  );
}
