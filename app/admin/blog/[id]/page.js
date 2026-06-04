import { notFound, redirect } from "next/navigation";
import { isAuthed } from "../../../../lib/auth";
import { getSiteData } from "../../../../lib/store";
import { saveArticleAction } from "../../actions";
import { AdminShell, TextArea, TextField } from "../../components";

export default async function EditArticlePage({ params }) {
  if (!(await isAuthed())) redirect("/admin/login");
  const { id } = await params;
  const data = await getSiteData();
  const article = data.articles.find((item) => item.id === id);
  if (!article) notFound();
  return (
    <AdminShell>
      <div className="admin-heading"><h1>编辑文章</h1></div>
      <form className="admin-form" action={saveArticleAction}>
        <input type="hidden" name="id" value={article.id} />
        <TextField label="文章标题" name="title" value={article.title} required />
        <TextField label="SEO链接地址" name="slug" value={article.slug} />
        <label><span>发布状态</span><input className="checkbox" type="checkbox" name="published" defaultChecked={article.published} /></label>
        <TextArea label="摘要" name="excerpt" value={article.excerpt} rows={3} />
        <TextArea label="正文内容" name="content" value={article.content} rows={10} />
        <TextField label="SEO标题" name="seoTitle" value={article.seoTitle} />
        <TextArea label="SEO描述" name="seoDescription" value={article.seoDescription} rows={3} />
        <button className="primary-button full" type="submit">保存文章</button>
      </form>
    </AdminShell>
  );
}
