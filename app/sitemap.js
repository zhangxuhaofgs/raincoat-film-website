import { getSiteData } from "../lib/store";

export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  const data = await getSiteData();
  const now = new Date();
  const staticRoutes = [
    "",
    "/products",
    "/about-us",
    "/oem-custom-service",
    "/factory-production",
    "/faq",
    "/contact-us",
    "/news"
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: route === "" ? 1 : 0.8
    })),
    ...data.categories.map((category) => ({
      url: `${baseUrl}/category/${category.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8
    })),
    ...data.products.map((product) => ({
      url: `${baseUrl}/products/${product.slug}`,
      lastModified: product.updatedAt ? new Date(product.updatedAt) : now,
      changeFrequency: "weekly",
      priority: 0.9
    })),
    ...data.articles.filter((article) => article.published).map((article) => ({
      url: `${baseUrl}/news/${article.slug}`,
      lastModified: article.updatedAt ? new Date(article.updatedAt) : now,
      changeFrequency: "monthly",
      priority: 0.6
    }))
  ];
}
