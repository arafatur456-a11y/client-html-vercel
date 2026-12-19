"use client";

import { useBooking } from "./BookingContext";
import {
  FLOOR_NAME,
  FLOOR_NOTE,
  FLOOR_ORDER,
  ROOF_KEYS,
  SITE,
  STATUS_COLOR,
  STATUS_COUNTS,
  STATUS_LABEL,
  TOTAL_UNITS,
  UNITS,
  unitLabel,
  type Unit,
  type UnitStatus,
} from "@/lib/data";

const ORDER: UnitStatus[] = ["available", "reserved", "sold"];

export default function Units() {
  const { selectedUnit, setSelectedUnit, setChoice, goBook } = useBooking();

  const pick = (u: Unit) => {
    if (u.status !== "available") return;
    setSelectedUnit(u.id);
    if (u.type) setChoice(u.type);
    else if (u.floor === 5) setChoice(ROOF_KEYS[u.n - 1]);
    goBook();
  };

  return (
    <section className="avail" id="units">
      <div className="wrap">
        <div className="avail-top">
          <div className="sec-head">
            <div className="eyebrow">حالة الوحدات</div>
            <h2>
              اختر وحدتك من <span>{TOTAL_UNITS}</span> شقة
            </h2>
            <p>اضغط على أي شقة متاحة لتنتقل إلى نموذج الحجز بها.</p>
          </div>
          <div className="counts" id="counts">
            {ORDER.map((k) => (
              <span key={k}>
                <i style={{ background: STATUS_COLOR[k] }}></i>
                {STATUS_LABEL[k]} <b>{STATUS_COUNTS[k]}</b>
              </span>
            ))}
          </div>
        </div>
        <div className="floors" id="floors">
          {FLOOR_ORDER.map((f) => (
            <div className="floor" key={f}>
              <div className="fl">
                <b>{FLOOR_NAME[f]}</b>
                <small>{FLOOR_NOTE[f]}</small>
              </div>
              <div className="units">
                {UNITS.filter((u) => u.floor === f).map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    className="unit"
                    data-s={u.status}
                    aria-pressed={selectedUnit === u.id}
                    aria-disabled={u.status !== "available" ? true : undefined}
                    aria-label={
                      "وحدة " +
                      unitLabel(u.id) +
                      (u.type ? "، نموذج " + u.type : u.floor === 5 ? "، روف " + u.n : "") +
                      "، " +
                      STATUS_LABEL[u.status]
                    }
                    onClick={() => pick(u)}
                  >
                    {unitLabel(u.id)}
                    <small>
                      {u.type ? u.type + " · " : ""}
                      {STATUS_LABEL[u.status]}
                    </small>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="note" id="sampleNote">
          {SITE.sampleStatus ? "حالة الوحدات الظاهرة هنا مثال تجريبي إلى أن تُدخل الحالة الفعلية من فريق المبيعات." : ""}
        </p>
      </div>
    </section>
  );
}
