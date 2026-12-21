"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "@/lib/motion";
import { useLang } from "./LangContext";
import { Icon } from "./Icons";
import { GUARANTEES, FEATURES, IMG, MAX_AREA, MIN_AREA, MODELS, TOTAL_UNITS, countBy, money, type Lang } from "@/lib/data";

/** How long each slide stays up; the progress bar in the active thumbnail fills over this time. */
const DURATION = 6000;

const apts = MODELS.filter((m) => m.kind !== "roof");
const roofs = MODELS.filter((m) => m.kind === "roof");
const range = (ms: typeof MODELS) => `${Math.min(...ms.map((m) => m.area))}–${Math.max(...ms.map((m) => m.area))}`;
const from = (ms: typeof MODELS) => Math.min(...ms.map((m) => m.price));
const featureCount = FEATURES.reduce((n, g) => n + g.items.length, 0);
const longest = Math.max(...GUARANTEES.map((g) => +g.years));

/** Slide images, metrics and links; all text comes from `t.hero.items` in lib/i18n.ts. */
const SLIDES: { img: string; pos: string; metrics: (lang: Lang) => string[]; cta: string; cta2: string }[] = [
  { img: IMG.front, pos: "center 40%", metrics: () => [String(TOTAL_UNITS), String(countBy("available")), `${MIN_AREA}–${MAX_AREA}`], cta: "#list", cta2: "/contact" },
  { img: IMG.angle, pos: "center 55%", metrics: (l) => [String(apts.length), range(apts), money(from(apts), l)], cta: "/units", cta2: "/contact?model=A" },
  { img: IMG.living, pos: "center 60%", metrics: (l) => [String(roofs.length), range(roofs), money(from(roofs), l)], cta: "?type=roof#list", cta2: "/contact?model=R1" },
  { img: IMG.kitchen, pos: "center 50%", metrics: () => [String(featureCount), String(longest), "10"], cta: "/about#features", cta2: "/contact" },
];

/** Auto-playing project slider heading the Projects page. */
export default function ProjectsHero() {
  const { t, lang, href } = useLang();
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false); // mouse over the thumbnail strip
  const [focused, setFocused] = useState(false); // keyboard focus on a thumbnail
  const [offscreen, setOffscreen] = useState(false); // hero scrolled out of view
  const hero = useRef<HTMLElement>(null);

  // Don't flip slides nobody can see.
  useEffect(() => {
    const el = hero.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setOffscreen(!e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const still = useReducedMotion(); // no auto-advance for reduced-motion visitors

  const s = SLIDES[i];
  const copy = t.hero.items[i];
  const metrics = s.metrics(lang);
  const pad = (n: number) => String(n).padStart(2, "0");
  const next = () => setI((x) => (x + 1) % SLIDES.length);
  const paused = hover || focused || offscreen;
  const link = (to: string) => (to.startsWith("#") ? to : to.startsWith("?") ? href("/projects") + to : href(to));

  return (
    <section
      ref={hero}
      className={"hero" + (paused ? " is-paused" : "") + (still ? " is-still" : "")}
      style={{ "--slide-ms": `${DURATION}ms` } as CSSProperties}
      aria-roledescription="carousel"
    >
      <div className="hero-par" data-parallax="0.3" aria-hidden="true">
        {SLIDES.map((sl, k) => (
          <div key={sl.img} className={"hero-bg" + (k === i ? " is-on" : "")} style={{ backgroundImage: `url(${sl.img})`, backgroundPosition: sl.pos }} />
        ))}
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="wrap hero-in">
        <div className="hero-copy" key={i}>
          <nav className="crumbs" aria-label="breadcrumb">
            <ol>
              <li><Link href={href("/")}>{t.crumbs.home}</Link></li>
              <li><span aria-current="page">{t.nav.projects}</span></li>
            </ol>
          </nav>
          <span className="badge badge-glass">
            <i className="dot" /> {t.hero.badge}
          </span>
          <h1 className="hero-swap">
            {copy.title}
            <span>{copy.sub}</span>
          </h1>
          <p className="hero-desc hero-swap">{copy.desc}</p>
          <dl className="hero-specs hero-swap">
            {metrics.map((v, k) => (
              <div key={copy.metrics[k]}>
                <dt>{copy.metrics[k]}</dt>
                <dd dir={/^\d+–\d+$/.test(v) ? "ltr" : undefined}>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="hero-cta hero-swap">
            {s.cta.startsWith("#") ? (
              <a className="btn btn-brass" href={s.cta}>
                {copy.cta}
                <Icon name="arrow" size={18} className="flip" />
              </a>
            ) : (
              <Link className="btn btn-brass" href={link(s.cta)}>
                {copy.cta}
                <Icon name="arrow" size={18} className="flip" />
              </Link>
            )}
            <Link className="btn btn-glass" href={link(s.cta2)}>
              <Icon name="calendar" size={18} />
              {copy.cta2}
            </Link>
          </div>
        </div>
        {/* Only the strip pauses auto-advance: the hero fills the screen, so pausing on any hover would stop it for good. */}
        <div
          className="hero-strip"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
          onPointerLeave={() => setHover(false)}
          onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setFocused(false)}
        >
          <div className="hero-count" dir="ltr" aria-live={paused ? "polite" : "off"}>
            <b>{pad(i + 1)}</b> / {pad(SLIDES.length)}
          </div>
          <div className="hero-thumbs" role="tablist" aria-label={t.hero.slideLabel}>
            {SLIDES.map((sl, k) => (
              <button
                key={sl.img}
                type="button"
                role="tab"
                className={"thumb" + (k === i ? " is-on" : "")}
                aria-selected={k === i}
                aria-label={`${t.hero.slideLabel} ${k + 1}: ${t.hero.items[k].name}`}
                onClick={() => setI(k)}
              >
                <span className="thumb-img" style={{ backgroundImage: `url(${sl.img})` }} />
                <span className="thumb-txt">
                  <small>
                    <Icon name="pin" size={11} /> {t.hero.loc}
                  </small>
                  {t.hero.items[k].name}
                </span>
                {k === i && (
                  /* Keyed on the slide so the bar restarts from empty on every change. */
                  <span className="thumb-bar" key={i} aria-hidden="true">
                    <i onAnimationEnd={next} />
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
