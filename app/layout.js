import "./globals.css";

export const metadata = {
  title: "Satin Bonnet & Shower Cap Manufacturer China | Puyang Aoxiang",
  description:
    "Puyang Aoxiang Household Products Co., Ltd. manufactures custom satin bonnets, shower caps and hair protection products for wholesalers, importers, brands and distributors.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: "Professional Satin Bonnet & Shower Cap Manufacturer From China",
    description:
      "Custom satin bonnets, shower caps, OEM packaging and private label hair protection products for global B2B buyers.",
    type: "website",
    images: ["/assets/factory-textile-workshop.webp"]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
