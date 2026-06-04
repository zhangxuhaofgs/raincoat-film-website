"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkCredentials, clearSession, createSession, isAuthed } from "../../lib/auth";
import {
  deleteArticle,
  deleteCategory,
  deleteInquiry,
  deleteLibraryImage,
  deleteProduct,
  updateHomeImage,
  updateInquiryStatus,
  updateSite,
  uploadLibraryImage,
  upsertArticle,
  upsertCategory,
  upsertProduct
} from "../../lib/store";

async function requireAdmin() {
  if (!(await isAuthed())) redirect("/admin/login");
}

export async function loginAction(formData) {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  if (!checkCredentials(email, password)) redirect("/admin/login?error=1");
  await createSession(email);
  redirect("/admin");
}

export async function logoutAction() {
  await clearSession();
  redirect("/admin/login");
}

export async function saveProductAction(formData) {
  await requireAdmin();
  const input = Object.fromEntries(formData.entries());
  await upsertProduct(input, formData.getAll("mainImageFile"), formData.getAll("galleryFiles"));
  revalidatePath("/");
  redirect("/admin/products");
}

export async function deleteProductAction(formData) {
  await requireAdmin();
  await deleteProduct(String(formData.get("id")));
  revalidatePath("/");
  redirect("/admin/products");
}

export async function saveCategoryAction(formData) {
  await requireAdmin();
  await upsertCategory(Object.fromEntries(formData.entries()), formData.getAll("imageFile"));
  revalidatePath("/");
  redirect("/admin/categories");
}

export async function deleteCategoryAction(formData) {
  await requireAdmin();
  await deleteCategory(String(formData.get("id")));
  revalidatePath("/");
  redirect("/admin/categories");
}

export async function updateInquiryAction(formData) {
  await requireAdmin();
  await updateInquiryStatus(String(formData.get("id")), String(formData.get("status")));
  redirect("/admin/inquiries");
}

export async function deleteInquiryAction(formData) {
  await requireAdmin();
  await deleteInquiry(String(formData.get("id")));
  redirect("/admin/inquiries");
}

export async function saveSiteAction(formData) {
  await requireAdmin();
  await updateSite(Object.fromEntries(formData.entries()));
  revalidatePath("/");
  redirect("/admin/content");
}

export async function saveHomeImageAction(formData) {
  await requireAdmin();
  await updateHomeImage(String(formData.get("slot")), formData.getAll("imageFile"));
  revalidatePath("/");
  redirect("/admin/home-images");
}

export async function uploadLibraryImageAction(formData) {
  await requireAdmin();
  await uploadLibraryImage(formData.getAll("imageFile"), String(formData.get("folder") || "products"));
  redirect("/admin/images");
}

export async function deleteLibraryImageAction(formData) {
  await requireAdmin();
  await deleteLibraryImage(String(formData.get("id")));
  redirect("/admin/images");
}

export async function saveArticleAction(formData) {
  await requireAdmin();
  await upsertArticle(Object.fromEntries(formData.entries()));
  revalidatePath("/");
  redirect("/admin/blog");
}

export async function deleteArticleAction(formData) {
  await requireAdmin();
  await deleteArticle(String(formData.get("id")));
  revalidatePath("/");
  redirect("/admin/blog");
}
