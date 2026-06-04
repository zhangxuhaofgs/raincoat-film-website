import { redirect } from "next/navigation";
import { isAuthed } from "../../../../lib/auth";
import { saveArticleAction } from "../../actions";
import { AdminShell, TextArea, TextField } from "../../components";

export default async function NewArticlePage() {
  if (!(await isAuthed())) redirect("/admin/login");
  return (
    <AdminShell>
      <div className="admin-heading"><h1>添加文章</h1></div>
      <form className="admin-form" action={saveArticleAction}>
        <TextField label="文章标题" name="title" required />
        <TextField label="SEO链接地址" name="slug" />
        <label><span>发布状态</span><input className="checkbox" type="checkbox" name="published" defaultChecked /></label>
        <TextArea label="摘要" name="excerpt" rows={3} />
        <TextArea label="正文内容" name="content" rows={10} />
        <TextField label="SEO标题" name="seoTitle" />
        <TextArea label="SEO描述" name="seoDescription" rows={3} />
        <button className="primary-button full" type="submit">保存文章</button>
      </form>
    </AdminShell>
  );
}
