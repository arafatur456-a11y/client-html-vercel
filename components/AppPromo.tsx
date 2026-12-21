"use client";

import { useHome } from "./HomeContext";
import { AppleSvg, Icon, PlaySvg } from "./Icons";
import { IMG, SITE, tx, BRAND } from "@/lib/data";

export default function AppPromo() {
  const { t, lang } = useHome();
  const stores = [
    { href: SITE.appStore, label: t.app.store, icon: <AppleSvg /> },
    { href: SITE.googlePlay, label: t.app.play, icon: <PlaySvg /> },
  ];
  return (
    <section className="sec" id="app">
      <div className="wrap">
        <div className="appcard">
          <div className="app-copy">
            <span className="eyebrow eyebrow-light">{t.app.eyebrow}</span>
            <h2>{t.app.title}</h2>
            <p>{t.app.desc}</p>
            <div className="stores">
              {stores.map((s) =>
                s.href ? (
                  <a key={s.label} className="store" href={s.href} target="_blank" rel="noopener">
                    {s.icon}
                    <span><small>{t.app.get}</small>{s.label}</span>
                  </a>
                ) : (
                  <span key={s.label} className="store is-soon" aria-disabled="true">
                    {s.icon}
                    <span><small>{t.app.soon}</small>{s.label}</span>
                  </span>
                ),
              )}
            </div>
          </div>
          <div className="phone" aria-hidden="true">
            <div className="phone-screen">
              <div className="ps-top">
                <img src={IMG.symbol} alt="" width={40} height={22} />
                <small>{t.app.mock.hi}</small>
              </div>
              <div className="ps-hero" style={{ backgroundImage: `url(${IMG.front})` }}>
                <span>{tx(BRAND.project, lang)} · {t.app.mock.unit} 204</span>
              </div>
              <div className="ps-row"><span>{t.app.mock.status}</span><b>{t.app.mock.progress}</b></div>
              <div className="ps-bar"><i /></div>
              <div className="ps-row"><span>{t.app.mock.warranty}</span><b>{t.app.mock.years}</b></div>
              <div className="ps-btn"><Icon name="shield" size={14} /> {t.app.mock.request}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
