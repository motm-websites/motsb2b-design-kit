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

const TITLE = "B2B Lead Generation for Packaging Equipment Companies | MOTSB2B";
const DESCRIPTION =
  "Generate qualified B2B leads for packaging equipment manufacturers in India. Reach FMCG, pharma, and industrial buyers to grow a predictable pipeline.";
const PATH = "https://glass-foundation.lovable.app/industries/packaging-equipment";

const ROLES = [
  {
    left: "Production / Plant Head",
    right: "Throughput, uptime, and integration with existing lines.",
  },
  {
    left: "Procurement / Purchase Manager",
    right: "Cost, ROI, vendor reliability, and after-sales support.",
  },
  {
    left: "Quality / Compliance Manager",
    right: "Hygiene standards, certifications, and regulatory conformance.",
  },
  {
    left: "Maintenance / Engineering Lead",
    right: "Serviceability, spare parts, and machine reliability.",
  },
  {
    left: "Business Owner / Director",
    right: "Total cost of ownership and long-term partnership value.",
  },
];

const HOW_WE_HELP = [
  {
    title: "B2B Lead Generation",
    body: "We build verified prospect lists and run targeted campaigns across your target industries.",
  },
  {
    title: "Account-Based Marketing",
    body: "We engage high-value accounts in FMCG, pharma, and manufacturing with personalized campaigns.",
  },
  {
    title: "Market Research & Account Mapping",
    body: "We identify the sectors, plants, and buyers that represent your best opportunities.",
  },
  {
    title: "Appointment Setting",
    body: "We book qualified meetings with the decision-makers who influence equipment purchases.",
  },
];

const OUTCOMES = [
  {
    title: "Reach the Right Industries",
    body: "Engage buyers across FMCG, pharma, food, and industrial segments.",
  },
  {
    title: "Build a Predictable Pipeline",
    body: "Create consistent demand beyond trade shows and referrals.",
  },
  {
    title: "Reach Decision-Makers",
    body: "Connect with production, procurement, and quality stakeholders.",
  },
  {
    title: "Improve Marketing ROI",
    body: "Focus effort on the accounts most likely to convert.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Which buyers do you reach in packaging?",
    a: "Plant and packaging line managers, production heads, procurement leads, and technical directors at FMCG, pharmaceutical, food and beverage, and contract packing companies.",
  },
  {
    q: "Do you support line upgrades as well as new installations?",
    a: "Yes. Upgrade and retrofit demand is triggered by capacity, compliance, or SKU changes, and we target those signals separately from greenfield line purchases.",
  },
  {
    q: "How do you qualify a packaging equipment enquiry?",
    a: "We confirm product type, required speed and format, existing line setup, budget indication, and installation timeline before the meeting is handed to your team.",
  },
  {
    q: "Can you cover consumables and service contracts too?",
    a: "We can run a parallel track for consumables, spares, and service agreements, which often produces faster revenue while capital purchases progress.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "B2B Lead Generation for Packaging Equipment Companies",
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

export const Route = createFileRoute("/industries/packaging-equipment")({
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
  component: PackagingEquipmentPage,
});

function PackagingEquipmentPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <IndustryHero
          eyebrow="Packaging Equipment"
          h1="B2B Lead Generation Agency for Packaging Equipment Companies"
          h1Accent="Packaging Equipment"
          h2="Reach FMCG, Pharma and Industrial Buyers to Grow Your Pipeline"
          body="Packaging equipment manufacturers sell into diverse, demanding industries—FMCG, pharmaceuticals, food processing, and more—each with its own buyers and requirements. We help you reach these decision-makers, generate qualified leads, and build a predictable pipeline through targeted outreach and account-based strategies."
          ctaLabel="Get More Packaging Opportunities"
          image={{
            src: "/hero-packaging.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: packaging equipment hero — upload",
            alt: "Operating an automated packaging line in a plant — Packaging Equipment — MOTSB2B",
          }}
        />

        <TrustStrip />

        <IndustryTable
          title="Key Decision-Makers in Packaging Equipment Buying"
          leftHeader="Role"
          rightHeader="What They Care About"
          data={ROLES}
        />

        <IndustryCardGrid
          title="How We Help Packaging Equipment Companies Grow"
          items={HOW_WE_HELP}
          numbered
          columns={2}
        />

        <IndustryNarrative
          title="Messaging Built for Regulated, Standards-Driven Industries"
          body="Packaging buyers in pharma and food sectors evaluate suppliers on hygiene, certifications, and compliance. We build outreach that communicates your standards and reliability clearly, helping you get shortlisted by buyers who prioritize quality and conformance."
        />

        <IndustryCardGrid
          title="Growth Outcomes We Help Packaging Equipment Companies Achieve"
          items={OUTCOMES}
          numbered
          columns={2}
        />

        <IndustryCaseStudies
          title="Proven B2B Packaging Equipment Lead Generation Results"
          imageAlt="Reviewing packaging equipment campaign results with a client team — Packaging Equipment — MOTSB2B"
        />

        <IndustryDepth current="/industries/packaging-equipment" />

        <IndustryFaqs title="Frequently Asked Questions" items={FAQS} />

        <RelatedLinks current="/industries/packaging-equipment" />

        <IndustryFinalCta
          heading="Discuss Your Growth Opportunities With Our Experts"
          ctaLabel="Discuss Your Growth Opportunities With Our Experts"
        />
      </main>
      <Footer />
    </div>
  );
}
