import PageHeader from "@/components/PageHeader";
import LegalDoc from "@/components/LegalDoc";
import { IMG, tx } from "@/lib/data";
import { TERMS } from "@/lib/legal";
import { langOf, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await langOf(params);
  return pageMeta(lang, "/terms", tx(TERMS.title, lang), tx(TERMS.lead, lang), IMG.angle);
}

export default async function TermsPage({ params }: PageProps) {
  const { lang } = await langOf(params);
  return (
    <>
      <PageHeader lang={lang} title={tx(TERMS.title, lang)} lead={tx(TERMS.lead, lang)} crumbs={[[null, tx(TERMS.title, lang)]]} image={IMG.angle} />
      <LegalDoc doc={TERMS} lang={lang} />
    </>
  );
}
