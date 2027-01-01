import type { Metadata } from "next";
import Link from "next/link";
import { albums, neteaseArtist } from "@/lib/discography";
import { asset } from "@/lib/asset";

const STORIES: Record<string, { href: string; label: string }> = {
  "391703624": { href: "/works/little-things-of-summer", label: "阅读《夏间小事》手记" },
  "402393813": { href: "/works/before-the-rain", label: "阅读《雨未落》手记" },
  "617825252": { href: "/works/lingering", label: "阅读《余响》手记" },
};

export const metadata: Metadata = {
  title: "Discography 所有专辑",
  description:
    "旷淡（音乐人：霖 / 邹亿霖 / DinosourEgg）在网易云音乐发行的全部九张专辑：封面、发行日期、完整曲目与收听链接。",
  openGraph: {
    title: "Discography 所有专辑 — 霖",
    description:
      "九张专辑，二十二首收录曲。从 2023 年的《Piano playing》到 2026 年末的《A DAY IN UNISON》与《In Its Own Time》。",
    images: ["/images/albums/617808002.jpg"],
  },
};

const pad = (value: number) => String(value).padStart(2, "0");

export default function MusicPage() {
  return (
    <main id="main" className="detail chapter chapter--dark disco">
      <div className="disco-inner">
        <div className="detail-top disco-top">
          <Link href="/#craft" className="detail-back">
            <span aria-hidden="true">←</span> 回到声音
          </Link>
          <span className="eyebrow">DISCOGRAPHY — 网易云音乐 · {neteaseArtist.name}</span>
        </div>

        <header className="disco-head">
          <p className="eyebrow disco-kicker">
            ALL RELEASES · {neteaseArtist.span}
          </p>
          <h1 className="disco-title">
            <span className="disco-title-en">Discography</span>
            <span className="disco-title-zh">所有专辑</span>
          </h1>

          <div className="disco-intro">
            <p className="disco-lead">
              九张专辑，二十二首收录曲。从 2023 年琴房里的《Piano playing》，到 2026
              年末的《A DAY IN UNISON》与《In Its Own Time》。
            </p>
            <div className="disco-side">
              <p>
                音乐人：霖（邹亿霖 / 10 / DinosourEgg）。以下按发行时间由新到旧排列；封面、发行日期与曲目信息来自网易云音乐，点击封面或标题即可前往专辑页收听。
              </p>
              <a
                className="disco-all"
                href={neteaseArtist.albumHref}
                target="_blank"
                rel="noreferrer"
              >
                <span>网易云音乐 · 全部专辑</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </header>

        <nav aria-label="专辑索引">
          <ol className="disco-index">
            {albums.map((album, index) => (
              <li key={album.id}>
                <a href={`#album-${album.id}`}>
                  <span className="eyebrow">D.{pad(index + 1)}</span>
                  <span>{album.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="disco-list">
          {albums.map((album, index) => {
            const story = STORIES[album.id];
            return (
              <article className="disco-album" id={`album-${album.id}`} key={album.id}>
                <a
                  className="disco-cover-wrap"
                  href={album.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`在网易云音乐收听《${album.title}》`}
                >
                  <img
                    className="disco-cover"
                    src={asset(album.cover)}
                    alt={`《${album.title}》专辑封面`}
                    width={800}
                    height={800}
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                  />
                  <span className="eyebrow disco-cover-cta">Open in NetEase Cloud Music ↗</span>
                </a>

                <div className="disco-info">
                  <div className="disco-meta">
                    <span className="eyebrow">D.{pad(index + 1)}</span>
                    <span className="eyebrow">
                      {album.kind === "Album" ? "专辑 · ALBUM" : "单曲 · SINGLE"}
                    </span>
                    <span className="eyebrow">{album.date}</span>
                    <span className="eyebrow">
                      {album.tracks.length} {album.tracks.length > 1 ? "TRACKS" : "TRACK"}
                    </span>
                  </div>

                  <h2 className="disco-name">
                    <a href={album.href} target="_blank" rel="noreferrer">
                      {album.title}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </h2>

                  <p className="disco-note">{album.note}</p>

                  <ol className="disco-tracks" aria-label={`《${album.title}》曲目`}>
                    {album.tracks.map((track) => (
                      <li key={track.no}>
                        <span className="disco-track-no">{pad(track.no)}</span>
                        <span className="disco-track-title">{track.title}</span>
                        <span className="disco-track-dur">{track.duration}</span>
                      </li>
                    ))}
                  </ol>

                  <div className="disco-info-foot">
                    <a
                      className="disco-listen"
                      href={album.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      在网易云音乐收听 <span aria-hidden="true">↗</span>
                    </a>
                    {story ? (
                      <Link className="disco-story" href={story.href}>
                        {story.label} →
                      </Link>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <footer className="disco-foot">
          <Link href="/#craft" className="detail-back">
            <span aria-hidden="true">←</span> 回到声音
          </Link>
          <span className="eyebrow">
            {neteaseArtist.albumCount} ALBUMS · {neteaseArtist.trackCount} TRACKS ·{" "}
            {neteaseArtist.span}
          </span>
          <Link href="/" className="detail-back">
            返回首页 <span aria-hidden="true">→</span>
          </Link>
        </footer>
      </div>
    </main>
  );
}
