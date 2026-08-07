import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { Placeholder } from "@/components/ui/placeholder";

/** Shared long-form glass layout for legal pages (Terms, Privacy). */
export function LegalPage({
  eyebrow,
  title,
  bodyLabel,
}: {
  eyebrow: string;
  title: string;
  bodyLabel: string;
}) {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <Section
          className="pt-[clamp(8rem,14vw,11rem)]"
          innerClassName="flex max-w-[860px] flex-col items-start gap-6"
        >
          <Rise>
            <Pill>
              <span className="size-1.5 rounded-full bg-accent glow-accent" />
              {eyebrow}
            </Pill>
          </Rise>
          <Rise>
            <h1 className="text-balance">{title}</h1>
          </Rise>
        </Section>

        <Section className="pt-0" innerClassName="max-w-[860px]">
          <Rise>
            <GlassCard hover={false} className="flex flex-col gap-8 p-8 md:p-12">
              <Placeholder label={bodyLabel} className="min-h-40" />
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-3">
                  <Placeholder label={`[REPLACE — section ${i + 1} heading]`} />
                  <Placeholder label={`[REPLACE — section ${i + 1} body copy]`} className="min-h-28" />
                </div>
              ))}
            </GlassCard>
          </Rise>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
