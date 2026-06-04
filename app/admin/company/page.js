import { redirect } from "next/navigation";
import { isAuthed } from "../../../lib/auth";
import { getSiteData } from "../../../lib/store";
import { saveSiteAction } from "../actions";
import { AdminShell, TextArea, TextField } from "../components";

export default async function CompanyPage() {
  if (!(await isAuthed())) redirect("/admin/login");
  const { site } = await getSiteData();
  return (
    <AdminShell>
      <div className="admin-heading"><h1>公司信息</h1><p>维护前台展示的公司名称、联系人、电话、邮箱、地址和公司介绍。</p></div>
      <form className="admin-form" action={saveSiteAction}>
        <TextField label="公司名称" name="companyName" value={site.companyName} />
        <TextField label="联系人" name="contactPerson" value={site.contactPerson} />
        <TextField label="WhatsApp / 电话" name="phone" value={site.phone} />
        <TextField label="WhatsApp号码" name="whatsapp" value={site.whatsapp} />
        <TextField label="邮箱" name="email" value={site.email} type="email" />
        <TextField label="地址" name="location" value={site.location} />
        <TextArea label="公司介绍" name="aboutText" value={site.aboutText} rows={6} />
        <button className="primary-button full" type="submit">保存公司信息</button>
      </form>
    </AdminShell>
  );
}
