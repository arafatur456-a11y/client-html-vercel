import type { Metadata } from "next";
import type { Lang } from "./data";

/** Per-page metadata with canonical + hreflang alternates that keep the same path in both languages. */
export function pageMeta(lang: Lang, path: string, title: string, description?: string, image?: string): Metadata {
  const p = path === "/" ? "" : path;
  return {
    title,
    ...(description ? { description } : {}),
    alternates: { canonical: `/${lang}${p}`, languages: { ar: `/ar${p}`, en: `/en${p}`, "x-default": `/ar${p}` } },
    openGraph: { title, ...(description ? { description } : {}), url: `/${lang}${p}`, ...(image ? { images: [image] } : {}) },
  };
}
