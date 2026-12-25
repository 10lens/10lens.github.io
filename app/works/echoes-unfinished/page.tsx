import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "余响 · Lingering",
  description: "《余响》的作品页已迁移到 /works/lingering/。",
  robots: { index: false, follow: true },
  alternates: { canonical: "/works/lingering/" },
};

/**
 * Legacy address for the renamed work (formerly /works/echoes-unfinished/).
 * Kept as a static meta-refresh redirect so old links and bookmarks still land
 * on 《余响》 without a server-side redirect.
 */
export default function LegacyEchoesPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=../lingering/" />
      <main id="main" className="detail chapter chapter--dark">
        <div
          className="detail-head container"
          style={{ minHeight: "70svh", justifyContent: "center", gap: "18px" }}
        >
          <p className="eyebrow">余响 / LINGERING</p>
          <h1 className="detail-title-zh">正在前往《余响》</h1>
          <p className="detail-lede">
            这首曲子的页面已移到{" "}
            <a className="detail-link" href="../lingering/">
              /works/lingering/
            </a>
            。若未自动跳转，请点击上面的链接。
          </p>
        </div>
      </main>
    </>
  );
}
