import { redirect } from "next/navigation";
import { isAuthed } from "../../../../lib/auth";
import { getSiteData } from "../../../../lib/store";
import { saveProductAction } from "../../actions";
import { AdminShell, ProductForm } from "../../components";

export default async function NewProductPage() {
  if (!(await isAuthed())) redirect("/admin/login");
  const data = await getSiteData();
  return <AdminShell><div className="admin-heading"><h1>添加产品</h1></div><ProductForm categories={data.categories} action={saveProductAction} /></AdminShell>;
}
