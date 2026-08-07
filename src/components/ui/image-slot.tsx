import { cn } from "@/lib/utils";

/**
 * Empty, clearly-labeled image slot. No image is rendered — the client
 * uploads their own asset later. `width`/`height` set the aspect ratio.
 */
export function ImageSlot({
  caption,
  alt,
  width,
  height,
  className,
}: {
  caption: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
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
