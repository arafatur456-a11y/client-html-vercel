import { IMG, type Lang } from "@/lib/data";

/** Typical-floor and annex plans side by side, at their natural proportions. Used in the Units tab of the project page. */
export default function FloorPlans({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  return (
    <div className="plans2">
      <figure>
        <img src={IMG.floor} alt={ar ? "مخطط الدور المتكرر" : "Typical floor plan"} width={900} height={892} loading="lazy" />
        <figcaption>{ar ? "الدور المتكرر: النماذج A–G" : "Typical floor: models A–G"}</figcaption>
      </figure>
      <figure>
        <img src={IMG.roofs} alt={ar ? "مخطط الملحق والروفات" : "Annex and roof homes plan"} width={1000} height={983} loading="lazy" />
        <figcaption>{ar ? "الملحق: روف 1–4" : "Annex: Roof 1–4"}</figcaption>
      </figure>
    </div>
  );
}
