import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";

export type LegalSection = { heading: string; body: string[] };

/** Shared long-form layout for legal pages (Terms, Privacy). */
export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
  updated,
}: {
  eyebrow: string;
  title: string;
  intro: string[];
  sections: LegalSection[];
  updated?: string;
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
          {updated ? (
            <Rise>
              <p className="text-sm text-text-body">Last updated: {updated}</p>
            </Rise>
          ) : null}
        </Section>

        <Section className="pt-0" innerClassName="max-w-[860px]">
          <Rise>
            <GlassCard hover={false} className="flex flex-col gap-8 p-8 md:p-12">
              <div className="flex flex-col gap-4">
                {intro.map((p) => (
                  <p key={p} className="text-[1.0625rem] text-text-body">
                    {p}
                  </p>
                ))}
              </div>

              {sections.map((s) => (
                <div key={s.heading} className="flex flex-col gap-3">
                  <h2 className="text-[1.6rem]">{s.heading}</h2>
                  {s.body.map((p) => (
                    <p key={p} className="text-[1.0625rem] text-text-body">
                      {p}
                    </p>
                  ))}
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
