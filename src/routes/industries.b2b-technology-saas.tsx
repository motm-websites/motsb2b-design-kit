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
  "B2B Lead Generation for B2B Technology and SaaS Companies | MOTSB2B";
const DESCRIPTION =
  "Generate qualified B2B leads for technology and SaaS companies in India. Reach the right buyers, book demos, and build a predictable sales pipeline.";
const PATH = "https://glass-foundation.lovable.app/industries/b2b-technology-saas";

const COMPARISON = [
  {
    left: "Volume of leads with poor fit",
    right: "Qualified, ICP-matched accounts ready for a conversation.",
  },
  {
    left: "Generic messaging that ignores the product",
    right: "Outreach tailored to your category and buyer personas.",
  },
  {
    left: "Contacts handed off with no qualification",
    right: "Sales-ready demos booked with real decision-makers.",
  },
  {
    left: "No feedback loop with sales",
    right: "Continuous alignment and optimization with your team.",
  },
  {
    left: "Slow, unclear reporting",
    right: "Transparent reporting on pipeline and demo outcomes.",
  },
];

const HOW_WE_HELP = [
  {
    title: "B2B Lead Generation",
    body: "We identify high-fit accounts and generate qualified leads matched to your ideal customer profile.",
  },
  {
    title: "Appointment Setting",
    body: "We book qualified demos with decision-makers so your team focuses on closing.",
  },
  {
    title: "Account-Based Marketing",
    body: "We target and engage high-value accounts with personalized, multi-touch campaigns.",
  },
  {
    title: "Sales Outsourcing",
    body: "We extend your SDR capacity with trained professionals who prospect, qualify, and follow up.",
  },
];

const OUTCOMES = [
  {
    title: "Book More Qualified Demos",
    body: "Reach and engage the buyers most likely to convert.",
  },
  {
    title: "Shorten Sales Cycles",
    body: "Qualified, well-briefed demos help your team close faster.",
  },
  {
    title: "Scale Predictably",
    body: "Build a repeatable pipeline engine that grows with you.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Which SaaS buyer profiles do you target?",
    a: "Functional heads who own the problem, IT and security stakeholders who approve the tooling, and finance or procurement contacts who sign off — mapped per account before outreach begins.",
  },
  {
    q: "Can you generate demand for enterprise as well as mid-market?",
    a: "Yes. Enterprise motions need multi-threaded ABM-style engagement, while mid-market moves faster on a single champion, so we set cadence and messaging to match the deal size.",
  },
  {
    q: "Do you book demos or discovery calls?",
    a: "Both, depending on your funnel. We agree the qualification criteria up front so every booked call matches the stage your team wants to enter the conversation at.",
  },
  {
    q: "How do you handle crowded categories?",
    a: "We anchor messaging on a specific, provable point of differentiation and target segments where that difference genuinely matters, rather than competing on feature lists.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "B2B Lead Generation for B2B Technology and SaaS Companies",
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

export const Route = createFileRoute("/industries/b2b-technology-saas")({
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
  component: B2bTechnologySaasPage,
});

function B2bTechnologySaasPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <IndustryHero
          eyebrow="B2B Technology & SaaS"
          h1="B2B Growth Solutions for Technology and SaaS Companies"
          h1Accent="Technology and SaaS"
          h2="Fill Your Pipeline With Qualified Demos and High-Fit Accounts"
          body="We help B2B technology and SaaS companies reach the right buyers, book qualified demos, and build a predictable pipeline—combining targeted outreach, ABM, and appointment setting built for fast-moving software sales."
          ctaLabel="Book More Qualified Demos"
          image={{
            src: "/hero-technology-saas.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: b2b technology saas hero — upload",
            alt: "Presenting a software demo to a buying team — B2B Technology & SaaS — MOTSB2B",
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
          title="How We Help Technology and SaaS Companies Grow"
          items={HOW_WE_HELP}
          numbered
          columns={2}
        />

        <IndustryCardGrid
          title="Growth Outcomes We Help Technology and SaaS Companies Achieve"
          items={OUTCOMES}
          numbered
        />

        <IndustryCaseStudies
          title="Proven B2B Technology and SaaS Lead Generation Results"
          imageAlt="Reviewing SaaS pipeline campaign results with a client team — B2B Technology & SaaS — MOTSB2B"
        />

        <IndustryDepth current="/industries/b2b-technology-saas" />

        <IndustryFaqs title="Frequently Asked Questions" items={FAQS} />

        <RelatedLinks current="/industries/b2b-technology-saas" />

        <IndustryFinalCta
          heading="Discuss Your Growth Opportunities With Our Experts"
          ctaLabel="Discuss Your Growth Opportunities With Our Experts"
        />
      </main>
      <Footer />
    </div>
  );
}
