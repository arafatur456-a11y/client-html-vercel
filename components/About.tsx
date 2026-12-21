"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useLang } from "./LangContext";
import { Icon } from "./Icons";
import { FEATURE_GROUPS, IMG, tx } from "@/lib/data";

export default function About({ more = "/about", moreLabel }: { more?: string; moreLabel?: string }) {
  const { t, lang, href } = useLang();
  return (
    <section className="sec" id="about">
      <div className="wrap about">
        <div className="collage">
          {/* The client's renders have transparent wavy edges, so they are shown zoomed in as backgrounds. */}
          <div className="col-main" role="img" aria-label={t.hero.slides[0]} style={{ backgroundImage: `url(${IMG.front})` }} />
          <div className="col-sub" role="img" aria-label={t.hero.slides[1]} style={{ backgroundImage: `url(${IMG.angle})` }} />
          <div className="col-badge">
            <b>{t.about.badgeN}</b>
            <span>{t.about.badgeL}</span>
          </div>
          <img className="col-logo" src={IMG.shattLogo} alt="" width={322} height={180} loading="lazy" />
        </div>
        <div className="about-txt">
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h2>
            {t.about.title1} <em>{t.about.title2}</em>
          </h2>
          <p>{t.about.p}</p>
          <div className="vgrid">
            {FEATURE_GROUPS.map((g) => (
              <div className="vcard" key={g.title.en}>
                <span className="mask-ic" aria-hidden="true" style={{ "--m": `url(${g.icon})` } as CSSProperties} />
                <b>{tx(g.title, lang)}</b>
                <small>{tx(g.items, lang)}</small>
              </div>
            ))}
          </div>
          <Link className="btn btn-dark" href={href(more)}>
            {moreLabel ?? t.about.more}
            <Icon name="arrow" size={18} className="flip" />
          </Link>
        </div>
      </div>
    </section>
  );
}
