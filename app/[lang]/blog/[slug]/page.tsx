import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import Articles from "@/components/Articles";
import { Icon, WhatsAppSvg } from "@/components/Icons";
import { ARTICLES, LANGS, articleBySlug, tx, waUrl } from "@/lib/data";
import { langOf, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";

type P = PageProps<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.flatMap((lang) => ARTICLES.map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }: P) {
  const { lang, slug } = await langOf(params);
  const a = articleBySlug(slug);
  if (!a) return {};
  return pageMeta(lang, `/blog/${slug}`, tx(a.title, lang), tx(a.excerpt, lang), a.img);
}

export default async function ArticlePage({ params }: P) {
  const { lang, slug, t } = await langOf(params);
  const a = articleBySlug(slug);
  if (!a) notFound();
  const b = t.pages.blog;
  return (
    <>
      <PageHeader lang={lang} title={tx(a.title, lang)} crumbs={[["/blog", t.nav.blog], [null, tx(a.tag, lang)]]} image={a.img} />
      <article className="sec post">
        <div className="wrap post-wrap">
          <p className="post-meta">
            <span className="badge badge-sea">{tx(a.tag, lang)}</span>
            <span><Icon name="calendar" size={15} /> {tx(a.date, lang)}</span>
            <span><Icon name="clock" size={15} /> {tx(a.read, lang)}</span>
          </p>
          <p className="post-lead">{tx(a.excerpt, lang)}</p>
          {a.body.map((s, k) => (
            <section key={k}>
              {s.h && <h2>{tx(s.h, lang)}</h2>}
              <p>{tx(s.p, lang)}</p>
            </section>
          ))}
          <div className="post-cta">
            <p>{b.cta}</p>
            <div>
              <Link className="btn btn-brass" href={`/${lang}/contact#book`}>
                <Icon name="calendar" size={18} /> {t.contact.tabs[0]}
              </Link>
              <a className="btn btn-wa" href={waUrl(t.waHello)} target="_blank" rel="noopener noreferrer">
                <WhatsAppSvg size={18} /> {t.whatsapp}
              </a>
            </div>
          </div>
          <Link className="link" href={`/${lang}/blog`}>
            <Icon name="arrow" size={16} className="flip-rev" /> {b.back}
          </Link>
        </div>
      </article>
      <div className="sec-alt">
        <Articles items={ARTICLES.filter((x) => x.slug !== a.slug)} title={b.more} />
      </div>
    </>
  );
}
