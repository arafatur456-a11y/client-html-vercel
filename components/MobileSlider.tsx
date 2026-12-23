"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useLang } from "./LangContext";
import { Icon } from "./Icons";
import { useAutoplay } from "@/lib/useAutoplay";

/**
 * A grid on desktop, a swipeable one-by-one slider on small screens (CSS scroll-snap, so touch and
 * trackpad swipes are native and RTL scrolls the right way). The track keeps the grid's own class, so the
 * desktop layout is untouched; `.msl` only takes over below the breakpoint set in globals.css.
 */
export default function MobileSlider({
  className,
  as: Tag = "div",
  label,
  autoplay = false,
  children,
}: {
  className: string;
  as?: "div" | "ol" | "ul";
  label: string;
  /** Advance on its own (slider mode only), looping back to the first slide. */
  autoplay?: boolean;
  children: ReactNode;
}) {
  const { t } = useLang();
  const track = useRef<HTMLElement | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const n = Children.count(children);

  // Which slide is centred: measured from the slides themselves, so it is right in both directions.
  const onScroll = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const mid = el.getBoundingClientRect().left + el.clientWidth / 2;
    let best = 0;
    let dist = Infinity;
    Array.from(el.children).forEach((c, k) => {
      const r = c.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - mid);
      if (d < dist) { dist = d; best = k; }
    });
    setI(best);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const go = (k: number) => {
    const el = track.current;
    const c = el?.children[Math.max(0, Math.min(n - 1, k))] as HTMLElement | undefined;
    if (!el || !c) return;
    const r = c.getBoundingClientRect();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: r.left + r.width / 2 - (el.getBoundingClientRect().left + el.clientWidth / 2), behavior: reduce ? "auto" : "smooth" });
  };

  useAutoplay(root, () => {
    const el = track.current;
    // Only while the grid is actually a slider (small screens).
    if (el && el.scrollWidth > el.clientWidth + 1) go((i + 1) % n);
  }, { enabled: autoplay });

  return (
    <div className="msl" ref={root} role="region" aria-roledescription="carousel" aria-label={label}>
      <Tag ref={track as never} className={className + " msl-track"}>
        {children}
      </Tag>
      <div className="msl-ctrl">
        <button type="button" className="msl-arrow" aria-label={t.slider.prev} disabled={i === 0} onClick={() => go(i - 1)}>
          <Icon name="chevron" size={18} className="flip-rev" />
        </button>
        <div className="msl-dots">
          {Array.from({ length: n }, (_, k) => (
            <button
              key={k}
              type="button"
              className={"msl-dot" + (k === i ? " is-on" : "")}
              aria-label={t.slider.goTo(k + 1, n)}
              aria-current={k === i ? "true" : undefined}
              onClick={() => go(k)}
            />
          ))}
        </div>
        <button type="button" className="msl-arrow" aria-label={t.slider.next} disabled={i === n - 1} onClick={() => go(i + 1)}>
          <Icon name="chevron" size={18} className="flip" />
        </button>
      </div>
    </div>
  );
}
