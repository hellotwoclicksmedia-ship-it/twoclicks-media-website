import { coverUrl, getCover } from "@/lib/covers";
import { cn } from "@/lib/utils";

interface CoverImageProps {
  slug: string;
  /** Rendered sizes hint for the browser, e.g. "(min-width: 1024px) 1040px, 100vw". */
  sizes: string;
  /** Aspect ratio as [width, height]. Defaults to 16:9. */
  ratio?: [number, number];
  className?: string;
  /** Load eagerly with high priority (use for the main cover above the fold). */
  priority?: boolean;
  widths?: number[];
}

export function CoverImage({
  slug,
  sizes,
  ratio = [16, 9],
  className,
  priority = false,
  widths = [320, 480, 640, 960, 1280, 1600, 2000],
}: CoverImageProps) {
  const cover = getCover(slug);
  const [rw, rh] = ratio;
  const style = { aspectRatio: `${rw} / ${rh}` };

  if (!cover) {
    return <div aria-hidden="true" className={cn("bg-muted", className)} style={style} />;
  }

  const heightFor = (w: number) => Math.round((w * rh) / rw);
  const fallbackWidth = widths[Math.min(3, widths.length - 1)];
  const srcSet = widths.map((w) => `${coverUrl(cover, w, heightFor(w))} ${w}w`).join(", ");
  const priorityProps = (priority ? { fetchpriority: "high" } : {}) as Record<string, string>;

  return (
    <img
      src={coverUrl(cover, fallbackWidth, heightFor(fallbackWidth))}
      srcSet={srcSet}
      sizes={sizes}
      alt={cover.alt}
      width={fallbackWidth}
      height={heightFor(fallbackWidth)}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...priorityProps}
      className={cn("w-full object-cover bg-muted", className)}
      style={style}
    />
  );
}
