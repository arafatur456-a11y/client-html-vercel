import type { CSSProperties } from "react";
import MobileSlider from "./MobileSlider";
import { FEATURES, GUARANTEES, IMG, tx, type Lang } from "@/lib/data";
import { DICT } from "@/lib/i18n";

/** The Shatt story, all features and the guarantees table: shown on the projects page under the hero. */
export default function ProjectDetails({ lang }: { lang: Lang }) {
  const t = DICT[lang];
  const p = t.pages;
  return (
    <>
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
          <MobileSlider className="fgrid" label={p.features.title}>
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
          </MobileSlider>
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
    </>
  );
}
