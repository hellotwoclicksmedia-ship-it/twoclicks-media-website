import type { ReactNode } from "react";
import { Link } from "wouter";

// Article text supports inline links written as [anchor text](url).
// Internal links ("/learning/...") use client-side navigation; external links (sources) open in a new tab.
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = new RegExp(LINK.source, "g");
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, label, href] = match;
    parts.push(
      href.startsWith("/") ? (
        <Link key={match.index} href={href}>
          {label}
        </Link>
      ) : (
        <a key={match.index} href={href} target="_blank" rel="noopener">
          {label}
        </a>
      ),
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** Plain text with link markup removed (for meta tags and structured data). */
export function stripLinks(text: string): string {
  return text.replace(new RegExp(LINK.source, "g"), "$1");
}
