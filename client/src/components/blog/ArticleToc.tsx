import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface TocItem {
  id: string;
  label: string;
}

/** Highlights the section the reader is in: the last heading that has scrolled past the top of the screen. */
function useActiveHeading(items: TocItem[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = items.map((i) => i.id).join("|");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | null = null;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top < 140) current = item.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return active;
}

/** Sticky "On this page" list for wide screens. */
export function ArticleTocRail({ items }: { items: TocItem[] }) {
  const active = useActiveHeading(items);
  return (
    <nav aria-label="On this page" className="sticky top-28">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">On this page</p>
      <ol className="mt-4 border-l border-border">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={cn(
                "-ml-px block border-l py-1.5 pl-4 text-[13px] leading-snug transition-colors",
                active === item.id
                  ? "border-primary font-medium text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The same contents list, inline in the article, for screens without room for the rail. */
export function ArticleTocInline({ items, className }: { items: TocItem[]; className?: string }) {
  return (
    <nav aria-label="In this guide" className={cn("not-prose", className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">In this guide</p>
      <ol className="mt-3 space-y-1 border-l border-border">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="-ml-px block border-l border-transparent py-1 pl-4 text-[15px] leading-snug text-foreground/80 transition-colors hover:border-primary hover:text-foreground"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
