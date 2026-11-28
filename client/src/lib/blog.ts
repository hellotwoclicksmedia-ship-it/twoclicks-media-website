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

export function articlePath(article: Pick<BlogArticle, "slug">): string {
  return `/learning/${article.slug}`;
}
