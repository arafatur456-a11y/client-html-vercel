"use client";

import { useState, type FormEvent } from "react";
import { useBooking } from "./BookingContext";
import { ROOF_KEYS, ROOFS, SITE, TYPE_KEYS, TYPES, choiceName, unitLabel, waUrl, type ChoiceKey } from "@/lib/data";

function pickedText(id: number | null): string {
  if (!id) return "";
  const suffix =
    id >= 200 && id < 500 ? " (نموذج " + "ABCDEFG".charAt((id % 100) - 1) + ")" : id >= 500 ? " (روف " + (id - 500) + ")" : "";
  return "الوحدة المختارة: " + unitLabel(id) + suffix;
}

export default function BookingForm() {
  const { choice, setChoice, selectedUnit } = useBooking();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [eName, setEName] = useState("");
  const [ePhone, setEPhone] = useState("");
  const [resultUrl, setResultUrl] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const n = name.trim();
    const raw = phone.replace(/[\s-]/g, "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
    let ok = true;
    setEName("");
    setEPhone("");
    setResultUrl(null);
    if (n.length < 2) {
      setEName("اكتب اسمك لنعرف بمن نتواصل.");
      ok = false;
    }
    const m = raw.match(/^(?:\+?966|0)?(5\d{8})$/);
    if (!m) {
      setEPhone("أدخل رقم جوال سعودي صحيح، مثل 0501234567.");
      ok = false;
    }
    if (!ok || !m) return;
    const msg =
      "السلام عليكم، أنا " +
      n +
      ". أرغب بحجز " +
      choiceName(choice) +
      (selectedUnit ? " (وحدة " + unitLabel(selectedUnit) + ")" : "") +
      " في " +
      SITE.name +
      ". رقم جوالي: 0" +
      m[1];
    setResultUrl(waUrl(msg));
  };

  return (
    <section className="book" id="book">
      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">طلب الحجز</div>
          <h2>سجّل بياناتك وسيتواصل معك فريق المبيعات</h2>
          <p>ثلاثة حقول فقط. نرد على طلبك في أقل من 5 دقائق خلال ساعات العمل.</p>
        </div>
        <form className="form" id="leadForm" noValidate onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="fName">الاسم</label>
            <input id="fName" name="name" type="text" autoComplete="name" placeholder="مثال: محمد العتيبي" value={name} onChange={(e) => setName(e.target.value)} />
            <div className="err" id="eName" aria-live="polite">{eName}</div>
          </div>
          <div className="field">
            <label htmlFor="fPhone">رقم الجوال</label>
            <input id="fPhone" name="phone" type="tel" inputMode="tel" dir="ltr" autoComplete="tel" placeholder="05XXXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <div className="err" id="ePhone" aria-live="polite">{ePhone}</div>
          </div>
          <div className="field">
            <label htmlFor="fType">النموذج المفضل</label>
            <select id="fType" name="type" value={choice} onChange={(e) => setChoice(e.target.value as ChoiceKey)}>
              <optgroup label="الشقق">
                {TYPE_KEYS.map((k) => (
                  <option key={k} value={k}>
                    {TYPES[k].name + " · " + TYPES[k].area + " م²"}
                  </option>
                ))}
              </optgroup>
              <optgroup label="الروفات">
                {ROOF_KEYS.map((k) => (
                  <option key={k} value={k}>
                    {ROOFS[k].name + " · " + ROOFS[k].area + " م²"}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
          <div className="picked" id="picked" aria-live="polite">{pickedText(selectedUnit)}</div>
          <button className="btn btn-brass" type="submit">أرسل طلب الحجز</button>
          <div id="result" aria-live="polite">
            {resultUrl && (
              <div className="result">
                <p>بياناتك جاهزة. اضغط الزر لإرسالها إلى فريق المبيعات عبر واتساب.</p>
                <a className="btn btn-brass" target="_blank" rel="noopener" href={resultUrl}>أكمل عبر واتساب</a>
              </div>
            )}
          </div>
          <p className="fine">بياناتك تُستخدم للتواصل بخصوص هذا المشروع فقط.</p>
        </form>
      </div>
    </section>
  );
}
