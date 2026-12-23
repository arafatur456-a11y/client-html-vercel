"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useLang } from "./LangContext";
import { Icon } from "./Icons";
import MobileSlider from "./MobileSlider";
import { ARTICLES, tx, type Article } from "@/lib/data";

/** `slider`: on small screens the cards become a swipeable slider (Home); elsewhere they stack. */
export default function Articles({ items = ARTICLES, heading = true, title, slider = false }: { items?: Article[]; heading?: boolean; title?: string; slider?: boolean }) {
  const { t, lang, href } = useLang();
  return (
    <section className="sec" id="articles">
      <div className="wrap">
        {heading && (
          <div className="head head-row">
            <div>
              <span className="eyebrow">{t.articles.eyebrow}</span>
              <h2>{title ?? t.articles.title}</h2>
              {!title && <p>{t.articles.lead}</p>}
            </div>
            {!title && (
              <Link className="link" href={href("/blog")}>
                {t.articles.all} <Icon name="arrow" size={16} className="flip" />
              </Link>
            )}
          </div>
        )}
        <Grid slider={slider} label={title ?? t.articles.title}>
          {items.map((a) => {
            const link = href("/blog/" + a.slug);
            return (
            <article className="acard" key={a.title.en}>
              <Link href={link} className="acard-img" tabIndex={-1} aria-hidden="true">
                <img src={a.img} alt="" loading="lazy" />
                <span className="badge badge-light">{tx(a.tag, lang)}</span>
              </Link>
              <div className="acard-body">
                <div className="meta">
                  <span><Icon name="calendar" size={14} /> {tx(a.date, lang)}</span>
                  <span><Icon name="clock" size={14} /> {tx(a.read, lang)}</span>
                </div>
                <h3><Link href={link}>{tx(a.title, lang)}</Link></h3>
                <p>{tx(a.excerpt, lang)}</p>
                <Link className="link" href={link}>{t.articles.read} <Icon name="arrow" size={16} className="flip" /></Link>
              </div>
            </article>
            );
          })}
        </Grid>
      </div>
    </section>
  );
}

function Grid({ slider, label, children }: { slider: boolean; label: string; children: ReactNode }) {
  return slider ? <MobileSlider className="agrid" label={label}>{children}</MobileSlider> : <div className="agrid">{children}</div>;
}
