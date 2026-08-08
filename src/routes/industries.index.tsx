import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { ServiceFaqs, ServiceFinalCta, ServiceProse } from "@/components/service/sections";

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

const INTRO = [
  "Every industry buys differently. A plant head evaluating a packaging line, a design engineer specifying a component, and a SaaS buying committee comparing platforms all apply different criteria, on different timelines, with different people in the room.",
  "That is why our campaigns are built sector by sector rather than from a single template. We learn how your buyers evaluate, who influences the decision, and what evidence they need — then design outreach that reflects those realities instead of working against them.",
];

const WHY_SECTOR = [
  {
    title: "Buyer language that lands",
    body: "Messaging written in the terminology your buyers actually use, so outreach reads as credible rather than generic. In technical sectors this is often the difference between a reply and a delete.",
  },
  {
    title: "Cycle-aware follow-up",
    body: "Capital equipment, energy projects, and enterprise software all move over quarters. We plan sustained engagement across the full evaluation window instead of a single outreach burst.",
  },
  {
    title: "Full buying-committee coverage",
    body: "Technical, commercial, and procurement stakeholders each receive relevant messaging, so your case is being made across the group rather than through one contact.",
  },
  {
    title: "Research before outreach",
    body: "Accounts are selected on application fit, capacity, geography, and buying signals — verified manually before a single message is sent.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "What if our industry is not listed?",
    a: "The sectors shown are where we have the deepest experience, but our process transfers to most considered B2B purchases. If you sell a technical or high-value product or service to businesses, we can usually build a programme around it.",
  },
  {
    q: "How do you build industry knowledge for a campaign?",
    a: "We start with a discovery process covering your product, buyers, competitors, and won deals, then supplement it with market research. Messaging is reviewed with your team before any outreach goes live.",
  },
  {
    q: "Do you run campaigns across multiple industries at once?",
    a: "Yes. Many clients sell into several sectors, and we run separate targeting and messaging tracks for each so no audience receives a diluted, one-size-fits-all message.",
  },
  {
    q: "Which industries have the longest sales cycles?",
    a: "Energy, industrial machinery, and packaging equipment typically run longest, often several quarters. We plan engagement and reporting expectations around that from the start rather than promising early volume.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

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
      { type: "application/ld+json", children: JSON.stringify(FAQ_SCHEMA) },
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

        <ServiceProse paragraphs={INTRO} />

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

        {/* 2b — WHY SECTOR-SPECIFIC */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Our approach"
            title="Why Sector-Specific Campaigns Outperform Generic Outreach"
            sub="Four things we do differently once a campaign is built around one industry."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {WHY_SECTOR.map((c) => (
              <Rise key={c.title}>
                <GlassCard className="flex h-full flex-col gap-3 p-7">
                  <h3 className="text-[1.1rem]">{c.title}</h3>
                  <p className="text-sm text-text-body">{c.body}</p>
                </GlassCard>
              </Rise>
            ))}
          </div>
        </Section>

        <ServiceFaqs title="Frequently Asked Questions" items={FAQS} />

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
