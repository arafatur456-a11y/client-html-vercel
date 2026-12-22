import { BRAND, IMG, tx, type Lang } from "@/lib/data";

const EN_LINE = "WASM REAL ESTATE";

/**
 * Wasm logo for dark backgrounds: the client's symbol + Arabic wordmark image, with the English line set as live text.
 * (The supplied logo file spells it "REALESTAE"; the image is cropped above that line.)
 * Letters are spread edge to edge so the line spans the wordmark's width, as in the original lockup.
 */
export default function BrandLockup({ lang, className }: { lang: Lang; className?: string }) {
  return (
    <span className={"lockup" + (className ? " " + className : "")} role="img" aria-label={tx(BRAND.name, lang)}>
      <img src={IMG.logoMark} alt="" width={419} height={166} loading="lazy" />
      <span className="lockup-en" aria-hidden="true">
        {[...EN_LINE].map((c, i) => (c === " " ? <i key={i} /> : <span key={i}>{c}</span>))}
      </span>
    </span>
  );
}
