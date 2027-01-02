import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Frame from "@/components/Frame";
import { getCategory, getWork, getWorkNeighbours, works } from "@/lib/works";

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};
  return {
    title: `${work.title} ${work.titleEn}`,
    description: work.summary,
    openGraph: {
      title: `${work.title} ${work.titleEn}`,
      description: work.summary,
      images: [work.cover],
    },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();
  const category = getCategory(work.category);
  const { next } = getWorkNeighbours(slug);
  const nextCategory = getCategory(next.category);

  return (
    <main id="main" className="detail chapter chapter--dark">
      <article data-work={work.slug}>
        <header className="detail-head container">
          <div className="detail-top">
            <Link href="/#visuals" className="detail-back">
              <span aria-hidden="true">←</span> 全部作品
            </Link>
            <span className="eyebrow">
              {category.no} — {category.name} / {category.zh}
            </span>
          </div>

          <h1 className="detail-title">
            <span className="detail-title-zh">{work.title}</span>
            <span className="detail-title-en">{work.titleEn}</span>
          </h1>

          <div className="detail-meta">
            <div>
              <span className="eyebrow">Year</span>
              <span className="detail-meta-value">{work.year}</span>
            </div>
            <div>
              <span className="eyebrow">Category</span>
              <span className="detail-meta-value">{category.zh}</span>
            </div>
            <div>
              <span className="eyebrow">Medium</span>
              <span className="detail-meta-value">{work.medium}</span>
            </div>
            <div>
              <span className="eyebrow">Status</span>
              <span className="detail-meta-value">{work.status}</span>
            </div>
          </div>
        </header>

        <Frame
          src={work.cover}
          alt={work.coverAlt}
          parallax={10}
          reveal
          priority
          sizes="100vw"
          className="detail-cover"
          objectPosition={work.coverPos}
        />

        <section className="detail-body container" aria-label="作品介绍">
          <p className="detail-lead" data-reveal>
            {work.lead}
          </p>

          <div className="detail-cols">
            <div className="detail-text" data-reveal>
              {work.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <aside className="detail-aside" data-reveal>
              <span className="eyebrow">Note</span>
              <p>{work.note}</p>
              {work.versions?.length ? (
                <div className="detail-versions">
                  <span className="eyebrow detail-versions-title">版本对照 — COMPARE</span>
                  {work.versions.map((version) => (
                    <div className="detail-version" key={version.src}>
                      <p className="detail-version-label">
                        {version.label}
                        <span>{version.note}</span>
                      </p>
                      <audio className="detail-audio" controls preload="metadata" src={version.src}>
                        你的浏览器不支持音频播放。
                      </audio>
                    </div>
                  ))}
                </div>
              ) : work.audio ? (
                <audio className="detail-audio" controls preload="none" src={work.audio}>
                  你的浏览器不支持音频播放。
                </audio>
              ) : null}
              {work.links?.length ? (
                <ul className="detail-links">
                  {work.links.map((link) => (
                    <li key={link.href}>
                      <a className="detail-link" href={link.href} target="_blank" rel="noreferrer">
                        {link.label}
                        <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </aside>
          </div>

          <div className="detail-gallery">
            {work.images.slice(1).map((image, index) => (
              <figure
                key={image.src}
                className={`detail-figure detail-figure--${index % 2 === 0 ? "a" : "b"}`}
              >
                <Frame
                  src={image.src}
                  alt={image.alt}
                  ratio={image.ratio ?? (index % 2 === 0 ? "4 / 3" : "4 / 5")}
                  parallax={index % 2 === 0 ? 8 : 12}
                  reveal
                  sizes="(max-width: 767px) 92vw, 60vw"
                />
                <figcaption className="caption">{image.caption}</figcaption>
              </figure>
            ))}
          </div>

          <blockquote className="detail-quote" data-reveal>
            {work.quote}
          </blockquote>
        </section>

        <footer className="detail-next">
          <Link href={`/works/${next.slug}`} className="detail-next-link" data-cursor="view">
            <span className="eyebrow">
              Next — {nextCategory.name} / {nextCategory.zh}
            </span>
            <span className="detail-next-title">
              {next.title}
              <span className="detail-next-en">{next.titleEn}</span>
            </span>
            <span className="detail-next-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </footer>
      </article>
    </main>
  );
}
