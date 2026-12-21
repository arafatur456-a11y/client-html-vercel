import type { Lang } from "./data";
import { DICT } from "./i18n";

export type PageProps<P = object> = { params: Promise<{ lang: string } & P> };

/** Resolves the route's language (the layout already 404s anything but ar/en). */
export async function langOf<P>(params: PageProps<P>["params"]) {
  const p = await params;
  const lang = p.lang as Lang;
  return { ...p, lang, t: DICT[lang] };
}
