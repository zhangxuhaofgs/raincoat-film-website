import { notFound } from "next/navigation";
import { PageShell } from "../../components";
import { getSiteData } from "../../../lib/store";
import { formatDate } from "../../../lib/utils";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getSiteData();
  const article = data.articles.find((item) => item.slug === slug && item.published);
  return { title: article?.seoTitle || article?.title || "Article", description: article?.seoDescription || article?.excerpt };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const data = await getSiteData();
  const article = data.articles.find((item) => item.slug === slug && item.published);
  if (!article) notFound();
  return (
    <PageShell site={data.site} categories={data.categories}>
      <main className="subpage article-page">
        <p className="eyebrow">Blog & news</p>
        <h1>{article.title}</h1>
        <p>{formatDate(article.createdAt)}</p>
        <article className="article-body">
          {String(article.content || "").split("\n").filter(Boolean).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </article>
      </main>
    </PageShell>
  );
}
