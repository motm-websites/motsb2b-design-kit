import {
  ArrowRight,
  BarChart3,
  Filter,
  Layers,
  Send,
  Target,
  Users,
} from "lucide-react";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";

const PROCESS = [
  { label: "Understand", Icon: Users },
  { label: "Identify ICP", Icon: Target },
  { label: "Build Prospects", Icon: Layers },
  { label: "Outreach", Icon: Send },
  { label: "Qualify", Icon: Filter },
  { label: "Report", Icon: BarChart3 },
];

/** Shared six-step execution process strip (homepage + services hub). */
export function ProcessStrip({
  eyebrow = "How we run it",
  title = "Our Execution Process",
}: {
  eyebrow?: string;
  title?: string;
}) {
  return (
    <Section innerClassName="flex flex-col gap-12">
      <SectionHeading eyebrow={eyebrow} title={title} />
      <div className="-mx-6 flex items-stretch gap-2 overflow-x-auto px-6 pb-3 md:mx-0 md:justify-between md:overflow-visible md:px-0 md:pb-0">
        {PROCESS.map(({ label, Icon }, i) => (
          <Rise key={label} className="flex shrink-0 items-center gap-2 md:min-w-0 md:flex-1 md:shrink">
            <GlassCard className="flex min-w-[9.5rem] flex-1 flex-col items-center gap-3 px-4 py-6 text-center md:min-w-0">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-[var(--hover-tint)]">
                <Icon className="size-4 text-accent glow-accent" />
              </span>
              <span className="text-sm font-semibold tracking-[-0.01em] text-text">
                {label}
              </span>
            </GlassCard>
            {i < PROCESS.length - 1 ? (
              <ArrowRight className="size-4 shrink-0 text-text-muted" aria-hidden />
            ) : null}
          </Rise>
        ))}
      </div>
    </Section>
  );
}
