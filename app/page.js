import Link from "next/link";
import { BuyerInfoStrip, CategoryGrid, ContactBlocks, FactoryPhotoGrid, Hero, InquiryForm, PageShell, Process, ProductGrid, SectionIntro, StatsSection, WhoWeServe, WhyChooseUs, faqs } from "./components";
import { getSiteData } from "../lib/store";

export default async function Home() {
  const data = await getSiteData();
  const hotProducts = data.products.filter((product) => product.isHot).slice(0, 8);
  return (
    <PageShell site={data.site} categories={data.categories}>
      <Hero site={data.site} />
      <BuyerInfoStrip site={data.site} />
      <main>
        <section className="section">
          <SectionIntro eyebrow="Best selling products" title={data.site.productSectionTitle || "Popular Factory Products For Wholesale Buyers"} text="Representative products for new inquiries. Every item supports OEM logo, colors and packaging discussion." />
          <ProductGrid products={hotProducts} />
        </section>
        <section className="section light">
          <SectionIntro eyebrow="Factory numbers" title="Manufacturing Capacity Buyers Can Evaluate" text="Clear production facts help importers, distributors and brand owners judge supply reliability before starting samples." />
          <StatsSection />
        </section>
        <section className="section">
          <SectionIntro eyebrow="Product categories" title="Factory Product Range" text="Core product lines for wholesalers, distributors, importers, supermarkets, brand owners and online sellers." />
          <CategoryGrid categories={data.categories} />
        </section>
        <section className="section light">
          <SectionIntro eyebrow="Real factory workflow" title={data.site.factorySectionTitle || "Production, Inspection, Packaging And Shipping"} text="Practical factory photography and process details show how orders move from sample confirmation to export packing." />
          <FactoryPhotoGrid images={data.site.homeImages} />
        </section>
        <section className="section light">
          <SectionIntro eyebrow="Why choose us" title="Built For B2B Buyers, Not Retail Checkout" text="We focus on repeatable production, clear specifications and practical custom support for overseas buyers." />
          <WhyChooseUs />
        </section>
        <section className="section">
          <SectionIntro eyebrow="Who we serve" title="Made For International B2B Sales Channels" text="Our product and packaging development supports different buyer types and market channels." />
          <WhoWeServe />
        </section>
        <section className="section split">
          <div>
            <SectionIntro eyebrow="OEM & custom service" title="Logo, Fabric, Size, Color And Packaging Development" text="Send your target product, quantity, market, logo method and packaging idea. We help confirm material, sample direction, MOQ and delivery schedule." />
            <Link className="primary-button" href="/oem-custom-service">View Custom Service</Link>
          </div>
          <div className="info-panel">
            <h3>Common custom options</h3>
            <ul>
              <li>Private label and logo tag</li>
              <li>Custom fabric color and print</li>
              <li>Custom size and elastic structure</li>
              <li>Retail pouch, box, card and barcode label</li>
            </ul>
          </div>
        </section>
        <section className="section light">
          <SectionIntro eyebrow="Factory process" title="Stable Production Workflow" text="A clear process helps importers and brand owners control samples, production and delivery timing." />
          <Process />
        </section>
        <section className="section contact-band">
          <div>
            <SectionIntro eyebrow="Customer inquiry" title="Tell Us Your Product Plan" text="We will reply with product suggestions, MOQ, packaging options and quotation details." />
            <ContactBlocks site={data.site} />
          </div>
          <InquiryForm site={data.site} />
        </section>
        <section className="section light">
          <SectionIntro eyebrow="FAQ" title="Common Buyer Questions" />
          <div className="faq-grid">
            {faqs.slice(0, 4).map(([q, a]) => <article key={q}><h3>{q}</h3><p>{a}</p></article>)}
          </div>
        </section>
      </main>
    </PageShell>
  );
}
