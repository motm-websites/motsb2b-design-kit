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

const TITLE = "Account-Based Marketing Services in India | MotSB2B";
const DESCRIPTION =
  "Grow your B2B pipeline with ABM services in India. Identify target accounts, engage decision-makers, and launch personalized campaigns that drive growth.";
const PATH = "/services/account-based-marketing";

const STATS = [
  {
    metric: "x%",
    label: "Target Account Accuracy",
    body: "Reach the right companies and decision-makers with data-driven account targeting.",
  },
  {
    metric: "x times",
    label: "Higher Engagement Potential",
    body: "Personalized ABM campaigns create stronger engagement compared to broad marketing approaches.",
  },
  {
    metric: "x%",
    label: "Improved Marketing ROI",
    body: "B2B marketers report significant ROI gains from focused account-based strategies.",
  },
  {
    metric: "Numbers",
    label: "High-Value Accounts Identified",
    body: "Build a targeted pipeline of companies that match your ideal customer profile.",
  },
];

const PARTNER = [
  {
    title: "Data-Driven Account Selection",
    body: "We use research and insights to identify high-value accounts aligned with your business goals.",
  },
  {
    title: "Personalized Campaign Strategy",
    body: "Customized campaigns built around your ideal buyers.",
  },
  {
    title: "B2B Sales Expertise",
    body: "We create ABM campaigns that align with complex B2B buying journeys.",
  },
  {
    title: "End-to-End ABM Execution",
    body: "Complete ABM execution from targeting to results.",
  },
  {
    title: "Transparent Reporting",
    body: "Measure campaign impact with actionable insights.",
  },
];

/** [REPLACE — FAQ items]. JSON-LD below is wired to whatever items exist here. */
const FAQS: { q: string; a: string }[] = [];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Account-Based Marketing Services",
  serviceType: "Account-Based Marketing",
  description: DESCRIPTION,
  areaServed: "IN",
  url: PATH,
  provider: {
    "@type": "Organization",
    name: "MOTSB2B",
    url: "/",
  },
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

export const Route = createFileRoute("/services/account-based-marketing")({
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
  component: AccountBasedMarketingPage,
});

function AccountBasedMarketingPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <ServiceHero
          eyebrow="Account-Based Marketing · India"
          h1="Top Account Based Marketing Services in India"
          h1Accent="Account Based Marketing"
          h2="Personalized ABM Strategies Built for B2B Growth."
          body="We help B2B businesses identify, engage, and convert high-value accounts through data-driven account-based marketing strategies."
          ctaLabel="Build Your Account Strategy"
          image={{
            src: "/hero-abm.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: account based marketing graph — upload",
            alt: "Tracking target account engagement on a marketing performance graph — Account-Based Marketing — MOTSB2B",
          }}
        />

        <TrustStrip />

        <ServiceStatsStrip
          title="Account-Based Marketing Results That Drive B2B Growth"
          items={STATS}
        />

        <ServiceComparisonTable
          title="ABM Coverage Across Every Stage of Your Growth"
          leftHeader="Growth Stage"
          rightHeader="What We Do"
          rows={5}
          leftRowLabel="growth stage"
          rightRowLabel="what we do"
        />

        <ServiceCardGrid title="Why Partner With Us?" items={PARTNER} />

        <ServiceCaseStudies
          title="Proven Account Based Marketing Results"
          imageAlt="Reviewing target account campaign results with a client team — Account-Based Marketing — MOTSB2B"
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
