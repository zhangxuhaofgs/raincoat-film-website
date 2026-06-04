import Link from "next/link";
import { logoutAction } from "./actions";

export const adminNav = [
  ["仪表盘", "/admin"],
  ["产品管理", "/admin/products"],
  ["分类管理", "/admin/categories"],
  ["询盘管理", "/admin/inquiries"],
  ["首页设置", "/admin/content"],
  ["首页图片管理", "/admin/home-images"],
  ["图片管理", "/admin/images"],
  ["公司信息", "/admin/company"],
  ["博客文章", "/admin/blog"],
  ["系统设置", "/admin/settings"]
];

export function AdminShell({ children }) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="brand" href="/admin">
          <span className="brand-mark">AX</span>
          <span>
            <strong>后台管理</strong>
            <small>中文内容管理系统</small>
          </span>
        </Link>
        <nav>{adminNav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        <form action={logoutAction}><button type="submit">退出登录</button></form>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}

export function TextField({ label, name, value = "", type = "text", required = false }) {
  return <label><span>{label}</span><input name={name} type={type} defaultValue={value || ""} required={required} /></label>;
}

export function TextArea({ label, name, value = "", rows = 4 }) {
  return <label className="full"><span>{label}</span><textarea name={name} rows={rows} defaultValue={value || ""} /></label>;
}

export function ProductForm({ product = {}, categories, action }) {
  return (
    <form className="admin-form" action={action}>
      <input type="hidden" name="id" defaultValue={product.id || ""} />
      <TextField label="产品名称" name="name" value={product.name} required />
      <TextField label="SEO链接地址" name="slug" value={product.slug} />
      <label>
        <span>产品分类</span>
        <select name="categoryId" defaultValue={product.categoryId || ""}>
          {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
        </select>
      </label>
      <label><span>热销产品</span><input className="checkbox" name="isHot" type="checkbox" defaultChecked={Boolean(product.isHot)} /></label>
      <label><span>产品主图</span><input name="mainImageFile" type="file" accept=".jpg,.jpeg,.png,.webp,image/*" /></label>
      <TextField label="产品主图链接" name="mainImage" value={product.mainImage} />
      <label><span>上传产品相册</span><input name="galleryFiles" type="file" accept=".jpg,.jpeg,.png,.webp,image/*" multiple /></label>
      <TextArea label="产品相册链接，每行一个。可删除、替换、上下移动来调整顺序" name="galleryImagesText" value={(product.galleryImages || []).join("\n")} rows={6} />
      <TextField label="简短描述" name="shortDescription" value={product.shortDescription} />
      <TextArea label="详细描述" name="detailedDescription" value={product.detailedDescription} />
      <TextField label="材质" name="material" value={product.material} />
      <TextField label="尺寸" name="size" value={product.size} />
      <TextField label="颜色选项" name="colorOptions" value={product.colorOptions} />
      <TextField label="最小起订量" name="moq" value={product.moq} />
      <TextField label="包装方式" name="packaging" value={product.packaging} />
      <TextField label="是否支持定制Logo" name="customLogoOption" value={product.customLogoOption} />
      <TextField label="交货时间" name="deliveryTime" value={product.deliveryTime} />
      <TextField label="样品时间" name="sampleTime" value={product.sampleTime} />
      <TextField label="供货能力" name="supplyAbility" value={product.supplyAbility} />
      <TextField label="原产地" name="countryOfOrigin" value={product.countryOfOrigin} />
      <TextArea label="产品优势，每行一条" name="advantages" value={(product.advantages || []).join("\n")} />
      <TextArea label="适用客户，每行一条" name="suitableCustomers" value={(product.suitableCustomers || []).join("\n")} />
      <TextArea label="应用场景，每行一条" name="applications" value={(product.applications || []).join("\n")} />
      <TextField label="SEO标题" name="seoTitle" value={product.seoTitle} />
      <TextArea label="SEO描述" name="seoDescription" value={product.seoDescription} rows={3} />
      <button className="primary-button full" type="submit">保存产品</button>
    </form>
  );
}
