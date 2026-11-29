import { useEffect } from "react";
import { useParams, Link } from "wouter";
import { ArrowLeft, ArrowRight, CheckSquare, ChevronRight, Printer } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CoverImage } from "@/components/blog/CoverImage";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { ArticleCard } from "@/components/blog/ArticleCard";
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
  const box = size === "sm" ? "h-11 w-11 text-sm" : "h-14 w-14 text-base";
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
      className="no-print inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-sans text-sm font-medium text-foreground transition-colors hover:bg-muted"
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

function DataTable({ table }: { table: NonNullable<Section["table"]> }) {
  return (
    <figure className="not-prose my-8 font-sans">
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
      <div className="hidden overflow-x-auto rounded-2xl border border-border sm:block">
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
        <figcaption className="mt-2 text-xs text-muted-foreground">
          <RichText text={table.caption} />
        </figcaption>
      )}
    </figure>
  );
}

function CodeBlock({ code }: { code: NonNullable<Section["code"]> }) {
  return (
    <figure className="not-prose my-8">
      <pre className="overflow-x-auto rounded-2xl border border-border bg-card p-5 text-[13px] leading-relaxed text-foreground/90 sm:text-sm">
        <code>{code.content}</code>
      </pre>
      {code.caption && (
        <figcaption className="mt-2 font-sans text-xs text-muted-foreground">
          <RichText text={code.caption} />
        </figcaption>
      )}
    </figure>
  );
}

