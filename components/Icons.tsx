import type { PoiIcon, SocialKey } from "@/lib/data";

/** Stroke icons on a 24×24 grid. */
const P: Record<string, string> = {
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4",
  arrow: "M5 12h14M13 6l6 6-6 6",
  chevron: "m9 6 6 6-6 6",
  down: "m6 9 6 6 6-6",
  plus: "M12 5v14M5 12h14",
  check: "m5 12 5 5 9-10",
  star: "m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  units: "M4 20V4h16v16M4 10h16M4 15h16M10 4v16M15 4v16",
  home: "M4 11 12 4l8 7v9h-5v-6H9v6H4z",
  key: "M14 10a4 4 0 1 0-3.5 4L9 16H7v2H5v2H3v-3l6.6-6.6A4 4 0 0 0 14 10Zm1-1h.01",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  doc: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7",
  shield: "M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Zm-3 9 2.2 2.2L15.5 10",
  area: "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",
  bed: "M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 14h18M7 9V6h10v3",
  quote: "M9 7H5v6h4v-2a4 4 0 0 1-4 4M19 7h-4v6h4v-2a4 4 0 0 1-4 4",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3 2",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  layers: "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5",
  play: "M8 5v14l11-7z",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-13v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4",
  moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z",
  // Ownership steps: floor plan, booked visit, signed contract, handover.
  plan: "M3.5 4.5h17v15h-17zM3.5 11.5H10V4.5M10 15.5v4M14 4.5v5.5h6.5M14 14h6.5",
  calCheck: "M4 5.5h16V20H4zM4 10h16M8.5 3v4M15.5 3v4M9 15l2 2 4-4.5",
  contract: "M6 3h8.5L19 7.5V21H6zM14 3v5h5M9 12h7M9 15.5h4M13.5 19c1-.9 1.7-1.6 2.3-1.6.7 0 .5 1.1 1.2 1.1.4 0 .8-.3 1-.5",
  handover: "M3.5 11 12 4l8.5 7M5.5 9.5V20h13V9.5M10 20v-5.5h4V20",
  // A key lying flat: round bow with a hole, shaft and two bits.
  keyFlat: "M7.5 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7ZM7.5 12h.01M11 12h10M17.5 12v3M20.5 12v2",
};

export type IconName = keyof typeof P;

export function Icon({ name, size = 20, className, weight }: { name: IconName; size?: number; className?: string; weight?: number }) {
  const fill = name === "star" || name === "play";
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      fill={fill ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={fill ? 0 : (weight ?? 1.8)}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={P[name]} />
    </svg>
  );
}

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8 } as const;

export function PoiSvg({ name, size = 22 }: { name: PoiIcon; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      {name === "wave" && <path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0" {...stroke} strokeLinecap="round" />}
      {name === "hospital" && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="2" {...stroke} />
          <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" />
        </>
      )}
      {name === "stadium" && (
        <>
          <ellipse cx="12" cy="12" rx="9" ry="5.5" {...stroke} />
          <ellipse cx="12" cy="12" rx="4.5" ry="2.2" {...stroke} strokeWidth={1.6} />
        </>
      )}
      {name === "tower" && <path d="M12 2v5m-2 0h4l1.2 15H8.8L10 7ZM7 22h10" {...stroke} strokeLinejoin="round" strokeLinecap="round" />}
      {name === "plane" && <path d="M21 12 3 5l3 7-3 7 18-7Z" {...stroke} strokeLinejoin="round" />}
    </svg>
  );
}

const WA_PATH =
  "M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.24-1.38A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.1.82.83-3.02-.2-.31a8.2 8.2 0 1 1 6.95 3.83Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.88c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.42-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.42h-.47c-.16 0-.43.06-.65.3-.23.25-.87.85-.87 2.07s.9 2.4 1.02 2.57c.12.16 1.75 2.67 4.23 3.74 1.57.68 2.18.74 2.97.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.48-.28Z";

export function WhatsAppSvg({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={WA_PATH} />
    </svg>
  );
}

const sStroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function SocialSvg({ name, size = 18 }: { name: SocialKey; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      {name === "snapchat" && (
        <path
          d="M12 3c-3 0-4.5 2.2-4.5 4.8v2.3c-.8.2-1.6.4-2.5.4.5.9 1.5 1.1 2.3 1.3-.4 1.3-1.4 2-2.8 2.2.8.7 1.9.9 3 .9.3.6.9 1 1.7 1 .9 0 1.4-.7 2.8-.7s1.9.7 2.8.7c.8 0 1.4-.4 1.7-1 1.1 0 2.2-.2 3-.9-1.4-.2-2.4-.9-2.8-2.2.8-.2 1.8-.4 2.3-1.3-.9 0-1.7-.2-2.5-.4V7.8C16.5 5.2 15 3 12 3Z"
          {...sStroke}
        />
      )}
      {name === "instagram" && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="4.5" {...sStroke} />
          <circle cx="12" cy="12" r="3.6" {...sStroke} />
          <circle cx="16.8" cy="7.2" r=".9" fill="currentColor" />
        </>
      )}
      {name === "tiktok" && <path d="M14 4v10.2a3.6 3.6 0 1 1-3.6-3.6M14 4c.4 2.2 1.8 3.6 4 3.8" {...sStroke} />}
      {name === "facebook" && <path d="M14.5 8H17V4.5h-2.5A4 4 0 0 0 10.5 8.5V11H8v3.5h2.5V21H14v-6.5h2.6l.4-3.5h-3V8.9c0-.5.4-.9.9-.9Z" {...sStroke} />}
      {name === "x" && <path d="M4.5 4.5h3.7l11.3 15h-3.7l-11.3-15ZM19 4.5l-6.6 7.1M5 19.5l6.6-7.1" {...sStroke} />}
    </svg>
  );
}

export function AppleSvg() {
  return (
    <svg viewBox="0 0 24 24" width={22} height={22} fill="currentColor" aria-hidden="true">
      <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.9ZM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z" />
    </svg>
  );
}

export function PlaySvg() {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true">
      <path d="M4 3.5v17l9-8.5-9-8.5Z" fill="currentColor" opacity=".9" />
      <path d="M13 12 4 3.5l11.5 6.6L13 12Zm0 0-9 8.5 11.5-6.6L13 12Zm2.5-1.9L19 12l-3.5 1.9L13 12l2.5-1.9Z" fill="currentColor" opacity=".6" />
    </svg>
  );
}
