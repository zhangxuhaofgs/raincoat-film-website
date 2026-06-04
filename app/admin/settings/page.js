import { redirect } from "next/navigation";
import { isAuthed } from "../../../lib/auth";
import { AdminShell } from "../components";

export default async function SettingsPage() {
  if (!(await isAuthed())) redirect("/admin/login");
  return (
    <AdminShell>
      <div className="admin-heading"><h1>系统设置</h1><p>默认管理员账号：admin@example.com，默认密码：Admin123456。</p></div>
      <section className="admin-panel">
        <h2>上线前建议</h2>
        <p>请在服务器环境变量中设置 ADMIN_EMAIL、ADMIN_PASSWORD、AUTH_SECRET、DATABASE_URL。询盘邮件通知可设置 RESEND_API_KEY、INQUIRY_TO_EMAIL、INQUIRY_FROM_EMAIL。</p>
      </section>
      <section className="admin-panel">
        <h2>图片存储</h2>
        <p>本地图片上传到 /public/uploads/，并按 home、products、factory、categories、company、blog 文件夹分类。部署到 Vercel 后，如需长期保存上传图片，建议接入云存储。</p>
      </section>
    </AdminShell>
  );
}
