import { Icon } from "./Icons";
import { SITE, fmtPhone, tx, type Lang } from "@/lib/data";
import { LAST_UPDATED, type Block, type Doc } from "@/lib/legal";
import { DICT } from "@/lib/i18n";

/** Renders a legal document (terms or privacy): table of contents, numbered sections and the company's contact card. */
export default function LegalDoc({ doc, lang }: { doc: Doc; lang: Lang }) {
  const t = DICT[lang];
  const l = t.legal;
  const block = (b: Block, k: number) => {
    if ("p" in b) return <p key={k}>{tx(b.p, lang)}</p>;
    if ("list" in b)
      return (
        <div key={k} className="legal-list">
          {b.title && <p className="legal-list-t">{tx(b.title, lang)}</p>}
          <ul>{b.list.map((x) => <li key={x.en} dir="auto">{tx(x, lang)}</li>)}</ul>
        </div>
      );
    return (
      <div key={k} className="legal-table">
        <table>
          <thead>
            <tr>{b.table.head.map((h) => <th key={h.en} scope="col" dir="auto">{tx(h, lang)}</th>)}</tr>
          </thead>
          <tbody>
            {b.table.rows.map((r) => (
              <tr key={r[1].en}>{r.map((c, j) => <td key={j} dir="auto">{tx(c, lang)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <section className="sec sec-top">
      <div className="wrap legal">
        <aside className="legal-side">
          <nav className="legal-toc" aria-label={l.toc}>
            <b>{l.toc}</b>
            <ol>
              {doc.parts.map((p) => (
                <li key={p.id}>
                  <a href={"#" + p.id}>{tx(p.title, lang)}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="legal-card">
            <b>{tx(t.legal.company, lang)}</b>
            <p>
              <Icon name="pin" size={16} /> <a href={SITE.office.mapUrl} target="_blank" rel="noopener noreferrer">{tx(SITE.office.address, lang)}</a>
            </p>
            {[SITE.phone, SITE.whatsapp].map((n) => (
              <p key={n}>
                <Icon name="phone" size={16} /> <a href={"tel:+" + n}><bdi dir="ltr">{fmtPhone(n)}</bdi></a>
              </p>
            ))}
            {SITE.email && (
              <p>
                <Icon name="mail" size={16} /> <a href={"mailto:" + SITE.email}>{SITE.email}</a>
              </p>
            )}
          </div>
        </aside>
        <article className="legal-doc">
          <p className="legal-updated">
            {l.updated}: {tx(LAST_UPDATED, lang)}
          </p>
          {doc.parts.map((p) => (
            <div key={p.id} id={p.id} className="legal-part">
              <h2>{tx(p.title, lang)}</h2>
              {p.intro && <p className="legal-intro">{tx(p.intro, lang)}</p>}
              {p.sections.map((s, i) => (
                <section key={s.h.en} className="legal-sec" aria-labelledby={`${p.id}-${i + 1}`}>
                  <h3 id={`${p.id}-${i + 1}`}>
                    <span className="legal-n">{i + 1}.</span> {tx(s.h, lang)}
                  </h3>
                  {s.body.map(block)}
                </section>
              ))}
            </div>
          ))}
        </article>
      </div>
    </section>
  );
}
