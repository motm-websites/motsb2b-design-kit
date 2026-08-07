import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { Button } from "@/components/ui/button";
import { Placeholder } from "@/components/ui/placeholder";
import { ServiceFinalCta } from "@/components/service/sections";

const TITLE = "Careers at MOTSB2B | B2B Sales & Growth Jobs in India";
const DESCRIPTION =
  "Explore careers at MOTSB2B. Build your career in B2B sales, lead generation, and growth with a team that runs pipeline programmes across India.";
const PATH = "/careers";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MOTSB2B",
  url: "/",
  description: DESCRIPTION,
};

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PATH },
      { property: "og:image", content: "/og-default.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/og-default.png" },
    ],
    links: [{ rel: "canonical", href: PATH }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(ORGANIZATION_SCHEMA) }],
  }),
  component: CareersPage,
});

function CareersPage() {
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
              Careers
            </Pill>
          </Rise>
          <Rise>
            <h1 className="text-balance">Careers at MOTSB2B</h1>
          </Rise>
          <Rise>
            <h2 className="text-balance text-[1.35rem] font-medium text-text-body md:text-[1.6rem]">
              Build your career in B2B sales and growth
            </h2>
          </Rise>
          <Rise className="w-full">
            <GlassCard hover={false} className="w-full p-8 md:p-10">
              <Placeholder label="[REPLACE — careers intro]" className="min-h-32" />
            </GlassCard>
          </Rise>
        </Section>

        {/* 2 — OPEN ROLES */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading title="Open Roles" />
          <div className="flex flex-col gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Rise key={i}>
                <GlassCard className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
                  <div className="flex flex-1 flex-col gap-3">
                    <Placeholder label={`[REPLACE — job opening ${i + 1}: title]`} />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Placeholder label={`[REPLACE — role ${i + 1}: location]`} />
                      <Placeholder label={`[REPLACE — role ${i + 1}: type]`} />
                    </div>
                  </div>
                  <Button variant="primary" size="pill" asChild>
                    <a href="/contact">Apply</a>
                  </Button>
                </GlassCard>
              </Rise>
            ))}
          </div>
        </Section>

        {/* 3 — FINAL CTA */}
        <ServiceFinalCta
          heading="Don't see your role? Get in touch"
          ctaLabel="Get in touch"
          ctaHref="/contact"
        />
      </main>
      <Footer />
    </div>
  );
}
