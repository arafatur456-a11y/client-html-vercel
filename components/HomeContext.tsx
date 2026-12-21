"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Kind, Lang, ModelKey } from "@/lib/data";
import { DICT, type Dict } from "@/lib/i18n";

export type AreaBand = "" | "0" | "1" | "2" | "3";
export type Filter = { kind: Kind | "all"; area: AreaBand };

type HomeState = {
  lang: Lang;
  t: Dict;
  model: ModelKey;
  setModel: (k: ModelKey) => void;
  unit: number | null;
  setUnit: (id: number | null) => void;
  filter: Filter;
  setFilter: (f: Filter) => void;
  scrollTo: (id: string) => void;
};

const Ctx = createContext<HomeState | null>(null);

export function HomeProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const [model, setModel] = useState<ModelKey>("A");
  const [unit, setUnit] = useState<number | null>(null);
  const [filter, setFilter] = useState<Filter>({ kind: "all", area: "" });
  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);
  const value = useMemo(
    () => ({ lang, t: DICT[lang], model, setModel, unit, setUnit, filter, setFilter, scrollTo }),
    [lang, model, unit, filter, scrollTo],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useHome(): HomeState {
  const c = useContext(Ctx);
  if (!c) throw new Error("useHome must be used inside <HomeProvider>");
  return c;
}

export const AREA_BANDS: [number, number][] = [
  [0, 70],
  [70, 100],
  [100, 140],
  [140, 10000],
];
