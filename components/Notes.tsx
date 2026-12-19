import Link from "next/link";
import { notes } from "@/lib/notes";
import { site } from "@/lib/site";
import SectionHead from "./SectionHead";

export default function Notes() {
  return (
    <section
      id="notes"
      className="notes chapter chapter--light chapter--paper2"
      aria-label="随笔"
    >
      <div className="container">
        <SectionHead no="06" label={site.notes.eyebrow} right="06 / 07" />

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
    </section>
  );
}
