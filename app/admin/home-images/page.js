import Image from "next/image";
import { redirect } from "next/navigation";
import { isAuthed } from "../../../lib/auth";
import { getSiteData } from "../../../lib/store";
import { saveHomeImageAction } from "../actions";
import { AdminShell } from "../components";

const slots = [
  ["heroMainImage", "Hero主图"],
  ["heroBackgroundImage", "Hero背景图"],
  ["oemBannerImage", "OEM横幅图"],
  ["customLogoImage", "定制Logo图片"],
  ["packagingImage", "包装图片"],
  ["productionProcessImage", "生产流程图片"],
  ["factoryExteriorImage", "工厂外观图片"],
  ["workshopImage", "车间图片"],
  ["sewingLineImage", "缝纫线图片"],
  ["qualityInspectionImage", "质检图片"],
  ["packagingDepartmentImage", "包装部门图片"],
  ["warehouseImage", "仓库图片"],
  ["shippingCartonsImage", "出货纸箱图片"],
  ["aboutUsImage", "关于我们图片"],
  ["customerSectionImage", "客户板块图片"],
  ["contactBannerImage", "联系页横幅图"],
  ["whyChooseUsImage", "为什么选择我们图片"]
];

export default async function HomeImagesPage() {
  if (!(await isAuthed())) redirect("/admin/login");
  const data = await getSiteData();
  const images = data.site.homeImages || {};
  return (
    <AdminShell>
      <div className="admin-heading">
        <h1>首页图片管理</h1>
        <p>每个位置都可以直接上传替换图片。支持 jpg、jpeg、png、webp，图片会保存到 /public/uploads/home/。</p>
      </div>
      <div className="image-slot-grid">
        {slots.map(([slot, label]) => (
          <article key={slot}>
            <div className="image-preview">
              {images[slot] ? <Image src={images[slot]} alt={label} width={420} height={260} /> : <span>暂无图片</span>}
            </div>
            <h3>{label}</h3>
            <p>{images[slot] || "未设置"}</p>
            <form action={saveHomeImageAction}>
              <input type="hidden" name="slot" value={slot} />
              <input name="imageFile" type="file" accept=".jpg,.jpeg,.png,.webp,image/*" required />
              <button type="submit">上传并替换</button>
            </form>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
