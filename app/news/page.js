import Link from "next/link";
import { PageShell, SectionIntro } from "../components";
import { getSiteData } from "../../lib/store";
import { formatDate } from "../../lib/utils";

export const metadata = { title: "Blog & News | Puyang Aoxiang" };

export default async function NewsPage() {
  const data = await getSiteData();
  const articles = data.articles.filter((article) => article.published);
  return (
    <PageShell site={data.site} categories={data.categories}>
      <main className="subpage">
        <SectionIntro eyebrow="Blog & news" title="Satin Bonnet and Shower Cap Sourcing Insights" text="SEO articles and buyer guides can be managed from the admin dashboard." />
        <div className="faq-grid">
          {articles.map((article) => (
            <Link className="faq-grid article" href={`/news/${article.slug}`} key={article.id}>
              <article><span>{formatDate(article.createdAt)}</span><h3>{article.title}</h3><p>{article.excerpt}</p></article>
            </Link>
          ))}
        </div>
      </main>
    </PageShell>
  );
}
