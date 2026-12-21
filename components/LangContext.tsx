"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Kind, Lang } from "@/lib/data";
import { DICT, type Dict } from "@/lib/i18n";

type LangState = { lang: Lang; t: Dict; href: (path: string) => string };

const Ctx = createContext<LangState | null>(null);

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const value: LangState = { lang, t: DICT[lang], href: (path) => `/${lang}${path === "/" ? "" : path}` };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang(): LangState {
  const c = useContext(Ctx);
  if (!c) throw new Error("useLang must be used inside <LangProvider>");
  return c;
}

/* Layout filters shared by the home search bar and the projects page. */
export type AreaBand = "" | "0" | "1" | "2" | "3";
export const AREA_BANDS: [number, number][] = [
  [0, 70],
  [70, 100],
  [100, 140],
  [140, 10000],
];
export const KINDS: Kind[] = ["studio", "2br", "3br", "roof"];
