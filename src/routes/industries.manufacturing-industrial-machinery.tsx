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
} from "@/components/industry/sections";

const TITLE =
  "B2B Lead Generation Services for Manufacturing and Industrial Machinery Companies | Motsb2b";
const DESCRIPTION =
  "Generate qualified B2B leads for manufacturing and industrial machinery companies by connecting with key decision-makers, identifying high-value prospects, and building a stronger sales pipeline to drive business growth";
const PATH = "https://glass-foundation.lovable.app/industries/manufacturing-industrial-machinery";

const CHALLENGES = [
  {
    title: "Difficulty Reaching Key Decision-Makers in Target Markets",
    body: "Many manufacturing and industrial machinery companies have strong products and capabilities but struggle to connect with the right decision-makers across industries and target markets. Without a targeted digital strategy and effective outreach, businesses miss valuable opportunities to engage potential buyers and grow their sales pipeline.",
  },
  {
    title: "Long and Complex B2B Sales Processes",
    body: "manufacturing and industrial machinery purchases often involve multiple stakeholders, including procurement teams, engineers, technical evaluators, and senior decision-makers. Navigating these complex buying journeys requires consistent engagement, targeted communication, and strategic lead nurturing to convert prospects into opportunities.",
  },
  {
    title: "Struggling to Build a Predictable B2B Lead Pipeline",
    body: "Relying only on referrals, distributors, and traditional sales methods can restrict growth. Manufacturing and Industrial Machinery companies need a reliable lead generation system to identify ideal prospects, create demand, and build a consistent pipeline of sales opportunities",
  },
  {
    title: "Limited Market Targeting and Account Visibility",
    body: "Targeting the wrong companies can waste valuable sales resources and reduce growth opportunities. Manufacturing and Industrial Machinery businesses need accurate market intelligence, account mapping, and buyer insights to identify high-potential accounts and focus sales efforts on the opportunities most likely to convert.",
  },
  {
    title: "Lack of Digital Sales Enablement",
    body: "Many manufacturers and industrial machinery struggle to turn digital interest into qualified sales conversations due to outdated websites, limited content, and ineffective lead nurturing. A strong digital strategy helps capture demand, engage prospects, and convert online interactions into valuable business opportunities.",
  },
];

const HOW_WE_HELP = [
  {
    title: "B2B Lead Generation",
    body: "We identify and engage potential customers through targeted prospect research, data-driven campaigns, and personalized outreach strategies. Our approach helps manufacturing and industrial machinery companies build a consistent sales pipeline with qualified opportunities and high-value prospects.",
  },
  {
    title: "Account-Based Marketing (ABM)",
    body: "We help manufacturing and industrial machinery brands target high-value accounts through personalized campaigns that engage key decision-makers, strengthen relationships, and accelerate enterprise sales opportunities.",
  },
  {
    title: "Market Research & Account Mapping",
    body: "Our team analyzes industries, markets, competitors, and buying organizations to identify high-potential accounts, uncover growth opportunities, and help manufacturing and industrial machinery businesses focus on the prospects most likely to convert.",
  },
  {
    title: "Sales Pipeline Development",
    body: "We support your sales team by delivering qualified opportunities, improving prospect engagement, and creating a structured process to convert leads into customers and drive sustainable revenue growth.",
  },
  {
    title: "Digital Visibility & Authority Building",
    body: "We strengthen your online presence through strategic content, improved search visibility, and targeted digital campaigns that position your manufacturing brand as a trusted industry partner and attract valuable business opportunities.",
  },
];

