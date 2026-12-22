"use client";

import Link from "next/link";
import { useLang } from "./LangContext";
import { Icon } from "./Icons";
import { money, range, tx, type Project, type ProjectStatus } from "@/lib/data";

export const STATUS_BADGE: Record<ProjectStatus, string> = { available: "badge-ok", development: "badge-warn", sold: "badge-muted" };

/** One project, in the card layout of the projects listing. */
export default function ProjectCard({ p }: { p: Project }) {
  const { t, lang, href } = useLang();
  const l = t.pages.list;
  const link = href(`/projects/${p.slug}`);
  return (
    <article className="prj">
      <Link href={link} className="prj-img" tabIndex={-1} aria-hidden="true">
        <span className="prj-photo" style={{ backgroundImage: `url(${p.img})` }} />
        <span className={"badge " + STATUS_BADGE[p.status]}>
          <i className="dot" /> {t.map.status[p.status]}
        </span>
        <span className="badge badge-sea prj-plan">{t.pages.offPlan}</span>
      </Link>
      <div className="prj-body">
        <div className="prj-title">
          <div>
            <h3><Link href={link}>{tx(p.name, lang)}</Link></h3>
            <small>
              <Icon name="pin" size={14} /> {tx(p.district, lang)}{lang === "ar" ? "، " : ", "}{tx(p.city, lang)}
            </small>
          </div>
          <Link href={link} className="arrow-btn" aria-label={`${l.details}: ${tx(p.name, lang)}`}>
            <Icon name="arrow" size={18} className="flip" />
          </Link>
        </div>
        <dl className="prj-meta">
          <div>
            <dt><Icon name="units" size={15} /> {l.units}</dt>
            <dd>{l.unitsN(p.units)} · {l.availableN(p.available)}</dd>
          </div>
          <div>
            <dt><Icon name="area" size={15} /> {l.area}</dt>
            <dd>{range(p.areaMin, p.areaMax, lang)} {lang === "ar" ? "م²" : "m²"}</dd>
          </div>
          <div className="prj-wide">
            <dt><Icon name="bed" size={15} /> {l.rooms}</dt>
            <dd>{l.roomsVal}</dd>
          </div>
        </dl>
        <div className="prj-foot">
          <span>
            {l.from} <b>{money(p.priceFrom, lang)}</b>
          </span>
          <div className="prj-actions">
            <Link className="btn btn-line btn-sm" href={href(`/projects/${p.slug}?view=units#list`)}>
              {l.unitsBtn}
            </Link>
            <Link className="btn btn-brass btn-sm" href={link}>
              {l.details}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
