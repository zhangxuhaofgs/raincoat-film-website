import Image from "next/image";
import { redirect } from "next/navigation";
import { isAuthed } from "../../../lib/auth";
import { getSiteData } from "../../../lib/store";
import { deleteLibraryImageAction, uploadLibraryImageAction } from "../actions";
import { AdminShell } from "../components";

const folders = [
  ["home", "首页图片 /uploads/home/"],
  ["products", "产品图片 /uploads/products/"],
  ["factory", "工厂图片 /uploads/factory/"],
  ["categories", "分类图片 /uploads/categories/"],
  ["company", "公司图片 /uploads/company/"],
  ["blog", "博客图片 /uploads/blog/"]
];

export default async function ImagesPage({ searchParams }) {
  if (!(await isAuthed())) redirect("/admin/login");
  const data = await getSiteData();
  const q = String((await searchParams)?.q || "").toLowerCase();
  const images = (data.imageLibrary || []).filter((image) => !q || `${image.name} ${image.url} ${image.folder}`.toLowerCase().includes(q));
  return (
    <AdminShell>
      <div className="admin-heading">
        <h1>图片管理</h1>
        <p>上传、查看、搜索、删除图片，并复制图片链接。支持 jpg、jpeg、png、webp。</p>
      </div>
      <form className="admin-form compact" action={uploadLibraryImageAction}>
        <label><span>选择文件夹</span><select name="folder">{folders.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        <label><span>上传图片</span><input name="imageFile" type="file" accept=".jpg,.jpeg,.png,.webp,image/*" multiple required /></label>
        <button className="primary-button full" type="submit">上传图片</button>
      </form>
      <form className="admin-search"><input name="q" placeholder="搜索图片名称、链接或文件夹" defaultValue={q} /><button type="submit">搜索</button></form>
      <div className="image-library-grid">
        {images.map((image) => (
          <article key={image.id}>
            <Image src={image.url} alt={image.name} width={360} height={240} />
            <strong>{image.name}</strong>
            <input readOnly value={image.url} />
            <span>{image.folder}</span>
            <form action={deleteLibraryImageAction}><input type="hidden" name="id" value={image.id} /><button type="submit">删除图片</button></form>
          </article>
        ))}
        {images.length === 0 ? <p>暂无图片。请先上传图片。</p> : null}
      </div>
    </AdminShell>
  );
}
