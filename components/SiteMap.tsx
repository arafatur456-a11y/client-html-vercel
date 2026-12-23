"use client";

import { useEffect, useRef } from "react";
import { useLang } from "./LangContext";
import { PROJECT_COORDS, SHATT, SITE, tx } from "@/lib/data";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Contact-page map: the Shatt site pin and, once SITE.office.coords is set, the office pin. Same tiles,
 * pins, popups, zoom control and dark-mode treatment as the home map (ProjectMap).
 */
export default function SiteMap() {
  const { t, lang } = useLang();
  const el = useRef<HTMLDivElement>(null);
  const c = t.pages.contact;

  useEffect(() => {
    let cancelled = false;
    let map: import("leaflet").Map | null = null;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !el.current) return;
      const m = L.map(el.current, { scrollWheelZoom: false, zoomControl: false });
      map = m;
      L.control.zoom({ position: lang === "ar" ? "topright" : "topleft", zoomInTitle: t.map.zoomIn, zoomOutTitle: t.map.zoomOut }).addTo(m);
      m.attributionControl.setPrefix(false);
      m.on("popupopen", (e) => e.popup.getElement()?.querySelector(".leaflet-popup-close-button")?.setAttribute("aria-label", t.map.closePopup));
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(m);

      const pins = [
        { coords: PROJECT_COORDS, name: tx(SHATT.name, lang), sub: tx(SITE.site.address, lang), url: SITE.site.mapUrl, project: true },
        ...(SITE.office.coords ? [{ coords: SITE.office.coords, name: c.hqTitle, sub: tx(SITE.office.address, lang), url: SITE.office.mapUrl, project: false }] : []),
      ];
      const markers = pins.map((p) =>
        L.marker(p.coords, {
          icon: L.divIcon({
            className: "pin-wrap",
            html: p.project ? `<span class="pin pin-${SHATT.status}"></span>` : `<span class="pin-poi"></span>`,
            iconSize: p.project ? [34, 44] : [26, 26],
            iconAnchor: p.project ? [17, 42] : [13, 13],
            popupAnchor: p.project ? [0, -40] : [0, -14],
          }),
          title: p.name,
          keyboard: true,
          zIndexOffset: p.project ? 1000 : 0,
        })
          .addTo(m)
          .bindPopup(
            `<div class="mp mp-poi" dir="${t.dir}"><b>${esc(p.name)}</b><span>${esc(p.sub)}</span><a class="link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(t.map.directions)}</a></div>`,
            { className: "map-pop", maxWidth: 280, minWidth: 180, autoPanPadding: [24, 24] },
          ),
      );
      markers[0].getElement()?.classList.add("is-active");
      if (pins.length > 1) m.fitBounds(L.latLngBounds(pins.map((p) => p.coords)).pad(0.25));
      else m.setView(PROJECT_COORDS, 14);
    })();
    return () => {
      cancelled = true;
      map?.remove();
    };
    // Rebuilt when the language changes (popup text and control placement).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return <div className="map-canvas site-map" ref={el} role="region" aria-label={`${c.site}: ${c.siteTitle}`} />;
}
