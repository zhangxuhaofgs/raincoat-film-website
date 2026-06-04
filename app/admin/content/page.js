import { redirect } from "next/navigation";
import { isAuthed } from "../../../lib/auth";
import { getSiteData } from "../../../lib/store";
import { saveSiteAction } from "../actions";
import { AdminShell, TextArea, TextField } from "../components";

export default async function AdminContentPage() {
  if (!(await isAuthed())) redirect("/admin/login");
  const { site } = await getSiteData();
  return (
    <AdminShell>
      <div className="admin-heading"><h1>首页设置</h1><p>编辑英文前台首页文字、按钮、交期、MOQ、统计数据、FAQ和联系信息。</p></div>
      <form className="admin-form" action={saveSiteAction}>
        <TextField label="Hero标题" name="heroTitle" value={site.heroTitle} />
        <TextArea label="Hero副标题" name="heroSubtitle" value={site.heroSubtitle} rows={3} />
        <TextField label="主按钮文字" name="heroButtonPrimary" value={site.heroButtonPrimary} />
        <TextField label="副按钮文字" name="heroButtonSecondary" value={site.heroButtonSecondary} />
        <TextField label="MOQ" name="moq" value={site.moq} />
        <TextField label="样品时间" name="sampleLeadTime" value={site.sampleLeadTime} />
        <TextField label="生产时间" name="productionLeadTime" value={site.productionLeadTime} />
        <TextField label="OEM服务文字" name="oemServiceText" value={site.oemServiceText} />
        <TextField label="私标包装文字" name="privateLabelText" value={site.privateLabelText} />
        <TextField label="出口支持文字" name="exportSupportText" value={site.exportSupportText} />
        <TextField label="产品区标题" name="productSectionTitle" value={site.productSectionTitle} />
        <TextField label="工厂区标题" name="factorySectionTitle" value={site.factorySectionTitle} />
        <TextField label="公司名称" name="companyName" value={site.companyName} />
        <TextField label="联系人" name="contactPerson" value={site.contactPerson} />
        <TextField label="WhatsApp / 电话" name="phone" value={site.phone} />
        <TextField label="WhatsApp号码" name="whatsapp" value={site.whatsapp} />
        <TextField label="邮箱" name="email" value={site.email} type="email" />
        <TextField label="地址" name="location" value={site.location} />
        <TextArea label="关于我们文字" name="aboutText" value={site.aboutText} />
        <button className="primary-button full" type="submit">保存首页设置</button>
      </form>
    </AdminShell>
  );
}
