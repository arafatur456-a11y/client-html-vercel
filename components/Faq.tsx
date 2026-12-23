"use client";

import { useLang } from "./LangContext";
import { Icon, WhatsAppSvg } from "./Icons";
import { waUrl } from "@/lib/data";
import { FAQ } from "@/lib/i18n";

export default function Faq() {
  const { t, lang } = useLang();
  return (
    <section className="sec sec-alt" id="faq">
      <div className="wrap faq">
        <div className="faq-intro">
          <span className="eyebrow">{t.faq.eyebrow}</span>
          <h2>{t.faq.title}</h2>
          <p>{t.faq.lead}</p>
          <a className="btn btn-wa" href={waUrl(t.waHello)} target="_blank" rel="noopener noreferrer">
            <WhatsAppSvg size={18} /> {t.faq.ask}
          </a>
        </div>
        <div className="faq-list">
          {FAQ[lang].map((f, k) => (
            <details key={f.q} open={k === 0}>
              <summary>
                <span>{f.q}</span>
                <Icon name="plus" size={18} className="faq-ic" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
