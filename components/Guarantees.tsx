import { GUARANTEES } from "@/lib/data";

export default function Guarantees() {
  return (
    <section className="guar" id="guarantees">
      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">ضمانات المشروع</div>
          <h2>ضمانات تصل إلى 25 سنة</h2>
          <p>مدة الضمان لكل بند من بنود المشروع.</p>
        </div>
        <div className="ggrid">
          {GUARANTEES.map(([num, unit, text]) => (
            <div className="gitem" key={text}>
              <div className="gnum">
                <b>{num}</b>
                <span>{unit}</span>
              </div>
              <div className="gtxt">{text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
