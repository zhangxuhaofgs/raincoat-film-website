import Link from "next/link";
import Image from "next/image";
import {
  Award,
  BadgeCheck,
  Boxes,
  CalendarDays,
  CheckCircle,
  ClipboardCheck,
  Clock,
  Factory,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  PackageCheck,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
  Users
} from "lucide-react";
import { submitInquiry } from "./actions";
import { whatsappLink } from "../lib/utils";

export const navItems = [
  ["Home", "/"],
  ["Products", "/products"],
  ["About Us", "/about-us"],
  ["OEM / Custom", "/oem-custom-service"],
  ["Factory", "/factory-production"],
  ["FAQ", "/faq"],
  ["Contact", "/contact-us"]
];

export function Header({ site }) {
  return (
    <header className="site-header">
      <Link className="brand" href="/">
        <span className="brand-mark">AX</span>
        <span>
          <strong>Puyang Aoxiang</strong>
          <small>Satin Bonnets & Shower Caps</small>
        </span>
      </Link>
      <nav className="nav" aria-label="Main navigation">
        {navItems.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <Link className="header-quote" href="/contact-us">Request Quotation</Link>
    </header>
  );
}

export function Footer({ site, categories }) {
  return (
    <footer className="footer">
      <div>
        <Link className="brand footer-brand" href="/">
          <span className="brand-mark">AX</span>
          <span>
            <strong>{site.companyName}</strong>
            <small>B2B manufacturer from Puyang, China</small>
          </span>
        </Link>
        <p>{site.aboutText}</p>
      </div>
      <div>
        <h3>Products</h3>
        {categories.slice(0, 6).map((category) => (
          <Link key={category.id} href={`/category/${category.slug}`}>{category.name}</Link>
        ))}
      </div>
      <div>
        <h3>Contact</h3>
        <p>{site.contactPerson}</p>
        <p>{site.phone}</p>
        <p>{site.email}</p>
        <p>{site.location}</p>
      </div>
    </footer>
  );
}

export function PageShell({ site, categories, children }) {
  return (
    <>
      <Header site={site} />
      {children}
      <Footer site={site} categories={categories} />
      <Link className="floating-whatsapp" href={whatsappLink(site.whatsapp)} target="_blank">
        <MessageCircle size={19} /> WhatsApp
      </Link>
    </>
  );
}

export function Hero({ site }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">OEM / ODM factory supply</p>
        <h1>{site.heroTitle}</h1>
        <p className="hero-subtitle">{site.heroSubtitle}</p>
        <div className="hero-actions">
          <Link className="primary-button" href="/contact-us">{site.heroButtonPrimary || "Request Quotation"}</Link>
          <Link className="secondary-button" href="/products">{site.heroButtonSecondary || "View Products"}</Link>
        </div>
        <div className="trust-row">
          <span><Factory size={18} /> Factory direct</span>
          <span><PackageCheck size={18} /> OEM packaging</span>
          <span><Truck size={18} /> Export support</span>
        </div>
      </div>
      <div className="hero-media">
        <Image src={site.homeImages?.heroMainImage || "/assets/factory-textile-workshop.webp"} alt="Textile workshop producing and packing hair protection products" fill priority sizes="(max-width: 900px) 100vw, 45vw" />
      </div>
    </section>
  );
}

export function BuyerInfoStrip({ site = {} }) {
  const items = [
    [Boxes, "MOQ", site.moq || "1000 PCS"],
    [Clock, "Sample Lead Time", site.sampleLeadTime || "3 Days"],
    [CalendarDays, "Production Lead Time", site.productionLeadTime || "7-15 Days"],
    [BadgeCheck, "OEM & ODM", site.oemServiceText || "Service Available"],
    [Package, "Private Label", site.privateLabelText || "Packaging Available"],
    [Globe2, "Worldwide", site.exportSupportText || "Export Support"]
  ];
  return (
    <section className="buyer-strip" aria-label="Important buyer information">
      {items.map(([Icon, label, value]) => (
        <article key={label}>
          <Icon size={24} />
          <span>{label}</span>
          <strong>{value}</strong>
        </article>
      ))}
    </section>
  );
}

export function StatsSection() {
  const stats = [
    [Award, "10+ Years", "Manufacturing Experience"],
    [Users, "50+ Workers", "Stable Production Team"],
    [Boxes, "300,000+ Pieces", "Monthly Capacity"],
    [Globe2, "20+ Export Countries", "Global Buyer Support"],
    [ClipboardCheck, "98%", "On-Time Delivery Rate"]
  ];
  return (
    <div className="stats-grid">
      {stats.map(([Icon, value, label]) => (
        <article key={label}>
          <Icon size={30} />
          <strong>{value}</strong>
          <span>{label}</span>
        </article>
      ))}
    </div>
  );
}

