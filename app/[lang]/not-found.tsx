"use client";

import Link from "next/link";
import { useLang } from "@/components/LangContext";

export default function NotFound() {
  const { t, href } = useLang();
  const n = t.pages.notFound;
  return (
    <section className="phead phead-404">
      <div className="wrap phead-in">
        <p className="big404" aria-hidden="true">404</p>
        <h1>{n.title}</h1>
        <p>{n.lead}</p>
        <div className="hh-cta">
          <Link className="btn btn-brass" href={href("/")}>{n.home}</Link>
          <Link className="btn btn-glass" href={href("/projects")}>{t.nav.projects}</Link>
        </div>
      </div>
    </section>
  );
}
