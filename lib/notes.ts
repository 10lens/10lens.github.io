export interface Note {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string[];
}

/**
 * 随笔内容当前留空。添加条目后，首页 Notes 区会自动列出，
 * 并生成 /notes/<slug> 详情页。
 *
 * 示例：
 * {
 *   slug: "on-light",
 *   title: "关于光的一点笔记",
 *   date: "2026-01-12",
 *   excerpt: "一句话摘要。",
 *   body: ["第一段。", "第二段。"],
 * },
 */
export const notes: Note[] = [];

export function getNote(slug: string): Note | undefined {
  return notes.find((note) => note.slug === slug);
}
