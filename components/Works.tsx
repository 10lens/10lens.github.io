import Link from "next/link";
import { categories, works } from "@/lib/works";
import { site } from "@/lib/site";
import Frame from "./Frame";
import HorizontalFrames from "./HorizontalFrames";
import SectionHead from "./SectionHead";

export default function Works() {
  return (
    <section id="works" className="section works" aria-label="作品">
      <div className="container">
        <SectionHead no="02" label="SELECTED WORKS — 作品" />

        <div className="works-intro">
          <h2 className="works-title">
            <span className="line-mask">
              <span className="rise" data-reveal="rise">
                {site.works.title}
              </span>
            </span>
            <span className="works-title-dot">.</span>
          </h2>
          <p className="works-lead" data-reveal>
            {site.works.lead}
          </p>
        </div>

        <nav className="works-index" aria-label="作品分类">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="works-index-link"
            >
              <span className="works-index-top">
                <span className="works-index-no">{category.no}</span>
                <span className="works-index-name">{category.name}</span>
              </span>
              <span className="works-index-zh">{category.zh}</span>
            </a>
          ))}
        </nav>

        <div className="works-list">
          {categories.map((category) => {
            const items = works.filter((work) => work.category === category.id);
            return (
              <section
                key={category.id}
                id={category.id}
                className="category"
                aria-label={`${category.name} — ${category.zh}`}
              >
                <aside className="cat-head">
                  <span className="cat-no eyebrow">{category.no}</span>
                  <h3 className="cat-name">{category.name}</h3>
                  <p className="cat-zh">{category.zh}</p>
                  <p className="cat-lead">{category.lead}</p>
                  <span className="cat-count eyebrow">
                    {String(items.length).padStart(2, "0")} works
                  </span>
                </aside>

                <div className="cat-works">
                  {items.map((work, index) => (
                    <article
                      key={work.slug}
                      className={`work-card work-card--${index % 2 === 0 ? "a" : "b"}`}
                    >
                      <Link
                        href={`/works/${work.slug}`}
                        className="work-link"
                        data-cursor="view"
                        aria-label={`查看作品：${work.title} ${work.titleEn}`}
                      >
                        <div className="work-media">
                          <Frame
                            src={work.cover}
                            alt={work.coverAlt}
                            ratio={work.ratio}
                            parallax={index % 2 === 0 ? 8 : 12}
                            reveal
                            className="work-frame"
                            sizes="(max-width: 767px) 92vw, (max-width: 1100px) 70vw, 48vw"
                          />
                        </div>
                        <div className="work-meta">
                          <div className="work-meta-top eyebrow">
                            <span>{String(works.indexOf(work) + 1).padStart(2, "0")}</span>
                            <span>
                              {work.year} — {work.medium}
                            </span>
                          </div>
                          <h3 className="work-title">
                            <span className="work-title-zh">{work.title}</span>
                            <span className="work-title-en">{work.titleEn}</span>
                          </h3>
                          <p className="work-summary">{work.summary}</p>
                          <span className="work-cta">
                            <span>查看作品</span>
                            <span className="work-arrow" aria-hidden="true">
                              ↗
                            </span>
                          </span>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <HorizontalFrames />
    </section>
  );
}
