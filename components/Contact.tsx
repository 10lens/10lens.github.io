import { site } from "@/lib/site";
import SectionHead from "./SectionHead";

export default function Contact() {
  const { contact } = site;

  return (
    <section id="contact" className="section contact" aria-label="联系">
      <div className="container">
        <SectionHead no="04" label="CONTACT — 联系" />

        <div className="contact-main">
          <h2 className="contact-title">
            <span className="line-mask">
              <span className="rise" data-reveal="rise">
                {contact.titleLines[0]}
              </span>
            </span>
            <span className="line-mask contact-title-line2">
              <span
                className="rise"
                data-reveal="rise"
                data-reveal-delay="0.1"
              >
                {contact.titleLines[1]}
              </span>
            </span>
          </h2>

          <div className="contact-mid">
            <p className="contact-zh" data-reveal>
              {contact.zh}
            </p>
            <a
              className="contact-email"
              href={`mailto:${site.email}`}
              data-cursor="view"
              data-reveal
            >
              {site.email}
              <span className="contact-email-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>

          <div className="contact-foot" data-reveal>
            <div className="contact-foot-brand">
              <span className="contact-name">{site.name}</span>
              <span className="eyebrow">
                {site.nameEn} — PERSONAL SPACE
              </span>
            </div>
            <p className="contact-foot-sign">{contact.footerNote}</p>
            <a href="#top" className="back-top">
              <span>回到顶部</span>
              <span aria-hidden="true">↑</span>
            </a>
          </div>

          <div className="contact-legal eyebrow">
            {contact.legal.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
