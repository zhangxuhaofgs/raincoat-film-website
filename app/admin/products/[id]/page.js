import { notFound, redirect } from "next/navigation";
import { isAuthed } from "../../../../lib/auth";
import { getSiteData } from "../../../../lib/store";
import { saveProductAction } from "../../actions";
import { AdminShell, ProductForm } from "../../components";

export default async function EditProductPage({ params }) {
  if (!(await isAuthed())) redirect("/admin/login");
  const { id } = await params;
  const data = await getSiteData();
  const product = data.products.find((item) => item.id === id);
  if (!product) notFound();
  return <AdminShell><div className="admin-heading"><h1>编辑产品</h1><p>{product.name}</p></div><ProductForm product={product} categories={data.categories} action={saveProductAction} /></AdminShell>;
}
