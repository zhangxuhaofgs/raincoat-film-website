import Link from "next/link";
import { redirect } from "next/navigation";
import { isAuthed } from "../../lib/auth";
import { getSiteData } from "../../lib/store";
import { AdminShell } from "./components";

export default async function AdminPage() {
  if (!(await isAuthed())) redirect("/admin/login");
  const data = await getSiteData();
  const cards = [
    ["产品数量", data.products.length, "/admin/products"],
    ["分类数量", data.categories.length, "/admin/categories"],
    ["询盘数量", data.inquiries.length, "/admin/inquiries"],
    ["博客文章", data.articles.length, "/admin/blog"]
  ];
  return (
    <AdminShell>
      <div className="admin-heading"><h1>仪表盘</h1><p>无需写代码，管理英文B2B工厂网站内容。</p></div>
      <div className="admin-cards">{cards.map(([label, value, href]) => <Link key={label} href={href}><span>{label}</span><strong>{value}</strong></Link>)}</div>
      <section className="admin-panel"><h2>系统提示</h2><p>本后台用于工厂人员维护产品、分类、询盘、首页文字、首页图片、公司信息和博客文章。上线前请设置 ADMIN_EMAIL、ADMIN_PASSWORD、AUTH_SECRET 和 DATABASE_URL。</p></section>
    </AdminShell>
  );
}
