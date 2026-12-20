import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote, notes } from "@/lib/notes";

export const dynamicParams = false;

export function generateStaticParams() {
  // `output: "export"` requires at least one param for a dynamic route.
  // When there are no notes yet we emit a placeholder that renders the 404 page.
  if (notes.length === 0) return [{ slug: "_" }];
  return notes.map((note) => ({ slug: note.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  return {
    title: `${note.title} — 随笔`,
    description: note.excerpt,
  };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  return (
    <main id="main" className="detail chapter chapter--dark">
      <article className="note-page container">
        <header className="note-head">
          <Link href="/#notes" className="detail-back">
            <span aria-hidden="true">←</span> 全部随笔
          </Link>
          <h1 className="note-title">{note.title}</h1>
          <time className="note-date eyebrow" dateTime={note.date}>
            {note.date}
          </time>
        </header>
        <div className="note-body">
          {note.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
