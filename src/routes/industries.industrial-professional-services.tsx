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
  "B2B Lead Generation for Industrial and Professional Services Companies | MOTSB2B";
const DESCRIPTION =
  "Generate qualified B2B leads for industrial and professional services firms in India. Reach decision-makers, build authority, and grow a predictable pipeline.";
const PATH = "https://glass-foundation.lovable.app/industries/industrial-professional-services";

const CHALLENGES = [
  {
    title: "Difficulty Reaching the Right Decision-Makers",
    body: "Services firms often struggle to consistently connect with the senior stakeholders who commission and approve work, missing valuable opportunities to build relationships early.",
  },
  {
    title: "Selling Intangible Expertise",
    body: "Unlike products, services are harder to demonstrate upfront. Firms need to communicate credibility, results, and expertise clearly to win consideration and trust.",
  },
  {
    title: "Over-Reliance on Referrals",
    body: "Many services businesses depend heavily on word-of-mouth, which limits growth and creates an unpredictable pipeline that's hard to scale.",
  },
  {
    title: "Long, Relationship-Driven Sales Cycles",
    body: "Professional services purchases involve trust-building over time and multiple conversations, requiring consistent, strategic engagement to convert.",
  },
  {
    title: "Weak Digital Presence and Authority",
    body: "Without strong content and visibility, firms fail to build the authority that helps buyers find, trust, and shortlist them.",
  },
];

const HOW_WE_HELP = [
  {
    title: "B2B Lead Generation",
    body: "We identify and engage the right decision-makers through targeted research and personalized outreach that opens conversations with high-fit accounts.",
  },
  {
    title: "Account-Based Marketing",
    body: "We help you pursue high-value clients with tailored campaigns that build relationships with key stakeholders over time.",
  },
  {
    title: "Market Research & Account Mapping",
    body: "We map your target market, ideal clients, and decision-makers so your team focuses on the opportunities most worth pursuing.",
  },
  {
    title: "Sales Pipeline Development",
    body: "We deliver qualified opportunities and a structured process to move relationship-driven sales toward signed engagements.",
  },
  {
    title: "Digital Visibility & Authority Building",
    body: "We strengthen your content and search presence so buyers researching solutions discover and trust your expertise.",
  },
];

const OUTCOMES = [
  {
    title: "Reach Senior Decision-Makers",
    body: "Connect with the leaders who commission and approve professional services engagements.",
  },
  {
    title: "Build a Predictable Pipeline",
    body: "Reduce reliance on referrals with a consistent flow of qualified opportunities.",
  },
  {
    title: "Strengthen Your Authority",
    body: "Position your firm as a credible expert buyers trust and shortlist.",
  },
  {
    title: "Improve Marketing ROI",
    body: "Focus effort and spend on the accounts and segments most likely to convert.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "What kinds of industrial services do you generate leads for?",
    a: "Engineering consultancy, testing and inspection, calibration, industrial maintenance, safety and compliance, automation integration, and similar technical service businesses.",
  },
  {
    q: "How do you find companies with an active requirement?",
    a: "We combine ICP research with signals such as expansion announcements, new plant approvals, compliance deadlines, and hiring patterns to prioritise accounts most likely to have live needs.",
  },
  {
    q: "Do you handle annual contract and retainer opportunities?",
    a: "Yes. Recurring contracts such as AMC and audit cycles have predictable renewal windows, and we time outreach against those windows rather than contacting accounts at random.",
  },
  {
    q: "How is a lead qualified for a services business?",
    a: "We confirm the requirement, site or scope, approximate budget range, decision-maker involvement, and timeline before your team is asked to invest time in a meeting.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "B2B Lead Generation for Industrial and Professional Services Companies",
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

export const Route = createFileRoute("/industries/industrial-professional-services")({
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
  component: IndustrialProfessionalServicesPage,
});

function IndustrialProfessionalServicesPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <IndustryHero
          eyebrow="Industrial & Professional Services"
          h1="B2B Lead Generation Agency for Industrial and Professional Services Companies"
          h1Accent="Industrial and Professional Services"
          h2="Build Authority and a Predictable Pipeline for Your Services Business"
          body="Industrial and professional services firms win business on trust, expertise, and relationships—but reaching the right decision-makers consistently is a challenge. We help services companies generate qualified leads, build authority in their space, and create a predictable pipeline through targeted outreach, account-based marketing, and digital visibility."
          ctaLabel="Get More Services Opportunities"
          image={{
            src: "/hero-professional-services.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: industrial professional services hero — upload",
            alt: "Advising a client team on an industrial services engagement — Industrial & Professional Services — MOTSB2B",
          }}
        />

        <TrustStrip />

        <IndustryCardGrid
          title="Common Sales and Lead Generation Challenges for Industrial and Professional Services Companies"
          items={CHALLENGES}
          numbered
        />

        <IndustryCardGrid
          title="How We Help Industrial and Professional Services Companies Generate More Leads"
          items={HOW_WE_HELP}
          numbered
        />

        <IndustryCardGrid
          title="How We Help Industrial and Professional Services Companies Grow"
          items={OUTCOMES}
          numbered
          columns={2}
        />

        <IndustryCaseStudies
          title="Proven B2B Industrial and Professional Services Lead Generation Results"
          imageAlt="Reviewing professional services campaign results with a client team — Industrial & Professional Services — MOTSB2B"
        />

        <IndustryDepth current="/industries/industrial-professional-services" />

        <IndustryFaqs title="Frequently Asked Questions" items={FAQS} />

        <RelatedLinks current="/industries/industrial-professional-services" />

        <IndustryFinalCta
          heading="Discuss Your Growth Opportunities With Our Experts"
          ctaLabel="Discuss Your Growth Opportunities With Our Experts"
        />
      </main>
      <Footer />
    </div>
  );
}
