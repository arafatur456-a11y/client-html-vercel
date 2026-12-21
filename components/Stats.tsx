"use client";

import { useLang } from "./LangContext";
import CountUp from "./CountUp";

export default function Stats() {
  const { t } = useLang();
  return (
    <section className="stats-sec">
      <div className="wrap stats">
        {t.stats.map((s) => (
          <div className="stat" key={s.l}>
            <b>{/^\d+$/.test(s.n) ? <CountUp to={+s.n} /> : s.n}</b>
            <span>{s.l}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
