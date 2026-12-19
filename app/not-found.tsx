import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="notfound chapter chapter--dark container">
      <span className="notfound-code">404</span>
      <p className="notfound-text">这一页还没有被写下。</p>
      <Link href="/" className="notfound-link">
        回到首页
      </Link>
    </main>
  );
}
