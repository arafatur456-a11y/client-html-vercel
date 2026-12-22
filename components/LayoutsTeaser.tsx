"use client";

import Link from "next/link";
import { useLang } from "./LangContext";
import { Icon } from "./Icons";
import ModelCard from "./ModelCard";
import { MODELS, SHATT } from "@/lib/data";

/** Home-page preview of the layouts: one per type plus a roof, linking to the full projects page. */
const PICK = ["A", "C", "E", "G", "R1", "R4"];

export default function LayoutsTeaser() {
  const { t, href } = useLang();
  return (
    <section className="sec sec-alt" id="projects">
      <div className="wrap">
        <div className="head head-row">
          <div>
            <span className="eyebrow">{t.projects.eyebrow}</span>
            <h2>{t.projects.title}</h2>
            <p>{t.projects.lead}</p>
          </div>
          <Link className="link" href={href(`/projects/${SHATT.slug}#list`)}>
            {t.projects.viewAll} <Icon name="arrow" size={16} className="flip" />
          </Link>
        </div>
        <div className="pgrid">
          {MODELS.filter((m) => PICK.includes(m.key)).map((m) => <ModelCard key={m.key} m={m} />)}
        </div>
        <div className="center-cta">
          <Link className="btn btn-dark" href={href(`/projects/${SHATT.slug}#list`)}>
            {t.projects.viewAll} <Icon name="arrow" size={18} className="flip" />
          </Link>
        </div>
      </div>
    </section>
  );
}
