import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { ProcessStrip } from "@/components/layout/process-strip";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { ServiceFinalCta } from "@/components/service/sections";

const TITLE = "B2B Sales & Lead Generation Services in India | MOTSB2B";
const DESCRIPTION =
  "Explore MOTSB2B's B2B services in India — lead generation, appointment setting, ABM, sales outsourcing, market research, and digital visibility.";
const PATH = "https://glass-foundation.lovable.app/services";

const SERVICES = [
  {
    title: "B2B Lead Generation",
    body: "Qualified B2B leads from targeted outreach and verified prospect data.",
    href: "/services/b2b-lead-generation",
  },
  {
    title: "B2B Appointment Setting",
    body: "Booked, qualified meetings with real decision-makers.",
    href: "/services/b2b-appointment-setting",
  },
  {
    title: "Account-Based Marketing",
    body: "Personalized campaigns that win high-value accounts.",
    href: "/services/account-based-marketing",
  },
  {
    title: "Sales Outsourcing",
    body: "An expert B2B sales team, without the overhead.",
    href: "/services/sales-outsourcing",
  },
  {
    title: "Market Research & Account Mapping",
    body: "Target the right accounts with data, not guesswork.",
    href: "/services/market-research-account-mapping",
  },
  {
    title: "Digital Visibility & Authority",
    body: "Build trust and attract qualified inbound demand.",
    href: "/services/digital-visibility-authority",
  },
];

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
  name: "B2B Sales & Lead Generation Services",
  itemListElement: SERVICES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.title,
    url: s.href,
  })),
};

export const Route = createFileRoute("/services/")({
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
  component: ServicesHubPage,
});

function ServicesHubPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        {/* 1 — HERO */}
        <Section className="pt-[clamp(8rem,14vw,11rem)]" innerClassName="flex flex-col items-start gap-6">
          <Rise>
            <Pill>
              <span className="size-1.5 rounded-full bg-accent glow-accent" />
              Our Services
            </Pill>
          </Rise>
          <Rise>
            <h1 className="text-balance">
              B2B Lead Generation &amp; Sales Execution Services in India
            </h1>
          </Rise>
          <Rise>
            <h2 className="text-balance text-[1.35rem] font-medium text-text-body md:text-[1.6rem]">
              Everything you need to build a predictable sales pipeline
            </h2>
          </Rise>
          <Rise>
            <p className="max-w-xl text-[1.0625rem] text-text-body">
              From finding the right prospects to booking qualified meetings and closing revenue,
              our services cover the full B2B growth journey. Explore how we help you grow.
            </p>
          </Rise>
        </Section>

        {/* 2 — SERVICES GRID */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading title="Our Services" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Rise key={s.title}>
                <a href={s.href} className="block h-full">
                  <GlassCard className="flex h-full flex-col gap-3 p-7">
                    <h3 className="text-[1.1rem]">{s.title}</h3>
                    <p className="text-sm text-text-body">{s.body}</p>
                  </GlassCard>
                </a>
              </Rise>
            ))}
          </div>
        </Section>

        {/* 3 — EXECUTION PROCESS */}
        <ProcessStrip eyebrow="How we run it" title="Our Execution Process" />

        {/* 4 — FINAL CTA */}
        <ServiceFinalCta heading="Build Your B2B Pipeline" ctaLabel="Get a B2B Pipeline" />
      </main>
      <Footer />
    </div>
  );
}
