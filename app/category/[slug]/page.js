import { notFound } from "next/navigation";
import { PageShell, ProductGrid, SectionIntro } from "../../components";
import { getCategory, getSiteData } from "../../../lib/store";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = await getCategory(slug);
  return { title: category ? `${category.name} | Puyang Aoxiang` : "Category" };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const data = await getSiteData();
  const category = await getCategory(slug);
  if (!category) notFound();
  return (
    <PageShell site={data.site} categories={data.categories}>
      <main className="subpage">
        <SectionIntro eyebrow="Product category" title={category.name} text={category.description} />
        <ProductGrid products={category.products} />
      </main>
    </PageShell>
  );
}
