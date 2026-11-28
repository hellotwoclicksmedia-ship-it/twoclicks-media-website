// Server entry used only at build time to prerender every route to static HTML.
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
import { blogArticles } from "./lib/data";
import { takeCollectedSeo, type SeoMeta } from "./lib/seo";

export interface PrerenderRoute {
  path: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: number;
  lastmod?: string;
}

export const routes: PrerenderRoute[] = [
  { path: "/", changefreq: "weekly", priority: 1.0 },
  { path: "/services", changefreq: "monthly", priority: 0.8 },
  { path: "/retainers", changefreq: "monthly", priority: 0.8 },
  { path: "/audit", changefreq: "monthly", priority: 0.9 },
  { path: "/learning", changefreq: "weekly", priority: 0.8 },
  ...blogArticles.map((a) => ({
    path: `/learning/${a.slug}`,
    changefreq: "monthly" as const,
    priority: a.category === "ai" ? 0.8 : 0.6,
    lastmod: a.dateModified ?? a.datePublished,
  })),
  { path: "/about", changefreq: "monthly", priority: 0.5 },
  { path: "/contact", changefreq: "monthly", priority: 0.6 },
  { path: "/privacy", changefreq: "yearly", priority: 0.3 },
  { path: "/terms", changefreq: "yearly", priority: 0.3 },
];

export function render(url: string): { html: string; seo: SeoMeta | null } {
  takeCollectedSeo();
  const html = renderToString(
    <Router ssrPath={url}>
      <App />
    </Router>,
  );
  return { html, seo: takeCollectedSeo() };
}

export { renderHeadTags } from "./lib/seo";
