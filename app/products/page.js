import { PageShell, ProductGrid, SectionIntro } from "../components";
import { getSiteData } from "../../lib/store";

export const metadata = {
  title: "Products | Satin Bonnets and Shower Caps Manufacturer",
  description: "Browse satin bonnets, double layer bonnets, adjustable sleep caps, kids bonnets, shower caps and custom hair protection products."
};

export default async function ProductsPage() {
  const data = await getSiteData();
  return (
    <PageShell site={data.site} categories={data.categories}>
      <main className="subpage">
        <SectionIntro eyebrow="Products" title="B2B Product Catalog" text="No shopping cart or payment is needed. Select a product and send inquiry details for quotation." />
        <ProductGrid products={data.products} />
      </main>
    </PageShell>
  );
}
