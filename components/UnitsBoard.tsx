"use client";

import { useRouter } from "next/navigation";
import { useLang } from "./LangContext";
import { FLOOR_NAME, FLOOR_NOTE, SITE, UNITS, tx, unitLabel, type ModelKey, type Unit } from "@/lib/data";

/** Floor-by-floor unit status. Clicking an available unit opens the booking form with it preselected. */
export default function UnitsBoard({ model }: { model?: ModelKey }) {
  const { t, lang, href } = useLang();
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
        <div className="counts">
          {(["available", "reserved", "sold"] as const).map((s) => (
            <span key={s}>
              <i data-s={s} /> {t.projects.status[s]} <b>{units.filter((u) => u.status === s).length}</b>
            </span>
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
                className="unit"
                data-s={u.status}
                aria-disabled={u.status !== "available" ? true : undefined}
                aria-label={[`${t.projects.unit} ${unitLabel(u.id, lang)}`, u.model && u.floor < 5 ? `${t.projects.model} ${u.model}` : "", t.projects.status[u.status]].filter(Boolean).join(sep)}
                onClick={() => pick(u)}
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
  );
}
