import { useParams, Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { blogArticles } from "@/lib/data";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useDocumentTitle } from "@/hooks/use-document-title";
import {
  SITE_NAME,
  SITE_URL,
  breadcrumbJsonLd,
  canonicalUrl,
  faqJsonLd,
  type JsonLd,
} from "@/lib/seo";
import type { BlogArticle } from "@shared/schema";

const categoryLabels: Record<BlogArticle["category"], string> = {
  conversion: "Conversion",
  speed: "Speed",
  apps: "Apps",
  ux: "UX",
  ai: "AI Commerce",
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${months[m - 1]} ${d}, ${y}`;
}

function articleJsonLd(article: BlogArticle): JsonLd[] {
  const path = `/learning/${article.slug}`;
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
      author: { "@type": "Organization", name: article.author ?? SITE_NAME, url: `${SITE_URL}/` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      image: `${SITE_URL}/og-image.png`,
    },
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Learning Hub", path: "/learning" },
      { name: article.title, path },
    ]),
  ];
  if (article.faqs?.length) data.push(faqJsonLd(article.faqs));
  return data;
}

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const article = blogArticles.find((a) => a.slug === slug);

  useDocumentTitle(
    article ? article.metaTitle ?? `${article.title} | TwoClicks` : "Article Not Found | TwoClicks",
    article ? article.metaDescription ?? article.summary : "Article not found.",
    article ? { type: "article", jsonLd: articleJsonLd(article) } : { noindex: true },
  );

  if (!article) {
    return (
      <Layout>
        <Section className="pt-24 lg:pt-32 text-center">
          <h1 className="text-2xl font-semibold mb-4" data-testid="text-not-found">Article not found</h1>
          <Link href="/learning" data-testid="link-back-learning">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to learning hub
            </Button>
          </Link>
        </Section>
      </Layout>
    );
  }

  const related = (article.relatedSlugs ?? [])
    .map((s) => blogArticles.find((a) => a.slug === s))
    .filter((a): a is BlogArticle => Boolean(a));

  return (
    <Layout>
      <Section className="pt-24 lg:pt-32">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-primary">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/learning" className="hover:text-primary" data-testid="link-back-learning">Learning Hub</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground line-clamp-1">{article.title}</li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Badge variant="secondary">{categoryLabels[article.category]}</Badge>
            <span className="text-sm text-muted-foreground" data-testid="text-article-read-time">{article.readTime}</span>
            {article.datePublished && (
              <span className="text-sm text-muted-foreground">
                · <time dateTime={article.dateModified ?? article.datePublished}>
                  {article.dateModified ? "Updated " : ""}
                  {formatDate(article.dateModified ?? article.datePublished)}
                </time>
              </span>
            )}
            <span className="text-sm text-muted-foreground">· By {article.author ?? "the TwoClicks team"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mb-6" data-testid="text-article-title">
            {article.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-article-summary">
            {article.summary}
          </p>
        </div>
      </Section>

      <Section variant="card">
        <article className="max-w-3xl">
          {article.keyTakeaways && (
            <Card className="mb-10">
              <CardContent className="pt-6">
                <h2 className="text-lg font-semibold mb-4">Key takeaways</h2>
                <ul className="space-y-3">
                  {article.keyTakeaways.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {article.content.map((paragraph, index) => (
            <p key={index} className="text-muted-foreground leading-relaxed mb-6" data-testid={`text-content-${index}`}>
              {paragraph}
            </p>
          ))}

          {article.sections && article.sections.length > 2 && (
            <nav aria-label="Table of contents" className="my-10 rounded-lg border p-6">
              <h2 className="text-base font-semibold mb-3">In this guide</h2>
              <ol className="list-decimal pl-5 space-y-2 text-sm">
                {article.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${slugify(s.heading)}`} className="text-muted-foreground hover:text-primary">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {article.sections?.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 id={slugify(section.heading)} className="text-2xl font-semibold tracking-tight mb-5 scroll-mt-24">
                {section.heading}
              </h2>
              {section.paragraphs?.map((p, i) => (
                <p key={i} className="text-muted-foreground leading-relaxed mb-5">{p}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-6 space-y-2 mb-5 text-muted-foreground leading-relaxed">
                  {section.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              )}
              {section.steps && (
                <ol className="list-decimal pl-6 space-y-2 mb-5 text-muted-foreground leading-relaxed">
                  {section.steps.map((b, i) => <li key={i}>{b}</li>)}
                </ol>
              )}
              {section.subsections?.map((sub) => (
                <div key={sub.heading} className="mt-6">
                  <h3 className="text-lg font-semibold mb-3">{sub.heading}</h3>
                  {sub.paragraphs?.map((p, i) => (
                    <p key={i} className="text-muted-foreground leading-relaxed mb-4">{p}</p>
                  ))}
                  {sub.bullets && (
                    <ul className="list-disc pl-6 space-y-2 mb-4 text-muted-foreground leading-relaxed">
                      {sub.bullets.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </section>
          ))}
        </article>
      </Section>

      {article.checklist && (
        <Section>
          <div className="max-w-3xl">
            <SectionHeader title="Practical Checklist" />
            <Card>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {article.checklist.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span data-testid={`text-checklist-${index}`}>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </Section>
      )}

      {article.faqs && article.faqs.length > 0 && (
        <Section variant="card">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-8">Frequently asked questions</h2>
            <div className="space-y-8">
              {article.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {article.sources && article.sources.length > 0 && (
        <Section>
          <div className="max-w-3xl">
            <h2 className="text-xl font-semibold mb-4">Sources</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
              {article.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {related.length > 0 && (
        <Section variant="card">
          <div className="max-w-3xl">
            <h2 className="text-xl font-semibold mb-6">Keep reading</h2>
            <ul className="space-y-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/learning/${r.slug}`} className="font-medium hover:text-primary">
                    {r.title}
                  </Link>
                  <p className="text-sm text-muted-foreground">{r.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      <Section>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4">
            Want us to review your store?
          </h2>
          <p className="text-muted-foreground mb-8">
            Get a detailed conversion audit with actionable recommendations tailored to your store.
          </p>
          <Link href="/audit" data-testid="link-article-audit">
            <Button size="lg" data-testid="button-article-cta">
              Get a Shopify Conversion Audit
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </Section>
    </Layout>
  );
}
