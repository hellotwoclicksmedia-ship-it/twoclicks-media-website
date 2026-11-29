// Central SEO config and helpers.
// Used by the browser (to keep <head> in sync during client-side navigation)
// and by the build-time prerenderer (to write real HTML <head> tags per page).

export const SITE_URL = "https://www.twoclicksmedia.com";
export const SITE_NAME = "TwoClicks Media";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export type JsonLd = Record<string, unknown>;

export interface SeoMeta {
  title: string;
  description: string;
  /** Path of the page, e.g. "/services". Used for the canonical URL. */
  path: string;
  type?: "website" | "article";
  image?: string;
  /** Open Graph / Twitter description, when it should differ from the meta description. */
  socialDescription?: string;
  noindex?: boolean;
  jsonLd?: JsonLd[];
}

export function canonicalUrl(path: string): string {
  const clean = path.split("?")[0].split("#")[0];
  if (clean === "" || clean === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${clean.replace(/\/+$/, "")}`;
}

export const organizationJsonLd: JsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: "TwoClicks",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon.png`,
  description:
    "Shopify conversion rate optimization (CRO) agency and fractional Shopify product team for DTC founders.",
  areaServed: "Worldwide",
  knowsAbout: [
    "Shopify",
    "Conversion rate optimization",
    "Ecommerce UX",
    "Shopify speed optimization",
    "Generative engine optimization",
    "Agentic commerce",
    "AI for ecommerce",
  ],
};

export const websiteJsonLd: JsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeText(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Serialise JSON-LD safely for embedding inside a <script> tag. */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Build the full set of <head> tags for a page as an HTML string (used at build time). */
export function renderHeadTags(meta: SeoMeta): string {
  const url = canonicalUrl(meta.path);
  const image = escapeAttr(meta.image ?? DEFAULT_OG_IMAGE);
  const type = meta.type ?? "website";
  const social = meta.socialDescription ?? meta.description;
  const tags = [
    `<title>${escapeText(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    meta.noindex
      ? `<meta name="robots" content="noindex, follow" />`
      : `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    meta.noindex ? "" : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(social)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(social)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    ...(meta.jsonLd ?? []).map(
      (d) => `<script type="application/ld+json" data-seo>${serializeJsonLd(d)}</script>`,
    ),
  ];
  return tags.filter(Boolean).join("\n    ");
}

// ---- Build-time collection -------------------------------------------------
// During prerendering, pages report their SEO meta synchronously while rendering.

let collected: SeoMeta | null = null;

export function collectSeo(meta: SeoMeta) {
  collected = meta;
}

export function takeCollectedSeo(): SeoMeta | null {
  const value = collected;
  collected = null;
  return value;
}

// ---- Browser head sync -----------------------------------------------------

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = document.createElement(selector.startsWith("link") ? "link" : "meta");
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
}

export function applySeoToDocument(meta: SeoMeta) {
  const url = canonicalUrl(meta.path);
  const image = meta.image ?? DEFAULT_OG_IMAGE;
  document.title = meta.title;
  upsertMeta('meta[name="description"]', { name: "description", content: meta.description });
  upsertMeta('meta[name="robots"]', {
    name: "robots",
    content: meta.noindex ? "noindex, follow" : "index, follow, max-image-preview:large",
  });
  if (meta.noindex) {
    document.head.querySelector('link[rel="canonical"]')?.remove();
  } else {
    upsertMeta('link[rel="canonical"]', { rel: "canonical", href: url });
  }
  upsertMeta('meta[property="og:type"]', { property: "og:type", content: meta.type ?? "website" });
  upsertMeta('meta[property="og:title"]', { property: "og:title", content: meta.title });
  const social = meta.socialDescription ?? meta.description;
  upsertMeta('meta[property="og:description"]', { property: "og:description", content: social });
  upsertMeta('meta[property="og:url"]', { property: "og:url", content: url });
  upsertMeta('meta[property="og:image"]', { property: "og:image", content: image });
  upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: meta.title });
  upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: social });

  document.head.querySelectorAll("script[data-seo]").forEach((el) => el.remove());
  for (const data of meta.jsonLd ?? []) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo", "");
    script.textContent = serializeJsonLd(data);
    document.head.appendChild(script);
  }
}
