import Link from "next/link";
import Frame from "./Frame";
import SectionHead from "./SectionHead";
import { getCategory, works } from "@/lib/works";

export default function Projects() {
  const category = getCategory("projects");
  const items = works.filter((work) => work.category === "projects");

  return (
    <section
      id="projects"
      className="section projects chapter chapter--light"
      aria-label="项目：软件与创意工具"
    >
      <div className="container">
        <SectionHead no="05" label="PROJECTS — 软件与创意工具" right="05 / 07" />

        <div className="projects-intro">
          <h2 className="projects-title">
            <span className="line-mask">
              <span className="rise" data-reveal="rise">
                Projects
              </span>
            </span>
            <span className="projects-title-dot">.</span>
          </h2>
          <p className="projects-lead" data-reveal>
            {category.lead}
          </p>
        </div>

        <div className="projects-list">
          {items.map((work, index) => (
            <article
              key={work.slug}
              className={`p-card p-card--${index % 2 === 0 ? "a" : "b"}`}
            >
              <Link
                href={`/works/${work.slug}`}
                className="p-link"
                data-cursor="view"
                aria-label={`查看作品：${work.title} ${work.titleEn}`}
              >
                <div className="p-media">
                  <Frame
                    src={work.cover}
                    alt={work.coverAlt}
                    ratio={work.ratio}
                    parallax={index % 2 === 0 ? 8 : 12}
                    reveal
                    className="p-frame"
                    sizes="(max-width: 767px) 92vw, (max-width: 1023px) 80vw, 54vw"
                  />
                </div>
                <div className="p-meta">
                  <div className="p-meta-top eyebrow">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>
                      {work.year} — {work.medium}
                    </span>
                  </div>
                  <h3 className="p-title">
                    <span className="p-title-zh">{work.title}</span>
                    <span className="p-title-en">{work.titleEn}</span>
                  </h3>
                  <p className="p-summary">{work.summary}</p>
                  <span className="p-cta">
                    <span>查看作品</span>
                    <span className="p-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
