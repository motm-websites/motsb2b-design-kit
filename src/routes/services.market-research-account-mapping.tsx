import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { RelatedLinks } from "@/components/layout/related-links";
import { TrustStrip } from "@/components/layout/trust-strip";
import {
  ServiceCardGrid,
  ServiceCaseStudies,
  ServiceComparisonTable,
  ServiceFaqs,
  ServiceFinalCta,
  ServiceHero,
  ServiceProse,
  ServiceStatsStrip,
} from "@/components/service/sections";

const TITLE = "Market Research & Account Mapping Services in India | MOTSB2B";
const DESCRIPTION =
  "Data-driven B2B market research and account mapping in India to identify high-value accounts, decision-makers, and growth opportunities.";
const PATH = "https://glass-foundation.lovable.app/services/market-research-account-mapping";

const INTRO = [
  "Market research and account mapping answer the two questions that decide whether a B2B sales effort succeeds: which companies are genuinely worth pursuing, and who inside them influences the decision. Without that clarity, even a well-run outreach programme spends most of its energy on accounts that were never going to buy.",
  "We do that groundwork for you. Our team studies your market, sizes the opportunity, builds a prioritized account list, and maps the roles and reporting lines inside each target organisation — delivered in a format your sales team can act on immediately rather than a report that sits unread.",
];

const CLOSING = [
  "Good research compounds. Every campaign that follows is sharper because the targeting, messaging, and sequencing are grounded in evidence about real buyers rather than assumptions about them.",
  "That is why we treat market intelligence as the foundation of pipeline rather than a side project — it is what allows your team to focus limited selling time on the accounts most likely to convert.",
];

const STATS = [
  {
    metric: "85%",
    label: "Higher Targeting Accuracy",
    body: "Focus resources on accounts that match your ideal customer profile.",
  },
  {
    metric: "40+ hrs",
    label: "Research Saved Per Campaign",
    body: "Free your team from manual list-building and data hunting.",
  },
  {
    metric: "2x",
    label: "Better Conversion Potential",
    body: "Reach the right accounts and decision-makers from day one.",
  },
  {
    metric: "250+",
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
  {
    title: "Data-Driven Approach",
    body: "Decisions grounded in research, not assumptions. Every recommendation we make is traceable to a source, a signal, or an observed pattern in your market.",
  },
  {
    title: "Verified Intelligence",
    body: "Manually validated account and contact data you can trust. Records are checked by researchers rather than pulled straight from a database, so your team is not working from stale information.",
  },
  {
    title: "Sales-Ready Output",
    body: "Research delivered in a format your team can act on immediately — prioritized accounts, named decision-makers, and the context needed to open a relevant conversation.",
  },
  {
    title: "Deep B2B Focus",
    body: "Built for complex, multi-stakeholder B2B buying, where procurement, technical evaluators, and senior leadership all shape the outcome. We map that full picture, not just a single contact.",
  },
  {
    title: "Transparent Reporting",
    body: "Clear documentation of methodology and findings, so you can see how conclusions were reached and reuse the research long after the project ends.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "What do we actually receive at the end of a project?",
    a: "You receive a prioritized target account list, mapped decision-makers with verified contact details, competitor and market context, and the messaging angles that research suggests will resonate.",
  },
  {
    q: "Where does your data come from?",
    a: "We combine trusted B2B data sources with manual research across company websites, filings, industry directories, and professional networks, then validate every contact before delivery.",
  },
  {
    q: "How long does a research and mapping project take?",
    a: "Most projects run between two and four weeks depending on the number of accounts and the depth of mapping required inside each organisation.",
  },
  {
    q: "Can this feed directly into an outreach campaign?",
    a: "Yes. The output is built to plug straight into lead generation, appointment setting, or ABM campaigns, whether we run them or your own team does.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Market Research & Account Mapping Services",
  serviceType: "Market Research and Account Mapping",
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

export const Route = createFileRoute("/services/market-research-account-mapping")({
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

        <ServiceProse paragraphs={INTRO} />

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

        <ServiceProse title="Why It Matters" paragraphs={CLOSING} />

        <RelatedLinks current="/services/market-research-account-mapping" />

        <ServiceFinalCta
          heading="Book a Growth Consultation"
          ctaLabel="Book a Growth Consultation"
        />
      </main>
      <Footer />
    </div>
  );
}
