"use client";

import { useEffect, useState } from "react";
import { useLang } from "./LangContext";
import { Icon } from "./Icons";

/** Floating "back to top" button: shows after scrolling about one screen, sits under the navbar layer (so menus and popovers cover it). */
export default function BackToTop() {
  const { t } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setShow(window.scrollY > window.innerHeight * 0.9));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, left: 0, behavior: reduce ? "auto" : "smooth" });
    // Move focus to the page start for keyboard and screen-reader users.
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <button type="button" className={"to-top" + (show ? " is-on" : "")} onClick={toTop} aria-label={t.toTop} title={t.toTop} tabIndex={show ? 0 : -1} aria-hidden={!show}>
      <Icon name="arrow" size={20} className="to-top-ic" />
    </button>
  );
}
