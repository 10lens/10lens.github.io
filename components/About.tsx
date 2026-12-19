import Frame from "./Frame";
import SectionHead from "./SectionHead";
import { site } from "@/lib/site";

export default function About() {
  const { about } = site;

  return (
    <section id="about" className="section about chapter chapter--light" aria-label="关于">
      <div className="container">
        <SectionHead no="02" label={about.eyebrow} right="02 / 07" />

        <div className="about-ghost" data-parallax="18" aria-hidden="true">
          About
        </div>

        <div className="about-grid">
          <div className="about-aside">
            <p className="about-side-note">
              {about.sideNote[0]}
              <br />
              {about.sideNote[1]}
            </p>
            <p className="about-side-cn" aria-hidden="true">
              关于
            </p>
          </div>

          <div className="about-main">
            <h2 className="about-statement">
              {about.statement.map((line, index) => (
                <span
                  className={`line-mask${index === 1 ? " about-statement-indent" : ""}`}
                  key={line}
                >
                  <span
                    className="rise"
                    data-reveal="rise"
                    data-reveal-delay={index === 1 ? "0.08" : undefined}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h2>

            <div className="about-body">
              <div className="about-copy" data-reveal>
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p className="about-sign">— {site.name}</p>
              </div>

              <ul className="about-directions" aria-label="创作方向">
                {about.directions.map((item, index) => (
                  <li key={item.no} data-reveal data-reveal-delay={String(index * 0.06)}>
                    <span className="dir-no">{item.no}</span>
                    <div>
                      <p className="dir-title">
                        <span className="dir-zh">{item.zh}</span>
                        <span className="dir-en">{item.en}</span>
                      </p>
                      <p className="dir-desc">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <figure className="about-figure">
                <Frame
                  src={about.portrait.src}
                  alt={about.portrait.alt}
                  ratio="4 / 5"
                  parallax={10}
                  reveal
                  className="about-frame"
                  sizes="(max-width: 767px) 80vw, (max-width: 1023px) 32vw, 28vw"
                />
                <figcaption className="caption">{about.portrait.caption}</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
