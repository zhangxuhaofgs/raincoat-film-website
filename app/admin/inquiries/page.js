import { redirect } from "next/navigation";
import { isAuthed } from "../../../lib/auth";
import { getSiteData } from "../../../lib/store";
import { formatDate } from "../../../lib/utils";
import { deleteInquiryAction, updateInquiryAction } from "../actions";
import { AdminShell } from "../components";

export default async function AdminInquiriesPage({ searchParams }) {
  if (!(await isAuthed())) redirect("/admin/login");
  const data = await getSiteData();
  const keyword = String((await searchParams)?.q || "").toLowerCase();
  const inquiries = data.inquiries.filter((inquiry) => {
    const text = `${inquiry.name} ${inquiry.email} ${inquiry.phone} ${inquiry.product} ${inquiry.message}`.toLowerCase();
    return !keyword || text.includes(keyword);
  });
  return (
    <AdminShell>
      <div className="admin-heading"><h1>询盘管理</h1><p>查看、搜索、标记处理或删除海外客户询盘。</p></div>
      <form className="admin-search"><input name="q" placeholder="搜索客户姓名、邮箱、WhatsApp、产品或留言" defaultValue={keyword} /><button type="submit">搜索</button></form>
      <div className="inquiry-list">{inquiries.map((inquiry) => (
        <article key={inquiry.id}>
          <header><strong>{inquiry.name}</strong><span>{formatDate(inquiry.createdAt)}</span></header>
          <p>{inquiry.message}</p>
          <dl><dt>邮箱</dt><dd>{inquiry.email}</dd><dt>WhatsApp</dt><dd>{inquiry.phone}</dd><dt>公司</dt><dd>{inquiry.company}</dd><dt>国家</dt><dd>{inquiry.country}</dd><dt>产品</dt><dd>{inquiry.product}</dd><dt>提交时间</dt><dd>{formatDate(inquiry.createdAt)}</dd></dl>
          <div className="admin-actions-row">
            <form action={updateInquiryAction}><input type="hidden" name="id" value={inquiry.id} /><select name="status" defaultValue={inquiry.status}><option value="New">新询盘</option><option value="Processed">已处理</option><option value="Replied">已回复</option><option value="Quoted">已报价</option><option value="Closed">已关闭</option></select><button type="submit">更新状态</button></form>
            <form action={deleteInquiryAction}><input type="hidden" name="id" value={inquiry.id} /><button type="submit">删除询盘</button></form>
          </div>
        </article>
      ))}{inquiries.length === 0 ? <p>暂无询盘。</p> : null}</div>
    </AdminShell>
  );
}
