import Image from "next/image";
import { FactoryPhotoGrid, PageShell, Process, SectionIntro } from "../components";
import { getSiteData } from "../../lib/store";

export const metadata = { title: "Factory & Production | Puyang Aoxiang" };

export default async function FactoryPage() {
  const data = await getSiteData();
  return (
    <PageShell site={data.site} categories={data.categories}>
      <main className="subpage">
        <SectionIntro eyebrow="Factory & production" title="Real Manufacturing Support For Export Orders" text={`${data.site.companyName} supplies satin bonnets, shower caps and custom hair protection products from Puyang, Henan, China. The factory workflow is built for sample confirmation, controlled production, quality inspection, packaging and shipment coordination.`} />
        <div className="factory-photo"><Image src={data.site.homeImages?.workshopImage || "/assets/factory-textile-workshop.webp"} alt="Textile production workshop" fill sizes="100vw" /></div>
        <section className="section no-pad"><Process /></section>
        <section className="section no-pad factory-story">
          <article><h2>Production Workshop</h2><p>Orders are arranged by product style, fabric, color, elastic structure and packaging plan. The workshop supports satin bonnet and shower cap production for repeat B2B buyers.</p></article>
          <article><h2>Quality Control</h2><p>Inspection focuses on material appearance, stitching, elastic strength, size, color matching, logo placement, packaging and carton marks before shipment.</p></article>
          <article><h2>Warehouse & Packaging</h2><p>Materials and finished goods are organized for production scheduling, packing and export shipment. Private label packaging can be checked before bulk packing.</p></article>
          <article><h2>Export Experience</h2><p>We support buyers from India, Indonesia, Middle East, Africa, Europe and America with sampling, quotation, carton packing and delivery communication.</p></article>
        </section>
        <section className="section no-pad"><FactoryPhotoGrid images={data.site.homeImages} /></section>
      </main>
    </PageShell>
  );
}
