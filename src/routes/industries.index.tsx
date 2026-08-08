import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { ServiceFinalCta } from "@/components/service/sections";

const TITLE = "B2B Lead Generation by Industry in India | MOTSB2B";
const DESCRIPTION =
  "MOTSB2B delivers B2B lead generation and sales execution across manufacturing, engineering, energy, electronics, technology, packaging, and more.";
const PATH = "https://glass-foundation.lovable.app/industries";

const INDUSTRIES = [
  {
    name: "Manufacturing and Industrial Machinery",
    href: "/industries/manufacturing-industrial-machinery",
    icon: "/industry-icon-manufacturing.png",
  },
  {
    name: "Precision Manufacturing and Engineering",
    href: "/industries/precision-manufacturing-engineering",
    icon: "/industry-icon-precision-engineering.png",
  },
  {
    name: "Pumps, Valves and Compressors",
    href: "/industries/pumps-valves-compressors",
    icon: "/industry-icon-pumps-valves.png",
  },
  {
    name: "Energy and Renewables",
    href: "/industries/energy-renewables",
    icon: "/industry-icon-energy-renewables.png",
  },
  {
    name: "Electronics and Electricals",
    href: "/industries/electronics-electricals",
    icon: "/industry-icon-electronics.png",
  },
  {
    name: "Industrial and Professional Services",
    href: "/industries/industrial-professional-services",
    icon: "/industry-icon-professional-services.png",
  },
  {
    name: "B2B Technology and SaaS",
    href: "/industries/b2b-technology-saas",
    icon: "/industry-icon-technology-saas.png",
  },
  {
    name: "Packaging Equipment",
    href: "/industries/packaging-equipment",
    icon: "/industry-icon-packaging.png",
  },
  {
    name: "Engineering Products",
    href: "/industries/engineering-products",
    icon: "/industry-icon-engineering-products.png",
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
  name: "Industries We Serve",
  itemListElement: INDUSTRIES.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    url: item.href,
  })),
};

export const Route = createFileRoute("/industries/")({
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
  component: IndustriesHubPage,
});

function IndustriesHubPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        {/* 1 — HERO */}
        <Section className="pt-[clamp(8rem,14vw,11rem)]" innerClassName="flex flex-col items-start gap-6">
          <Rise>
            <Pill>
              <span className="size-1.5 rounded-full bg-accent glow-accent" />
              Industries We Serve
            </Pill>
          </Rise>
          <Rise>
            <h1 className="text-balance">
              B2B Lead Generation Across India&rsquo;s Key Industries
            </h1>
          </Rise>
          <Rise>
            <h2 className="text-balance text-[1.35rem] font-medium text-text-body md:text-[1.6rem]">
              Sector-specific sales growth strategies
            </h2>
          </Rise>
          <Rise>
            <p className="max-w-xl text-[1.0625rem] text-text-body">
              We understand the buyers, cycles, and challenges of your industry. Explore how we
              help companies across manufacturing, engineering, energy, technology, and more build
              predictable pipelines.
            </p>
          </Rise>
        </Section>

        {/* 2 — INDUSTRIES GRID */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading title="Industries We Serve" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((item) => (
              <Rise key={item.name}>
                <a href={item.href} className="block h-full">
                  <GlassCard className="flex h-full items-center gap-4 p-5">
                    <img
                      src={item.icon}
                      width={64}
                      height={64}
                      loading="lazy"
                      alt=""
                      aria-hidden
                      className="size-16 shrink-0 rounded-[12px] object-contain"
                    />
                    <span className="text-sm font-medium text-text">{item.name}</span>
                  </GlassCard>
                </a>
              </Rise>
            ))}
          </div>
        </Section>

        {/* 3 — FINAL CTA */}
        <ServiceFinalCta
          heading="Discuss Your Growth Opportunities With Our Experts"
          ctaLabel="Get a B2B Pipeline"
        />
      </main>
      <Footer />
    </div>
  );
}
