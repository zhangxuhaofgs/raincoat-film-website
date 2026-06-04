import Image from "next/image";
import { InquiryForm, PageShell, Process, SectionIntro } from "../components";
import { getSiteData } from "../../lib/store";

export const metadata = { title: "OEM / Custom Service | Satin Bonnet Manufacturer" };

export default async function OemPage() {
  const data = await getSiteData();
  const options = [
    ["Custom Logo", "Woven label, care label, hangtag, sticker, pouch printing and box logo are available for private label orders."],
    ["Custom Packaging", "OPP bag, satin pouch, color card, box, barcode label and export carton marks can be developed by buyer requirements."],
    ["Custom Colors", "Solid colors, contrast colors, seasonal assortments, custom dyeing and print patterns can be discussed by MOQ."],
    ["Custom Labels", "Brand labels, wash-care labels and market-language inserts can be prepared for wholesale and retail channels."],
    ["Custom Size", "Adult, oversized, kids, adjustable and buyer-specific patterns can be sampled before bulk production."],
    ["Private Label Service", "We support brand owners and distributors with sample development, packaging confirmation and production follow-up."]
  ];
  return (
    <PageShell site={data.site} categories={data.categories}>
      <main className="subpage">
        <SectionIntro eyebrow="OEM / Custom service" title="Private Label Hair Protection Products For Global Buyers" text="We support custom product development for wholesalers, importers, brand owners, supermarkets and online sellers." />
        <div className="factory-photo"><Image src={data.site.homeImages?.oemBannerImage || "/assets/factory-packaging-materials.webp"} alt="Custom packaging and label preparation" fill sizes="100vw" /></div>
        <div className="option-grid">{options.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
        <section className="section no-pad oem-process">
          <SectionIntro eyebrow="Custom process" title="Inquiry To Shipment" text="A clear process helps buyers control samples, approval and delivery timing." />
          <Process />
        </section>
        <section className="section contact-band">
          <div><h2>Start A Custom Project</h2><p>Send your design idea, logo file, color request, packaging reference and expected order quantity.</p></div>
          <InquiryForm site={data.site} productName="OEM / Custom Hair Protection Products" />
        </section>
      </main>
    </PageShell>
  );
}
