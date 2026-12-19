import { SocialSvg, WhatsAppSvg } from "./Icons";
import { NAV_LINKS, SITE, WA_GENERAL, type SocialKey } from "@/lib/data";

const SOCIAL: [SocialKey, string][] = [
  ["snapchat", "سناب شات"],
  ["instagram", "إنستغرام"],
  ["tiktok", "تيك توك"],
  ["x", "منصة إكس"],
];

export default function Footer() {
  return (
    <>
      <div className="band" aria-hidden="true"></div>
      <footer>
        <div className="wrap">
          <div className="foot-top">
            <img className="foot-logo" src="/images/brand/wasm-logo-footer.png" alt="وسم العقارية" width={210} height={100} loading="lazy" />
            <nav className="foot-nav" aria-label="روابط سريعة">
              {NAV_LINKS.map(([href, label]) => (
                <a key={href} href={href}>{label}</a>
              ))}
            </nav>
            <div className="social" aria-label="حسابات التواصل الاجتماعي">
              {SOCIAL.map(([k, label]) => {
                const url = SITE.social[k];
                return url ? (
                  <a key={k} className="soc" aria-label={label} href={url} target="_blank" rel="noopener">
                    <SocialSvg name={k} />
                  </a>
                ) : (
                  <a key={k} className="soc" aria-label={label} aria-disabled="true" title="يُضاف الرابط قريبًا">
                    <SocialSvg name={k} />
                  </a>
                );
              })}
              <a className="soc" id="socWa" aria-label="واتساب" target="_blank" rel="noopener" href={WA_GENERAL}>
                <WhatsAppSvg />
              </a>
            </div>
          </div>
          <div className="lic">
            <span><b>رخصة الإعلان العقاري (فال):</b> <span>{SITE.fal}</span></span>
            <span><b>ترخيص البيع على الخارطة (وافي):</b> <span>{SITE.wafi}</span></span>
          </div>
          <p>الصور والمساقط والمساحات الظاهرة توضيحية وقابلة للتعديل حسب المخططات المعتمدة من المطوّر. الأسعار والتوفر يتأكدان من فريق المبيعات عند الحجز.</p>
          <div className="copy">© 2026 وسم العقارية. جميع الحقوق محفوظة.</div>
        </div>
      </footer>
      <a className="wa" id="waFloat" href={WA_GENERAL} target="_blank" rel="noopener" aria-label="تواصل عبر واتساب">
        <WhatsAppSvg fillSvg />
        <span>تواصل عبر واتساب</span>
      </a>
    </>
  );
}
