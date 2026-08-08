import { createFileRoute } from "@tanstack/react-router";
import { CASE_STUDIES } from "@/content/proof";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { ServiceFinalCta } from "@/components/service/sections";

const TITLE = "B2B Case Studies | Proven Growth Results — MOTSB2B";
const DESCRIPTION =
  "Explore MOTSB2B case studies showing real B2B pipelines and revenue outcomes across manufacturing, engineering, energy, and technology companies.";

const PATH = "https://glass-foundation.lovable.app/case-studies";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MOTSB2B",
  url: "https://glass-foundation.lovable.app/",
  description: DESCRIPTION,
};

const ITEM_LIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "MOTSB2B Case Studies",
  url: PATH,
  itemListElement: CASE_STUDIES.map((cs, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: cs.title,
    url: `/case-studies/${cs.slug}`,
  })),
};

export const Route = createFileRoute("/case-studies/")({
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
              <p className="text-[1.0625rem] text-text-body">
                Selected engagements across manufacturing, engineering and B2B technology, showing
                how a single accountable execution system turns scattered activity into qualified
                meetings and predictable pipeline.
              </p>
            </GlassCard>
          </Rise>
        </Section>

        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading title="Case Studies" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <Rise key={cs.title}>
                <a href={`/case-studies/${cs.slug}`} className="block h-full">
                <GlassCard className="flex h-full flex-col gap-5 p-6">
                  <img
                    src={cs.image}
                    loading="lazy"
                    width={800}
                    height={500}
                    alt={cs.alt}
                    className="aspect-[16/10] w-full rounded-[14px] object-cover"
                  />
                  <span className="text-3xl font-semibold tracking-[-0.02em] text-text">
                    {cs.metric}
                  </span>
                  <h3 className="text-[1.15rem]">{cs.title}</h3>
                  <p className="text-sm text-text-body">{cs.body}</p>
                  <span className="mt-auto pt-2 text-sm font-medium text-accent">
                    Read case study →
                  </span>
                </GlassCard>
                </a>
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
