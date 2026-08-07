import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Clearly-marked placeholder block for content the client will supply. */
export function Placeholder({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-[14px] border border-dashed border-[var(--border-strong)] bg-[var(--surface-2)] p-6 text-center",
        className,
      )}
    >
      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-accent">
        Replace
      </span>
      <span className="text-sm text-text-muted">{label}</span>
      {children}
    </div>
  );
}
