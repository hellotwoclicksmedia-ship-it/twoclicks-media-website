import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CoverImage } from "@/components/blog/CoverImage";
import { blogArticles } from "@/lib/data";
import { articlePath, categoryLabels, formatDate } from "@/lib/blog";
import { useDocumentTitle } from "@/hooks/use-document-title";
import { cn } from "@/lib/utils";
import type { BlogArticle } from "@shared/schema";

const tabs: { id: "all" | BlogArticle["category"]; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI Commerce" },
  { id: "conversion", label: "Conversion" },
  { id: "speed", label: "Speed" },
  { id: "apps", label: "Apps" },
  { id: "ux", label: "UX" },
];

const START_HERE = [
  "get-shopify-products-recommended-by-chatgpt",
  "shopify-conversion-rate-benchmarks-2026",
  "is-your-shopify-store-invisible-to-ai-checklist",
];

function MetaLine({ article }: { article: BlogArticle }) {
  return (
    <>
      {article.datePublished && (
        <>
          <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time>
          <span aria-hidden="true"> · </span>
        </>
      )}
      {article.readTime}
    </>
  );
}

function FeaturedPost({ article }: { article: BlogArticle }) {
  return (
    <Link
      href={articlePath(article)}
      className="group grid items-center gap-6 md:grid-cols-[1.2fr_1fr] md:gap-10"
      data-testid={`card-article-${article.id}`}
    >
      <div className="overflow-hidden rounded-xl">
        <CoverImage
          slug={article.slug}
          priority
          sizes="(min-width: 1080px) 580px, (min-width: 768px) 55vw, 100vw"
          className="transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          Featured · {categoryLabels[article.category]}
        </p>
        <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight transition-colors group-hover:text-primary sm:text-3xl lg:text-[2.25rem]">
          {article.title}
        </h2>
        <p className="mt-4 line-clamp-3 leading-relaxed text-muted-foreground">{article.summary}</p>
        <p className="mt-5 text-sm text-muted-foreground">
          <MetaLine article={article} />
        </p>
      </div>
    </Link>
  );
}

function PostRow({ article }: { article: BlogArticle }) {
  return (
    <Link
      href={articlePath(article)}
      className="group flex items-start gap-5 border-b border-border py-8 first:pt-2 sm:gap-8"
      data-testid={`card-article-${article.id}`}
    >
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">{categoryLabels[article.category]}</p>
        <h3
          className="mt-2 text-lg font-bold leading-snug tracking-tight transition-colors group-hover:text-primary sm:text-xl"
          data-testid={`link-article-${article.id}`}
        >
          {article.title}
        </h3>
        <p className="mt-2 hidden text-[15px] leading-relaxed text-muted-foreground sm:line-clamp-2">{article.summary}</p>
        <p className="mt-3 text-xs text-muted-foreground sm:text-sm">
          <MetaLine article={article} />
        </p>
      </div>
      <div className="w-24 flex-none overflow-hidden rounded-lg sm:w-44 sm:rounded-xl">
        <CoverImage
          slug={article.slug}
          ratio={[4, 3]}
          sizes="(min-width: 640px) 176px, 96px"
          widths={[192, 352, 528]}
          className="transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
    </Link>
  );
}

export default function Learning() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("all");

  useDocumentTitle(
    "Shopify CRO & AI Commerce Blog | TwoClicks",
    "Guides on Shopify conversion rate optimization, AI search (GEO), agentic commerce and AI tools for DTC founders. Practical frameworks from a Shopify CRO agency.",
  );

  const [featured, ...rest] = blogArticles;
  const list = active === "all" ? rest : blogArticles.filter((a) => a.category === active);
  const startHere = START_HERE.map((s) => blogArticles.find((a) => a.slug === s)).filter(
    (a): a is BlogArticle => Boolean(a),
  );

  return (
    <Layout>
      <div className="mx-auto max-w-[1120px] px-5 pb-20 pt-12 sm:px-6 lg:pt-20">
        <header className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">The TwoClicks blog</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl" data-testid="text-learning-headline">
            Shopify growth, CRO &amp; AI commerce
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground" data-testid="text-learning-subhead">
            Practical guides for DTC founders: the same research, frameworks and playbooks we use with our clients.
          </p>
        </header>

        {featured && active === "all" && (
          <div className="mt-12 border-b border-border pb-14">
            <FeaturedPost article={featured} />
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <div
              role="tablist"
              aria-label="Filter articles by topic"
              className="-mx-5 mb-4 flex gap-6 overflow-x-auto border-b border-border px-5 sm:mx-0 sm:px-0"
              data-testid="filter-categories"
            >
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active === t.id}
                  onClick={() => setActive(t.id)}
                  className={cn(
                    "-mb-px whitespace-nowrap border-b-2 pb-3 text-sm font-medium transition-colors",
                    active === t.id
                      ? "border-foreground text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground",
                  )}
                  data-testid={`button-filter-${t.id}`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {list.map((article) => (
              <PostRow key={article.id} article={article} />
            ))}
            {list.length === 0 && (
              <p className="py-12 text-center text-muted-foreground" data-testid="text-no-articles">
                No articles in this topic yet.
              </p>
            )}
          </div>

          <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Start here</p>
              <ol className="mt-4 space-y-5">
                {startHere.map((a, i) => (
                  <li key={a.slug} className="flex gap-4">
                    <span className="text-2xl font-bold leading-none text-muted-foreground/50 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Link href={articlePath(a)} className="text-[15px] font-semibold leading-snug transition-colors hover:text-primary">
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-lg font-semibold leading-snug">Is your store leaking revenue?</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Get a detailed conversion audit of your Shopify store, with the fixes ranked by impact.
              </p>
              <Link href="/audit" data-testid="link-learning-audit">
                <Button className="mt-5 w-full" data-testid="button-learning-cta">
                  Book a free audit
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </Layout>
  );
}
