"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { asset } from "@/lib/asset";
import { site } from "@/lib/site";

export default function EndingScene() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const build = (isMobile: boolean) => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: isMobile ? "+=160%" : "+=190%",
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.to({}, { duration: 1 }, 0);

      const bgImg = q(".ending-bg-img")[0];
      const scrim = q(".ending-scrim")[0];
      const fore = q(".ending-fore")[0];
      const head = q(".ending-head")[0];
      const eyebrow = q(".ending-eyebrow")[0];
      const lines = q(".ending-line");
      const name = q(".ending-name")[0];
      const motto = q(".ending-motto")[0];
      const contact = q(".ending-contact")[0];
      const foot = q(".ending-foot")[0];

      tl.fromTo(bgImg, { scale: 1.16, opacity: 0.9 }, { scale: 1.03, opacity: 0.5, duration: 1 }, 0);
      tl.fromTo(scrim, { opacity: 0.34 }, { opacity: 0.88, duration: 1 }, 0);
      tl.fromTo(
        fore,
        { yPercent: 0, scale: 1, opacity: 0.92 },
        { yPercent: -18, scale: 0.8, opacity: 0, duration: 0.72, ease: "power1.inOut" },
        0.04
      );

      tl.fromTo(head, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05, ease: "power1.out" }, 0.02);
      tl.fromTo(eyebrow, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.07, ease: "power2.out" }, 0.12);
      tl.fromTo(
        lines,
        { yPercent: 116 },
        { yPercent: 0, duration: 0.14, stagger: 0.06, ease: "power3.out" },
        0.17
      );
      tl.fromTo(name, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.08, ease: "power2.out" }, 0.5);
      tl.fromTo(motto, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.08, ease: "power2.out" }, 0.55);
      tl.fromTo(contact, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.08, ease: "power2.out" }, 0.64);
      tl.fromTo(foot, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.07 }, 0.72);
    };

    const mm = gsap.matchMedia(root);
    mm.add("(min-width: 768px)", () => build(false));
    mm.add("(max-width: 767px)", () => build(true));
    return () => mm.revert();
  }, []);

  return (
    <section id="ending" className="ending" ref={rootRef} aria-label="余韵 — Everything leaves a trace.">
      <div className="ending-stage">
        <div className="ending-bg" aria-hidden="true">
          <img
            className="ending-bg-img"
            src={asset("/images/contact.jpg")}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="ending-scrim" aria-hidden="true" />

        <div className="ending-fore" aria-hidden="true">
          <img
            className="ending-fore-img"
            src={asset("/images/work-mist-3.jpg")}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="ending-head">
          <p className="eyebrow">SCENE 05 — 余韵 / THE ENDING</p>
          <p className="eyebrow">05 / 05</p>
        </div>

        <div className="ending-copy">
          <p className="eyebrow ending-eyebrow">EVERYTHING LEAVES A TRACE</p>
          <h2 className="ending-title">
            <span className="line-mask">
              <span className="ending-line">Everything</span>
            </span>
            <span className="line-mask ending-line-2">
              <span className="ending-line">leaves a trace.</span>
            </span>
          </h2>

          <div className="ending-sign">
            <p className="ending-name">旷淡</p>
            <p className="ending-motto">旷而不远，淡而有味。</p>
          </div>

          <div className="ending-contact">
            <div className="ending-mails">
              {site.emails.map((mail) => (
                <a className="ending-mail" href={`mailto:${mail}`} key={mail}>
                  {mail}
                  <span className="ending-mail-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
            <div className="ending-channels">
              <ul className="ending-socials">
                {site.socials.map((social) => (
                  <li key={social.href}>
                    <a
                      className="ending-social"
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {social.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="ending-wechat">
                <span className="eyebrow">WeChat</span>
                <span className="ending-wechat-id">{site.wechat}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="ending-foot">
          <p className="eyebrow">© 2026 旷淡 · 10Lens</p>
          <p className="eyebrow ending-foot-mid">10LENS — A SPACE TO CREATE, EXPLORE &amp; REMEMBER</p>
          <a href="#top" className="ending-top eyebrow">
            回到顶部 ↑
          </a>
        </div>
      </div>
    </section>
  );
}
