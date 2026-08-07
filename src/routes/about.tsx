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

const TITLE = "About MOTSB2B | Your B2B Growth Partner in India";
const DESCRIPTION =
  "Learn about MOTSB2B, a B2B growth partner in India delivering lead generation, appointment setting, and sales execution for industrial and technology companies.";
const PATH = "/about";

const STATS = [
  "Clients Served",
  "Meetings Booked",
  "Industries Served",
  "Pipeline Generated",
];

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MOTSB2B",
  url: "/",
  description: DESCRIPTION,
};

const ABOUT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: TITLE,
  description: DESCRIPTION,
  url: PATH,
};

export const Route = createFileRoute("/about")({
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
      { type: "application/ld+json", children: JSON.stringify(ABOUT_PAGE_SCHEMA) },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        {/* 1 — HERO */}
        <Section
          className="pt-[clamp(8rem,14vw,11rem)]"
          innerClassName="flex flex-col items-start gap-6"
        >
          <Rise>
            <Pill>
              <span className="size-1.5 rounded-full bg-accent glow-accent" />
              About Us
            </Pill>
          </Rise>
          <Rise>
            <h1 className="text-balance">About MOTSB2B</h1>
          </Rise>
          <Rise>
            <h2 className="text-balance text-[1.35rem] font-medium text-text-body md:text-[1.6rem]">
              Your B2B Growth Partner in India
            </h2>
          </Rise>
          <Rise className="w-full">
            <GlassCard hover={false} className="w-full p-8 md:p-10">
              <Placeholder label="[REPLACE — company story]" className="min-h-40" />
            </GlassCard>
          </Rise>
        </Section>

        {/* 2 — STATS STRIP */}
        <Section innerClassName="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((label) => (
            <Rise key={label}>
              <GlassCard className="flex h-full flex-col gap-3 p-7">
                <span className="text-4xl font-semibold tracking-tight text-accent">
                  [REPLACE]
                </span>
                <h3 className="text-[1.05rem]">{label}</h3>
              </GlassCard>
            </Rise>
          ))}
        </Section>

        {/* 3 — OUR TEAM */}
        <Section id="team" innerClassName="flex flex-col gap-12">
          <SectionHeading title="Meet Our Team" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Rise key={i}>
                <GlassCard className="flex h-full flex-col gap-5 p-6">
                  <ImageSlot
                    caption="IMG: team avatar — upload"
                    alt="Portrait of a team member — About — MOTSB2B"
                    width={400}
                    height={400}
                  />
                  <Placeholder label={`[REPLACE — name/role ${i + 1}]`} />
                </GlassCard>
              </Rise>
            ))}
          </div>
        </Section>

        {/* 4 — FINAL CTA */}
        <ServiceFinalCta heading="Build Your B2B Pipeline" ctaLabel="Get a B2B Pipeline" />
      </main>
      <Footer />
    </div>
  );
}
