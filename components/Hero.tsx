import { STATUS_COUNTS, TOTAL_UNITS } from "@/lib/data";

export default function Hero() {
  return (
    <div className="hero">
      <div className="wrap">
        <div className="hero-copy">
          <img className="proj-logo" src="/images/brand/shatt-logo.png" alt="شط من وسم" width={322} height={180} fetchPriority="high" />
          <div className="eyebrow">للبيع على الخارطة · حي اللؤلؤ، أبحر الشمالية، جدة</div>
          <h1>امتلك شقة أحلامك في جدة</h1>
          <p className="lead">
            <span>{TOTAL_UNITS}</span> شقة بتشطيبات فاخرة ومرافق متكاملة للسكان في أبحر الشمالية بجدة. اختر نموذجك وسجّل اهتمامك قبل اكتمال الحجز.
          </p>
          <div className="cta-row">
            <a className="btn btn-brass" href="#book">
              احجز وحدتك الآن
            </a>
            <a className="btn btn-line" href="#units">
              شاهد الوحدات المتاحة
            </a>
          </div>
        </div>
        <div className="facts">
          <div className="fact">
            <b>{TOTAL_UNITS}</b>
            <span>شقة للبيع</span>
          </div>
          <div className="fact">
            <b id="availCount">{STATUS_COUNTS.available}</b>
            <span>شقة متاحة الآن</span>
          </div>
          <div className="fact">
            <b>4</b>
            <span>أدوار وملحق</span>
          </div>
          <div className="fact">
            <b>7</b>
            <span>شقق في كل دور متكرر</span>
          </div>
        </div>
      </div>
    </div>
  );
}
