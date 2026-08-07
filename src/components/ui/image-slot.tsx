import { cn } from "@/lib/utils";

/**
 * Image container. When `src` is provided the real asset is rendered;
 * otherwise a clearly-labeled empty slot is shown so the client can upload
 * their own asset later. `width`/`height` set the aspect ratio.
 */
export function ImageSlot({
  caption,
  alt,
  width,
  height,
  src,
  className,
  imgClassName,
  eager = false,
}: {
  caption: string;
  alt: string;
  width: number;
  height: number;
  src?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        style={{ aspectRatio: `${width} / ${height}` }}
        className={cn(
          "w-full rounded-[14px] object-cover",
          className,
          imgClassName,
        )}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      style={{ aspectRatio: `${width} / ${height}` }}
      className={cn(
        "glass-card flex w-full flex-col items-center justify-center gap-2 border-dashed border-[var(--border-strong)] p-6 text-center",
        className,
      )}
    >
      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-accent">
        {caption}
      </span>
      <span className="text-xs text-text-muted">
        {width}×{height}
      </span>
      <span className="max-w-xs text-xs text-text-muted">{alt}</span>
    </div>
  );
}
