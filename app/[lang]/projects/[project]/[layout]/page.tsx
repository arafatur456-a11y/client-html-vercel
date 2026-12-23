import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ModelCard from "@/components/ModelCard";
import UnitsBoard from "@/components/UnitsBoard";
import { Icon, WhatsAppSvg } from "@/components/Icons";
import { IMG, KIND_LABEL, LANGS, MODELS, SHATT, availableOf, layoutHref, layoutStatus, modelBySlug, modelSlug, money, roomIconUrl, sqm, tx, unitsOf, waUrl } from "@/lib/data";
import { langOf, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";

type P = PageProps<{ project: string; layout: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.flatMap((lang) => MODELS.map((m) => ({ lang, project: SHATT.slug, layout: modelSlug(m) })));
}

export async function generateMetadata({ params }: P) {
  const { lang, project, layout, t } = await langOf(params);
  const m = project === SHATT.slug ? modelBySlug(layout) : undefined;
  if (!m) return {};
  const desc = `${tx(m.name, lang)} · ${tx(KIND_LABEL[m.kind], lang)} · ${sqm(m.area, lang)} · ${t.projects.price} ${money(m.price, lang)}`;
  return pageMeta(lang, layoutHref(m), `${tx(m.name, lang)} · ${tx(SHATT.name, lang)}`, desc, m.plan);
}

export default async function ModelPage({ params }: P) {
  const { lang, project, layout, t } = await langOf(params);
  const m = project === SHATT.slug ? modelBySlug(layout) : undefined;
  if (!m) notFound();
  const projectHref = `/${lang}/projects/${SHATT.slug}`;
  const d = t.pages.detail;
  const st = layoutStatus(m.key);
  const avail = availableOf(m.key);
  const name = tx(m.name, lang);
  const others = MODELS.filter((o) => o.key !== m.key)
    .sort((a, b) => Number(b.kind === m.kind) - Number(a.kind === m.kind) || Math.abs(a.area - m.area) - Math.abs(b.area - m.area))
    .slice(0, 3);
  const specs: [string, string][] = [
    [t.projects.area, sqm(m.area, lang)],
    ...(m.built ? ([[t.projects.built, sqm(m.built, lang)]] as [string, string][]) : []),
    ...(m.terrace ? ([[t.projects.terrace, sqm(m.terrace, lang)]] as [string, string][]) : []),
    [t.projects.rooms, tx(KIND_LABEL[m.kind], lang)],
    [t.projects.facade, tx(m.facade, lang)],
    [d.floors, d.floorsVal(m.key)],
    [t.pages.summary.units, String(unitsOf(m.key))],
    [t.pages.summary.available, String(avail)],
  ];
  const badge = st === "available" ? t.projects.availableN(avail) : st === "pending" || st === "reserved" ? t.pages.status[st] : t.projects.soldOut;

  return (
    <>
      <PageHeader
        lang={lang}
        title={name}
        lead={`${tx(KIND_LABEL[m.kind], lang)} · ${sqm(m.area, lang)} · ${tx(m.facade, lang)}`}
        crumbs={[["/projects", t.nav.projects], [`/projects/${SHATT.slug}`, tx(SHATT.name, lang)], [null, name]]}
        image={IMG.angle}
      />

      <section className="sec">
        <div className="wrap detail">
          <figure className="detail-plan">
            <img src={m.plan} alt={`${t.projects.details}: ${name}`} width={m.planW} height={m.planH} fetchPriority="high" />
            <figcaption className="fine">{t.projects.planNote}</figcaption>
          </figure>

          <aside className="detail-card">
            <div className="detail-badges">
              <span className={"badge " + (st === "available" ? "badge-ok" : st === "pending" || st === "reserved" ? "badge-warn" : "badge-muted")}>
                <i className="dot" /> {badge}
              </span>
              <span className="badge badge-sea">{t.pages.offPlan}</span>
            </div>
            <h2>{name}</h2>
            <p className="detail-loc">
              <Icon name="pin" size={15} /> {tx(SHATT.name, lang)} · {tx(SHATT.address, lang)}
            </p>
            <div className="detail-price">
              <span>{t.projects.price}</span>
              <b>{money(m.price, lang)}</b>
            </div>
            <dl className="detail-specs">
              {specs.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <h3>{d.rooms}</h3>
            <ul className="detail-rooms">
              {m.rooms.map((r) => (
                <li key={r.en}>
                  <span className="room-ic" aria-hidden="true" style={{ "--m": `url(${roomIconUrl(r.icon)})` } as CSSProperties} />
                  <span>{tx(r, lang)}</span>
                </li>
              ))}
            </ul>
            <div className="detail-cta">
              {st === "available" ? (
                <Link className="btn btn-brass btn-block" href={`/${lang}/contact?model=${m.key}#book`}>
                  <Icon name="calendar" size={18} /> {d.book}
                </Link>
              ) : (
                <Link className="btn btn-dark btn-block" href={`/${lang}/contact?model=${m.key}&tab=1#book`}>
                  <Icon name="calendar" size={18} /> {d.sales}
                </Link>
              )}
              <a className="btn btn-wa btn-block" href={waUrl(d.askMsg(name))} target="_blank" rel="noopener noreferrer">
                <WhatsAppSvg size={18} /> {d.ask}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="sec sec-alt" id="units">
        <div className="wrap">
          <div className="head">
            <span className="eyebrow">{name}</span>
            <h2>{d.unitsTitle}</h2>
            <p>{d.unitsLead}</p>
          </div>
          <UnitsBoard model={m.key} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head">
            <span className="eyebrow">{t.pages.shatt.eyebrow}</span>
            <h2>{d.gallery}</h2>
          </div>
          <div className="gallery">
            {[IMG.front, IMG.angle, IMG.kitchen, IMG.living].map((src, k) => (
              <div key={src} className="gal-item" role="img" aria-label={t.hero.slides[k] ?? ""} style={{ backgroundImage: `url(${src})` }} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <div className="head head-row">
            <div>
              <span className="eyebrow">{t.projects.eyebrow}</span>
              <h2>{d.others}</h2>
            </div>
            <Link className="link" href={`${projectHref}#list`}>
              {d.back} <Icon name="arrow" size={16} className="flip" />
            </Link>
          </div>
          <div className="pgrid">
            {others.map((o) => (
              <ModelCard key={o.key} m={o} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
