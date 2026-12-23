"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { useReducedMotion } from "@/lib/motion";
import { useLang } from "./LangContext";
import { Icon } from "./Icons";
import { GUARANTEES, FEATURES, IMG, MAX_AREA, MIN_AREA, MODELS, SHATT, TOTAL_UNITS, countBy, INTEREST_PATH, money, range, type Lang } from "@/lib/data";

/** How long each slide stays up; the active progress segment fills over this time. */
const DURATION = 6000;

const apts = MODELS.filter((m) => m.kind !== "roof");
const roofs = MODELS.filter((m) => m.kind === "roof");
const areas = (ms: typeof MODELS, l: Lang) => range(Math.min(...ms.map((m) => m.area)), Math.max(...ms.map((m) => m.area)), l);
const from = (ms: typeof MODELS) => Math.min(...ms.map((m) => m.price));
const featureCount = FEATURES.reduce((n, g) => n + g.items.length, 0);
const longest = Math.max(...GUARANTEES.map((g) => +g.years));

/** Slide images, metrics and links; all text comes from `t.hero.items` in lib/i18n.ts. */
const SLIDES: { img: string; pos: string; metrics: (lang: Lang) => string[]; cta: string; cta2: string }[] = [
  { img: IMG.front, pos: "center 40%", metrics: (l) => [String(TOTAL_UNITS), String(countBy("available")), range(MIN_AREA, MAX_AREA, l)], cta: `/projects/${SHATT.slug}`, cta2: INTEREST_PATH },
  { img: IMG.angle, pos: "center 55%", metrics: (l) => [String(apts.length), areas(apts, l), money(from(apts), l)], cta: `/projects/${SHATT.slug}?type=apt#list`, cta2: "/contact?model=A" },
  { img: IMG.living, pos: "center 60%", metrics: (l) => [String(roofs.length), areas(roofs, l), money(from(roofs), l)], cta: `/projects/${SHATT.slug}?type=roof#list`, cta2: "/contact?model=R1" },
  { img: IMG.kitchen, pos: "center 50%", metrics: () => [String(featureCount), String(longest), "10"], cta: "/projects/shatt#features", cta2: INTEREST_PATH },
];

/** Auto-playing slider at the top of the Home page. */
export default function HomeSlider() {
  const { t, lang, href } = useLang();
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false); // mouse over the slide controls
  const [focused, setFocused] = useState(false); // keyboard focus on a slide control
  const [offscreen, setOffscreen] = useState(false); // hero scrolled out of view
  const [held, setHeld] = useState(false); // a finger (or pen) resting on the hero
  const touch = useRef<{ x: number; y: number } | null>(null);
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
  const prev = () => setI((x) => (x - 1 + SLIDES.length) % SLIDES.length);
  const paused = hover || focused || offscreen || held;

  // Touch: holding pauses, releasing resumes; a horizontal swipe changes slide. In RTL the next slide
  // comes in from the left, so a swipe to the right goes forward.
  const SWIPE = 45;
  const onTouchStart = (e: TouchEvent) => {
    const p = e.touches[0];
    touch.current = { x: p.clientX, y: p.clientY };
    setHeld(true);
  };
  const onTouchEnd = (e: TouchEvent) => {
    setHeld(false);
    const start = touch.current;
    touch.current = null;
    const p = e.changedTouches[0];
    if (!start || !p) return;
    const dx = p.clientX - start.x;
    const dy = p.clientY - start.y;
    if (Math.abs(dx) < SWIPE || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    const forward = lang === "ar" ? dx > 0 : dx < 0;
    if (forward) next();
    else prev();
  };
  const release = () => {
    touch.current = null;
    setHeld(false);
  };
  const link = (to: string) => href(to);

  return (
    <section
      ref={hero}
      className={"hero" + (paused ? " is-paused" : "") + (still ? " is-still" : "")}
      style={{ "--slide-ms": `${DURATION}ms` } as CSSProperties}
      aria-roledescription="carousel"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={release}
      onPointerDown={(e) => e.pointerType === "pen" && setHeld(true)}
      onPointerUp={(e) => e.pointerType === "pen" && setHeld(false)}
      onPointerCancel={(e) => e.pointerType === "pen" && setHeld(false)}
    >
      <div className="hero-par" data-parallax="0.3" aria-hidden="true">
        {SLIDES.map((sl, k) => (
          <div key={sl.img} className={"hero-bg" + (k === i ? " is-on" : "")} style={{ backgroundImage: `url(${sl.img})`, backgroundPosition: sl.pos }} />
        ))}
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="wrap hero-in">
        <div className="hero-copy" key={i}>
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
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="hero-cta hero-swap">
            <Link className="btn btn-brass" href={link(s.cta)}>
              {copy.cta}
              <Icon name="arrow" size={18} className="flip" />
            </Link>
            <Link className="btn btn-glass" href={link(s.cta2)}>
              <Icon name="calendar" size={18} />
              {copy.cta2}
            </Link>
          </div>
        </div>
        {/* Only the controls pause auto-advance: the hero fills the screen, so pausing on any hover would stop it for good. */}
        <div
          className="hs"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
          onPointerLeave={() => setHover(false)}
          onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setFocused(false)}
        >
          <div className="hs-count" aria-live={paused ? "polite" : "off"} aria-atomic="true">
            <span className="sr-only">{`${t.hero.slideLabel} ${i + 1} ${t.hero.of} ${SLIDES.length}`}</span>
            {/* Laid out as separate boxes so each language reads it in its own direction (RTL: current number on the right). */}
            <span className="hs-nums" aria-hidden="true">
              <b>{pad(i + 1)}</b>
              <span className="hs-sep">/</span>
              <span>{pad(SLIDES.length)}</span>
            </span>
          </div>
          <div className="hs-segs" role="tablist" aria-label={t.hero.slideLabel}>
            {SLIDES.map((sl, k) => (
              <button
                key={sl.img}
                type="button"
                role="tab"
                className={"hs-seg" + (k === i ? " is-on" : k < i ? " is-done" : "")}
                aria-selected={k === i}
                aria-label={`${t.hero.slideLabel} ${k + 1}: ${t.hero.items[k].name}`}
                onClick={() => setI(k)}
              >
                <span className="hs-name">{t.hero.items[k].name}</span>
                <span className="hs-track" aria-hidden="true">
                  {/* Keyed on the slide so the fill restarts from empty on every change. */}
                  {k === i && <i key={i} onAnimationEnd={next} />}
                </span>
              </button>
            ))}
          </div>
          <div className="hs-arrows">
            <button type="button" className="hs-arrow" aria-label={t.hero.prev} onClick={prev}>
              <Icon name="chevron" size={20} className="flip-rev" />
            </button>
            <button type="button" className="hs-arrow" aria-label={t.hero.next} onClick={next}>
              <Icon name="chevron" size={20} className="flip" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
