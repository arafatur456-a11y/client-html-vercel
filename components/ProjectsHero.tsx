"use client";

import Link from "next/link";
import { useLang } from "./LangContext";
import { Icon } from "./Icons";
import { IMG, SHATT, money, range, tx } from "@/lib/data";

/**
 * Projects page hero: the hero from the client's original page (logo, headline, CTAs, facts strip)
 * plus a project card with status, location, key figures and an overview.
 */
export default function ProjectsHero() {
  const { t, lang, href } = useLang();
  const h = t.homeHero;
  const p = SHATT;
  const facts = [p.units, p.available, 4, 7];
  const specs: [string, string][] = [
    [h.specs[0], String(p.units)],
    [h.specs[1], String(p.available)],
    [h.specs[2], String(p.layouts)],
    [h.specs[3], `${range(p.areaMin, p.areaMax, lang)} ${lang === "ar" ? "م²" : "m²"}`],
    [h.specs[4], money(p.priceFrom, lang)],
    [h.specs[5], h.floors],
  ];
  return (
    <section className="hh">
      <div className="hh-pat" data-parallax="0.25" aria-hidden="true" />
      <div className="wrap hh-in">
        <div className="hh-copy">
          <nav className="crumbs" aria-label={t.crumbs.label}>
            <ol>
              <li><Link href={href("/")}>{t.crumbs.home}</Link></li>
              <li><span aria-current="page">{t.nav.projects}</span></li>
            </ol>
          </nav>
          <img className="hh-logo" src={IMG.shattLogo} alt={h.logoAlt} width={322} height={180} fetchPriority="high" />
          <div className="hh-eyebrow">{h.eyebrow}</div>
          <h1>{h.title}</h1>
          <p className="hh-lead">{h.lead(p.units)}</p>
          <div className="hh-cta">
            <Link className="btn btn-brass" href={href(`/projects/${p.slug}`)}>
              {h.details}
              <Icon name="arrow" size={18} className="flip" />
            </Link>
            <Link className="btn btn-glass" href={href("/contact")}>
              <Icon name="calendar" size={18} />
              {h.book}
            </Link>
          </div>
        </div>

        <aside className="hh-card" aria-label={h.project}>
          <div className="hh-card-img" style={{ backgroundImage: `url(${p.img})` }} role="img" aria-label={tx(p.name, lang)}>
            <span className="badge badge-ok">
              <i className="dot" /> {h.status}
            </span>
          </div>
          <div className="hh-card-body">
            <h2>{h.project}</h2>
            <p className="hh-card-loc">
              <Icon name="pin" size={15} /> {tx(p.address, lang)}
            </p>
            <dl className="hh-specs">
              {specs.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="hh-card-txt">{h.overview}</p>
            <div className="hh-card-cta">
              <Link className="link link-light" href={href(`/projects/${p.slug}?view=units#list`)}>
                <Icon name="units" size={16} /> {h.units}
              </Link>
              <a className="link link-light" href={p.mapUrl} target="_blank" rel="noopener noreferrer">
                <Icon name="pin" size={16} /> {h.map}
              </a>
            </div>
          </div>
        </aside>

        <div className="hh-facts">
          {facts.map((n, k) => (
            <div className="hh-fact" key={h.facts[k]}>
              <b>{n}</b>
              <span>{h.facts[k]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
