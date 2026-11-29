import type { BlogArticle } from "@shared/schema";

export const categoryLabels: Record<BlogArticle["category"], string> = {
  ai: "AI Commerce",
  conversion: "Conversion",
  speed: "Speed",
  apps: "Apps",
  ux: "UX",
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "2026-11-28" -> "Nov 28, 2026" (formatted without Intl so server and client output match). */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

const WORDS_PER_MINUTE = 230;

/** Estimated reading time from all of an article's text (link URLs excluded). */
export function estimateReadTime(article: BlogArticle): string {
  const parts: string[] = [
    ...article.content,
    ...(article.keyTakeaways ?? []),
    ...(article.checklist ?? []),
    ...(article.faqs ?? []).flatMap((f) => [f.question, f.answer]),
  ];
  for (const section of article.sections ?? []) {
    parts.push(section.heading, ...(section.paragraphs ?? []), ...(section.bullets ?? []), ...(section.steps ?? []));
    for (const sub of section.subsections ?? []) {
      parts.push(sub.heading, ...(sub.paragraphs ?? []), ...(sub.bullets ?? []));
    }
  }
  const text = parts.join(" ").replace(/\]\([^)]*\)/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`;
}

export function articlePath(article: Pick<BlogArticle, "slug">): string {
  return `/learning/${article.slug}`;
}
