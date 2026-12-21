"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { AREA_BANDS, useHome, type Filter } from "./HomeContext";
import { Icon } from "./Icons";
import {
  FLOOR_NAME,
  FLOOR_NOTE,
  KIND_LABEL,
  MODELS,
  SITE,
  UNITS,
  availableOf,
  modelByKey,
  money,
  tx,
  unitLabel,
  unitsOf,
  type Kind,
  type Model,
  type ModelKey,
  type Unit,
} from "@/lib/data";

const PILLS: (Kind | "all")[] = ["all", "studio", "2br", "3br", "roof"];

export default function Projects() {
  const { t, lang, filter, setFilter, setModel, setUnit, unit, scrollTo } = useHome();
  // The board view is tied to the filter it was opened under, so any new search falls back to cards.
  const [boardFor, setBoardFor] = useState<Filter | null>(null);
  const view = boardFor === filter ? "board" : "cards";
  const setView = (v: "cards" | "board") => setBoardFor(v === "board" ? filter : null);
  const [open, setOpen] = useState<ModelKey | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  const list = useMemo(
    () =>
      MODELS.filter((m) => {
        if (filter.kind !== "all" && m.kind !== filter.kind) return false;
        if (filter.area !== "") {
          const [lo, hi] = AREA_BANDS[+filter.area];
          if (m.area < lo || m.area >= hi) return false;
        }
        return true;
      }),
    [filter],
  );

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const book = (k: ModelKey) => {
    setModel(k);
    setOpen(null);
    scrollTo("contact");
  };

  const pickUnit = (u: Unit) => {
    if (u.status !== "available") return;
    setUnit(u.id);
    if (u.model) setModel(u.model);
    scrollTo("contact");
  };

  const m = open ? modelByKey(open) : null;

  return (
    <section className="sec" id="projects">
      <div className="wrap">
        <div className="head head-row">
          <div>
            <span className="eyebrow">{t.projects.eyebrow}</span>
            <h2>{t.projects.title}</h2>
            <p>{t.projects.lead}</p>
          </div>
        </div>
        <div className="toolbar">
          <div className="pills" role="group" aria-label={t.projects.eyebrow}>
            {PILLS.map((k) => {
              const n = k === "all" ? MODELS.length : MODELS.filter((x) => x.kind === k).length;
              const on = filter.kind === k && view === "cards";
              return (
                <button key={k} type="button" className={"pill" + (on ? " is-on" : "")} aria-pressed={on} onClick={() => setFilter({ kind: k, area: "" })}>
                  {t.projects.pills[k]} <span>{n}</span>
                </button>
              );
            })}
          </div>
          <div className="seg" role="group">
            <button type="button" aria-pressed={view === "cards"} onClick={() => setView("cards")}>
              <Icon name="grid" size={16} /> {t.projects.cards}
            </button>
            <button type="button" aria-pressed={view === "board"} onClick={() => setView("board")}>
              <Icon name="units" size={16} /> {t.projects.board}
            </button>
          </div>
        </div>

        <span id="units" className="anchor" />
        {view === "cards" ? (
          <>
            {list.length === 0 ? (
              <div className="empty">
                <p>{t.projects.none}</p>
                <button type="button" className="btn btn-line btn-sm" onClick={() => setFilter({ kind: "all", area: "" })}>{t.projects.reset}</button>
              </div>
            ) : (
              <div className="pgrid">
                {list.map((x) => (
                  <ModelCard key={x.key} m={x} onOpen={() => setOpen(x.key)} />
                ))}
              </div>
            )}
            {(filter.kind !== "all" || filter.area !== "") && list.length > 0 && (
              <div className="center">
                <button type="button" className="btn btn-line" onClick={() => setFilter({ kind: "all", area: "" })}>
                  {t.projects.viewAll} <Icon name="arrow" size={16} className="flip" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="board">
            <div className="board-top">
              <p>{t.projects.boardHint}</p>
              <div className="counts">
                {(["available", "reserved", "sold"] as const).map((s) => (
                  <span key={s}>
                    <i data-s={s} /> {t.projects.status[s]} <b>{UNITS.filter((u) => u.status === s).length}</b>
                  </span>
                ))}
              </div>
            </div>
            {[1, 2, 3, 4, 5].map((f) => (
              <div className="floor" key={f}>
                <div className="fl">
                  <b>{tx(FLOOR_NAME[f], lang)}</b>
                  <small>{tx(FLOOR_NOTE[f], lang)}</small>
                </div>
                <div className="units">
                  {UNITS.filter((u) => u.floor === f).map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      className="unit"
                      data-s={u.status}
                      aria-pressed={unit === u.id}
                      aria-disabled={u.status !== "available" ? true : undefined}
                      aria-label={[`${t.projects.unit} ${unitLabel(u.id, lang)}`, u.model && u.floor < 5 ? `${t.projects.model} ${u.model}` : "", t.projects.status[u.status]].filter(Boolean).join(lang === "ar" ? "، " : ", ")}
                      onClick={() => pickUnit(u)}
                    >
                      {unitLabel(u.id, lang)}
                      <small>
                        {u.model && u.floor < 5 ? u.model + " · " : ""}
                        {t.projects.status[u.status]}
                      </small>
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {SITE.sampleStatus && <p className="fine">{t.projects.sampleNote}</p>}
          </div>
        )}
      </div>

      <dialog ref={dlg} className="modal" onClose={() => setOpen(null)} onClick={(e) => e.target === dlg.current && setOpen(null)} aria-label={t.projects.details}>
        {m && (
          <div className="modal-in">
            <button type="button" className="modal-x" onClick={() => setOpen(null)} aria-label={t.close}>
              <Icon name="close" size={20} />
            </button>
            <div className="modal-plan">
              <img src={m.plan} alt={tx(m.name, lang)} width={m.planW} height={m.planH} />
              <small>{t.projects.planNote}</small>
            </div>
            <div className="modal-info">
              <span className="eyebrow">{tx(KIND_LABEL[m.kind], lang)}</span>
              <h3>{tx(m.name, lang)}</h3>
              <div className="price-box">
                <span>{t.projects.price}</span>
                <b>{money(m.price, lang)}</b>
              </div>
              <dl className="specs">
                <div><dt>{t.projects.area}</dt><dd>{m.area} m²</dd></div>
                {m.built !== undefined && <div><dt>{t.projects.built}</dt><dd>{m.built} m²</dd></div>}
                {m.terrace !== undefined && <div><dt>{t.projects.terrace}</dt><dd>{m.terrace} m²</dd></div>}
                <div className="wide"><dt>{t.projects.facade}</dt><dd>{tx(m.facade, lang)}</dd></div>
              </dl>
              <ul className="rooms">
                {m.rooms.map((r, k) => (
                  <li key={r.en + k}><Icon name="check" size={16} /> {tx(r, lang)}</li>
                ))}
              </ul>
              <button type="button" className="btn btn-brass" onClick={() => book(m.key)}>
                {t.projects.book} <Icon name="arrow" size={18} className="flip" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

function ModelCard({ m, onOpen }: { m: Model; onOpen: () => void }) {
  const { t, lang } = useHome();
  const avail = availableOf(m.key);
  const total = unitsOf(m.key);
  return (
    <article className="pcard">
      <button type="button" className="pcard-img" onClick={onOpen} aria-label={`${t.projects.details}: ${tx(m.name, lang)}`}>
        <img src={m.plan} alt="" width={m.planW} height={m.planH} loading="lazy" />
        <span className={"badge " + (avail > 0 ? "badge-ok" : "badge-muted")}>
          <i className="dot" /> {avail > 0 ? t.projects.availableN(avail) : t.projects.soldOut}
        </span>
        <span className="pcard-key">{m.key}</span>
      </button>
      <div className="pcard-body">
        <div className="pcard-title">
          <div>
            <h3>{tx(m.name, lang)}</h3>
            <small>
              <Icon name="pin" size={13} /> {lang === "ar" ? "شط · حي اللؤلؤ" : "Shatt · Al Lulu"} · {total}{" "}
              {lang === "ar" ? "وحدات" : "units"}
            </small>
          </div>
          <button type="button" className="arrow-btn" onClick={onOpen} aria-label={t.projects.details}>
            <Icon name="arrow" size={18} className="flip" />
          </button>
        </div>
        <dl className="pspecs" style={{ "--n": 3 } as CSSProperties}>
          <div><dt>{t.projects.area}</dt><dd>{m.area} m²</dd></div>
          <div><dt>{t.projects.rooms}</dt><dd>{tx(KIND_LABEL[m.kind], lang)}</dd></div>
          <div><dt>{t.projects.price}</dt><dd>{money(m.price, lang)}</dd></div>
        </dl>
      </div>
    </article>
  );
}
