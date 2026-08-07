import { Pill } from "@/components/ui/pill";
import { Rise } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <Rise>
          <Pill>
            <span className="size-1.5 rounded-full bg-accent glow-accent" />
            {eyebrow}
          </Pill>
        </Rise>
      ) : null}
      <Rise>
        <h2 className="max-w-3xl text-balance">{title}</h2>
      </Rise>
      {sub ? (
        <Rise>
          <p className="max-w-xl text-[1.0625rem] text-text-body">{sub}</p>
        </Rise>
      ) : null}
    </div>
  );
}
