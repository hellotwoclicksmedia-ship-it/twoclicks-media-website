import { useEffect } from "react";
import { useLocation } from "wouter";
import { applySeoToDocument, collectSeo, type JsonLd, type SeoMeta } from "@/lib/seo";

interface SeoOptions {
  type?: SeoMeta["type"];
  noindex?: boolean;
  jsonLd?: JsonLd[];
  image?: string;
  socialDescription?: string;
}

/**
 * Sets the page's SEO tags: title, description, canonical, Open Graph, Twitter and JSON-LD.
 * In the browser it updates <head> on navigation; during the build-time prerender it
 * records the tags so they are written into the static HTML.
 */
export function useDocumentTitle(title: string, description?: string, options: SeoOptions = {}) {
  const [path] = useLocation();
  const meta: SeoMeta = {
    title,
    description: description ?? "",
    path,
    ...options,
  };

  if (typeof window === "undefined") {
    collectSeo(meta);
  }

  const key = JSON.stringify(meta);
  useEffect(() => {
    applySeoToDocument(meta);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
