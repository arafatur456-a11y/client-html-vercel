"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { useLang } from "./LangContext";
import { Icon, WhatsAppSvg } from "./Icons";
import { SITE, fmtPhone } from "@/lib/data";

type Kind = "call" | "wa";
/** Both verified numbers; each takes calls and WhatsApp. */
const NUMBERS = [SITE.phone, SITE.whatsapp];

/**
 * Header Call and WhatsApp buttons. Each opens a small panel listing both verified numbers,
 * so visitors pick a line instead of the OS jumping straight into an app picker.
 */
export default function NavContact({ onOpen }: { onOpen?: () => void }) {
  const { t } = useLang();
  const pathname = usePathname();
  // The panel remembers the page it was opened on, so any route change closes it without an effect.
  const [pop, setPop] = useState<{ k: Kind; path: string | null } | null>(null);
  const open = pop && pop.path === pathname ? pop.k : null;
  const root = useRef<HTMLDivElement>(null);
  const callBtn = useRef<HTMLButtonElement>(null);
  const waBtn = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setPop(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPop(null);
        (open === "call" ? callBtn : waBtn).current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    root.current?.querySelector<HTMLElement>(".np-panel a")?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = (k: Kind) => () => {
    if (open === k) return setPop(null);
    onOpen?.();
    setPop({ k, path: pathname });
  };


  return (
    <div className="np" ref={root}>
      <button
        ref={callBtn}
        type="button"
        className="nav-ic"
        aria-label={t.call}
        aria-haspopup="true"
        aria-expanded={open === "call"}
        aria-controls={open === "call" ? id + "call" : undefined}
        onClick={toggle("call")}
      >
        <Icon name="phone" size={18} />
      </button>
      <button
        ref={waBtn}
        type="button"
        className="nav-ic"
        aria-label={t.whatsapp}
        aria-haspopup="true"
        aria-expanded={open === "wa"}
        aria-controls={open === "wa" ? id + "wa" : undefined}
        onClick={toggle("wa")}
      >
        <WhatsAppSvg size={18} />
      </button>

      {open && <NumbersPanel kind={open} id={id + open} onPick={() => setPop(null)} />}
    </div>
  );
}

/** The two-number list shown by the header buttons and by WaPicker (e.g. the FAQ's WhatsApp button). */
export function NumbersPanel({ kind, id, className = "", onPick }: { kind: Kind; id: string; className?: string; onPick: () => void }) {
  const { t } = useLang();
  const c = t.contactPop;
  const ic = kind === "call" ? <Icon name="phone" size={16} /> : <WhatsAppSvg size={16} />;
  return (
    <div className={"np-panel np-" + kind + (className ? " " + className : "")} id={id} role="dialog" aria-label={kind === "call" ? c.callTitle : c.waTitle}>
      <div className="np-head">
        {ic}
        <b>{kind === "call" ? c.callTitle : c.waTitle}</b>
      </div>
      <ul>
        {NUMBERS.map((n) => (
          <li key={n}>
            <a
              className="np-item"
              href={kind === "call" ? "tel:+" + n : "https://wa.me/" + n}
              {...(kind === "wa" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={onPick}
            >
              {ic}
              <bdi dir="ltr">{fmtPhone(n)}</bdi>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
