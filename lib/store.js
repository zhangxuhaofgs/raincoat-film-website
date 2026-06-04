import "server-only";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { existsSync } from "node:fs";
import { slugify } from "./utils";
import { sendInquiryNotification } from "./notify";

const dataPath = path.join(process.cwd(), "data", "site-data.json");

async function readData() {
  const raw = await readFile(dataPath, "utf8");
  return JSON.parse(raw);
}

async function writeData(data) {
  await mkdir(path.dirname(dataPath), { recursive: true });
  await writeFile(dataPath, JSON.stringify(data, null, 2));
}

function timestamped(record) {
  const now = new Date().toISOString();
  return { ...record, updatedAt: now, createdAt: record.createdAt || now };
}

export async function getSiteData() {
  const data = await readData();
  const categories = [...data.categories].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
  const products = data.products.map((product) => ({
    ...product,
    category: categories.find((category) => category.id === product.categoryId)
  }));
  return { ...data, site: { ...(data.site || {}), ...(data.homeContent || {}), homeImages: data.homeImages || {} }, categories, products };
}

export async function getProduct(slug) {
  const data = await getSiteData();
  return data.products.find((product) => product.slug === slug);
}

export async function getCategory(slug) {
  const data = await getSiteData();
  const category = data.categories.find((item) => item.slug === slug);
  if (!category) return null;
  return { ...category, products: data.products.filter((product) => product.categoryId === category.id) };
}

const allowedImageTypes = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const uploadFolders = new Set(["home", "products", "factory", "categories", "company", "blog"]);

export async function saveUploadedFiles(files, folder = "") {
  const saved = [];
  const safeFolder = uploadFolders.has(folder) ? folder : "";
  const uploadDir = path.join(process.cwd(), "public", "uploads", safeFolder);
  await mkdir(uploadDir, { recursive: true });
  for (const file of files) {
    if (!file || !file.size) continue;
    const bytes = Buffer.from(await file.arrayBuffer());
    const safeName = `${Date.now()}-${slugify(file.name).slice(0, 80) || "upload"}`;
    const extension = path.extname(file.name).toLowerCase() || ".png";
    if (!allowedImageTypes.has(extension)) continue;
    const finalName = safeName.endsWith(extension) ? safeName : `${safeName}${extension}`;
    const target = path.join(uploadDir, finalName);
    await writeFile(target, bytes);
    saved.push(`/uploads/${safeFolder ? `${safeFolder}/` : ""}${finalName}`);
  }
  return saved;
}

