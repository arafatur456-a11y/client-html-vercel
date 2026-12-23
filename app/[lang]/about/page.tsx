import PageHeader from "@/components/PageHeader";
import BrandLockup from "@/components/BrandLockup";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Process from "@/components/Process";
import LeadBanner from "@/components/LeadBanner";
import { BRAND, IMG, tx } from "@/lib/data";
import { langOf, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps) {
  const { lang, t } = await langOf(params);
  return pageMeta(lang, "/about", t.pages.about.title, t.pages.about.lead, IMG.front);
}

export default async function AboutPage({ params }: PageProps) {
  const { lang, t } = await langOf(params);
  const p = t.pages;
  return (
    <>
      <PageHeader lang={lang} title={p.about.title} lead={p.about.lead} crumbs={[[null, t.nav.about]]} image={IMG.front} />

      <section className="sec">
        <div className="wrap split">
          <div className="split-txt">
            <span className="eyebrow">{tx(BRAND.name, lang)}</span>
            <h2>{p.aboutStory.title}</h2>
            <p className="ink">{p.aboutStory.p1}</p>
            <p>{p.aboutStory.p2}</p>
          </div>
          <div className="split-art split-brand">
            <BrandLockup lang={lang} />
          </div>
        </div>
      </section>

      <About alt />
      <Stats />
      <Process />
      <LeadBanner />
    </>
  );
}
