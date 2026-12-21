"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LMap, Marker } from "leaflet";
import { useLang } from "./LangContext";
import { Icon, PoiSvg } from "./Icons";
import { BRAND, IMG, POI, PROJECT_COORDS, SITE, TOTAL_UNITS, countBy, tx } from "@/lib/data";

export default function ProjectMap({ bare = false }: { bare?: boolean }) {
  const { t, lang } = useLang();
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const markers = useRef<Marker[]>([]);
  const [active, setActive] = useState(-1); // -1 = project, 0..n = POI

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !box.current || map.current) return;
      const m = L.map(box.current, { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView(PROJECT_COORDS, 12);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(m);
      const pin = (cls: string) =>
        L.divIcon({ className: "", html: `<span class="pin ${cls}" aria-hidden="true"></span>`, iconSize: [30, 38], iconAnchor: [15, 36], tooltipAnchor: [0, -30] });
      const proj = L.marker(PROJECT_COORDS, { icon: pin("pin-project"), zIndexOffset: 1000, title: tx(BRAND.project, lang) })
        .addTo(m)
        .bindTooltip(tx(BRAND.project, lang), { direction: "top", permanent: true, className: "pin-tip" });
      const pois = POI.map((p) =>
        L.marker(p.coords, { icon: pin("pin-poi"), title: tx(p.name, lang) })
          .addTo(m)
          .bindTooltip(`${tx(p.name, lang)} · ${tx(p.time, lang)}`, { direction: "top" }),
      );
      markers.current = [proj, ...pois];
      m.fitBounds(L.latLngBounds([PROJECT_COORDS, ...POI.map((p) => p.coords)]).pad(0.15));
      map.current = m;
    })();
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
    };
  }, [lang]);

  const focus = (k: number) => {
    setActive(k);
    const mk = markers.current[k + 1];
    if (map.current && mk) {
      map.current.flyTo(mk.getLatLng(), 14, { duration: 0.8 });
      mk.openTooltip();
    }
  };

  const box_ = (
        <div className="mapbox">
          <div className="map-list">
            <button type="button" className={"ml-item ml-project" + (active === -1 ? " is-on" : "")} onClick={() => focus(-1)}>
              <span className="ml-img" style={{ backgroundImage: `url(${IMG.front})` }} />
              <span className="ml-txt">
                <span className="badge badge-ok">{t.map.projectStatus}</span>
                <b>{tx(BRAND.project, lang)}</b>
                <small>
                  <Icon name="pin" size={13} /> {tx(SITE.address, lang)}
                </small>
                <small>
                  {TOTAL_UNITS} {t.hero.units} · {countBy("available")} {t.hero.available}
                </small>
              </span>
            </button>
            <div className="ml-label">{t.map.nearby}</div>
            {POI.map((p, k) => (
              <button type="button" key={p.icon} className={"ml-item" + (active === k ? " is-on" : "")} onClick={() => focus(k)}>
                <span className="ml-ic">
                  <PoiSvg name={p.icon} />
                </span>
                <span className="ml-txt">
                  <b>{tx(p.name, lang)}</b>
                </span>
                <span className="ml-time">{tx(p.time, lang)}</span>
              </button>
            ))}
            <p className="fine">{t.map.approx}</p>
          </div>
          <div className="map-canvas" ref={box} role="region" aria-label={t.map.title} />
        </div>
  );
  if (bare) return box_;
  return (
    <section className="sec sec-alt" id="map">
      <div className="wrap">
        <div className="head head-row">
          <div>
            <span className="eyebrow">{t.map.eyebrow}</span>
            <h2>{t.map.title}</h2>
            <p>{t.map.lead}</p>
          </div>
          <a className="link" href={SITE.mapUrl} target="_blank" rel="noopener">
            <Icon name="pin" size={16} /> {t.map.open}
          </a>
        </div>
        {box_}
      </div>
    </section>
  );
}
