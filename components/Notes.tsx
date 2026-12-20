import Image from "next/image";
import Link from "next/link";
import { notes } from "@/lib/notes";
import { site } from "@/lib/site";
import SectionHead from "./SectionHead";
import { asset } from "@/lib/asset";

const interludeLines = ["留白不是空无，", "是让目光有地方停靠。"];

export default function Notes() {
  return (
    <section id="notes" className="notes" aria-label="随笔">
      <div className="notes-interlude">
        <div className="interlude-bg" aria-hidden="true">
          <div className="interlude-bg-inner" data-parallax="10">
            <Image
              src={asset("/images/contact.jpg")}
              alt=""
              fill
              sizes="100vw"
              quality={86}
            />
          </div>
        </div>
        <div className="interlude-veil" aria-hidden="true" />

        <div className="interlude-inner container">
          <span className="eyebrow interlude-label">INTERLUDE — 03 / 05</span>
          <p className="interlude-quote">
            {interludeLines.map((line, index) => (
              <span className="line-mask" key={line}>
                <span
                  className="rise"
                  data-reveal="rise"
                  data-reveal-delay={index === 1 ? "0.1" : undefined}
                >
                  {line}
                </span>
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className="notes-body">
        <div className="container">
          <SectionHead no="03" label={site.notes.eyebrow} light />

          <div className="notes-grid">
            <div className="notes-title-wrap">
              <h2 className="notes-title">
                <span className="line-mask">
                  <span className="rise" data-reveal="rise">
                    {site.notes.title}
                  </span>
                </span>
              </h2>
              <p className="notes-zh" data-reveal>
                {site.notes.zh}
              </p>
            </div>

            <div className="notes-copy" data-reveal>
              <p>{site.notes.lead}</p>
              <span className="eyebrow notes-status">{site.notes.status}</span>
            </div>
          </div>

          {notes.length === 0 ? (
            <div className="notes-empty" data-reveal>
              <span className="notes-empty-mark" aria-hidden="true" />
              <p>{site.notes.empty}</p>
            </div>
          ) : (
            <ol className="notes-list">
              {notes.map((note, index) => (
                <li key={note.slug}>
                  <Link href={`/notes/${note.slug}`} className="notes-link">
                    <span className="notes-link-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="notes-link-title">{note.title}</span>
                    <span className="notes-link-date">{note.date}</span>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
