"use client";

import { useLang } from "./LangContext";
import { Icon, type IconName } from "./Icons";
import MobileSlider from "./MobileSlider";

const ICONS: IconName[] = ["search", "calCheck", "contract", "keyFlat"];

export default function Process() {
  const { t } = useLang();
  return (
    <section className="sec sec-alt" id="process">
      <div className="wrap">
        <div className="head head-center">
          <span className="eyebrow">{t.process.eyebrow}</span>
          <h2>{t.process.title}</h2>
          <p>{t.process.lead}</p>
        </div>
        <MobileSlider as="ol" className="steps" label={t.process.title} autoplay>
          {t.process.steps.map((s, k) => (
            <li className="step" key={s.t}>
              <span className="step-ic"><Icon name={ICONS[k]} size={26} weight={1.5} /></span>
              {/* "01 | title": a flex row, so the number leads in reading order (right in Arabic, left in English). */}
              <b className="step-t">
                <span className="step-n">{String(k + 1).padStart(2, "0")}</span>
                <span className="step-sep" aria-hidden="true" />
                <span>{s.t}</span>
              </b>
              <p>{s.d}</p>
            </li>
          ))}
        </MobileSlider>
      </div>
    </section>
  );
}
