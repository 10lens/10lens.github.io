import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { notes } from "@/lib/notes";
import { works } from "@/lib/works";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/music/`, changeFrequency: "monthly", priority: 0.8 },
    ...works.map((work) => ({
      url: `${base}/works/${work.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...notes.map((note) => ({
      url: `${base}/notes/${note.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
