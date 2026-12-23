"use client";

import Link from "next/link";
import { useLang } from "./LangContext";
import { Icon } from "./Icons";
import { KIND_LABEL, SHATT, availableOf, layoutHref, layoutStatus, money, sqm, tx, unitsOf, type Model } from "@/lib/data";

export default function ModelCard({ m }: { m: Model }) {
  const { t, lang, href } = useLang();
  const st = layoutStatus(m.key);
  const avail = availableOf(m.key);
  const link = href(layoutHref(m));
  const badge = st === "available" ? t.projects.availableN(avail) : st === "pending" || st === "reserved" ? t.pages.status[st] : t.projects.soldOut;
  return (
    <article className="pcard">
      <Link href={link} className="pcard-img" tabIndex={-1} aria-hidden="true">
        <img src={m.plan} alt="" width={m.planW} height={m.planH} loading="lazy" />
        <span className={"badge " + (st === "available" ? "badge-ok" : st === "pending" || st === "reserved" ? "badge-warn" : "badge-muted")}>
          <i className="dot" /> {badge}
        </span>
        <span className="badge badge-sea pcard-plan">{t.pages.offPlan}</span>
        <span className="pcard-key">{m.key}</span>
      </Link>
      <div className="pcard-body">
        <div className="pcard-title">
          <div>
            <h3><Link href={link}>{tx(m.name, lang)}</Link></h3>
            <small>
              <Icon name="pin" size={13} /> {tx(SHATT.name, lang)} · {tx(SHATT.district, lang)} · {t.pages.list.unitsN(unitsOf(m.key))}
            </small>
          </div>
          <Link href={link} className="arrow-btn" aria-label={`${t.projects.details}: ${tx(m.name, lang)}`}>
            <Icon name="arrow" size={18} className="flip" />
          </Link>
        </div>
        <dl className="pspecs">
          <div><dt>{t.projects.area}</dt><dd>{sqm(m.area, lang)}</dd></div>
          <div><dt>{t.projects.rooms}</dt><dd>{tx(KIND_LABEL[m.kind], lang)}</dd></div>
          <div><dt>{t.projects.price}</dt><dd>{money(m.price, lang)}</dd></div>
        </dl>
      </div>
    </article>
  );
}
