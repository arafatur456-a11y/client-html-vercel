import type { CSSProperties } from "react";
import { FEATURE_GROUPS } from "@/lib/data";

export default function Features() {
  return (
    <section id="features" className="feat-sec">
      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">مميزات المشروع</div>
          <h2>25 ميزة في مشروع شط</h2>
          <p>من التشطيبات والتقنية إلى مرافق السكان والعزل.</p>
        </div>
        <div className="fgrid">
          {FEATURE_GROUPS.map((g) => (
            <div className="fgroup" key={g.title}>
              <h3>{g.title}</h3>
              {g.items.map((it) => (
                <div className="fitem" key={it.title}>
                  <span className="ic" aria-hidden="true" style={{ "--m": `url(${it.icon})` } as CSSProperties}></span>
                  <div>
                    <b>{it.title}</b>
                    {it.sub && <small>{it.sub}</small>}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
