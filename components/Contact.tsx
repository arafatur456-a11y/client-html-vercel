"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, type FormEvent } from "react";
import { useLang } from "./LangContext";
import { Icon, WhatsAppSvg } from "./Icons";
import DateField, { formatDate } from "./DateField";
import { IMG, MODELS, SITE, UNITS, fmtPhone, modelByKey, tx, unitLabel, waUrl, type ModelKey, sqm } from "@/lib/data";
import { normalizeSaudiMobile } from "@/lib/phone";

/**
 * "نموذج A · 131 م²" in Arabic. Right-to-left marks (U+200F) after the name and before the area pin the
 * Latin letter and the number in place, so they cannot merge into one left-to-right run. Isolates
 * (U+2066–2069) would be cleaner but Chrome ignores them in a closed <select>. English needs no marks.
 */
const optLabel = (name: string, area: string, rtl: boolean) => (rtl ? `\u200F${name}\u200F · \u200F${area}` : `${name} · ${area}`);

type Init = { model?: ModelKey; unit?: number; tab?: number };

function readInit(sp: URLSearchParams | null): Init {
  const m = sp?.get("model");
  const u = Number(sp?.get("unit"));
  const tab = Number(sp?.get("tab"));
  const unit = UNITS.find((x) => x.id === u && x.status === "available");
  return {
    model: MODELS.some((x) => x.key === m) ? (m as ModelKey) : unit?.model ?? undefined,
    unit: unit?.id,
    tab: [0, 1].includes(tab) ? tab : undefined,
  };
}

function FromUrl({ id }: { id: string }) {
  const init = readInit(useSearchParams());
  // Keyed by the hand-off, so a link to ?tab=1 (e.g. the header CTA) switches the tab even when already on this page.
  return <ContactCard key={`${init.tab ?? 0}-${init.model ?? ""}-${init.unit ?? ""}`} id={id} init={init} />;
}

/** Contact & booking card. Accepts ?model=A&unit=204&tab=1 so other pages can hand off a selection. */
export default function Contact({ id = "contact" }: { id?: string }) {
  return (
    <Suspense fallback={<ContactCard id={id} init={{}} />}>
      <FromUrl id={id} />
    </Suspense>
  );
}

