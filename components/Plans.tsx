"use client";

import { useState, type CSSProperties } from "react";
import { useBooking } from "./BookingContext";
import {
  ROOF_FEATS,
  ROOF_KEYS,
  ROOFS,
  TYPE_KEYS,
  TYPES,
  money,
  roomIcon,
  type RoofKey,
  type TypeKey,
} from "@/lib/data";

type Group = "floors" | "roofs";

const PL_TXT: Record<Group, [eyebrow: string, title: string, lead: string, note: string]> = {
  floors: ["النماذج والمساقط", "سبعة نماذج من A إلى G", "تتكرر النماذج في الأدوار الثاني والثالث والرابع، بمساحاتها وأسعارها.", "المساحات تقريبية. مخطط الدور الأول يُضاف عند اعتماده."],
  roofs: ["الروفات", "أربعة روفات بأسطحها الخاصة", "روف 1 إلى روف 4، لكل منها مسقطه ومساحة بنائه وسطحه وسعره.", "المساحات تقريبية."],
};

function Rooms({ items }: { items: string[] }) {
  return (
    <div className="rooms">
      {items.map((p, i) => (
        <div className="room" key={p + i}>
          <span className="ric" aria-hidden="true" style={{ "--m": `url(${roomIcon(p)})` } as CSSProperties}></span>
          <span dir="rtl">{p}</span>
        </div>
      ))}
    </div>
  );
}

export default function Plans() {
  const { setChoice, goBook } = useBooking();
  const [group, setGroup] = useState<Group>("floors");
  const [curType, setCurType] = useState<TypeKey>("A");
  const [curRoof, setCurRoof] = useState<RoofKey>("R1");
  const txt = PL_TXT[group];
  const t = TYPES[curType];
  const r = ROOFS[curRoof];

  return (
    <section id="plans">
      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow" id="plEyebrow">{txt[0]}</div>
          <h2 id="plTitle">{txt[1]}</h2>
          <p id="plLead">{txt[2]}</p>
        </div>
        <div className="seg" role="tablist" aria-label="اختر نوع الوحدة">
          <button type="button" className="seg-b" role="tab" aria-selected={group === "floors"} onClick={() => setGroup("floors")}>
            شقق الأدوار
          </button>
          <button type="button" className="seg-b" role="tab" aria-selected={group === "roofs"} onClick={() => setGroup("roofs")}>
            الروفات
          </button>
        </div>

        <div id="grpFloors" hidden={group !== "floors"}>
          <div className="typical">
            <div className="plan-fig fig-cream">
              <img src="/images/plans/typical-floor.jpg" alt="مخطط الدور المتكرر وتوزيع النماذج من A إلى G" width={900} height={892} loading="lazy" />
              <div className="cap">مخطط الدور المتكرر: الأدوار الثاني والثالث والرابع.</div>
            </div>
            <div className="ptable-wrap">
              <table className="ptable" id="ptable">
                <thead>
                  <tr>
                    <th>النموذج</th>
                    <th>النوع</th>
                    <th>المساحة</th>
                    <th>الواجهة</th>
                    <th>السعر</th>
                  </tr>
                </thead>
                <tbody>
                  {TYPE_KEYS.map((k) => {
                    const x = TYPES[k];
                    return (
                      <tr key={k} className={k === curType ? "on" : undefined}>
                        <td>
                          <button type="button" className="rowbtn" aria-label={x.name} onClick={() => setCurType(k)}>
                            {k}
                          </button>
                        </td>
                        <td>{x.kind}</td>
                        <td>{x.area} م²</td>
                        <td>{x.facade}</td>
                        <td>{money(x.price)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <div className="tabs" role="tablist" id="tabs" aria-label="نماذج الشقق">
            {TYPE_KEYS.map((k) => (
              <button key={k} className="tab" role="tab" type="button" aria-selected={k === curType} onClick={() => setCurType(k)}>
                {TYPES[k].name}
              </button>
            ))}
          </div>
          <div className="plan" id="planPanel" role="tabpanel">
            <div className="plan-fig fig-cream">
              <img src={t.plan} alt={"مسقط " + t.name} width={t.planW} height={t.planH} loading="lazy" />
              <div className="cap">المساحات والأبعاد تقريبية.</div>
            </div>
            <div className="plan-info">
              <div className="plan-head">
                <h3>{t.name}</h3>
                <span className="kind" dir="rtl">{t.kind}</span>
              </div>
              <div className="price">
                <span>سعر الوحدة</span>
                <b>{money(t.price)}</b>
              </div>
              <div className="specs">
                <div className="spec"><b>{t.area} م²</b><span>المساحة</span></div>
                <div className="spec"><b>{t.kind}</b><span>النوع</span></div>
                <div className="spec wide"><b>{t.facade}</b><span>الواجهة</span></div>
              </div>
              <Rooms items={t.feats} />
              <div>
                <button className="btn btn-brass" type="button" onClick={() => { setChoice(curType); goBook(); }}>
                  احجز {t.name}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div id="grpRoofs" hidden={group !== "roofs"}>
          <div className="typical">
            <div className="plan-fig fig-cream">
              <img src="/images/plans/roofs-overview.jpg" alt="المخطط العام للروفات الأربعة" width={1000} height={983} loading="lazy" />
              <div className="cap">المخطط العام للروفات.</div>
            </div>
            <div className="ptable-wrap">
              <table className="ptable" id="rtable">
                <thead>
                  <tr>
                    <th>الروف</th>
                    <th>المساحة</th>
                    <th>الواجهة</th>
                    <th>السعر</th>
                  </tr>
                </thead>
                <tbody>
                  {ROOF_KEYS.map((k) => {
                    const x = ROOFS[k];
                    return (
                      <tr key={k} className={k === curRoof ? "on" : undefined}>
                        <td>
                          <button type="button" className="rowbtn" aria-label={x.name} onClick={() => setCurRoof(k)}>
                            {k.slice(1)}
                          </button>
                        </td>
                        <td>{x.area} م²</td>
                        <td>{x.facade}</td>
                        <td>{money(x.price)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <div className="tabs" role="tablist" id="rtabs" aria-label="الروفات">
            {ROOF_KEYS.map((k) => (
              <button key={k} className="tab" role="tab" type="button" aria-selected={k === curRoof} onClick={() => setCurRoof(k)}>
                {ROOFS[k].name}
              </button>
            ))}
          </div>
          <div className="plan" id="roofPanel" role="tabpanel">
            <div className="plan-fig fig-cream">
              <img src={r.plan} alt={"مسقط " + r.name} width={r.planW} height={r.planH} loading="lazy" />
              <div className="cap">المساحات والأبعاد تقريبية.</div>
            </div>
            <div className="plan-info">
              <div className="plan-head">
                <h3>{r.name}</h3>
              </div>
              <div className="price">
                <span>سعر الوحدة</span>
                <b>{money(r.price)}</b>
              </div>
              <div className="specs">
                <div className="spec"><b>{r.area} م²</b><span>المساحة</span></div>
                <div className="spec"><b>{r.built} م²</b><span>المبني</span></div>
                <div className="spec"><b>{r.terrace} م²</b><span>السطح</span></div>
                <div className="spec"><b>{r.facade}</b><span>الواجهة</span></div>
              </div>
              <Rooms items={ROOF_FEATS} />
              <div>
                <button className="btn btn-brass" type="button" onClick={() => { setChoice(curRoof); goBook(); }}>
                  احجز {r.name}
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="note" id="plNote">{txt[3]}</p>
      </div>
    </section>
  );
}
