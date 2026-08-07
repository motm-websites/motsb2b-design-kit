import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Pill({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "glass-card inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-tight text-text-body",
        className,
      )}
      {...props}
    />
  );
}
