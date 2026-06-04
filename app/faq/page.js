import { PageShell, SectionIntro, faqs } from "../components";
import { getSiteData } from "../../lib/store";

export const metadata = { title: "FAQ | Satin Bonnet and Shower Cap Factory" };

export default async function FaqPage() {
  const data = await getSiteData();
  return (
    <PageShell site={data.site} categories={data.categories}>
      <main className="subpage">
        <SectionIntro eyebrow="FAQ" title="Frequently Asked Questions" text="Answers for wholesale buyers, importers, distributors and brand owners." />
        <div className="faq-grid">{faqs.map(([q, a]) => <article key={q}><h3>{q}</h3><p>{a}</p></article>)}</div>
      </main>
    </PageShell>
  );
}
