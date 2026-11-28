import { Link } from "wouter";
import type { BlogArticle } from "@shared/schema";
import { CoverImage } from "./CoverImage";
import { articlePath, categoryLabels, formatDate } from "@/lib/blog";

/** Vertical card: cover photo, meta, title and optional summary. Used for related posts and the homepage. */
export function ArticleCard({ article, showSummary = true }: { article: BlogArticle; showSummary?: boolean }) {
  return (
    <Link
      href={articlePath(article)}
      className="group block"
      data-testid={`card-article-${article.id}`}
    >
      <div className="overflow-hidden rounded-xl">
        <CoverImage
          slug={article.slug}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        <span className="text-primary">{categoryLabels[article.category]}</span>
        <span aria-hidden="true">·</span>
        <span>{article.readTime}</span>
      </div>
      <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-primary">
        {article.title}
      </h3>
      {showSummary && (
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{article.summary}</p>
      )}
      {article.datePublished && (
        <p className="mt-3 text-xs text-muted-foreground">{formatDate(article.datePublished)}</p>
      )}
    </Link>
  );
}
