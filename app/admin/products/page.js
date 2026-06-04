import Link from "next/link";
import { redirect } from "next/navigation";
import { isAuthed } from "../../../lib/auth";
import { getSiteData } from "../../../lib/store";
import { deleteProductAction } from "../actions";
import { AdminShell } from "../components";

export default async function AdminProductsPage() {
  if (!(await isAuthed())) redirect("/admin/login");
  const data = await getSiteData();
  return (
    <AdminShell>
      <div className="admin-heading row"><div><h1>产品管理</h1><p>添加、编辑、删除产品，上传产品主图和相册。</p></div><Link className="primary-button" href="/admin/products/new">添加产品</Link></div>
      <div className="admin-table">{data.products.map((product) => (
        <article key={product.id}>
          <div><strong>{product.name}</strong><span>{product.category?.name}</span></div>
          <Link href={`/admin/products/${product.id}`}>编辑</Link>
          <form action={deleteProductAction}><input type="hidden" name="id" value={product.id} /><button type="submit">删除</button></form>
        </article>
      ))}</div>
    </AdminShell>
  );
}
