import type { CSSProperties } from "react";
import PageHeader from "@/components/PageHeader";
import Stats from "@/components/Stats";
import Process from "@/components/Process";
import LeadBanner from "@/components/LeadBanner";
import { BRAND, FEATURES, GUARANTEES, IMG, tx } from "@/lib/data";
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
            <img src={IMG.logo} alt={tx(BRAND.name, lang)} width={419} height={200} loading="lazy" />
          </div>
        </div>
      </section>

      <section className="sec sec-alt" id="shatt">
        <div className="wrap split split-rev">
          <div className="split-txt">
            <span className="eyebrow">{p.shatt.eyebrow}</span>
            <h2>{p.shatt.title}</h2>
            <p className="ink">{p.shatt.p1}</p>
            <p>{p.shatt.p2}</p>
          </div>
          <div className="split-art split-photo" role="img" aria-label={t.hero.slides[0]} style={{ backgroundImage: `url(${IMG.front})` }} />
        </div>
      </section>

      <section className="sec" id="features">
        <div className="wrap">
          <div className="head">
            <span className="eyebrow">{p.features.eyebrow}</span>
            <h2>{p.features.title}</h2>
            <p>{p.features.lead}</p>
          </div>
          <div className="fgrid">
            {FEATURES.map((g) => (
              <div className="fgroup" key={g.title.en}>
                <h3>{tx(g.title, lang)}</h3>
                {g.items.map((it) => (
                  <div className="fitem" key={it.icon}>
                    <span className="mask-ic" aria-hidden="true" style={{ "--m": `url(${it.icon})` } as CSSProperties} />
                    <div>
                      <b>{tx(it.t, lang)}</b>
                      {it.s && <small>{tx(it.s, lang)}</small>}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec guar" id="guarantees">
        <div className="wrap">
          <div className="head">
            <span className="eyebrow eyebrow-light">{p.guarantees.eyebrow}</span>
            <h2>{p.guarantees.title}</h2>
            <p>{p.guarantees.lead}</p>
          </div>
          <ul className="ggrid">
            {GUARANTEES.map((g) => (
              <li key={g.item.en}>
                <b>{g.years}</b>
                <span>{p.guarantees.year(g.years)}</span>
                <p>{tx(g.item, lang)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Stats />
      <Process />
      <LeadBanner />
    </>
  );
}
