import type { PoiIcon, SocialKey } from "@/lib/data";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8 } as const;

export function PoiSvg({ name }: { name: PoiIcon }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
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

export function WhatsAppSvg({ fillSvg = false }: { fillSvg?: boolean }) {
  return fillSvg ? (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={WA_PATH} />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={WA_PATH} fill="currentColor" />
    </svg>
  );
}

const sStroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function SocialSvg({ name }: { name: SocialKey }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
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
      {name === "x" && <path d="M4.5 4.5h3.7l11.3 15h-3.7l-11.3-15ZM19 4.5l-6.6 7.1M5 19.5l6.6-7.1" {...sStroke} />}
    </svg>
  );
}
