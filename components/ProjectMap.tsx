"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Map as LMap, Marker } from "leaflet";
import { useLang } from "./LangContext";
import { Icon, PoiSvg } from "./Icons";
import { POI, PROJECTS, money, range, tx, type Project, type ProjectStatus } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/motion";

/** Items in the side list, in order: Wasm projects first, then nearby landmarks. */
type Item = { kind: "project"; p: Project } | { kind: "poi"; p: (typeof POI)[number] };
const ITEMS: Item[] = [...PROJECTS.map((p) => ({ kind: "project" as const, p })), ...POI.map((p) => ({ kind: "poi" as const, p }))];
/** Only statuses Wasm currently has on the map appear in the legend (today: under development). */
const STATUSES: ProjectStatus[] = [...new Set(PROJECTS.map((p) => p.status))];
const BADGE: Record<ProjectStatus, string> = { available: "badge-ok", development: "badge-warn", sold: "badge-muted" };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export default function ProjectMap({ bare = false }: { bare?: boolean }) {
  const { t, lang, href } = useLang();
  const router = useRouter();
  const canvas = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const markers = useRef<Marker[]>([]);
  const [active, setActive] = useState(0);
  const focusRef = useRef<(k: number, fromMap: boolean) => void>(() => {});

  /** Rich popup card for a project pin; a plain one for landmarks. */
  const popupHtml = (it: Item) => {
    if (it.kind === "poi") {
      return `<div class="mp mp-poi" dir="${t.dir}"><b>${esc(tx(it.p.name, lang))}</b><span>${esc(t.map.landmark)} · ${esc(tx(it.p.time, lang))} ${esc(t.map.drive)}</span><a class="link" href="${esc(it.p.url)}" target="_blank" rel="noopener noreferrer">${esc(t.map.directions)}</a></div>`;
    }
    const p = it.p;
    const specs = [
      `${p.units} ${t.map.units}`,
      `${p.available} ${t.map.availableN}`,
      `${p.layouts} ${t.map.layouts}`,
      `${range(p.areaMin, p.areaMax, lang)} ${lang === "ar" ? "م²" : "m²"}`,
    ];
    return `<div class="mp" dir="${t.dir}">
      <div class="mp-img" style="background-image:url(${p.img})"><span class="badge ${BADGE[p.status]}"><i class="dot"></i> ${esc(t.map.status[p.status])}</span></div>
      <div class="mp-body">
        <b>${esc(tx(p.name, lang))}</b>
        <small>${esc(tx(p.address, lang))}</small>
        <ul>${specs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <a class="link mp-dir" href="${esc(p.mapUrl)}" target="_blank" rel="noopener noreferrer">${esc(t.map.directions)}</a>
        <div class="mp-foot"><span>${esc(t.map.from)} <b>${esc(money(p.priceFrom, lang))}</b></span>
        <a class="btn btn-brass btn-sm" data-nav href="${href("/projects/" + p.slug)}">${esc(t.map.details)}</a></div>
      </div>
    </div>`;
  };

  const focus = (k: number, fromMap: boolean) => {
    setActive(k);
    const m = map.current;
    const mk = markers.current[k];
    markers.current.forEach((x, j) => x.getElement()?.classList.toggle("is-active", j === k));
    if (m && mk) {
      const target = mk.getLatLng();
      const zoom = Math.max(m.getZoom(), ITEMS[k].kind === "project" ? 14 : 13);
      if (fromMap || prefersReducedMotion()) {
        mk.openPopup();
      } else {
        m.closePopup();
        m.once("moveend", () => mk.openPopup());
        m.flyTo(target, zoom, { duration: 0.9 });
      }
    }
    // Keep the matching card visible inside the list without scrolling the page.
    const el = list.current?.querySelector<HTMLElement>(`[data-k="${k}"]`);
    const box = list.current;
    if (el && box) {
      const top = el.offsetTop - box.offsetTop;
      const vertical = box.scrollHeight > box.clientHeight;
      if (vertical && (top < box.scrollTop || top + el.offsetHeight > box.scrollTop + box.clientHeight)) {
        box.scrollTo({ top: top - 12, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
    }
  };

  // Leaflet's click handlers are bound once; point them at the latest `focus`.
  useEffect(() => {
    focusRef.current = focus;
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !canvas.current || map.current) return;
      const m = L.map(canvas.current, { scrollWheelZoom: false, zoomControl: false, attributionControl: true });
      L.control.zoom({ position: lang === "ar" ? "topright" : "topleft", zoomInTitle: t.map.zoomIn, zoomOutTitle: t.map.zoomOut }).addTo(m);
      m.attributionControl.setPrefix(false);
      m.on("popupopen", (e) => e.popup.getElement()?.querySelector(".leaflet-popup-close-button")?.setAttribute("aria-label", t.map.closePopup));
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(m);
      markers.current = ITEMS.map((it, k) => {
        const project = it.kind === "project";
        const icon = L.divIcon({
          className: "pin-wrap",
          html: project ? `<span class="pin pin-${it.p.status}"></span>` : `<span class="pin-poi"></span>`,
          iconSize: project ? [34, 44] : [26, 26],
          iconAnchor: project ? [17, 42] : [13, 13],
          popupAnchor: project ? [0, -40] : [0, -14],
        });
        const mk = L.marker(it.p.coords, { icon, title: tx(it.p.name, lang), zIndexOffset: project ? 1000 : 0, keyboard: true })
          .addTo(m)
          .bindPopup(popupHtml(it), { className: "map-pop", maxWidth: 300, minWidth: project ? 260 : 160, autoPanPadding: [24, 24] });
        mk.on("click", () => focusRef.current(k, true));
        return mk;
      });
      m.fitBounds(L.latLngBounds(ITEMS.map((it) => it.p.coords)).pad(0.15));
      markers.current[0]?.getElement()?.classList.add("is-active");
      // Popup CTA links are plain HTML: route them through Next for client-side navigation.
      canvas.current.addEventListener("click", (e) => {
        const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-nav]");
        if (a) {
          e.preventDefault();
          router.push(a.getAttribute("href")!);
        }
      });
      map.current = m;
    })();
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
    };
    // popupHtml depends only on lang-derived values; rebuild the map when the language changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const box_ = (
    <div className="mapwrap">
      <div className="map-bar">
      <ul className="map-legend" aria-label={t.map.legend}>
        {STATUSES.map((s) => (
          <li key={s}>
            <i className={"lg lg-" + s} /> {t.map.status[s]}
          </li>
        ))}
        <li>
          <i className="lg lg-poi" /> {t.map.landmark}
        </li>
      </ul>
      <a className="link map-open" href={PROJECTS[0].mapUrl} target="_blank" rel="noopener noreferrer">
        <Icon name="pin" size={16} /> {t.map.open}
      </a>
      </div>
      <div className="mapbox">
        <div className="map-list" ref={list}>
          <div className="ml-label">{t.map.projects}</div>
          {ITEMS.map((it, k) =>
            it.kind === "project" ? (
              <button type="button" key={it.p.slug} data-k={k} className={"ml-item ml-project" + (active === k ? " is-on" : "")} aria-pressed={active === k} onClick={() => focus(k, false)}>
                <span className="ml-img" style={{ backgroundImage: `url(${it.p.img})` }} />
                <span className="ml-txt">
                  <span className={"badge " + BADGE[it.p.status]}>
                    <i className="dot" /> {t.map.status[it.p.status]}
                  </span>
                  <b>{tx(it.p.name, lang)}</b>
                  <small>
                    <Icon name="pin" size={13} /> {tx(it.p.district, lang)}{lang === "ar" ? "، " : ", "}{tx(it.p.city, lang)}
                  </small>
                  <small>
                    {it.p.units} {t.map.units} · {it.p.available} {t.map.availableN} · {range(it.p.areaMin, it.p.areaMax, lang)} {lang === "ar" ? "م²" : "m²"}
                  </small>
                </span>
              </button>
            ) : (
              <div key={it.p.icon} className="ml-group">
                {k === PROJECTS.length && <div className="ml-label">{t.map.nearby}</div>}
                <div className="ml-row">
                  <button type="button" data-k={k} className={"ml-item" + (active === k ? " is-on" : "")} aria-pressed={active === k} onClick={() => focus(k, false)}>
                    <span className="ml-ic">
                      <PoiSvg name={it.p.icon} />
                    </span>
                    <span className="ml-txt">
                      <b>{tx(it.p.name, lang)}</b>
                    </span>
                    <span className="ml-time">{tx(it.p.time, lang)}</span>
                  </button>
                  <a className="ml-go" href={it.p.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.map.directions}: ${tx(it.p.name, lang)}`} title={t.map.directions}>
                    <Icon name="arrow" size={16} className="flip" />
                  </a>
                </div>
              </div>
            ),
          )}
          <p className="fine">{t.map.approx}</p>
        </div>
        <div className="map-canvas" ref={canvas} role="region" aria-label={t.map.title} />
      </div>
    </div>
  );
  if (bare) return box_;
  return (
    <section className="sec sec-alt" id="map">
      <div className="wrap">
        <div className="head">
          <span className="eyebrow">{t.map.eyebrow}</span>
          <h2>{t.map.title}</h2>
          <p>{t.map.lead}</p>
        </div>
        {box_}
      </div>
    </section>
  );
}
