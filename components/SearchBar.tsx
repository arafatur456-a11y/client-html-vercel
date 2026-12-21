"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { KINDS, useLang, type AreaBand } from "./LangContext";
import { Icon } from "./Icons";
import { BRAND, KIND_LABEL, tx, type Kind } from "@/lib/data";

export default function SearchBar() {
  const { t, lang, href } = useLang();
  const router = useRouter();
  const [kind, setKind] = useState<Kind | "all">("all");
  const [area, setArea] = useState<AreaBand>("");

  return (
    <div className="wrap search-wrap">
      <form
        className="search"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          const q = new URLSearchParams();
          if (kind !== "all") q.set("type", kind);
          if (area) q.set("area", area);
          const qs = q.toString();
          router.push(href("/projects" + (qs ? "?" + qs : "")) + "#list");
        }}
      >
        <label className="sf">
          <span><Icon name="home" size={16} />{t.search.project}</span>
          <select defaultValue="shatt">
            <option value="shatt">{tx(BRAND.project, lang)}</option>
          </select>
        </label>
        <label className="sf">
          <span><Icon name="pin" size={16} />{t.search.district}</span>
          <select defaultValue="lulu">
            <option value="lulu">{t.search.districtVal}</option>
          </select>
        </label>
        <label className="sf">
          <span><Icon name="bed" size={16} />{t.search.rooms}</span>
          <select value={kind} onChange={(e) => setKind(e.target.value as Kind | "all")}>
            <option value="all">{t.search.any}</option>
            {KINDS.map((k) => (
              <option key={k} value={k}>{tx(KIND_LABEL[k], lang)}</option>
            ))}
          </select>
        </label>
        <label className="sf">
          <span><Icon name="area" size={16} />{t.search.area}</span>
          <select value={area} onChange={(e) => setArea(e.target.value as AreaBand)}>
            <option value="">{t.search.any}</option>
            {t.search.areas.map((a, k) => (
              <option key={a} value={String(k)}>{a}</option>
            ))}
          </select>
        </label>
        <button className="btn btn-brass search-btn" type="submit">
          <Icon name="search" size={18} />
          {t.search.btn}
        </button>
      </form>
    </div>
  );
}
