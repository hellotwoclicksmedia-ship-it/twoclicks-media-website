import type { ReactNode } from "react";
import { Link } from "wouter";

// Article text supports a small inline syntax:
//   [anchor text](url)  link. Internal links ("/learning/...") navigate client-side;
//                       external links (sources) open in a new tab.
//   **bold**            emphasis for lead-ins like "Watch out:"
//   `code`              inline code, e.g. `image_url` or `theme.liquid`
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;

export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = new RegExp(TOKEN.source, "g");
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, label, href, bold, code] = match;
    const key = match.index;
    if (label !== undefined && href !== undefined) {
      parts.push(
        href.startsWith("/") ? (
          <Link key={key} href={href}>
            {label}
          </Link>
        ) : (
          <a key={key} href={href} target="_blank" rel="noopener">
            {label}
          </a>
        ),
      );
    } else if (bold !== undefined) {
      parts.push(<strong key={key}>{bold}</strong>);
    } else if (code !== undefined) {
      parts.push(<code key={key}>{code}</code>);
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** Plain text with the inline markup removed (for meta tags and structured data). */
export function stripLinks(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}
