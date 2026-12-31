/** Prefix a public asset with Vite's configured base (e.g. "/newyear/"). */
export function asset(path: string): string {
  const clean = path.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${clean}`;
}

export const SITE = {
  title: "A NEW CHAPTER. — 2027 New Year Experience",
  shareTitle: "A NEW CHAPTER. — 2027",
  shareText: "An immersive journey from the final moments of 2026 into the beginning of 2027.",
  url: "https://xn--fhv19o.xyz/newyear/",
  yearFrom: 2026,
  yearTo: 2027,
} as const;

export const CHAPTERS = [
  { no: 0, id: "chapter-entrance", label: "The Entrance", zh: "入口" },
  { no: 1, id: "chapter-moments", label: "The Last Moments", zh: "最后时刻" },
  { no: 2, id: "chapter-countdown", label: "The Countdown", zh: "倒计时" },
  { no: 3, id: "chapter-new-year", label: "The New Beginning", zh: "新的开始" },
  { no: 4, id: "chapter-message", label: "A Message to Everyone", zh: "写给你" },
  { no: 5, id: "chapter-wish", label: "Make a Wish", zh: "许愿" },
  { no: 6, id: "chapter-ending", label: "A New Chapter", zh: "新的篇章" },
] as const;

export const TOTAL_CHAPTERS = CHAPTERS.length;
