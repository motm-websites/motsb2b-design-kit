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
  IndustryTable,
} from "@/components/industry/sections";

const TITLE =
  "B2B Lead Generation for Pumps, Valves and Compressors Companies | MOTSB2B";
const DESCRIPTION =
  "Drive qualified B2B leads for pumps, valves, and compressor manufacturers in India with targeted outreach, ABM, and account mapping that reaches real buyers.";
const PATH = "https://glass-foundation.lovable.app/industries/pumps-valves-compressors";

const COMPARISON = [
  {
    left: "Generic lead lists with no industry fit",
    right: "Verified prospects matched to your product and market.",
  },
  {
    left: "One-size-fits-all messaging",
    right: "Outreach tailored to OEMs, EPCs, and industrial buyers.",
  },
  {
    left: "Focus on volume over quality",
    right: "Focus on qualified, sales-ready opportunities.",
  },
  {
    left: "Little understanding of technical buyers",
    right: "Messaging built for procurement and engineering audiences.",
  },
  {
    left: "Vague or delayed reporting",
    right: "Clear, consistent reporting on pipeline and results.",
  },
];

const HOW_WE_HELP = [
  {
    title: "B2B Lead Generation",
    body: "We build verified prospect lists and run targeted campaigns that generate qualified industrial opportunities.",
  },
  {
    title: "Account-Based Marketing",
    body: "We target high-value OEM and EPC accounts with personalized campaigns that engage key decision-makers.",
  },
  {
    title: "Market Research & Account Mapping",
    body: "We identify the industries, projects, and buying organizations that represent your best growth opportunities.",
  },
  {
    title: "Sales Outsourcing",
    body: "We extend your sales team with professionals who handle prospecting, qualification, and follow-up.",
  },
];

const OUTCOMES = [
  {
    title: "Reach Industrial Buyers",
    body: "Connect with procurement, projects, and engineering teams across target sectors.",
  },
  {
    title: "Build a Steady Pipeline",
    body: "Create predictable demand beyond distributors and referrals.",
  },
  {
    title: "Improve Sales Efficiency",
    body: "Focus your team's time on qualified, high-fit opportunities.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Which industries do you target for flow-control products?",
    a: "Chemicals and petrochemicals, water and wastewater, pharmaceuticals, food processing, power, and general process plants where pumps, valves, and compressors are core to operations.",
  },
  {
    q: "Do you reach both project and aftermarket buyers?",
    a: "Yes. We run separate tracks for new project specification, where consultants and EPCs matter, and for replacement, spares, and service demand, where plant maintenance teams decide.",
  },
  {
    q: "How do you handle consultant and EPC specification?",
    a: "We identify the consultants and EPC engineering teams who write specifications for your target projects and engage them early, so your products are considered before the tender is issued.",
  },
  {
    q: "What information do you need to start?",
    a: "Your product range and duty parameters, target industries and regions, typical order values, and examples of installations you would like to replicate.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "B2B Lead Generation for Pumps, Valves and Compressors Companies",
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

export const Route = createFileRoute("/industries/pumps-valves-compressors")({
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
  component: PumpsValvesCompressorsPage,
});

function PumpsValvesCompressorsPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <IndustryHero
          eyebrow="Pumps, Valves & Compressors"
          h1="B2B Growth Solutions for Pumps, Valves and Compressors Companies"
          h1Accent="Pumps, Valves and Compressors"
          h2="Reach the Right Industrial Buyers and Build a Predictable Pipeline"
          body="We help pumps, valves, and compressor manufacturers connect with the industrial buyers, EPC contractors, and OEMs who drive demand—turning targeted outreach into a steady flow of qualified sales opportunities."
          ctaLabel="Find New Business Opportunities"
          image={{
            src: "/hero-pumps-valves.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: pumps valves compressors hero — upload",
            alt: "Inspecting industrial pumps and valves at a plant — Pumps, Valves & Compressors — MOTSB2B",
          }}
        />

        <TrustStrip />

        <IndustryTable
          title="Traditional Agency vs The MOTSB2B Approach"
          leftHeader="Traditional Agency"
          rightHeader="The MOTSB2B Approach"
          data={COMPARISON}
        />

        <IndustryCardGrid
          title="How We Help Pumps, Valves and Compressors Companies Grow"
          items={HOW_WE_HELP}
          numbered
          columns={2}
        />

        <IndustryCardGrid
          title="Growth Outcomes We Help Pumps, Valves and Compressors Companies Achieve"
          items={OUTCOMES}
          numbered
        />

        <IndustryCaseStudies
          title="Proven B2B Pumps, Valves and Compressors Lead Generation Results"
          imageAlt="Reviewing industrial equipment campaign results with a client team — Pumps, Valves & Compressors — MOTSB2B"
        />

        <IndustryDepth current="/industries/pumps-valves-compressors" />

        <IndustryFaqs title="Frequently Asked Questions" items={FAQS} />

        <RelatedLinks current="/industries/pumps-valves-compressors" />

        <IndustryFinalCta
          heading="Discuss Your Growth Opportunities With Our Experts"
          ctaLabel="Discuss Your Growth Opportunities With Our Experts"
        />
      </main>
      <Footer />
    </div>
  );
}
