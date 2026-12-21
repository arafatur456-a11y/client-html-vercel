"use client";

import { useEffect, useState } from "react";
import { useHome } from "./HomeContext";
import { Icon } from "./Icons";
import { IMG, MODELS, TOTAL_UNITS, countBy } from "@/lib/data";

const SLIDES = [
  { img: IMG.angle, pos: "center 55%" },
  { img: IMG.front, pos: "center 40%" },
  { img: IMG.kitchen, pos: "center 50%" },
  { img: IMG.living, pos: "center 60%" },
];

const minArea = Math.min(...MODELS.map((m) => m.area));
const maxArea = Math.max(...MODELS.map((m) => m.area));

export default function Hero() {
  const { t, lang } = useHome();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % SLIDES.length), 6000);
    return () => window.clearInterval(id);
  }, [paused]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {SLIDES.map((s, k) => (
        <div
          key={s.img}
          className={"hero-bg" + (k === i ? " is-on" : "")}
          style={{ backgroundImage: `url(${s.img})`, backgroundPosition: s.pos }}
          aria-hidden="true"
        />
      ))}
      <div className="hero-shade" aria-hidden="true" />
      <div className="wrap hero-in">
        <div className="hero-copy">
          <span className="badge badge-glass">
            <i className="dot" /> {t.hero.badge}
          </span>
          <h1>
            {t.hero.title}
            <span>{t.hero.sub}</span>
          </h1>
          <p className="hero-desc">{t.hero.desc}</p>
          <dl className="hero-specs">
            <div>
              <dt>{t.hero.units}</dt>
              <dd>{TOTAL_UNITS}</dd>
            </div>
            <div>
              <dt>{t.hero.available}</dt>
              <dd>{countBy("available")}</dd>
            </div>
            <div>
              <dt>{t.hero.area}</dt>
              <dd dir="ltr">
                {minArea}–{maxArea}
              </dd>
            </div>
          </dl>
          <div className="hero-cta">
            <a className="btn btn-brass" href="#projects">
              {t.hero.explore}
              <Icon name="arrow" size={18} className="flip" />
            </a>
            <a className="btn btn-glass" href="#contact">
              <Icon name="calendar" size={18} />
              {t.hero.viewing}
            </a>
          </div>
        </div>
        <div className="hero-strip">
          <div className="hero-count" aria-live="polite">
            <b>{pad(i + 1)}</b> / {pad(SLIDES.length)}
          </div>
          <div className="hero-thumbs">
            {SLIDES.map((s, k) => (
              <button
                key={s.img}
                type="button"
                className={"thumb" + (k === i ? " is-on" : "")}
                aria-label={`${t.hero.slideLabel}: ${t.hero.slides[k]}`}
                aria-pressed={k === i}
                onClick={() => setI(k)}
              >
                <span className="thumb-img" style={{ backgroundImage: `url(${s.img})` }} />
                <span className="thumb-txt">
                  <small>{lang === "ar" ? "شط" : "Shatt"}</small>
                  {t.hero.slides[k]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
