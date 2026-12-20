import Image from "next/image";
import type { CSSProperties } from "react";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";
import SectionHead from "./SectionHead";

const depth = (value: number) =>
  ({ "--depth": value }) as unknown as CSSProperties;

export default function Contact() {
  const { contact } = site;

  return (
    <section id="contact" className="contact chapter chapter--dark" aria-label="联系">
      <div className="contact-bg" aria-hidden="true">
        <div className="contact-bg-inner" data-mouse-depth style={depth(-6)}>
          <Image src={asset("/images/hero-main.jpg")} alt="" fill sizes="100vw" quality={78} />
        </div>
        <div className="contact-veil" />
        <div className="grain-layer" />
      </div>

      <div className="contact-ghost" data-parallax="16" aria-hidden="true">
        trace.
      </div>

      <div className="container contact-inner">
        <SectionHead no="07" label="CONTACT — 联系" right="07 / 07" />

        <div className="contact-main">
          <h2 className="contact-title">
            <span className="line-mask">
              <span className="rise" data-reveal="rise">
                {contact.titleLines[0]}
              </span>
            </span>
            <span className="line-mask contact-title-line2">
              <span className="rise" data-reveal="rise" data-reveal-delay="0.1">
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
              <span className="eyebrow">{site.nameEn} — PERSONAL SPACE</span>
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
