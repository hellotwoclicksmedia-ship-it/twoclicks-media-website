import { useEffect, useState } from "react";
import { useParams, Link } from "wouter";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Plus, Printer } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CoverImage } from "@/components/blog/CoverImage";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { ArticleTocInline, ArticleTocRail, type TocItem } from "@/components/blog/ArticleToc";
import { RichText, stripLinks } from "@/components/blog/RichText";
import { blogArticles } from "@/lib/data";
import { articlePath, categoryLabels, formatDate, slugify } from "@/lib/blog";
import { coverOgImage, getCover, photographerUrl, unsplashUrl } from "@/lib/covers";
import { useDocumentTitle } from "@/hooks/use-document-title";
import {
  SITE_NAME,
  SITE_URL,
  breadcrumbJsonLd,
  canonicalUrl,
  faqJsonLd,
  type JsonLd,
} from "@/lib/seo";
import { cn } from "@/lib/utils";
import type { BlogArticle } from "@shared/schema";

const AUTHOR_FALLBACK = "TwoClicks Media team";
const AGENCY_BIO =
  "We're a Shopify CRO agency helping DTC founders turn the traffic they already have into revenue. These guides share the frameworks we use with our clients.";
const DEFAULT_CTA = {
  heading: "Want us to look at your store?",
  text: "Book a free audit and we'll tell you exactly what's hurting conversion on your Shopify store, and what to fix first.",
  button: "Book a free audit",
  href: "/audit",
};

/** Small uppercase label used above boxes and lists. */
const EYEBROW = "text-xs font-semibold uppercase tracking-[0.14em]";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

/** Author photo, initials for a named author without a photo, or the agency mark. Decorative: the name is printed beside it. */
function AuthorAvatar({ article, size }: { article: BlogArticle; size: "sm" | "lg" }) {
  const box = size === "sm" ? "h-10 w-10 text-sm" : "h-14 w-14 text-base";
  if (article.authorImage) {
    return <img src={article.authorImage} alt="" width={56} height={56} className={cn(box, "flex-none rounded-full object-cover")} />;
  }
  if (article.author) {
    return (
      <span aria-hidden="true" className={cn(box, "flex flex-none items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground")}>
        {initials(article.author)}
      </span>
    );
  }
  return (
    <img
      src="/favicon.png"
      alt=""
      width={56}
      height={56}
      className={cn(box, "flex-none rounded-full border border-border bg-card", size === "sm" ? "p-1.5" : "p-2")}
    />
  );
}

/** "Published …" or "Updated …" for the byline, whichever is more recent. */
function LatestDate({ article }: { article: BlogArticle }) {
  if (!article.datePublished) return null;
  if (article.dateModified && article.dateModified !== article.datePublished) {
    return (
      <>
        Updated <time dateTime={article.dateModified}>{formatDate(article.dateModified)}</time>
      </>
    );
  }
  return <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time>;
}

function PrintChecklistButton() {
  useEffect(() => {
    const done = () => document.body.classList.remove("print-checklist");
    window.addEventListener("afterprint", done);
    return () => window.removeEventListener("afterprint", done);
  }, []);
  return (
    <button
      type="button"
      onClick={() => {
        document.body.classList.add("print-checklist");
        window.print();
      }}
      className="no-print inline-flex flex-none items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      Print or save as PDF
    </button>
  );
}

function articleJsonLd(article: BlogArticle): JsonLd[] {
  const path = articlePath(article);
  const cover = getCover(article.slug);
  const data: JsonLd[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: article.title,
      description: article.metaDescription ?? article.summary,
      mainEntityOfPage: canonicalUrl(path),
      url: canonicalUrl(path),
      ...(article.datePublished ? { datePublished: article.datePublished } : {}),
      ...(article.dateModified || article.datePublished
        ? { dateModified: article.dateModified ?? article.datePublished }
        : {}),
      ...(article.keywords ? { keywords: article.keywords.join(", ") } : {}),
      articleSection: categoryLabels[article.category],
      inLanguage: "en",
      author: article.authorRole
        ? { "@type": "Person", name: article.author, jobTitle: article.authorRole, worksFor: { "@id": `${SITE_URL}/#organization` } }
        : { "@type": "Organization", name: article.author ?? SITE_NAME, url: `${SITE_URL}/` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      image: cover ? coverOgImage(cover) : `${SITE_URL}/og-image.png`,
    },
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Learning", path: "/learning" },
      { name: article.title, path },
    ]),
  ];
  if (article.howTo) {
    const steps = (article.sections ?? []).filter((sec) => /^Step \d+/.test(sec.heading));
    data.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: article.title,
      description: article.metaDescription ?? article.summary,
      step: steps.map((sec) => ({
        "@type": "HowToStep",
        name: sec.heading.replace(/^Step \d+:\s*/, ""),
        text: stripLinks(sec.paragraphs?.[0] ?? sec.heading),
        url: `${canonicalUrl(path)}#${slugify(sec.heading)}`,
      })),
    });
  }
  if (article.faqs?.length) {
    data.push(faqJsonLd(article.faqs.map((f) => ({ question: f.question, answer: stripLinks(f.answer) }))));
  }
  return data;
}

