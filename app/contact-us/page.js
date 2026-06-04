import { ContactBlocks, InquiryForm, PageShell, SectionIntro } from "../components";
import { getSiteData } from "../../lib/store";

export const metadata = { title: "Contact Us | Request Quotation" };

export default async function ContactPage({ searchParams }) {
  const data = await getSiteData();
  const sent = (await searchParams)?.sent;
  return (
    <PageShell site={data.site} categories={data.categories}>
      <main className="subpage">
        <SectionIntro eyebrow="Contact us" title="Request Quotation" text="Send your product, quantity, logo, packaging and delivery requirements. We will reply with suitable options." />
        {sent ? <p className="success-message">Thank you. Your inquiry has been saved and will be handled by the sales team.</p> : null}
        <section className="section no-pad contact-band">
          <ContactBlocks site={data.site} />
          <InquiryForm site={data.site} />
        </section>
      </main>
    </PageShell>
  );
}