function ContactCard({ id, init }: { id: string; init: Init }) {
  const { t, lang } = useLang();
  const [model, setModel] = useState<ModelKey>(init.model ?? "A");
  const [unit, setUnit] = useState<number | null>(init.unit ?? null);
  const [tab, setTab] = useState(init.tab ?? 0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(true);
  const [errs, setErrs] = useState<{ name?: string; phone?: string; consent?: string }>({});
  const [url, setUrl] = useState<string | null>(null);

  // A link to this same page with ?tab=N (header, footer…) changes nothing in the URL when it is already
  // the current one, so pick the tab straight from the clicked link.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const u = new URL(a.href, window.location.href);
      const n = Number(u.searchParams.get("tab"));
      if (u.pathname === window.location.pathname && u.searchParams.has("tab") && [0, 1].includes(n)) setTab(n);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const p = normalizeSaudiMobile(phone);
    const next = {
      name: name.trim().length < 2 ? t.errors.name : undefined,
      phone: p ? undefined : t.errors.phone,
      consent: ok ? undefined : t.errors.consent,
    };
    setErrs(next);
    setUrl(null);
    if (next.name || next.phone || next.consent || !p) return;
    const m = modelByKey(model);
    const what = tx(m.name, lang);
    const unitStr = unit && unitLabel(unit, lang) !== what ? unitLabel(unit, lang) : "";
    setUrl(waUrl(t.booking(name.trim(), what, unitStr, tab === 0 && date ? formatDate(date, lang) : "", msg.trim(), p, t.contact.tabs[tab])));
  };

  const info = [
    { icon: <Icon name="phone" size={18} />, label: t.contact.phone, value: fmtPhone(SITE.phone), href: "tel:+" + SITE.phone },
    { icon: <Icon name="phone" size={18} />, label: t.contact.phone, value: fmtPhone(SITE.whatsapp), href: "tel:+" + SITE.whatsapp },
    ...(SITE.email ? [{ icon: <Icon name="mail" size={18} />, label: t.contact.email, value: SITE.email, href: "mailto:" + SITE.email }] : []),
    { icon: <Icon name="pin" size={18} />, label: t.contact.address, value: tx(SITE.office.address, lang), href: SITE.office.mapUrl },
    { icon: <Icon name="home" size={18} />, label: t.footer.site, value: tx(SITE.site.address, lang), href: SITE.site.mapUrl },
  ];

  return (
    <section className="sec" id={id}>
      <div className="wrap">
        <div className="ccard">
          <div className="c-info" style={{ backgroundImage: `linear-gradient(180deg, rgba(11,37,49,.86), rgba(11,37,49,.96)), url(${IMG.angle})` }}>
            <span className="eyebrow eyebrow-light">{t.contact.eyebrow}</span>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.lead}</p>
            <ul className="c-list">
              {info.map((i) => (
                <li key={i.href}>
                  <span className="c-ic">{i.icon}</span>
                  <span>
                    <small>{i.label}</small>
                    <a href={i.href} {...(i.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {i.href.startsWith("tel") || i.href.includes("wa.me") ? <bdi dir="ltr">{i.value}</bdi> : i.value}
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <form className="c-form" noValidate onSubmit={submit}>
            <div className="tabs" role="tablist">
              {t.contact.tabs.map((label, k) => (
                <button key={label} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
                  {label}
                </button>
              ))}
            </div>
            <div className="fgrid2">
              <div className="field">
                <label htmlFor="cName">{t.contact.name}</label>
                <input id="cName" autoComplete="name" placeholder={t.contact.namePh} value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errs.name} />
                <span className="err" aria-live="polite">{errs.name}</span>
              </div>
              <div className="field">
                <label htmlFor="cPhone">{t.contact.mobile}</label>
                <input id="cPhone" type="tel" inputMode="tel" dir="ltr" autoComplete="tel" placeholder={t.contact.mobilePh} value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errs.phone} />
                <span className="err" aria-live="polite">{errs.phone}</span>
              </div>
              <div className={tab === 0 ? "field" : "field wide"}>
                <label htmlFor="cModel">{t.contact.project}</label>
                <select id="cModel" value={model} onChange={(e) => {
                  // A hand-picked layout replaces any unit chosen on the board.
                  setModel(e.target.value as ModelKey);
                  setUnit(null);
                }}>
                  <optgroup label={t.contact.apartments}>
                    {MODELS.filter((m) => m.kind !== "roof").map((m) => (
                      <option key={m.key} value={m.key}>{optLabel(tx(m.name, lang), sqm(m.area, lang), lang === "ar")}</option>
                    ))}
                  </optgroup>
                  <optgroup label={t.contact.roofs}>
                    {MODELS.filter((m) => m.kind === "roof").map((m) => (
                      <option key={m.key} value={m.key}>{optLabel(tx(m.name, lang), sqm(m.area, lang), lang === "ar")}</option>
                    ))}
                  </optgroup>
                </select>
              </div>
              {/* Preferred date only applies to a visit; the "Register interest" tab has no date field. */}
              {tab === 0 && (
                <div className="field">
                  <label htmlFor="cDate">{t.contact.date}</label>
                  <DateField id="cDate" value={date} onChange={setDate} lang={lang} />
                </div>
              )}
              <div className="field wide">
                <label htmlFor="cMsg">{t.contact.msgLabel}</label>
                <textarea id="cMsg" rows={3} placeholder={t.contact.msgPh} value={msg} onChange={(e) => setMsg(e.target.value)} />
              </div>
            </div>
            {unit && <p className="picked">{t.contact.picked} {unitLabel(unit, lang)}</p>}
            <label className="check">
              <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
              <span>{t.contact.consent}</span>
            </label>
            <span className="err" aria-live="polite">{errs.consent}</span>
            <button className="btn btn-brass btn-block" type="submit">
              {t.contact.submit} <Icon name="arrow" size={18} className="flip" />
            </button>
            <div aria-live="polite">
              {url && (
                <div className="result">
                  <p>{t.contact.ready}</p>
                  <a className="btn btn-wa" href={url} target="_blank" rel="noopener noreferrer"><WhatsAppSvg size={18} /> {t.contact.open}</a>
                </div>
              )}
            </div>
            <p className="fine"><Icon name="shield" size={14} /> {t.contact.fine}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