export async function upsertProduct(input, mainImageFiles = [], galleryFiles = []) {
  const data = await readData();
  const existing = data.products.find((product) => product.id === input.id);
  const mainUploads = await saveUploadedFiles(mainImageFiles, "products");
  const galleryUploads = await saveUploadedFiles(galleryFiles, "products");
  const manualGallery = String(input.galleryImagesText || "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
  const id = input.id || `prod-${Date.now()}`;
  const slug = slugify(input.slug || input.name);
  const record = timestamped({
    id,
    name: input.name,
    slug,
    categoryId: input.categoryId,
    mainImage: mainUploads[0] || input.mainImage || existing?.mainImage || "/assets/product-satin-bonnet-blue-pink.webp",
    galleryImages: [...manualGallery, ...galleryUploads].filter(Boolean),
    shortDescription: input.shortDescription,
    detailedDescription: input.detailedDescription,
    material: input.material,
    size: input.size,
    colorOptions: input.colorOptions,
    moq: input.moq,
    packaging: input.packaging,
    customLogoOption: input.customLogoOption,
    deliveryTime: input.deliveryTime,
    sampleTime: input.sampleTime,
    supplyAbility: input.supplyAbility,
    countryOfOrigin: input.countryOfOrigin,
    advantages: String(input.advantages || "").split("\n").map((item) => item.trim()).filter(Boolean),
    suitableCustomers: String(input.suitableCustomers || "").split("\n").map((item) => item.trim()).filter(Boolean),
    applications: String(input.applications || "").split("\n").map((item) => item.trim()).filter(Boolean),
    seoTitle: input.seoTitle,
    seoDescription: input.seoDescription,
    isHot: input.isHot === "on" || input.isHot === true,
    createdAt: existing?.createdAt
  });
  data.products = existing
    ? data.products.map((product) => (product.id === id ? record : product))
    : [record, ...data.products];
  await writeData(data);
  return record;
}

export async function deleteProduct(id) {
  const data = await readData();
  data.products = data.products.filter((product) => product.id !== id);
  await writeData(data);
}

export async function upsertCategory(input, imageFiles = []) {
  const data = await readData();
  const existing = data.categories.find((category) => category.id === input.id);
  const uploads = await saveUploadedFiles(imageFiles, "categories");
  const id = input.id || `cat-${Date.now()}`;
  const record = timestamped({
    id,
    name: input.name,
    slug: slugify(input.slug || input.name),
    description: input.description,
    image: uploads[0] || input.image || existing?.image || "/assets/factory-textile-workshop.webp",
    sortOrder: Number(input.sortOrder || existing?.sortOrder || data.categories.length + 1),
    createdAt: existing?.createdAt
  });
  data.categories = existing
    ? data.categories.map((category) => (category.id === id ? record : category))
    : [...data.categories, record];
  await writeData(data);
}

export async function deleteCategory(id) {
  const data = await readData();
  data.categories = data.categories.filter((category) => category.id !== id);
  data.products = data.products.map((product) => product.categoryId === id ? { ...product, categoryId: "" } : product);
  await writeData(data);
}

export async function addInquiry(input) {
  const data = await readData();
  const inquiry = {
    id: `inq-${Date.now()}`,
    name: input.name,
    email: input.email,
    phone: input.phone,
    company: input.company,
    country: input.country,
    product: input.product,
    message: input.message,
    status: "New",
    createdAt: new Date().toISOString()
  };
  data.inquiries = [inquiry, ...data.inquiries];
  await writeData(data);
  await sendInquiryNotification(inquiry);
}

export async function updateInquiryStatus(id, status) {
  const data = await readData();
  data.inquiries = data.inquiries.map((inquiry) => inquiry.id === id ? { ...inquiry, status } : inquiry);
  await writeData(data);
}

export async function deleteInquiry(id) {
  const data = await readData();
  data.inquiries = data.inquiries.filter((inquiry) => inquiry.id !== id);
  await writeData(data);
}

export async function updateSite(input) {
  const data = await readData();
  data.site = { ...data.site, ...input };
  data.homeContent = { ...(data.homeContent || {}), ...input };
  await writeData(data);
}

export async function updateHomeImage(slot, files = []) {
  const data = await readData();
  const uploads = await saveUploadedFiles(files, "home");
  if (uploads[0]) {
    data.homeImages = { ...(data.homeImages || {}), [slot]: uploads[0] };
    data.imageLibrary = [
      {
        id: `img-${Date.now()}`,
        name: path.basename(uploads[0]),
        url: uploads[0],
        folder: "home",
        createdAt: new Date().toISOString()
      },
      ...(data.imageLibrary || [])
    ];
  }
  await writeData(data);
}

export async function uploadLibraryImage(files = [], folder = "products") {
  const data = await readData();
  const uploads = await saveUploadedFiles(files, folder);
  data.imageLibrary = [
    ...uploads.map((url) => ({
      id: `img-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      name: path.basename(url),
      url,
      folder,
      createdAt: new Date().toISOString()
    })),
    ...(data.imageLibrary || [])
  ];
  await writeData(data);
}

export async function deleteLibraryImage(id) {
  const data = await readData();
  const image = (data.imageLibrary || []).find((item) => item.id === id);
  data.imageLibrary = (data.imageLibrary || []).filter((item) => item.id !== id);
  if (image?.url?.startsWith("/uploads/")) {
    const target = path.join(process.cwd(), "public", image.url);
    try {
      await unlink(target);
    } catch {}
  }
  await writeData(data);
}

export async function upsertArticle(input) {
  const data = await readData();
  const existing = data.articles.find((article) => article.id === input.id);
  const id = input.id || `blog-${Date.now()}`;
  const record = timestamped({
    id,
    title: input.title,
    slug: slugify(input.slug || input.title),
    excerpt: input.excerpt,
    content: input.content,
    seoTitle: input.seoTitle,
    seoDescription: input.seoDescription,
    published: input.published === "on" || input.published === true,
    createdAt: existing?.createdAt
  });
  data.articles = existing
    ? data.articles.map((article) => (article.id === id ? record : article))
    : [record, ...data.articles];
  await writeData(data);
}

export async function deleteArticle(id) {
  const data = await readData();
  data.articles = data.articles.filter((article) => article.id !== id);
  await writeData(data);
}

export function localDataStoreExists() {
  return existsSync(dataPath);
}
