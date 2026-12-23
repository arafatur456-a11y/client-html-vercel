"use client";

import { useState } from "react";
import { useLang } from "./LangContext";
import { Icon } from "./Icons";
import { waUrl } from "@/lib/data";
import { normalizeSaudiMobile } from "@/lib/phone";

export default function LeadBanner() {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [ok, setOk] = useState(true);
  const [err, setErr] = useState("");
  const [url, setUrl] = useState<string | null>(null);

  return (
    <section className="sec sec-tight">
      <div className="wrap">
        <div className="leadbar">
          <div className="lead-copy">
            <h2>{t.lead.title}</h2>
            <p>{t.lead.desc}</p>
          </div>
          <form
            className="lead-form"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              setUrl(null);
              const p = normalizeSaudiMobile(phone);
              if (name.trim().length < 2) return setErr(t.errors.name);
              if (!p) return setErr(t.errors.phone);
              if (!ok) return setErr(t.errors.consent);
              setErr("");
              setUrl(waUrl(t.lead.msg(name.trim(), p)));
            }}
          >
            <div className="lead-fields">
              <input aria-label={t.lead.name} placeholder={t.lead.name} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
              <input aria-label={t.contact.mobile} placeholder={t.lead.phone} type="tel" inputMode="tel" dir="ltr" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <button className="btn btn-brass" type="submit">{t.lead.btn}</button>
            </div>
            <label className="check check-light">
              <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
              <span>{t.lead.consent}</span>
            </label>
            <div aria-live="polite" className="lead-msg">
              {err && <span className="err-light">{err}</span>}
              {url && (
                <span>
                  {t.lead.done}{" "}
                  <a href={url} target="_blank" rel="noopener noreferrer" className="link link-light">{t.lead.open} <Icon name="arrow" size={14} className="flip" /></a>
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
