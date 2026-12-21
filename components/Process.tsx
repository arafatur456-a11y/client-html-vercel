"use client";

import { useLang } from "./LangContext";
import { Icon, type IconName } from "./Icons";

const ICONS: IconName[] = ["search", "eye", "doc", "key"];

export default function Process() {
  const { t } = useLang();
  return (
    <section className="sec sec-alt" id="process">
      <div className="wrap">
        <div className="head head-center">
          <span className="eyebrow">{t.process.eyebrow}</span>
          <h2>{t.process.title}</h2>
        </div>
        <ol className="steps">
          {t.process.steps.map((s, k) => (
            <li className="step" key={s.t}>
              <span className="step-ic"><Icon name={ICONS[k]} size={24} /></span>
              <span className="step-n">{String(k + 1).padStart(2, "0")}</span>
              <b>{s.t}</b>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
