import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { ServiceFinalCta } from "@/components/service/sections";

const TITLE = "In-House vs Freelancers vs MOTSB2B | B2B Growth Model Comparison";
const DESCRIPTION =
  "Building a B2B pipeline can be done in different ways. Compare in-house teams, freelancers, and MOTSB2B on setup time, cost, expertise, scalability, and accountability.";
const PATH = "https://glass-foundation.lovable.app/model-comparison";

const COLUMNS = ["Factor", "In-House Team", "Freelancers", "MOTSB2B"];

const ROWS: string[][] = [
  ["Setup Time", "Months to hire and train", "Fast but inconsistent", "Live in weeks with a proven process"],
  ["Cost", "High fixed salaries + overhead", "Variable, unpredictable quality", "Predictable, performance-focused"],
  ["Expertise", "Depends on hires", "Varies by individual", "Dedicated B2B specialists"],
  ["Scalability", "Slow to scale", "Hard to coordinate", "Scale up or down on demand"],
  ["Reporting", "Requires management", "Often limited", "Transparent, consistent reporting"],
  ["Accountability", "Internal management burden", "Low", "Full ownership of results"],
];

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MOTSB2B",
  url: "https://glass-foundation.lovable.app/",
  description: DESCRIPTION,
};

export const Route = createFileRoute("/model-comparison")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PATH },
      { property: "og:image", content: "https://glass-foundation.lovable.app/og-default.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://glass-foundation.lovable.app/og-default.png" },
    ],
    links: [{ rel: "canonical", href: PATH }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(ORGANIZATION_SCHEMA) }],
  }),
  component: ModelComparisonPage,
});

function ModelComparisonPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <Section
          className="pt-[clamp(8rem,14vw,11rem)]"
          innerClassName="flex flex-col items-start gap-6"
        >
          <Rise>
            <Pill>
              <span className="size-1.5 rounded-full bg-accent glow-accent" />
              Model Comparison
            </Pill>
          </Rise>
          <Rise>
            <h1 className="text-balance">Choosing the Right B2B Growth Model</h1>
          </Rise>
          <Rise>
            <h2 className="text-balance text-[1.35rem] font-medium text-text-body md:text-[1.6rem]">
              In-House vs Freelancers vs MOTSB2B
            </h2>
          </Rise>
          <Rise>
            <p className="max-w-2xl text-[1.0625rem] text-text-body">
              Building a B2B pipeline can be done in different ways. This comparison helps you
              choose the model that fits your goals, budget, and timeline.
            </p>
          </Rise>
        </Section>

        <Section>
          <Rise>
            <GlassCard hover={false} className="overflow-x-auto p-0">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--border-soft)]">
                    {COLUMNS.map((c, i) => (
                      <th
                        key={c}
                        className={
                          i === 3
                            ? "border-l border-[var(--border-soft)] bg-accent/[0.07] px-6 py-5 text-sm font-semibold text-accent md:px-8"
                            : "border-l border-[var(--border-soft)] px-6 py-5 text-sm font-semibold text-text first:border-l-0 md:px-8"
                        }
                      >
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row) => (
                    <tr key={row[0]} className="border-b border-[var(--border-soft)] last:border-b-0">
                      {row.map((cell, i) => (
                        <td
                          key={i}
                          className={
                            i === 3
                              ? "border-l border-[var(--border-soft)] bg-accent/[0.03] px-6 py-5 align-top text-sm text-text-body md:px-8"
                              : i === 0
                                ? "px-6 py-5 align-top text-sm font-medium text-text md:px-8"
                                : "border-l border-[var(--border-soft)] px-6 py-5 align-top text-sm text-text-body md:px-8"
                          }
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </GlassCard>
          </Rise>
        </Section>

        <ServiceFinalCta heading="Book a Growth Consultation" ctaLabel="Book a Growth Consultation" />
      </main>
      <Footer />
    </div>
  );
}
