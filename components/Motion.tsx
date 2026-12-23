"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Site-wide motion, applied after hydration so server HTML stays fully visible without JS:
 *  - scroll reveal (fade + slight 3D lift) on section headings and blocks, staggered inside grids
 *  - parallax depth on hero/page-header backgrounds ([data-parallax="speed"])
 *  - gentle 3D tilt on cards under a fine pointer
 * Only `transform` and `opacity` are animated, and nothing runs under prefers-reduced-motion.
 */

/** Blocks that fade in on their own. */
const SINGLE = [
  ".sec .head", ".about-txt", ".collage", ".split-txt", ".split-art", ".mapwrap", ".board", ".ccard", ".leadbar",
  ".faq", ".detail-plan", ".detail-card", ".hq-map", ".hq-txt", ".post-wrap > *", ".empty", ".ttrack",
  ".partners", ".center-cta", ".explorer > .ex-bar", ".explorer > .ex-sub",
].join(",");
/** Grids whose children fade in one after another. */
const GROUPS = [".pgrid", ".agrid", ".vgrid", ".fgrid", ".ggrid", ".steps", ".stats", ".gallery", ".plans2", ".sumgrid", ".hh-facts"].join(",");
const TILT = ".pcard, .acard, .vcard, .ggrid > li, .hq-map, .gal-item";

/** On the very first load, blocks already on screen stay as the server rendered them (no flash). */
let firstLoad = true;

export default function Motion() {
  const pathname = usePathname();

  // Reveal: re-scan on every route change.
  useEffect(() => {
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    root.classList.add("rv-on");
    const timers: number[] = [];
    const initial = firstLoad;
    firstLoad = false;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("rv-in");
          // Hand the element back to its own CSS (hover transitions etc.) once the reveal is over.
          const delay = parseFloat(el.style.getPropertyValue("--rv-d") || "0");
          timers.push(window.setTimeout(() => {
            el.classList.remove("rv", "rv-in");
            el.style.removeProperty("--rv-d");
          }, delay + 900));
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const mark = (el: HTMLElement, delay = 0) => {
      if (el.dataset.rvDone) return;
      el.dataset.rvDone = "1";
      if (initial) {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) return;
      }
      el.classList.add("rv");
      if (delay) el.style.setProperty("--rv-d", `${delay}ms`);
      io.observe(el);
    };

    const raf = requestAnimationFrame(() => {
      document.querySelectorAll<HTMLElement>(SINGLE).forEach((el) => mark(el));
      document.querySelectorAll<HTMLElement>(GROUPS).forEach((g) => {
        // A grid shown as a mobile slider scrolls sideways: slides off to the side must not wait for a reveal.
        if (g.classList.contains("msl-track") && g.scrollWidth > g.clientWidth + 1) return;
        Array.from(g.children).forEach((c, k) => mark(c as HTMLElement, Math.min(k, 6) * 90));
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      timers.forEach(clearTimeout);
      document.querySelectorAll<HTMLElement>(".rv").forEach((el) => el.classList.remove("rv", "rv-in"));
    };
  }, [pathname]);

  // Parallax backgrounds.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (!els.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of els) {
        const host = el.parentElement!.getBoundingClientRect();
        if (host.bottom < 0 || host.top > vh) continue;
        const speed = parseFloat(el.dataset.parallax || "0.25");
        el.style.transform = `translate3d(0, ${Math.round(-host.top * speed)}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      els.forEach((el) => (el.style.transform = ""));
    };
  }, [pathname]);

  // 3D tilt on cards (mouse / trackpad only).
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let cur: HTMLElement | null = null;
    let raf = 0;
    let last: PointerEvent | null = null;
    const reset = (el: HTMLElement) => {
      el.style.transform = "";
      el.classList.remove("is-tilt");
    };
    const apply = () => {
      raf = 0;
      if (!cur || !last) return;
      const r = cur.getBoundingClientRect();
      const px = (last.clientX - r.left) / r.width - 0.5;
      const py = (last.clientY - r.top) / r.height - 0.5;
      cur.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translate3d(0, -4px, 0)`;
    };
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(TILT);
      if (el !== cur) {
        if (cur) reset(cur);
        cur = el && !el.classList.contains("rv") ? el : null;
        cur?.classList.add("is-tilt");
      }
      last = e;
      if (cur && !raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      if (cur) reset(cur);
      cur = null;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      if (cur) reset(cur);
    };
  }, [pathname]);

  return null;
}