export function SectionIntro({ eyebrow, title, text, center = false }) {
  return (
    <div className={center ? "section-intro center" : "section-intro"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

export function CategoryGrid({ categories }) {
  return (
    <div className="category-grid">
      {categories.map((category) => (
        <Link className="category-card" href={`/category/${category.slug}`} key={category.id}>
          <Image src={category.image || "/assets/factory-textile-workshop.webp"} alt={category.name} width={640} height={420} />
          <div>
            <h3>{category.name}</h3>
            <p>{category.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function ProductGrid({ products }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <Link className="product-card" href={`/products/${product.slug}`} key={product.id}>
          <Image src={product.mainImage || "/assets/product-satin-bonnet-blue-pink.webp"} alt={product.name} width={640} height={520} />
          <div className="product-card-body">
            <span>{product.category?.name || "Custom Product"}</span>
            <h3>{product.name}</h3>
            <p>{product.shortDescription}</p>
            <b>View Details</b>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function FactoryPhotoGrid({ images = {} }) {
  const items = [
    [images.sewingLineImage || "/assets/factory-sewing-machine.webp", "Sewing Workshop", "Sewing equipment and textile production environment for repeat B2B orders."],
    [images.qualityInspectionImage || "/assets/factory-quality-inspection.webp", "Quality Inspection", "Material, stitching, elastic, appearance and packaging checks before shipment."],
    [images.packagingDepartmentImage || "/assets/factory-folding-packaging.webp", "Packaging Department", "Folding, packing, label checking and export carton preparation."],
    [images.warehouseImage || "/assets/factory-warehouse-inventory.webp", "Warehouse Inventory", "Organized materials and finished goods for production and delivery scheduling."],
    [images.shippingCartonsImage || "/assets/factory-shipping-cartons.webp", "Shipping Cartons", "Export packing and carton handling for overseas buyer orders."],
    [images.workshopImage || "/assets/factory-textile-sorting.webp", "Production Sorting", "Bulk product sorting and order preparation for distributor and brand programs."]
  ];
  return (
    <div className="factory-grid">
      {items.map(([image, title, text]) => (
        <article key={title}>
          <Image src={image} alt={title} width={720} height={460} />
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function WhoWeServe() {
  const buyers = ["Wholesalers", "Distributors", "Amazon Sellers", "Beauty Brands", "Hair Product Brands", "Supermarkets", "Online Retailers"];
  return (
    <div className="serve-grid">
      {buyers.map((buyer) => (
        <article key={buyer}>
          <CheckCircle size={22} />
          <strong>{buyer}</strong>
        </article>
      ))}
    </div>
  );
}

export function WhyChooseUs() {
  const items = [
    [ShieldCheck, "Reliable B2B Manufacturing", "Production is arranged for wholesale, distributor and private label order requirements."],
    [Sparkles, "OEM & Custom Options", "Fabric, color, size, logo, label and packaging can be developed by your market needs."],
    [Boxes, "Flexible Product Lines", "Easy to expand from satin bonnets into shower caps and complete hair protection sets."],
    [Users, "Export Buyer Support", "Clear communication for samples, specifications, packing, carton marks and delivery schedule."]
  ];
  return (
    <div className="why-grid">
      {items.map(([Icon, title, text]) => (
        <article className="why-card" key={title}>
          <Icon size={28} />
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}

export function Process() {
  const steps = ["Inquiry", "Sample", "Production", "Inspection", "Shipment"];
  return (
    <div className="process">
      {steps.map((step, index) => (
        <article key={step}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <h3>{step}</h3>
        </article>
      ))}
    </div>
  );
}

export function InquiryForm({ site, productName = "" }) {
  return (
    <form className="inquiry-form" action={submitInquiry}>
      <label><span>Name</span><input name="name" required /></label>
      <label><span>Email</span><input name="email" type="email" required /></label>
      <label><span>WhatsApp / Phone</span><input name="phone" /></label>
      <label><span>Company</span><input name="company" /></label>
      <label><span>Country / Market</span><input name="country" /></label>
      <label><span>Interested Product</span><input name="product" defaultValue={productName} /></label>
      <label className="full"><span>Inquiry Details</span><textarea name="message" rows="5" required placeholder="Please tell us product, quantity, logo, packaging, destination market and delivery needs." /></label>
      <button className="primary-button full" type="submit">Send Inquiry</button>
      <p className="form-note full">Inquiry is saved in the admin dashboard. For production email alerts, configure SMTP or a service such as Resend on deployment.</p>
    </form>
  );
}

export function ContactBlocks({ site }) {
  const items = [
    [Phone, "WhatsApp / Phone", site.phone],
    [Mail, "Email", site.email],
    [Users, "Contact Person", site.contactPerson],
    [MapPin, "Location", site.location]
  ];
  return (
    <div className="contact-blocks">
      {items.map(([Icon, label, value]) => (
        <article key={label}>
          <Icon size={24} />
          <span>{label}</span>
          <strong>{value}</strong>
        </article>
      ))}
    </div>
  );
}

export const faqs = [
  ["Are you a factory or trading company?", "We are a manufacturer focused on satin bonnets, shower caps and customized hair protection products."],
  ["Can you make private label products?", "Yes. We support custom logo labels, hangtags, color cards, pouches, boxes, carton marks and other packaging details."],
  ["What is your MOQ?", "MOQ depends on product style, fabric and packaging. Many standard satin bonnet orders start from 500 pcs per color or design."],
  ["Can you provide samples?", "Yes. Samples can be prepared after confirming style, material, color, logo and packaging requirements."],
  ["Which markets do you serve?", "We support buyers from India, Indonesia, Middle East, Africa, Europe, America and other global markets."],
  ["Do you provide online payment or shopping cart?", "No. This website is for B2B inquiry and quotation. Orders are confirmed by specification, quotation, sample and contract."]
];
