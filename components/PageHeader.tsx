import Link from "next/link";
import type { Lang } from "@/lib/data";
import { DICT } from "@/lib/i18n";

/** Dark page header with background photo and breadcrumb, used by every inner page. */
export default function PageHeader({
  lang,
  title,
  lead,
  crumbs = [],
  image,
}: {
  lang: Lang;
  title: string;
  lead?: string;
  crumbs?: [href: string | null, label: string][];
  image: string;
}) {
  const t = DICT[lang];
  return (
    <section className="phead">
      <div className="phead-bg" data-parallax="0.35" aria-hidden="true" style={{ backgroundImage: `url(${image})` }} />
      <div className="wrap phead-in">
        <nav className="crumbs" aria-label={t.crumbs.label}>
          <ol>
            <li><Link href={`/${lang}`}>{t.crumbs.home}</Link></li>
            {crumbs.map(([href, label]) => (
              <li key={label}>{href ? <Link href={`/${lang}${href}`}>{label}</Link> : <span aria-current="page">{label}</span>}</li>
            ))}
          </ol>
        </nav>
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
      </div>
    </section>
  );
}
