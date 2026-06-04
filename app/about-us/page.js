import { ContactBlocks, PageShell, SectionIntro, WhyChooseUs } from "../components";
import { getSiteData } from "../../lib/store";

export const metadata = { title: "About Us | Puyang Aoxiang Household Products Co., Ltd." };

export default async function AboutPage() {
  const data = await getSiteData();
  return (
    <PageShell site={data.site} categories={data.categories}>
      <main className="subpage">
        <SectionIntro eyebrow="About us" title={data.site.companyName} text={data.site.aboutText} />
        <section className="section no-pad split">
          <div className="info-panel"><h3>Target Customers</h3><p>Wholesalers, distributors, importers, brand owners, supermarkets and online sellers from India, Indonesia, Middle East, Africa, Europe and America.</p></div>
          <div className="info-panel"><h3>Factory Focus</h3><p>Satin bonnets, double layer bonnets, adjustable sleep caps, kids bonnets, shower caps and custom hair protection products.</p></div>
        </section>
        <section className="section light"><WhyChooseUs /></section>
        <section className="section"><ContactBlocks site={data.site} /></section>
      </main>
    </PageShell>
  );
}
