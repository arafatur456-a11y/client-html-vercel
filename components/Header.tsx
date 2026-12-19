import { NAV_LINKS } from "@/lib/data";

export default function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href="#top" id="brandLink" aria-label="وسم العقارية">
          <img className="sym" src="/images/brand/wasm-symbol.png" alt="" width={62} height={34} />
          <img className="word" src="/images/brand/wasm-wordmark.png" alt="وسم العقارية" width={177} height={23} />
        </a>
        <nav className="nav" aria-label="أقسام الصفحة">
          {NAV_LINKS.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="btn btn-brass btn-sm" href="#book">
          احجز وحدتك
        </a>
      </div>
    </header>
  );
}
