"use client";

import Link from "next/link";
import { useLang } from "./LangContext";
import { Icon } from "./Icons";
import { IMG, TOTAL_UNITS, countBy } from "@/lib/data";

/** Home hero, carried over from the client's original HTML page (logo, eyebrow, headline, CTAs and facts strip). */
export default function HomeHero() {
  const { t, href } = useLang();
  const h = t.homeHero;
  const facts = [TOTAL_UNITS, countBy("available"), 4, 7];
  return (
    <section className="hh">
      <div className="hh-pat" data-parallax="0.25" aria-hidden="true" />
      <div className="wrap hh-in">
        <div className="hh-copy">
          <img className="hh-logo" src={IMG.shattLogo} alt={h.logoAlt} width={322} height={180} fetchPriority="high" />
          <div className="hh-eyebrow">{h.eyebrow}</div>
          <h1>{h.title}</h1>
          <p className="hh-lead">{h.lead(TOTAL_UNITS)}</p>
          <div className="hh-cta">
            <Link className="btn btn-brass" href={href("/contact")}>
              {h.book}
              <Icon name="arrow" size={18} className="flip" />
            </Link>
            <Link className="btn btn-glass" href={href("/units")}>
              {h.units}
            </Link>
          </div>
        </div>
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
