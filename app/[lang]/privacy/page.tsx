import PageHeader from "@/components/PageHeader";
import LegalDoc from "@/components/LegalDoc";
import { IMG, tx } from "@/lib/data";
import { PRIVACY } from "@/lib/legal";
import { langOf, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await langOf(params);
  return pageMeta(lang, "/privacy", tx(PRIVACY.title, lang), tx(PRIVACY.lead, lang), IMG.angle);
}

export default async function PrivacyPage({ params }: PageProps) {
  const { lang } = await langOf(params);
  return (
    <>
      <PageHeader lang={lang} title={tx(PRIVACY.title, lang)} lead={tx(PRIVACY.lead, lang)} crumbs={[[null, tx(PRIVACY.title, lang)]]} image={IMG.angle} />
      <LegalDoc doc={PRIVACY} lang={lang} />
    </>
  );
}
