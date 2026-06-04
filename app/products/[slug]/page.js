import Link from "next/link";
import { notFound } from "next/navigation";
import { InquiryForm, PageShell, ProductGrid } from "../../components";
import { getProduct, getSiteData } from "../../../lib/store";
import { whatsappLink } from "../../../lib/utils";
import ProductGallery from "./ProductGallery";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  return {
    title: product?.seoTitle || product?.name || "Product",
    description: product?.seoDescription || product?.shortDescription,
    robots: {
      index: true,
      follow: true
    },
    openGraph: {
      title: product?.seoTitle || product?.name,
      description: product?.seoDescription || product?.shortDescription,
      images: product?.mainImage ? [product.mainImage] : []
    }
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const data = await getSiteData();
  const product = await getProduct(slug);
  if (!product) notFound();
  const related = data.products.filter((item) => item.categoryId === product.categoryId && item.id !== product.id).slice(0, 8);
  const sampleTime = product.sampleTime || "3 Days";
  const productionTime = product.deliveryTime || "7-15 Days";
  const supplyAbility = product.supplyAbility || "300,000+ PCS / Month";
  const origin = product.countryOfOrigin || "Puyang, Henan, China";
  const quickSpecs = [
    ["MOQ", product.moq || "1000 PCS"],
    ["Material", product.material || "Satin"],
    ["Size", product.size || "Adult / Kids"],
    ["Colors", product.colorOptions || "Custom Available"],
    ["OEM Service", "Yes"],
    ["Private Label", "Supported"],
    ["Sample Time", sampleTime],
    ["Production Time", productionTime],
    ["Packaging", product.packaging || "Custom Packaging Available"],
    ["Export Markets", "Worldwide"]
  ];
  const fullSpecs = [
    ["Product Name", product.name],
    ["Material", product.material || "Satin"],
    ["Size", product.size || "Adult / Kids"],
    ["Color", product.colorOptions || "Custom Available"],
    ["MOQ", product.moq || "1000 PCS"],
    ["Packaging", product.packaging || "Custom Packaging Available"],
    ["Logo Customization", product.customLogoOption || "Supported"],
    ["Lead Time", productionTime],
    ["Sample Time", sampleTime],
    ["Supply Ability", supplyAbility],
    ["Country of Origin", origin]
  ];
  const advantages = (product.advantages?.length ? product.advantages : [
    "Soft Satin Fabric",
    "Double Layer Protection",
    "Comfortable Elastic Band",
    "Protects Hair Overnight",
    "Reduces Frizz & Breakage",
    "Custom Colors Available",
    "OEM & ODM Supported"
  ]);
  const applications = product.applications?.length ? product.applications : ["Wholesale hair care product lines", "Beauty brand private label collections", "Supermarket and distributor programs", "Online seller and Amazon product bundles"];
  const customers = product.suitableCustomers?.length ? product.suitableCustomers : ["Wholesalers", "Distributors", "Importers", "Beauty brands", "Hair product brands", "Online sellers"];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [product.mainImage, ...(product.galleryImages || [])].filter(Boolean),
    description: product.seoDescription || product.shortDescription,
    brand: {
      "@type": "Brand",
      name: data.site.companyName
    },
    manufacturer: {
      "@type": "Organization",
      name: data.site.companyName
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
      price: "0",
      url: `/products/${product.slug}`
    }
  };
  const descriptionBlocks = [
    ["Product Overview", product.detailedDescription],
    ["Features", `${advantages.slice(0, 4).join(", ")}.`],
    ["Applications", applications.join(", ")],
    ["Suitable Customers", customers.join(", ")],
    ["Customization Options", `${product.customLogoOption || "Custom logo, labels, colors, size and packaging supported"}. ${product.packaging || "Custom packaging available"}.`]
  ];
  return (
    <PageShell site={data.site} categories={data.categories}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <main className="subpage">
        <section className="product-detail">
          <ProductGallery productName={product.name} images={[product.mainImage, ...(product.galleryImages || [])]} />
          <div className="product-summary">
            <p className="eyebrow">{product.category?.name}</p>
            <h1>{product.name}</h1>
            <p>{product.shortDescription}</p>
            <div className="summary-spec-card">
              {quickSpecs.map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
            <div className="detail-actions">
              <Link className="primary-button" href="#inquiry">Request Quotation</Link>
              <Link className="secondary-button dark" href={whatsappLink(data.site.whatsapp, `Hello, I am interested in ${product.name}.`)} target="_blank">WhatsApp Contact</Link>
              <Link className="secondary-button" href="#inquiry">Send Inquiry</Link>
              <Link className="primary-button sample-button" href="#inquiry">Get Free Sample</Link>
            </div>
          </div>
        </section>
        <section className="section no-pad product-advantage-section">
          <h2>Product Advantages</h2>
          <div className="advantage-list">
            {advantages.map((item) => <span key={item}>✓ {item}</span>)}
          </div>
        </section>
        <section className="section no-pad product-description-section">
          <h2>Product Description</h2>
          <div className="description-grid">
            {descriptionBlocks.map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="section no-pad">
          <h2>Product Specifications</h2>
          <table className="spec-table professional-spec-table">
            <tbody>{fullSpecs.map(([label, value]) => <tr key={label}><th>{label}</th><td>{value}</td></tr>)}</tbody>
          </table>
        </section>
        <section className="section contact-band" id="inquiry">
          <div><h2>Send Inquiry For {product.name}</h2><p>Share quantity, target market, logo and packaging needs. We will reply with quotation details.</p></div>
          <InquiryForm site={data.site} productName={product.name} />
        </section>
        {related.length ? <section className="section"><h2>Related Products</h2><ProductGrid products={related} /></section> : null}
      </main>
    </PageShell>
  );
}
