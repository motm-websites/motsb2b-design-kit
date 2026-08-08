import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { TrustStrip } from "@/components/layout/trust-strip";
import {
  ServiceCardGrid,
  ServiceCaseStudies,
  ServiceComparisonTable,
  ServiceFaqs,
  ServiceFinalCta,
  ServiceHero,
  ServiceStatsStrip,
} from "@/components/service/sections";

const TITLE = "Market Research & Account Mapping Services in India | MOTSB2B";
const DESCRIPTION =
  "Data-driven B2B market research and account mapping in India to identify high-value accounts, decision-makers, and growth opportunities.";
const PATH = "/services/market-research-account-mapping";

const STATS = [
  {
    metric: "x%",
    label: "Higher Targeting Accuracy",
    body: "Focus resources on accounts that match your ideal customer profile.",
  },
  {
    metric: "x hrs",
    label: "Research Saved Per Campaign",
    body: "Free your team from manual list-building and data hunting.",
  },
  {
    metric: "x%",
    label: "Better Conversion Potential",
    body: "Reach the right accounts and decision-makers from day one.",
  },
  {
    metric: "Numbers",
    label: "High-Value Accounts Mapped",
    body: "Build a prioritized pipeline of accounts worth pursuing.",
  },
];

const COVERAGE = [
  {
    left: "Market Analysis",
    right: "Industry size, trends, and demand signals relevant to your offering.",
  },
  {
    left: "Account Identification",
    right: "A prioritized list of target companies that fit your ICP.",
  },
  {
    left: "Account Mapping",
    right: "Org structure and key decision-makers within each target account.",
  },
  {
    left: "Competitor Insights",
    right: "Where you win, where you're challenged, and how to position.",
  },
  {
    left: "Buyer Intelligence",
    right: "Pain points, triggers, and messaging angles for outreach.",
  },
];

const PARTNER = [
  { title: "Data-Driven Approach", body: "Decisions grounded in research, not assumptions." },
  {
    title: "Verified Intelligence",
    body: "Manually validated account and contact data you can trust.",
  },
  {
    title: "Sales-Ready Output",
    body: "Research delivered in a format your team can act on immediately.",
  },
  { title: "Deep B2B Focus", body: "Built for complex, multi-stakeholder B2B buying." },
  {
    title: "Transparent Reporting",
    body: "Clear documentation of methodology and findings.",
  },
];

/** [REPLACE — FAQ items]. JSON-LD below is wired to whatever items exist here. */
const FAQS: { q: string; a: string }[] = [];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Market Research & Account Mapping Services",
  serviceType: "Market Research and Account Mapping",
  description: DESCRIPTION,
  areaServed: "IN",
  url: PATH,
  provider: { "@type": "Organization", name: "MOTSB2B", url: "/" },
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

export const Route = createFileRoute("/services/market-research-account-mapping")({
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
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(SERVICE_SCHEMA) },
      ...(FAQS.length
        ? [{ type: "application/ld+json", children: JSON.stringify(FAQ_SCHEMA) }]
        : []),
    ],
  }),
  component: MarketResearchPage,
});

function MarketResearchPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <ServiceHero
          eyebrow="Market Research · India"
          h1="Top Market Research & Account Mapping Services in India"
          h1Accent="Market Research & Account Mapping"
          h2="Target the Right Accounts With Data, Not Guesswork"
          body="Growth starts with knowing exactly who to target. We research your market, map high-value accounts, and identify the decision-makers who matter—so your sales and marketing efforts focus only on the opportunities most likely to convert."
          ctaLabel="Map My Market"
          image={{
            src: "/hero-market-research.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: market research graph — upload",
            alt: "Analysing target account data on a market research graph — Market Research & Account Mapping — MOTSB2B",
          }}
        />

        <TrustStrip />

        <ServiceStatsStrip
          title="Research-Led Targeting That Drives B2B Growth"
          items={STATS}
        />

        <ServiceComparisonTable
          title="What Our Market Research & Account Mapping Covers"
          leftHeader="Research Area"
          rightHeader="What We Deliver"
          data={COVERAGE}
        />

        <ServiceCardGrid title="Why Partner With Us?" items={PARTNER} />

        <ServiceCaseStudies
          title="Proven Market Research Results"
          imageAlt="Reviewing account mapping research findings with a client team — Market Research & Account Mapping — MOTSB2B"
        />

        <ServiceFaqs title="Frequently Asked Questions" items={FAQS} />

        <ServiceFinalCta
          heading="Book a Growth Consultation"
          ctaLabel="Book a Growth Consultation"
        />
      </main>
      <Footer />
    </div>
  );
}
