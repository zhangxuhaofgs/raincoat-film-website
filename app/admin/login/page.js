import { loginAction } from "../actions";

export const metadata = { title: "后台登录" };

export default async function LoginPage({ searchParams }) {
  const error = (await searchParams)?.error;
  return (
    <main className="login-page">
      <form className="login-card" action={loginAction}>
        <span className="brand-mark">AX</span>
        <h1>后台登录</h1>
        <p>管理产品、分类、询盘、首页图片、公司信息和SEO文章。</p>
        {error ? <strong className="error">邮箱或密码错误。</strong> : null}
        <label><span>邮箱</span><input name="email" type="email" defaultValue="admin@example.com" required /></label>
        <label><span>密码</span><input name="password" type="password" defaultValue="Admin123456" required /></label>
        <button className="primary-button" type="submit">登录</button>
        <small>本地默认账号，正式上线前请修改 ADMIN_EMAIL、ADMIN_PASSWORD 和 AUTH_SECRET。</small>
      </form>
    </main>
  );
}
