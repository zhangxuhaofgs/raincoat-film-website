import { redirect } from "next/navigation";
import { isAuthed } from "../../../lib/auth";
import { getSiteData } from "../../../lib/store";
import { deleteCategoryAction, saveCategoryAction } from "../actions";
import { AdminShell, TextArea, TextField } from "../components";

export default async function AdminCategoriesPage() {
  if (!(await isAuthed())) redirect("/admin/login");
  const data = await getSiteData();
  return (
    <AdminShell>
      <div className="admin-heading"><h1>分类管理</h1><p>创建和编辑产品分类，用于英文前台分类页面。</p></div>
      <form className="admin-form compact" action={saveCategoryAction}>
        <TextField label="分类名称" name="name" required />
        <TextField label="SEO链接地址" name="slug" />
        <TextField label="排序" name="sortOrder" type="number" />
        <label><span>分类图片</span><input name="imageFile" type="file" accept=".jpg,.jpeg,.png,.webp,image/*" /></label>
        <TextArea label="分类描述" name="description" rows={3} />
        <button className="primary-button full" type="submit">添加分类</button>
      </form>
      <div className="admin-table">{data.categories.map((category) => (
        <article key={category.id}>
          <form className="inline-edit" action={saveCategoryAction}>
            <input type="hidden" name="id" value={category.id} />
            <input name="name" defaultValue={category.name} />
            <input name="slug" defaultValue={category.slug} />
            <input name="sortOrder" type="number" defaultValue={category.sortOrder || 0} />
            <input name="description" defaultValue={category.description || ""} />
            <button type="submit">保存</button>
          </form>
          <form action={deleteCategoryAction}><input type="hidden" name="id" value={category.id} /><button type="submit">删除</button></form>
        </article>
      ))}</div>
    </AdminShell>
  );
}
