import PageHeader from "@/components/PageHeader";
import Articles from "@/components/Articles";
import LeadBanner from "@/components/LeadBanner";
import { IMG } from "@/lib/data";
import { langOf, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps) {
  const { lang, t } = await langOf(params);
  return pageMeta(lang, "/blog", t.pages.blog.title, t.pages.blog.lead, IMG.angle);
}

export default async function BlogPage({ params }: PageProps) {
  const { lang, t } = await langOf(params);
  return (
    <>
      <PageHeader lang={lang} title={t.pages.blog.title} lead={t.pages.blog.lead} crumbs={[[null, t.nav.blog]]} image={IMG.living} />
      <Articles heading={false} />
      <LeadBanner />
    </>
  );
}
