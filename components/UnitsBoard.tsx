"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLang } from "./LangContext";
import { FLOOR_NAME, FLOOR_NOTE, SITE, UNITS, tx, unitLabel, type ModelKey, type Unit, type UnitStatus, UNIT_STATUSES } from "@/lib/data";

type Show = UnitStatus | "all";
const SHOW: Show[] = ["all", ...UNIT_STATUSES];

/**
 * Floor-by-floor unit status with an All / Available / Pending / Sold filter (units that don't match are dimmed,
 * so the floor layout stays readable). Clicking an available unit opens the booking form with it preselected.
 */
export default function UnitsBoard({ model, initial = "all" }: { model?: ModelKey; initial?: Show }) {
  const { t, lang, href } = useLang();
  const [show, setShow] = useState<Show>(initial);
  const router = useRouter();
  const floors = model ? [...new Set(UNITS.filter((u) => u.model === model).map((u) => u.floor))] : [1, 2, 3, 4, 5];
  const units = model ? UNITS.filter((u) => u.model === model) : UNITS;
  const sep = lang === "ar" ? "، " : ", ";

  const pick = (u: Unit) => {
    if (u.status !== "available") return;
    const q = new URLSearchParams({ unit: String(u.id), ...(u.model ? { model: u.model } : {}) });
    router.push(href("/contact?" + q.toString()) + "#book");
  };

  return (
    <div className="board">
      <div className="board-top">
        <p>{t.projects.boardHint}</p>
        <div className="counts" role="group" aria-label={t.projects.board}>
          {SHOW.map((s) => (
            <button key={s} type="button" className="ub-pill" data-s={s} aria-pressed={show === s} onClick={() => setShow(s)}>
              {s !== "all" && <i aria-hidden="true" />}
              <span>{s === "all" ? t.projects.allUnits : t.projects.status[s]}</span>
              <b>{s === "all" ? units.length : units.filter((u) => u.status === s).length}</b>
            </button>
          ))}
        </div>
      </div>
      {floors.map((f) => (
        <div className="floor" key={f}>
          <div className="fl">
            <b>{tx(FLOOR_NAME[f], lang)}</b>
            {!model && <small>{tx(FLOOR_NOTE[f], lang)}</small>}
          </div>
          <div className="units">
            {units.filter((u) => u.floor === f).map((u) => (
              <button
                key={u.id}
                type="button"
                className={"unit" + (show !== "all" && u.status !== show ? " is-dim" : "")}
                data-s={u.status}
                aria-disabled={u.status !== "available" ? true : undefined}
                aria-label={[`${t.projects.unit} ${unitLabel(u.id, lang)}`, u.model && u.floor < 5 ? `${t.projects.model} ${u.model}` : "", t.projects.status[u.status]].filter(Boolean).join(sep)}
                onClick={() => pick(u)}
              >
                {unitLabel(u.id, lang)}
                <small>
                  <span>{t.projects.status[u.status]}</span>
                  {u.model && u.floor < 5 && <bdi className="u-model">{u.model}</bdi>}
                </small>
              </button>
            ))}
          </div>
        </div>
      ))}
      {SITE.sampleStatus && <p className="fine">{t.projects.sampleNote}</p>}
    </div>
  );
}
