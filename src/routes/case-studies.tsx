import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { ImageSlot } from "@/components/ui/image-slot";
import { Placeholder } from "@/components/ui/placeholder";
import { ServiceFinalCta } from "@/components/service/sections";

const TITLE = "B2B Case Studies | Proven Growth Results — MOTSB2B";
const DESCRIPTION =
  "Explore MOTSB2B case studies showing real B2B pipelines and revenue outcomes across manufacturing, engineering, energy, and technology companies.";
const PATH = "/case-studies";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MOTSB2B",
  url: "/",
  description: DESCRIPTION,
};

const ITEM_LIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "MOTSB2B Case Studies",
  url: PATH,
  itemListElement: [],
};

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PATH },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: PATH }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ORGANIZATION_SCHEMA) },
      { type: "application/ld+json", children: JSON.stringify(ITEM_LIST_SCHEMA) },
    ],
  }),
  component: CaseStudiesPage,
});

function CaseStudiesPage() {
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
              Case Studies
            </Pill>
          </Rise>
          <Rise>
            <h1 className="text-balance">Proven B2B Growth Results</h1>
          </Rise>
          <Rise>
            <h2 className="text-balance text-[1.35rem] font-medium text-text-body md:text-[1.6rem]">
              Real pipelines, real revenue
            </h2>
          </Rise>
          <Rise className="w-full">
            <GlassCard hover={false} className="w-full p-8 md:p-10">
              <Placeholder label="[REPLACE — intro]" className="min-h-28" />
            </GlassCard>
          </Rise>
        </Section>

        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading title="Case Studies" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Rise key={i}>
                <GlassCard className="flex h-full flex-col gap-5 p-6">
                  <ImageSlot
                    caption="IMG: case study — upload"
                    alt="Reviewing B2B pipeline results — Case Studies — MOTSB2B"
                    width={800}
                    height={600}
                  />
                  <Placeholder label={`[REPLACE — case study ${i + 1}: metric]`} />
                  <Placeholder label={`[REPLACE — case study ${i + 1}: title]`} />
                  <Placeholder label={`[REPLACE — case study ${i + 1}: link]`} />
                </GlassCard>
              </Rise>
            ))}
          </div>
        </Section>

        <ServiceFinalCta
          heading="Discuss Your Growth Opportunities With Our Experts"
          ctaLabel="Get a B2B Pipeline"
        />
      </main>
      <Footer />
    </div>
  );
}
