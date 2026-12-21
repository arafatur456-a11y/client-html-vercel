"use client";

import { useState } from "react";
import { useHome, type AreaBand } from "./HomeContext";
import { Icon } from "./Icons";
import { BRAND, KIND_LABEL, tx, type Kind } from "@/lib/data";

const KINDS: Kind[] = ["studio", "2br", "3br", "roof"];

export default function SearchBar() {
  const { t, lang, setFilter, scrollTo } = useHome();
  const [kind, setKind] = useState<Kind | "all">("all");
  const [area, setArea] = useState<AreaBand>("");

  return (
    <div className="wrap search-wrap">
      <form
        className="search"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          setFilter({ kind, area });
          scrollTo("projects");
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