function relatedArticles(article: BlogArticle, count = 3): BlogArticle[] {
  const picked = (article.relatedSlugs ?? [])
    .map((s) => blogArticles.find((a) => a.slug === s))
    .filter((a): a is BlogArticle => Boolean(a));
  for (const a of blogArticles) {
    if (picked.length >= count) break;
    if (a.slug !== article.slug && a.category === article.category && !picked.includes(a)) picked.push(a);
  }
  return picked.slice(0, count);
}

type Section = NonNullable<BlogArticle["sections"]>[number];

/** "Step 2: Fix your images" renders as a small "Step 2" label above "Fix your images". The heading text is unchanged. */
function SectionHeading({ heading }: { heading: string }) {
  const step = /^(Step \d+):\s*(.+)$/.exec(heading);
  return (
    <h2 id={slugify(heading)}>
      {step ? (
        <>
          <span className="step-label">
            {step[1]}
            <span className="sr-only">: </span>
          </span>
          {step[2]}
        </>
      ) : (
        heading
      )}
    </h2>
  );
}

function DataTable({ table }: { table: NonNullable<Section["table"]> }) {
  return (
    <figure className="not-prose my-8">
      {/* Phones: one card per row, so no column is hidden off-screen. */}
      <div className="space-y-3 sm:hidden">
        {table.rows.map((row, r) => (
          <div key={r} className="rounded-xl border border-border bg-card p-4">
            <p className="font-semibold leading-snug text-foreground">
              <RichText text={row[0]} />
            </p>
            <dl className="mt-3 space-y-2.5 text-[15px] leading-snug">
              {row.slice(1).map((cell, c) => (
                <div key={c}>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{table.headers[c + 1]}</dt>
                  <dd className="mt-0.5 text-foreground/85">
                    <RichText text={cell} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <div className="hidden overflow-x-auto rounded-xl border border-border sm:block">
        <table className="w-full min-w-[520px] border-collapse text-left text-[15px] leading-snug">
          <thead className="bg-card">
            <tr>
              {table.headers.map((h) => (
                <th key={h} scope="col" className="border-b border-border px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => (
              <tr key={r} className="border-b border-border last:border-0">
                {row.map((cell, c) => (
                  <td key={c} className={cn("px-4 py-3 align-top", c === 0 ? "font-medium text-foreground" : "text-foreground/80")}>
                    <RichText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.caption && (
        <figcaption className="mt-2.5 text-[13px] leading-relaxed text-muted-foreground">
          <RichText text={table.caption} />
        </figcaption>
      )}
    </figure>
  );
}

function CodeBlock({ code }: { code: NonNullable<Section["code"]> }) {
  return (
    <figure className="not-prose my-8">
      <pre className="overflow-x-auto rounded-xl border border-border bg-card p-5 text-[13px] leading-relaxed text-foreground/90 sm:text-sm">
        <code>{code.content}</code>
      </pre>
      {code.caption && (
        <figcaption className="mt-2.5 text-[13px] leading-relaxed text-muted-foreground">
          <RichText text={code.caption} />
        </figcaption>
      )}
    </figure>
  );
}

function Callout({ callout }: { callout: NonNullable<Section["callout"]> }) {
  return (
    <aside className="not-prose my-8 rounded-xl border border-border bg-card p-6">
      <p className={cn(EYEBROW, "text-primary")}>{callout.label ?? "Founder's math"}</p>
      <p className="mt-2 text-lg font-semibold leading-snug text-foreground">{callout.title}</p>
      {callout.paragraphs?.map((p, i) => (
        <p key={i} className="mt-2 text-[15px] leading-relaxed text-foreground/80 sm:text-base">
          <RichText text={p} />
        </p>
      ))}
      {callout.rows && (
        <dl className="mt-4 divide-y divide-border rounded-lg border border-border bg-background/50">
          {callout.rows.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-4 px-4 py-2.5 text-[15px]">
              <dt className="text-foreground/75">{row.label}</dt>
              <dd className="text-right font-semibold tabular-nums text-foreground">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {callout.note && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{callout.note}</p>}
    </aside>
  );
}

function StatsBand({ stats }: { stats: NonNullable<BlogArticle["stats"]> }) {
  return (
    <div
      className={cn(
        "not-prose my-10 grid grid-cols-1 divide-y divide-border border-y border-border sm:divide-x sm:divide-y-0",
        stats.length === 2 && "sm:grid-cols-2",
        stats.length >= 3 && "sm:grid-cols-3",
      )}
    >
      {stats.map((s) => (
        <div key={s.value + s.label} className="flex gap-4 py-5 sm:block sm:px-5 sm:py-6 sm:first:pl-0 sm:last:pr-0">
          <p className="w-[5.5rem] flex-none text-[1.75rem] font-bold leading-none tracking-tight text-primary sm:w-auto sm:text-[2.25rem]">
            {s.value}
          </p>
          <div className="min-w-0">
            <p className="text-sm leading-snug text-foreground/80 sm:mt-3">{s.label}</p>
            {s.source && (
              <p className="mt-1.5 text-xs text-muted-foreground">
                Source:{" "}
                {s.sourceUrl ? (
                  <a href={s.sourceUrl} target="_blank" rel="noopener" className="underline underline-offset-2 transition-colors hover:text-foreground">
                    {s.source}
                  </a>
                ) : (
                  s.source
                )}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Ticked items are remembered in this browser, so a reader can work through the list over several visits. */
function useChecklistProgress(slug: string, total: number) {
  const storageKey = `twoclicks:checklist:${slug}`;
  const [done, setDone] = useState<number[]>([]);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(saved)) {
        setDone(saved.filter((n): n is number => Number.isInteger(n) && n >= 1 && n <= total));
      }
    } catch {
      // Storage can be blocked (private mode); the list still works, it just isn't remembered.
    }
  }, [storageKey, total]);

  const toggle = (n: number) =>
    setDone((prev) => {
      const next = prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n];
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore: progress just won't persist.
      }
      return next;
    });

  return { done, toggle };
}

function Checklist({ article }: { article: BlogArticle }) {
  const groups = article.checklistGroups ?? (article.checklist ? [{ title: "", items: article.checklist }] : []);
  const total = groups.reduce((sum, g) => sum + g.items.length, 0);
  const { done, toggle } = useChecklistProgress(article.slug, total);
  if (total === 0) return null;

  let n = 0;
  return (
    <section id="checklist-print">
      <h2 id="checklist">{article.checklistTitle ?? "Checklist"}</h2>
      {article.checklistIntro && (
        <p>
          <RichText text={article.checklistIntro} />
        </p>
      )}
      <div className="not-prose mt-6 overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5 sm:px-6">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            <span className="font-semibold tabular-nums text-foreground">{done.length}</span> of {total} done
          </p>
          <PrintChecklistButton />
        </div>
        <div className="divide-y divide-border">
          {groups.map((group) => (
            <div key={group.title || "items"} className="px-5 py-5 sm:px-6">
              {group.title && <h3 className={cn(EYEBROW, "mb-3.5 text-primary")}>{group.title}</h3>}
              <ul className="space-y-3">
                {group.items.map((item) => {
                  n += 1;
                  const num = n;
                  const isDone = done.includes(num);
                  return (
                    <li key={item} data-testid={`text-checklist-${num}`}>
                      <label className="flex cursor-pointer gap-3 text-[15px] leading-relaxed sm:text-base">
                        <input type="checkbox" className="peer sr-only" checked={isDone} onChange={() => toggle(num)} />
                        <span
                          aria-hidden="true"
                          className={cn(
                            "checklist-box mt-[0.2em] flex h-[18px] w-[18px] flex-none items-center justify-center rounded-[5px] border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-primary/60 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-card",
                            isDone ? "border-primary bg-primary" : "border-primary/50",
                          )}
                        >
                          {isDone && <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3.5} />}
                        </span>
                        <span className={cn("transition-colors", isDone ? "text-muted-foreground" : "text-foreground/90")}>
                          <span className="tabular-nums text-muted-foreground">{num}.</span> <RichText text={item} />
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faqs({ faqs }: { faqs: NonNullable<BlogArticle["faqs"]> }) {
  return (
    <section>
      <h2 id="faq">Frequently asked questions</h2>
      <div className="not-prose divide-y divide-border border-y border-border">
        {faqs.map((faq, i) => (
          <details key={faq.question} className="group" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
              <h3 className="text-base font-semibold leading-snug text-foreground sm:text-[17px]">{faq.question}</h3>
              <Plus
                className="mt-0.5 h-5 w-5 flex-none text-muted-foreground transition-transform duration-200 group-open:rotate-45"
                aria-hidden="true"
              />
            </summary>
            <p className="pb-5 pr-9 text-base leading-relaxed text-foreground/80">
              <RichText text={faq.answer} />
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const article = blogArticles.find((a) => a.slug === slug);
  const cover = article ? getCover(article.slug) : undefined;

  useDocumentTitle(
    article ? article.metaTitle ?? `${article.title} | TwoClicks` : "Article Not Found | TwoClicks",
    article ? article.metaDescription ?? article.summary : "Article not found.",
    article
      ? {
          type: "article",
          jsonLd: articleJsonLd(article),
          image: cover ? coverOgImage(cover) : undefined,
          socialDescription: article.socialDescription ?? article.summary,
        }
      : { noindex: true },
  );

  if (!article) {
    return (
      <Layout>
        <div className="mx-auto max-w-[720px] px-5 py-32 text-center">
          <h1 className="mb-4 text-2xl font-semibold" data-testid="text-not-found">Article not found</h1>
          <Link href="/learning" data-testid="link-back-learning">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Learning
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const url = canonicalUrl(articlePath(article));
  const author = article.author ?? AUTHOR_FALLBACK;
  const cta = article.cta ?? DEFAULT_CTA;
  const [lead, ...intro] = article.content;
  const sections = article.sections ?? [];
  const stats = article.stats ?? [];
  const related = relatedArticles(article);
  const hasChecklist = Boolean(article.checklistGroups?.length || article.checklist?.length);

  const toc: TocItem[] = [
    ...sections.map((s) => ({ id: slugify(s.heading), label: s.heading })),
    ...(hasChecklist ? [{ id: "checklist", label: article.checklistTitle ?? "Checklist" }] : []),
    ...(article.faqs?.length ? [{ id: "faq", label: "FAQ" }] : []),
  ];
  const showToc = sections.length > 2;

  return (
    <Layout>
      <ReadingProgress />

      <article className="pb-16 sm:pb-20">
        <header className="mx-auto max-w-[728px] px-5 pt-10 sm:px-6 lg:pt-16">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/learning" className="transition-colors hover:text-foreground" data-testid="link-back-learning">
                  Learning
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="font-medium text-primary">{categoryLabels[article.category]}</li>
            </ol>
          </nav>

          <h1
            className="text-balance text-[1.875rem] font-bold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-[2.625rem] sm:leading-[1.1]"
            data-testid="text-article-title"
          >
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground sm:text-xl" data-testid="text-article-summary">
            {article.summary}
          </p>

          <div className="mt-7 flex items-center gap-3">
            <AuthorAvatar article={article} size="sm" />
            <div className="min-w-0 text-[15px] leading-snug">
              <p className="font-semibold text-foreground">{author}</p>
              {article.authorRole && <p className="text-muted-foreground">{article.authorRole}</p>}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 border-y border-border py-2.5">
            <p className="text-[13px] text-muted-foreground sm:text-sm">
              <span className="whitespace-nowrap">
                <LatestDate article={article} />
              </span>
              {article.datePublished && <span aria-hidden="true"> · </span>}
              <span className="whitespace-nowrap" data-testid="text-article-read-time">
                {article.readTime}
              </span>
            </p>
            <div className="xl:hidden">
              <ShareButtons url={url} title={article.title} />
            </div>
          </div>
        </header>

        <figure className="mx-auto mt-8 max-w-[928px] px-5 sm:mt-10 sm:px-6">
          <CoverImage
            slug={article.slug}
            priority
            sizes="(min-width: 928px) 880px, calc(100vw - 40px)"
            className="rounded-xl sm:rounded-2xl"
          />
          {cover && (
            <figcaption className="mt-3 text-center text-xs text-muted-foreground">
              Photo by{" "}
              <a href={photographerUrl(cover)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">
                {cover.photographer}
              </a>{" "}
              on{" "}
              <a href={unsplashUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">
                Unsplash
              </a>
            </figcaption>
          )}
        </figure>

        <div className="mx-auto mt-10 max-w-[1240px] px-5 sm:mt-12 sm:px-6 xl:grid xl:grid-cols-[minmax(0,1fr)_680px_minmax(0,1fr)] xl:gap-12">
          <div className="hidden xl:block">
            <div className="no-print sticky top-28 flex flex-col items-end gap-2">
              <p className="pr-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Share</p>
              <ShareButtons url={url} title={article.title} vertical />
            </div>
          </div>

          <div className="article-body mx-auto min-w-0 max-w-[680px] xl:mx-0 xl:max-w-none">
            {lead && (
              <p className="lead" data-testid="text-content-0">
                <RichText text={lead} />
              </p>
            )}
            {intro.map((p, i) => (
              <p key={i} data-testid={`text-content-${i + 1}`}>
                <RichText text={p} />
              </p>
            ))}

            {article.keyTakeaways && (
              <aside className="not-prose my-10 rounded-xl border border-border bg-card p-6">
                <p className={cn(EYEBROW, "text-primary")}>Key takeaways</p>
                <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-foreground/85 sm:text-base">
                  {article.keyTakeaways.map((t, i) => (
                    <li key={i} className="flex gap-3">
                      <Check className="mt-[0.3em] h-4 w-4 flex-none text-primary" strokeWidth={2.5} aria-hidden="true" />
                      <span>
                        <RichText text={t} />
                      </span>
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            {stats.length > 0 && <StatsBand stats={stats} />}

            {showToc && <ArticleTocInline items={toc} className="my-10 xl:hidden" />}

            {sections.map((section) => (
              <section key={section.heading}>
                <SectionHeading heading={section.heading} />
                {section.paragraphs?.map((p, i) => (
                  <p key={i}>
                    <RichText text={p} />
                  </p>
                ))}
                {section.table && <DataTable table={section.table} />}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((b, i) => (
                      <li key={i}>
                        <RichText text={b} />
                      </li>
                    ))}
                  </ul>
                )}
                {section.steps && (
                  <ol>
                    {section.steps.map((b, i) => (
                      <li key={i}>
                        <RichText text={b} />
                      </li>
                    ))}
                  </ol>
                )}
                {section.code && <CodeBlock code={section.code} />}
                {section.subsections?.map((sub) => (
                  <div key={sub.heading}>
                    <h3>{sub.heading}</h3>
                    {sub.paragraphs?.map((p, i) => (
                      <p key={i}>
                        <RichText text={p} />
                      </p>
                    ))}
                    {sub.bullets && (
                      <ul>
                        {sub.bullets.map((b, i) => (
                          <li key={i}>
                            <RichText text={b} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                {section.callout && <Callout callout={section.callout} />}
              </section>
            ))}

            {hasChecklist && <Checklist article={article} />}

            <aside className="not-prose no-print my-14 rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/[0.14] via-primary/[0.06] to-transparent p-6 sm:p-8">
              <p className="text-2xl font-bold leading-tight tracking-[-0.02em] text-foreground">{cta.heading}</p>
              <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-foreground/80 sm:text-base">{cta.text}</p>
              <Link href={cta.href} data-testid="link-article-audit">
                <Button size="lg" className="mt-6" data-testid="button-article-cta">
                  {cta.button}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </aside>

            {article.faqs && article.faqs.length > 0 && <Faqs faqs={article.faqs} />}

            <div className="not-prose mt-14 rounded-xl border border-border bg-card p-6 sm:p-7">
              <div className="flex items-center gap-4">
                <AuthorAvatar article={article} size="lg" />
                <div className="min-w-0">
                  <p className={cn(EYEBROW, "text-muted-foreground")}>Written by</p>
                  <p className="mt-1 text-lg font-semibold leading-tight text-foreground">{author}</p>
                  {article.authorRole && <p className="mt-0.5 text-sm text-muted-foreground">{article.authorRole}</p>}
                </div>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{article.authorBio ?? AGENCY_BIO}</p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border pt-4 text-sm">
                <Link href="/about" className="font-medium text-primary hover:underline">
                  More about TwoClicks →
                </Link>
                {article.datePublished && (
                  <p className="text-muted-foreground">
                    <span className="whitespace-nowrap">
                      Published <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time>
                    </span>
                    {article.dateModified && article.dateModified !== article.datePublished && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span className="whitespace-nowrap">
                          Updated <time dateTime={article.dateModified}>{formatDate(article.dateModified)}</time>
                        </span>
                      </>
                    )}
                  </p>
                )}
              </div>
            </div>
          </div>

          {showToc && (
            <aside className="no-print hidden xl:block">
              <ArticleTocRail items={toc} />
            </aside>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-border bg-card/50 px-5 py-16 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-[1080px]">
            <div className="mb-10 flex items-end justify-between gap-4">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Keep reading</h2>
              <Link href="/learning" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                All articles →
              </Link>
            </div>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <ArticleCard key={r.slug} article={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
