"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

/**
 * Counts from 0 to `to` once, the first time it scrolls into view.
 * The server renders the final number (no-JS, SEO); a hidden copy reserves its width so nothing shifts while counting.
 */
export default function CountUp({ to, duration = 1800 }: { to: number; duration?: number }) {
  const out = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = out.current;
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    // Text is written straight to the DOM node: no React re-render per frame.
    el.textContent = "0";
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / duration);
          el.textContent = String(Math.round(easeOut(p) * to));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = String(to);
    };
  }, [to, duration]);

  return (
    <span className="count">
      <span className="count-ghost" aria-hidden="true">{to}</span>
      <span className="count-val" ref={out} aria-hidden="true">{to}</span>
      <span className="sr-only">{to}</span>
    </span>
  );
}
