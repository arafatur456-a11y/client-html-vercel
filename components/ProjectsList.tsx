"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { KINDS, useLang } from "./LangContext";
import { Icon } from "./Icons";
import ProjectCard from "./ProjectCard";
import ProjectMap from "./ProjectMap";
import { KIND_LABEL, PROJECTS, type Kind, type Project, type ProjectStatus } from "@/lib/data";

type Status = ProjectStatus | "all";
type View = "cards" | "map";
type Filters = { status: Status; type: Kind | "all"; q: string; view: View };
/** "All" plus only the statuses Wasm's projects actually have, so no filter ever shows an empty 0. */
const STATUSES: Status[] = ["all", ...new Set(PROJECTS.map((p) => p.status))];

function read(sp: URLSearchParams | null): Filters {
  const g = (k: string) => sp?.get(k) ?? "";
  return {
    status: STATUSES.includes(g("status") as Status) ? (g("status") as Status) : "all",
    type: KINDS.includes(g("type") as Kind) ? (g("type") as Kind) : "all",
    q: g("q"),
    view: g("view") === "map" ? "map" : "cards",
  };
}

/** Filters live in the query string, so a filtered view can be shared. */
function write(f: Filters) {
  const sp = new URLSearchParams();
  if (f.status !== "all") sp.set("status", f.status);
  if (f.type !== "all") sp.set("type", f.type);
  if (f.q.trim()) sp.set("q", f.q);
  if (f.view !== "cards") sp.set("view", f.view);
  const qs = sp.toString();
  window.history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : "") + window.location.hash);
}

const norm = (s: string) => s.toLowerCase().replace(/[\u064B-\u0652]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").trim();

function matches(f: Filters, p: Project) {
  if (f.status !== "all" && p.status !== f.status) return false;
  if (f.type !== "all" && !p.kinds.includes(f.type)) return false;
  if (f.q.trim()) {
    const hay = norm([p.name.ar, p.name.en, p.district.ar, p.district.en, p.city.ar, p.city.en, p.address.ar, p.address.en].join(" "));
    if (!norm(f.q).split(/\s+/).every((w) => hay.includes(w))) return false;
  }
  return true;
}

function List({ f }: { f: Filters }) {
  const { t, lang } = useLang();
  const p = t.pages;
  const set = (patch: Partial<Filters>) => write({ ...f, ...patch });
  const list = useMemo(() => PROJECTS.filter((x) => matches(f, x)), [f]);
  const countFor = (s: Status) => PROJECTS.filter((x) => matches({ ...f, status: s }, x)).length;
  const filtered = f.status !== "all" || f.type !== "all" || !!f.q.trim();
  const label = (s: Status) => (s === "all" ? p.status.all : t.map.status[s]);

  return (
    <div id="list" className="explorer">
      <div className="ex-bar">
        <div className="ex-search">
          <Icon name="search" size={18} />
          <input type="search" value={f.q} placeholder={p.list.searchPh} aria-label={p.list.searchPh} onChange={(e) => set({ q: e.target.value })} />
        </div>
        <div className="pills" role="group" aria-label={p.projects.title}>
          {STATUSES.map((s) => (
            <button key={s} type="button" className={"pill" + (f.status === s ? " is-on" : "")} aria-pressed={f.status === s} onClick={() => set({ status: s })}>
              {label(s)} <span>{countFor(s)}</span>
            </button>
          ))}
        </div>
        <div className="seg" role="group" aria-label={p.views.cards + " / " + p.views.map}>
          <button type="button" aria-pressed={f.view === "cards"} onClick={() => set({ view: "cards" })}>
            <Icon name="grid" size={16} /> {p.views.cards}
          </button>
          <button type="button" aria-pressed={f.view === "map"} onClick={() => set({ view: "map" })}>
            <Icon name="pin" size={16} /> {p.views.map}
          </button>
        </div>
      </div>
      <div className="ex-sub">
        <div className="ex-selects">
          <label className="mini-sel">
            <span>{t.search.rooms}</span>
            <select value={f.type} onChange={(e) => set({ type: e.target.value as Kind | "all" })}>
              <option value="all">{t.search.any}</option>
              {KINDS.map((k) => <option key={k} value={k}>{KIND_LABEL[k][lang]}</option>)}
            </select>
          </label>
          {filtered && (
            <button type="button" className="link" onClick={() => write({ status: "all", type: "all", q: "", view: f.view })}>
              <Icon name="close" size={14} /> {p.clear}
            </button>
          )}
        </div>
        <div className="ex-meta">
          <span aria-live="polite">{p.list.results(list.length)}</span>
        </div>
      </div>

      {f.view === "map" ? (
        <ProjectMap bare />
      ) : list.length === 0 ? (
        <div className="empty">
          <p>{p.list.empty}</p>
          <button type="button" className="btn btn-line btn-sm" onClick={() => write({ status: "all", type: "all", q: "", view: "cards" })}>
            {p.list.reset}
          </button>
        </div>
      ) : (
        <div className="pgrid prj-grid">
          {list.map((x) => <ProjectCard key={x.slug} p={x} />)}
        </div>
      )}
    </div>
  );
}

function FromUrl() {
  return <List f={read(useSearchParams())} />;
}

/** Project listing with status tabs, unit-type filter, search and a cards/map switch. */
export default function ProjectsList() {
  return (
    <Suspense fallback={<List f={read(null)} />}>
      <FromUrl />
    </Suspense>
  );
}
