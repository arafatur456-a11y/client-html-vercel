"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Calls `advance` every `delay` ms while `root` is on screen, the tab is visible and nobody is using it.
 * Hovering, touching or focusing inside pauses it; after a manual action (tap, swipe, arrow, dot, wheel)
 * it waits `rest` ms before carrying on. Off entirely when the visitor prefers reduced motion.
 */
export function useAutoplay(root: RefObject<HTMLElement | null>, advance: () => void, { delay = 5000, rest = 8000, enabled = true } = {}) {
  const step = useRef(advance);
  useEffect(() => {
    step.current = advance;
  });

  useEffect(() => {
    const el = root.current;
    if (!enabled || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    let hover = false;
    let focus = false;
    let holdUntil = 0;
    const touched = () => {
      holdUntil = Date.now() + rest;
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    const on: [string, EventListener][] = [
      ["pointerenter", (e) => { if ((e as PointerEvent).pointerType === "mouse") hover = true; }],
      ["pointerleave", (e) => { if ((e as PointerEvent).pointerType === "mouse") hover = false; }],
      // Keyboard focus pauses; the focus a tap leaves on a dot or arrow does not (the tap already set a rest).
      ["focusin", (e) => { focus = (e.target as Element).matches(":focus-visible"); }],
      ["focusout", () => { focus = false; touched(); }],
      ["pointerdown", touched],
      ["touchstart", touched],
      ["wheel", touched],
      ["keydown", touched],
    ];
    on.forEach(([n, f]) => el.addEventListener(n, f, { passive: true }));
    const id = window.setInterval(() => {
      if (!visible || hover || focus || document.hidden || Date.now() < holdUntil) return;
      step.current();
    }, delay);
    return () => {
      window.clearInterval(id);
      io.disconnect();
      on.forEach(([n, f]) => el.removeEventListener(n, f));
    };
  }, [root, delay, rest, enabled]);
}