function Callout({ callout }: { callout: NonNullable<Section["callout"]> }) {
  return (
    <aside className="not-prose my-8 rounded-2xl border border-primary/30 bg-primary/[0.06] p-6 font-sans sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{callout.label ?? "Founder's math"}</p>
      <p className="mt-2 text-lg font-semibold leading-snug text-foreground">{callout.title}</p>
      {callout.paragraphs?.map((p, i) => (
        <p key={i} className="mt-3 text-[15px] leading-relaxed text-foreground/85">
          <RichText text={p} />
        </p>
      ))}
      {callout.rows && (
        <dl className="mt-4 divide-y divide-border/70 rounded-xl border border-border bg-background/60">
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

  return (
    <Layout>
      <ReadingProgress />

      <article className="pb-20">
        <header className="mx-auto max-w-[720px] px-5 pt-10 sm:px-6 lg:pt-16">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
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
            className="text-[2rem] font-bold leading-[1.15] tracking-tight text-foreground sm:text-[2.75rem]"
            data-testid="text-article-title"
          >
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground sm:text-xl" data-testid="text-article-summary">
            {article.summary}
          </p>

          <div className="mt-8 flex items-center justify-between gap-4 border-y border-border py-4">
            <div className="flex items-center gap-3">
              <AuthorAvatar article={article} size="sm" />
              <div className="text-sm leading-tight">
                <p className="text-foreground">
                  <span className="font-semibold">{author}</span>
                  {article.authorRole && <span className="text-muted-foreground"> · {article.authorRole}</span>}
                </p>
                <p className="mt-1 text-muted-foreground">
                  <span data-testid="text-article-read-time">{article.readTime}</span>
                  {article.datePublished && (
                    <>
                      <span aria-hidden="true"> · </span>
                      {article.dateModified && article.dateModified !== article.datePublished ? (
                        <>
                          Published <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time>
                          <span aria-hidden="true"> · </span>
                          Updated <time dateTime={article.dateModified}>{formatDate(article.dateModified)}</time>
                        </>
                      ) : (
                        <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time>
                      )}
                    </>
                  )}
                </p>
              </div>
            </div>
            <ShareButtons url={url} title={article.title} />
          </div>
        </header>

        <figure className="mx-auto mt-8 max-w-[1080px] sm:px-6">
          <CoverImage
            slug={article.slug}
            priority
            sizes="(min-width: 1080px) 1032px, 100vw"
            className="sm:rounded-2xl"
          />
          {cover && (
            <figcaption className="mt-3 px-5 text-center text-xs text-muted-foreground sm:px-0">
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

        <div className="article-body mx-auto mt-12 max-w-[720px] px-5 sm:px-6">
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
            <aside className="not-prose my-10 rounded-2xl border border-border bg-card p-6 font-sans sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Key takeaways</p>
              <ul className="plain mt-4 space-y-3 text-[15px] leading-relaxed text-foreground/90 sm:text-base">
                {article.keyTakeaways.map((t, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-[0.6em] h-1.5 w-1.5 flex-none rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      <RichText text={t} />
                    </span>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {stats.length > 0 && (
            <div
              className={cn(
                "not-prose my-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border font-sans",
                stats.length === 2 && "sm:grid-cols-2",
                stats.length >= 3 && "sm:grid-cols-3",
              )}
            >
              {stats.map((s) => (
                <div key={s.value + s.label} className="bg-card p-6">
                  <p className="text-4xl font-bold tracking-tight text-primary">{s.value}</p>
                  <p className="mt-2 text-sm leading-snug text-foreground/80">{s.label}</p>
                  {s.source && (
                    <p className="mt-3 text-xs text-muted-foreground">
                      Source:{" "}
                      {s.sourceUrl ? (
                        <a href={s.sourceUrl} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-foreground">
                          {s.source}
                        </a>
                      ) : (
                        s.source
                      )}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {sections.length > 2 && (
            <nav aria-label="Table of contents" className="not-prose my-10 rounded-2xl border border-border p-6 font-sans">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">In this guide</p>
              <ol className="plain mt-4 space-y-2.5 text-[15px] leading-snug sm:text-base">
                {sections.map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#${slugify(s.heading)}`} className="plain flex gap-3 text-foreground/85 transition-colors hover:text-primary">
                      <span className="w-6 flex-none tabular-nums text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                      <span>{s.heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {sections.map((section) => (
            <section key={section.heading}>
              <h2 id={slugify(section.heading)}>{section.heading}</h2>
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

          {article.checklistGroups ? (
            <section id="checklist-print">
              <h2 id="checklist">{article.checklistTitle ?? "Checklist"}</h2>
              {article.checklistIntro && (
                <p>
                  <RichText text={article.checklistIntro} />
                </p>
              )}
              <PrintChecklistButton />
              {(() => {
                let n = 0;
                return article.checklistGroups.map((group) => (
                  <div key={group.title} className="mt-8">
                    <h3>{group.title}</h3>
                    <ul className="plain space-y-3">
                      {group.items.map((item) => {
                        n += 1;
                        return (
                          <li key={item} className="flex gap-3" data-testid={`text-checklist-${n}`}>
                            <CheckSquare className="mt-[0.35em] h-5 w-5 flex-none text-primary" aria-hidden="true" />
                            <span>
                              <span className="font-sans font-semibold tabular-nums text-muted-foreground">{n}.</span>{" "}
                              <RichText text={item} />
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ));
              })()}
            </section>
          ) : (
            article.checklist && (
            <section>
              <h2 id="checklist">Checklist</h2>
              <ul className="plain space-y-3">
                {article.checklist.map((item, i) => (
                  <li key={i} className="flex gap-3" data-testid={`text-checklist-${i}`}>
                    <CheckSquare className="mt-[0.35em] h-5 w-5 flex-none text-primary" aria-hidden="true" />
                    <span>
                      <RichText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
            )
          )}

          <aside className="not-prose no-print my-12 rounded-2xl border border-primary/30 bg-primary/[0.08] p-6 font-sans sm:p-8">
            <p className="text-xl font-bold leading-snug tracking-tight text-foreground sm:text-2xl">{cta.heading}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-foreground/80 sm:text-base">{cta.text}</p>
            <Link href={cta.href} data-testid="link-article-audit">
              <Button size="lg" className="mt-5" data-testid="button-article-cta">
                {cta.button}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </aside>

          {article.faqs && article.faqs.length > 0 && (
            <section>
              <h2 id="faq">Frequently asked questions</h2>
              {article.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>
                    <RichText text={faq.answer} />
                  </p>
                </div>
              ))}
            </section>
          )}

          <div className="not-prose mt-12 flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 font-sans sm:flex-row sm:p-8">
            <AuthorAvatar article={article} size="lg" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Written by</p>
              <p className="mt-1 text-lg font-semibold text-foreground">{author}</p>
              {article.authorRole && <p className="text-sm text-muted-foreground">{article.authorRole}</p>}
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{article.authorBio ?? AGENCY_BIO}</p>
              <Link href="/about" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">
                More about TwoClicks →
              </Link>
            </div>
          </div>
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
