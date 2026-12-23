"use client";

import { useRef } from "react";
import { useLang } from "./LangContext";
import { Icon } from "./Icons";
import { PARTNERS, TESTIMONIALS, tx } from "@/lib/data";
import { useAutoplay } from "@/lib/useAutoplay";

export default function Testimonials() {
  const { t, lang } = useLang();
  const track = useRef<HTMLDivElement>(null);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".tcard");
    const step = (card?.offsetWidth ?? 320) + 20;
    // In RTL the "next" card sits to the left, so scroll toward negative x.
    const sign = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({ left: dir * sign * step, behavior: "smooth" });
  };

  // Auto-advance one card at a time; from the last card, glide back to the first.
  const section = useRef<HTMLElement>(null);
  useAutoplay(section, () => {
    const el = track.current;
    if (!el || el.scrollWidth <= el.clientWidth + 1) return;
    const atEnd = Math.abs(el.scrollLeft) + el.clientWidth >= el.scrollWidth - 4;
    if (atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else move(1);
  });

  return (
    <section className="sec sec-alt" id="testimonials" ref={section}>
      <div className="wrap">
        <div className="head head-row">
          <div>
            <span className="eyebrow">{t.testimonials.eyebrow}</span>
            <h2>{t.testimonials.title}</h2>
          </div>
          <div className="arrows">
            <button type="button" className="arrow-btn" onClick={() => move(-1)} aria-label={t.testimonials.prev}>
              <Icon name="chevron" size={18} className="flip-rev" />
            </button>
            <button type="button" className="arrow-btn" onClick={() => move(1)} aria-label={t.testimonials.next}>
              <Icon name="chevron" size={18} className="flip" />
            </button>
          </div>
        </div>
        <div className="ttrack" ref={track}>
          {TESTIMONIALS.map((q, k) => (
            <figure className="tcard" key={k}>
              <div className="stars" aria-label="5/5">
                {[0, 1, 2, 3, 4].map((s) => <Icon key={s} name="star" size={16} />)}
                {q.placeholder && <span className="badge badge-muted">{t.testimonials.sample}</span>}
              </div>
              <blockquote>{tx(q.quote, lang)}</blockquote>
              <figcaption>
                <span className="avatar" aria-hidden="true">{tx(q.name, lang).charAt(0)}</span>
                <span><b>{tx(q.name, lang)}</b><small>{tx(q.role, lang)}</small></span>
                <Icon name="quote" size={28} className="qmark" />
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="partners">
          <small>{t.testimonials.partners}</small>
          <ul>
            {PARTNERS.map((p) => <li key={p.en}>{tx(p, lang)}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
