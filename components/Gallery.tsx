import { GALLERY, SITE } from "@/lib/data";

export default function Gallery() {
  return (
    <section id="gallery" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">المعرض</div>
          <h2>شاهد التفاصيل قبل أن تزور الموقع</h2>
          <p>رندرات المداخل والصالونات وغرف النوم والواجهات، مع جولة افتراضية 360°.</p>
        </div>
        <div className="gal-videos">
          <div className="gv-text">
            <b>فيديو المشروع</b>
            <span>شاهد لقطات وجولة مرئية من مشروع شط قبل زيارتك للموقع.</span>
          </div>
          <div className="gv-row">
            <div className="gv-item gv-wide">
              <video controls playsInline preload="metadata" poster="/videos/project-wide-poster.jpg">
                <source src="/videos/project-wide.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="gv-item gv-tall">
              <video controls playsInline preload="metadata" poster="/videos/project-vertical-poster.jpg">
                <source src="/videos/project-vertical.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
        <div className="gal" id="gal">
          {GALLERY.map(([title, sub]) => (
            <div className="tile" key={title}>
              <div>
                <b>{title}</b>
                <small>{sub}</small>
              </div>
            </div>
          ))}
          {SITE.tourUrl ? (
            <div className="tour">
              <div>
                <b>جولة افتراضية 360°</b>
                <span>تنقّل داخل الشقة كأنك في الموقع.</span>
              </div>
              <a className="btn btn-brass btn-sm" href={SITE.tourUrl} target="_blank" rel="noopener">
                ابدأ الجولة
              </a>
            </div>
          ) : (
            <div className="tour">
              <div>
                <b>جولة افتراضية 360°</b>
                <span>تنقّل داخل الشقة كأنك في الموقع. تُضاف الجولة عند جاهزية التصوير.</span>
              </div>
              <a className="btn btn-line btn-sm" href="#book">
                اطلب موعد زيارة
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
