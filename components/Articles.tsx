"use client";

import { useHome } from "./HomeContext";
import { Icon } from "./Icons";
import { ARTICLES, tx } from "@/lib/data";

export default function Articles() {
  const { t, lang } = useHome();
  return (
    <section className="sec" id="articles">
      <div className="wrap">
        <div className="head head-row">
          <div>
            <span className="eyebrow">{t.articles.eyebrow}</span>
            <h2>{t.articles.title}</h2>
            <p>{t.articles.lead}</p>
          </div>
        </div>
        <div className="agrid">
          {ARTICLES.map((a) => (
            <article className="acard" key={a.title.en}>
              <a href={a.href} className="acard-img" tabIndex={-1} aria-hidden="true">
                <img src={a.img} alt="" loading="lazy" />
                <span className="badge badge-light">{tx(a.tag, lang)}</span>
              </a>
              <div className="acard-body">
                <div className="meta">
                  <span><Icon name="calendar" size={14} /> {tx(a.date, lang)}</span>
                  <span><Icon name="clock" size={14} /> {tx(a.read, lang)}</span>
                </div>
                <h3><a href={a.href}>{tx(a.title, lang)}</a></h3>
                <p>{tx(a.excerpt, lang)}</p>
                <a className="link" href={a.href}>{t.articles.read} <Icon name="arrow" size={16} className="flip" /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
