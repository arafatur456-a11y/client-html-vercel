"use client";

import { Icon } from "./Icons";
import type { Lang } from "@/lib/data";

/** "2026-12-24" → "Thu, 24 December 2026" / "الخميس، 24 ديسمبر 2026" (Gregorian calendar, Latin digits as on the rest of the site). */
export function formatDate(iso: string, lang: Lang) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return "";
  const locale = lang === "ar" ? "ar-u-ca-gregory-nu-latn" : "en-GB";
  return new Intl.DateTimeFormat(locale, { weekday: lang === "ar" ? "long" : "short", day: "numeric", month: "long", year: "numeric" }).format(new Date(y, m - 1, d));
}

/**
 * Date field without the browser's mm/dd/yyyy segments: a styled box shows the chosen date (blank until then),
 * and a transparent native <input type="date"> covers it, so a click or tap still opens the system calendar
 * (showPicker() where supported, the input's own behaviour elsewhere) and keyboard and screen-reader use stay native.
 */
export default function DateField({
  id,
  value,
  onChange,
  lang,
  disabled,
  min,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  lang: Lang;
  disabled?: boolean;
  min?: string;
}) {
  return (
    <div className={"datefield" + (value ? "" : " is-empty") + (disabled ? " is-disabled" : "")}>
      <span className="df-text" aria-hidden="true">{value ? formatDate(value, lang) : ""}</span>
      <Icon name="calendar" size={18} className="df-ic" />
      <input
        id={id}
        className="df-input"
        type="date"
        value={value}
        min={min}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        onClick={(e) => {
          try {
            e.currentTarget.showPicker?.();
          } catch {
            /* showPicker unavailable or blocked: the native input still opens its own picker */
          }
        }}
      />
    </div>
  );
}
