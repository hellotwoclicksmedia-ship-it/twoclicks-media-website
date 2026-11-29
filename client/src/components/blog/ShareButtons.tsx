import { useState } from "react";
import { Check, Link2, Linkedin, Twitter } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonClass =
  "inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

export function ShareButtons({ url, title, vertical = false }: { url: string; title: string; vertical?: boolean }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be unavailable (e.g. insecure context); ignore.
    }
  };

  return (
    <div className={cn("flex items-center gap-1", vertical && "flex-col")}>
      <a
        className={buttonClass}
        href={`https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X"
      >
        <Twitter className="h-[18px] w-[18px]" />
      </a>
      <a
        className={buttonClass}
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
      >
        <Linkedin className="h-[18px] w-[18px]" />
      </a>
      <button type="button" className={buttonClass} onClick={copy} aria-label={copied ? "Link copied" : "Copy link"}>
        {copied ? <Check className="h-[18px] w-[18px] text-primary" /> : <Link2 className="h-[18px] w-[18px]" />}
      </button>
    </div>
  );
}
