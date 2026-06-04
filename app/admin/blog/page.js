import Link from "next/link";
import { redirect } from "next/navigation";
import { isAuthed } from "../../../lib/auth";
import { getSiteData } from "../../../lib/store";
import { deleteArticleAction } from "../actions";
import { AdminShell } from "../components";

export default async function AdminBlogPage() {
  if (!(await isAuthed())) redirect("/admin/login");
  const data = await getSiteData();
  return (
    <AdminShell>
      <div className="admin-heading row"><div><h1>博客文章</h1><p>添加SEO文章，用于英文前台长期搜索流量。</p></div><Link className="primary-button" href="/admin/blog/new">添加文章</Link></div>
      <div className="admin-table">{data.articles.map((article) => (
        <article key={article.id}>
          <div><strong>{article.title}</strong><span>{article.published ? "已发布" : "草稿"}</span></div>
          <Link href={`/admin/blog/${article.id}`}>编辑</Link>
          <form action={deleteArticleAction}><input type="hidden" name="id" value={article.id} /><button type="submit">删除</button></form>
        </article>
      ))}</div>
    </AdminShell>
  );
}