const OUTCOMES = [
  {
    title: "Identify the Right Markets",
    body: "Discover new industries, regions, and high-potential accounts to identify growth opportunities and expand your manufacturing and industrial machinery business into new markets.",
  },
  {
    title: "Reach Decision Makers",
    body: "Connect with procurement heads, business leaders, technical teams, and key stakeholders to build stronger relationships and engage the decision-makers who influence purchasing decisions.",
  },
  {
    title: "Build Stronger Pipelines",
    body: "Create a predictable flow of qualified sales opportunities with data-driven strategies that reduce reliance on traditional sales methods and help build a consistent growth pipeline.",
  },
  {
    title: "Improve Marketing ROI",
    body: "Use data, analytics, and performance insights to optimize campaigns, improve decision-making, and achieve better business outcomes through smarter growth strategies.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Which roles do you reach inside manufacturing companies?",
    a: "Plant heads, production and maintenance managers, purchase and procurement leads, and technical directors — the combination that typically decides on capital equipment and industrial machinery.",
  },
  {
    q: "Do you understand technical machinery specifications?",
    a: "We work with your engineering team to translate specifications into buyer-relevant outcomes such as uptime, throughput, and cost per unit, so outreach is accurate without being unreadable.",
  },
  {
    q: "Can you generate demand for both new machines and spares or AMC?",
    a: "Yes. Capital equipment and aftermarket demand need different messaging and cycles, so we run them as distinct tracks with their own targeting and qualification criteria.",
  },
  {
    q: "Which manufacturing clusters do you cover?",
    a: "We run campaigns across Pune, Chennai, Ahmedabad, the NCR belt, Coimbatore, and other major industrial clusters, and can prioritise regions where your service network is strongest.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "B2B Lead Generation for Manufacturing and Industrial Machinery Companies",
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

export const Route = createFileRoute("/industries/manufacturing-industrial-machinery")({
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
  component: ManufacturingPage,
});

function ManufacturingPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <IndustryHero
          eyebrow="Manufacturing & Industrial Machinery"
          h1="India's Leading B2B Lead Generation Agency for Manufacturing and Industrial Machinery Companies"
          h1Accent="Manufacturing and Industrial Machinery"
          h2="Transform Your Manufacturing and Industrial Machinery Business With Data-Driven Marketing and Sales Growth Strategies"
          body="Manufacturing and Industrial Machinery Companies face complex B2B buying processes with multiple decision-makers and longer sales cycles. We help manufacturers and engineers generate qualified leads, reach the right accounts, and build a predictable sales pipeline through targeted B2B lead generation, account-based marketing, and data-driven strategies."
          ctaLabel="Get More B2B Manufacturing and Industrial Machinery Opportunities"
          image={{
            src: "/hero-manufacturing.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: manufacturing hero — upload",
            alt: "Reviewing production line sales pipeline data — Manufacturing & Industrial Machinery — MOTSB2B",
          }}
        />

        <TrustStrip />

        <IndustryCardGrid
          title="Common Sales and Lead Generation Challenges for Manufacturing and Industrial Machinery Companies"
          items={CHALLENGES}
          numbered
        />

        <IndustryCardGrid
          title="How We Help Manufacturing and Industrial Machinery Companies Generate More Leads"
          items={HOW_WE_HELP}
          numbered
        />

        <IndustryCardGrid
          title="How We Help Manufacturing and Industrial Machinery Companies Grow With B2B Lead Generation"
          items={OUTCOMES}
          numbered
          columns={2}
        />

        <IndustryCaseStudies
          title="Proven B2B Manufacturing and Industrial Machinery Lead Generation Results"
          imageAlt="Reviewing manufacturing campaign results with a client team — Manufacturing & Industrial Machinery — MOTSB2B"
        />

        <IndustryDepth current="/industries/manufacturing-industrial-machinery" />

        <IndustryFaqs title="Frequently Asked Questions" items={FAQS} />

        <RelatedLinks current="/industries/manufacturing-industrial-machinery" />

        <IndustryFinalCta
          heading="Discuss Your Growth Opportunities With Our Experts"
          ctaLabel="Discuss Your Growth Opportunities With Our Experts"
        />
      </main>
      <Footer />
    </div>
  );
}
