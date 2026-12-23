"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { NumbersPanel } from "./NavContact";

/** A button that opens the same two-number WhatsApp panel as the header, anchored under itself. */
export default function WaPicker({ className, children }: { className: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    const panel = root.current?.querySelector<HTMLElement>(".np-panel");
    // The button can sit at the bottom of the screen: bring the whole panel into view.
    const raf = requestAnimationFrame(() =>
      panel?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }),
    );
    panel?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="np np-inline" ref={root}>
      <button ref={btn} type="button" className={className} aria-haspopup="true" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}>
        {children}
      </button>
      {open && <NumbersPanel kind="wa" id={id} onPick={() => setOpen(false)} />}
    </div>
  );
}
