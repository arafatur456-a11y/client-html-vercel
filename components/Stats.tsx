"use client";

import { useLang } from "./LangContext";

export default function Stats() {
  const { t } = useLang();
  return (
    <section className="stats-sec">
      <div className="wrap stats">
        {t.stats.map((s) => (
          <div className="stat" key={s.l}>
            <b>{s.n}</b>
            <span>{s.l}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
