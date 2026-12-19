import { PoiSvg } from "./Icons";
import { POI, SITE } from "@/lib/data";

export default function Location() {
  return (
    <section id="location">
      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">الموقع · حي اللؤلؤ، أبحر الشمالية، جدة</div>
          <h2>شط .. في أبحر الشمالية</h2>
          <p>
            في الجزء الشمالي من جدة، تمتد أبحر الشمالية كواحدة من أكثر المناطق الساحلية تميّزًا في المدينة، حيث يرسم البحر ملامح المكان، وتمنح الطبيعة المشهد اتساعه وهدوءه. تجمع المنطقة بين سحر الواجهة البحرية وحيوية مدينة تنمو وتتجدد، لتشكّل وجهة تحمل طابعًا خاصًا، تتناغم فيها أصالة البحر مع ملامح الحياة العصرية، ويظل الأفق فيها جزءًا من هوية المكان.
          </p>
        </div>
        <div className="loc">
          <div className="map">
            <img src="/images/location-map.jpg" alt="خريطة تُظهر موقع مشروع شط في أبحر الشمالية وأقرب المعالم" width={1000} height={562} loading="lazy" />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between" }}>
              <span className="fine">الخريطة توضيحية.</span>
              <a className="btn btn-line btn-sm" id="mapLink" href={SITE.mapUrl} target="_blank" rel="noopener">
                افتح في خرائط Google
              </a>
            </div>
          </div>
          <div className="poi" id="poi">
            {POI.map(([name, ic, time]) => (
              <div className="poi-row" key={name}>
                <div>
                  <PoiSvg name={ic} />
                  <b>{name}</b>
                </div>
                <span>{time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
