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

const TITLE = "Account-Based Marketing Services in India | MotSB2B";
const DESCRIPTION =
  "Grow your B2B pipeline with ABM services in India. Identify target accounts, engage decision-makers, and launch personalized campaigns that drive growth.";
const PATH = "https://glass-foundation.lovable.app/services/account-based-marketing";

const INTRO = [
  "Account-based marketing flips traditional demand generation on its head. Instead of casting a wide net and hoping the right companies respond, ABM starts with a defined list of high-value accounts and builds marketing and sales around winning those specific organisations.",
  "For B2B businesses with long sales cycles and multiple stakeholders, this focus is what makes growth efficient. We identify the accounts worth pursuing, map the people who influence the decision inside them, and run personalized campaigns that engage the whole buying committee rather than a single contact.",
];

const CLOSING = [
  "ABM works because it concentrates effort where revenue actually comes from. A smaller number of well-chosen accounts, engaged consistently and personally, will almost always outperform broad campaigns measured on volume alone.",
  "We build and run that programme end to end — account selection, messaging, multi-channel engagement, and reporting — so your marketing spend translates into pipeline from the companies you most want as customers.",
];

const STATS = [
  {
    metric: "90%",
    label: "Target Account Accuracy",
    body: "Reach the right companies and decision-makers with data-driven account targeting.",
  },
  {
    metric: "3x",
    label: "Higher Engagement Potential",
    body: "Personalized ABM campaigns create stronger engagement compared to broad marketing approaches.",
  },
  {
    metric: "76%",
    label: "Improved Marketing ROI",
    body: "B2B marketers report significant ROI gains from focused account-based strategies.",
  },
  {
    metric: "50–200",
    label: "High-Value Accounts Identified",
    body: "Build a targeted pipeline of companies that match your ideal customer profile.",
  },
];

const PARTNER = [
  {
    title: "Data-Driven Account Selection",
    body: "We use research and insights to identify high-value accounts aligned with your business goals, combining firmographics, market signals, and your own won-deal patterns. Choosing the right accounts is the single biggest driver of ABM success, so this stage is never rushed.",
  },
  {
    title: "Personalized Campaign Strategy",
    body: "Customized campaigns built around your ideal buyers, with messaging shaped for each role in the buying committee. Technical evaluators, procurement, and senior leadership all receive content that speaks to their specific concerns.",
  },
  {
    title: "B2B Sales Expertise",
    body: "We create ABM campaigns that align with complex B2B buying journeys, where several stakeholders assess a purchase over months rather than days. Sequencing and timing are planned around how your buyers genuinely make decisions.",
  },
  {
    title: "End-to-End ABM Execution",
    body: "Complete ABM execution from targeting to results — account selection, contact mapping, content, outreach, and follow-up are all handled by our team. You get a running programme, not a strategy deck.",
  },
  {
    title: "Transparent Reporting",
    body: "Measure campaign impact with actionable insights covering account engagement, meetings created, and pipeline influenced. Reporting is tied to commercial outcomes rather than surface-level activity metrics.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "How is ABM different from standard lead generation?",
    a: "Lead generation works from a broad audience down to interested individuals. ABM starts with a defined list of high-value companies and engages every relevant stakeholder inside them, so the whole buying committee is being influenced at once.",
  },
  {
    q: "How many accounts should we target?",
    a: "It depends on deal size and sales capacity. Programmes typically run from a focused list of twenty to fifty strategic accounts up to several hundred for a broader, lighter-touch approach.",
  },
  {
    q: "How long does an ABM programme take to show results?",
    a: "Early engagement signals usually appear within the first couple of months, while pipeline and closed revenue follow your normal sales cycle. ABM is designed for sustained impact rather than instant volume.",
  },
  {
    q: "Do you work alongside our existing sales team?",
    a: "Yes. ABM is most effective when marketing and sales operate from the same account list, so we align messaging, share engagement data, and hand over opportunities in the way your team prefers.",
  },
];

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
    url: "https://glass-foundation.lovable.app/",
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

        <ServiceProse paragraphs={INTRO} />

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

        <ServiceProse title="Why It Matters" paragraphs={CLOSING} />

        <RelatedLinks current="/services/account-based-marketing" />

        <ServiceFinalCta
          heading="Book a Growth Consultation"
          ctaLabel="Book a Growth Consultation"
        />
      </main>
      <Footer />
    </div>
  );
}
