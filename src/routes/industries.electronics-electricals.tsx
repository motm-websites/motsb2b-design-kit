import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { IndustryDepth } from "@/components/industry/depth";
import { RelatedLinks } from "@/components/layout/related-links";
import { TrustStrip } from "@/components/layout/trust-strip";
import {
  IndustryCardGrid,
  IndustryCaseStudies,
  IndustryFaqs,
  IndustryFinalCta,
  IndustryHero,
  IndustryNarrative,
  IndustryTable,
} from "@/components/industry/sections";

const TITLE =
  "B2B Lead Generation for Electronics and Electricals Companies | MOTSB2B";
const DESCRIPTION =
  "Generate qualified B2B leads for electronics and electricals companies in India. Reach OEMs, procurement teams, and technical buyers to grow your pipeline.";
const PATH = "https://glass-foundation.lovable.app/industries/electronics-electricals";

const ROLES = [
  {
    left: "Procurement / Purchase Head",
    right: "Cost, reliability of supply, vendor qualification, and lead times.",
  },
  {
    left: "Design / R&D Engineer",
    right: "Component specifications, compatibility, and technical performance.",
  },
  {
    left: "Quality / Compliance Manager",
    right: "Certifications, standards conformance, and consistency.",
  },
  {
    left: "Production / Operations Head",
    right: "Availability, delivery reliability, and scalability of supply.",
  },
  {
    left: "Business Owner / Director",
    right: "Total cost, partnership reliability, and long-term value.",
  },
];

const HOW_WE_HELP = [
  {
    title: "B2B Lead Generation",
    body: "We build verified prospect lists and run targeted campaigns that generate qualified opportunities.",
  },
  {
    title: "Account-Based Marketing",
    body: "We engage high-value OEM and enterprise accounts with personalized campaigns.",
  },
  {
    title: "Market Research & Account Mapping",
    body: "We identify the buyers, competitors, and segments that offer the best growth potential.",
  },
  {
    title: "Digital Visibility & Authority",
    body: "We strengthen your online presence so technical buyers find and trust your brand.",
  },
];

const OUTCOMES = [
  {
    title: "Reach the Right Buyers",
    body: "Engage OEMs, procurement teams, and technical decision-makers.",
  },
  {
    title: "Build a Predictable Pipeline",
    body: "Create consistent demand beyond existing channels.",
  },
  {
    title: "Accelerate Sales Cycles",
    body: "Move technical evaluations toward decisions faster.",
  },
  {
    title: "Improve Marketing ROI",
    body: "Focus spend on the accounts most likely to convert.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Which electronics and electrical buyers do you engage?",
    a: "Design and hardware engineers, sourcing managers, panel builders, EPC contractors, and distribution partners, depending on whether you sell components, systems, or equipment.",
  },
  {
    q: "Can you support both component and system sales?",
    a: "Yes. Component sales usually need design-in engagement with engineering teams, while system and equipment sales need procurement and project stakeholders — we target each accordingly.",
  },
  {
    q: "Do you work with distribution and channel development?",
    a: "We can identify and approach potential distributors, system integrators, and channel partners alongside direct end-user demand generation.",
  },
  {
    q: "How do you deal with price-sensitive buyers?",
    a: "We qualify on fit rather than price alone, surfacing requirements such as certification, reliability, lead time, and support so the conversation is not reduced to a rate comparison.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "B2B Lead Generation for Electronics and Electricals Companies",
  serviceType: "B2B Lead Generation",
  description: DESCRIPTION,
  areaServed: "IN",
  url: PATH,
  provider: { "@type": "Organization", name: "MOTSB2B", url: "https://glass-foundation.lovable.app/" },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const Route = createFileRoute("/industries/electronics-electricals")({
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
      { type: "application/ld+json", children: JSON.stringify(SERVICE_SCHEMA) },
      ...(FAQS.length
        ? [{ type: "application/ld+json", children: JSON.stringify(FAQ_SCHEMA) }]
        : []),
    ],
  }),
  component: ElectronicsElectricalsPage,
});

function ElectronicsElectricalsPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <IndustryHero
          eyebrow="Electronics & Electricals"
          h1="B2B Lead Generation Agency for Electronics and Electricals Companies"
          h1Accent="Electronics and Electricals"
          h2="Connect With OEMs and Technical Buyers to Accelerate Growth"
          body="Electronics and electricals companies sell into fast-moving, competitive supply chains where reaching the right OEM, procurement, and technical buyers is critical. We help you generate qualified leads, engage high-value accounts, and build a predictable sales pipeline through targeted outreach and data-driven strategies."
          ctaLabel="Get More Electronics Opportunities"
          image={{
            src: "/hero-electronics.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: electronics electricals hero — upload",
            alt: "Assembling electronic components on a production line — Electronics & Electricals — MOTSB2B",
          }}
        />

        <TrustStrip />

        <IndustryTable
          title="Key Decision-Makers in Electronics and Electricals Companies"
          leftHeader="Role"
          rightHeader="What They Care About"
          data={ROLES}
        />

        <IndustryCardGrid
          title="How We Help Electronics and Electricals Companies Grow"
          items={HOW_WE_HELP}
          numbered
          columns={2}
        />

        <IndustryNarrative
          title="Messaging Built for Standards-Conscious Buyers"
          body="Electronics and electricals buyers evaluate suppliers on certifications, compliance, and quality consistency. We build outreach that communicates your credentials clearly, helping you get shortlisted by buyers who prioritize reliability and standards."
        />

        <IndustryCardGrid
          title="Growth Outcomes We Help Electronics and Electricals Companies Achieve"
          items={OUTCOMES}
          numbered
          columns={2}
        />

        <IndustryCaseStudies
          title="Proven B2B Electronics and Electricals Lead Generation Results"
          imageAlt="Reviewing electronics sector campaign results with a client team — Electronics & Electricals — MOTSB2B"
        />

        <IndustryDepth current="/industries/electronics-electricals" />

        <IndustryFaqs title="Frequently Asked Questions" items={FAQS} />

        <RelatedLinks current="/industries/electronics-electricals" />

        <IndustryFinalCta
          heading="Discuss Your Growth Opportunities With Our Experts"
          ctaLabel="Discuss Your Growth Opportunities With Our Experts"
        />
      </main>
      <Footer />
    </div>
  );
}
