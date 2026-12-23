"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { AREA_BANDS, KINDS, useLang, type AreaBand } from "./LangContext";
import { Icon } from "./Icons";
import ModelCard from "./ModelCard";
import FloorPlans from "./FloorPlans";
import UnitsBoard from "./UnitsBoard";
import { KIND_LABEL, MODELS, layoutStatus, UNIT_STATUSES, type Kind, type LayoutStatus } from "@/lib/data";

type Status = LayoutStatus | "all";
type View = "cards" | "units";
/** "apt" = every apartment model (A–G), i.e. everything but the roofs. */
type TypeFilter = Kind | "all" | "apt";
type Filters = { status: Status; type: TypeFilter; area: AreaBand; q: string; view: View };

const STATUSES: Status[] = ["all", ...UNIT_STATUSES];

function read(sp: URLSearchParams | null): Filters {
  const g = (k: string) => sp?.get(k) ?? "";
  const status = STATUSES.includes(g("status") as Status) ? (g("status") as Status) : "all";
  const type: TypeFilter = g("type") === "apt" ? "apt" : KINDS.includes(g("type") as Kind) ? (g("type") as Kind) : "all";
  const area = ["0", "1", "2", "3"].includes(g("area")) ? (g("area") as AreaBand) : "";
  // Old ?view=map links fall back to the cards view (the map tab was removed).
  const view: View = g("view") === "units" ? "units" : "cards";
  return { status, type, area, q: g("q"), view };
}

/** Writes filters to the query string (shareable URLs) without a server round-trip. */
function write(f: Filters) {
  const sp = new URLSearchParams();
  if (f.status !== "all") sp.set("status", f.status);
  if (f.type !== "all") sp.set("type", f.type);
  if (f.area) sp.set("area", f.area);
  if (f.q.trim()) sp.set("q", f.q);
  if (f.view !== "cards") sp.set("view", f.view);
  const qs = sp.toString();
  window.history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : "") + window.location.hash);
}

const norm = (s: string) => s.toLowerCase().replace(/[\u064B-\u0652]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").trim();

function matches(f: Filters, m: (typeof MODELS)[number]) {
  if (f.status !== "all" && layoutStatus(m.key) !== f.status) return false;
  if (f.type === "apt" ? m.kind === "roof" : f.type !== "all" && m.kind !== f.type) return false;
  if (f.area) {
    const [lo, hi] = AREA_BANDS[+f.area];
    if (m.area < lo || m.area >= hi) return false;
  }
  if (f.q.trim()) {
    const hay = norm([m.key, m.name.ar, m.name.en, KIND_LABEL[m.kind].ar, KIND_LABEL[m.kind].en, m.facade.ar, m.facade.en, String(m.area)].join(" "));
    if (!norm(f.q).split(/\s+/).every((w) => hay.includes(w))) return false;
  }
  return true;
}

function Explorer({ f }: { f: Filters }) {
  const { t, lang } = useLang();
  const p = t.pages;
  const set = (patch: Partial<Filters>) => write({ ...f, ...patch });
  const list = useMemo(() => MODELS.filter((m) => matches(f, m)), [f]);
  const countFor = (s: Status) => MODELS.filter((m) => matches({ ...f, status: s }, m)).length;
  const filtered = f.status !== "all" || f.type !== "all" || !!f.area || !!f.q.trim();

  return (
    <div id="list" className="explorer">
      <div className="ex-bar">
        <div className="ex-search">
          <Icon name="search" size={18} />
          <input type="search" value={f.q} placeholder={p.searchPh} aria-label={p.searchPh} onChange={(e) => set({ q: e.target.value })} />
        </div>
        <div className="pills" role="group" aria-label={p.status.all}>
          {STATUSES.map((s) => (
            <button key={s} type="button" className={"pill" + (f.status === s ? " is-on" : "")} aria-pressed={f.status === s} onClick={() => set({ status: s })}>
              {p.status[s]} <span>{countFor(s)}</span>
            </button>
          ))}
        </div>
        <div className="seg" role="group" aria-label={p.views.cards + " / " + p.views.units}>
          <button type="button" aria-pressed={f.view === "cards"} onClick={() => set({ view: "cards" })}>
            <Icon name="grid" size={16} /> {p.views.cards}
          </button>
          <button type="button" aria-pressed={f.view === "units"} onClick={() => set({ view: "units" })}>
            <Icon name="units" size={16} /> {p.views.units}
          </button>
        </div>
      </div>
      <div className="ex-sub">
        <div className="ex-selects">
          <label className="mini-sel">
            <span>{t.search.rooms}</span>
            <select value={f.type} onChange={(e) => set({ type: e.target.value as TypeFilter })}>
              <option value="all">{t.search.any}</option>
              <option value="apt">{t.search.apts}</option>
              {KINDS.map((k) => <option key={k} value={k}>{KIND_LABEL[k][lang]}</option>)}
            </select>
          </label>
          <label className="mini-sel">
            <span>{t.search.area}</span>
            <select value={f.area} onChange={(e) => set({ area: e.target.value as AreaBand })}>
              <option value="">{t.search.anyArea}</option>
              {t.search.areas.map((a, k) => <option key={a} value={String(k)}>{a}</option>)}
            </select>
          </label>
          {filtered && (
            <button type="button" className="link" onClick={() => write({ status: "all", type: "all", area: "", q: "", view: f.view })}>
              <Icon name="close" size={14} /> {p.clear}
            </button>
          )}
        </div>
        <div className="ex-meta">
          <span aria-live="polite">{p.results(list.length)}</span>
          {f.view !== "units" && (
            <a
              className="link"
              href="?view=units#list"
              onClick={(e) => {
                // Stay on this page: switch to the Units tab (URL ?view=units) and bring the board into view.
                e.preventDefault();
                write({ ...f, status: "all", view: "units" });
                const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                requestAnimationFrame(() => document.getElementById("list")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }));
              }}
            >
              <Icon name="units" size={16} /> {p.allUnits}
            </a>
          )}
        </div>
      </div>

      {f.view === "units" ? (
        <>
          <UnitsBoard key={f.status} initial={f.status} />
          <FloorPlans lang={lang} />
        </>
      ) : list.length === 0 ? (
        <div className="empty">
          <p>{t.projects.none}</p>
          <button type="button" className="btn btn-line btn-sm" onClick={() => write({ status: "all", type: "all", area: "", q: "", view: "cards" })}>
            {t.projects.reset}
          </button>
        </div>
      ) : (
        <div className="pgrid">
          {list.map((m) => <ModelCard key={m.key} m={m} />)}
        </div>
      )}
    </div>
  );
}

function FromUrl() {
  return <Explorer f={read(useSearchParams())} />;
}

export default function ProjectsExplorer() {
  // The page is static; filters come from the URL on the client. The fallback renders the unfiltered grid.
  return (
    <Suspense fallback={<Explorer f={read(null)} />}>
      <FromUrl />
    </Suspense>
  );
}

