import { Link } from "@tanstack/react-router";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { RELATED } from "@/content/related";

/** Cross-linking block: services <-> industries <-> proof. */
export function RelatedLinks({ current }: { current: string }) {
  const block = RELATED[current];
  if (!block) return null;

  return (
    <Section innerClassName="flex flex-col gap-12">
      <SectionHeading title={block.title} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {block.items.map((item) => (
          <Rise key={item.href}>
            <Link to={item.href} className="block h-full">
              <GlassCard className="flex h-full flex-col gap-3 p-7">
                <h3 className="text-[1.1rem]">{item.label}</h3>
                <p className="text-sm text-text-body">{item.body}</p>
                <span className="mt-auto pt-2 text-sm font-semibold text-accent">
                  Explore &rarr;
                </span>
              </GlassCard>
            </Link>
          </Rise>
        ))}
      </div>
    </Section>
  );
}
