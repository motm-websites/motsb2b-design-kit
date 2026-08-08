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
} from "@/components/industry/sections";

const TITLE =
  "B2B Lead Generation for Precision Manufacturing and Engineering Companies | MOTSB2B";
const DESCRIPTION =
  "Generate qualified B2B leads for precision manufacturing and engineering firms in India. Reach technical decision-makers and build a predictable sales pipeline.";
const PATH = "https://glass-foundation.lovable.app/industries/precision-manufacturing-engineering";

const HOW_WE_HELP = [
  {
    title: "Technical Lead Generation",
    body: "We identify and engage buyers who match your capability profile, using targeted research and personalized outreach built for technical audiences.",
  },
  {
    title: "Account-Based Marketing",
    body: "We pursue high-value accounts with tailored campaigns that speak to engineers, quality teams, and procurement decision-makers.",
  },
  {
    title: "Market Research & Account Mapping",
    body: "We map target industries, competitors, and buying organizations to focus your efforts on the accounts most likely to convert.",
  },
  {
    title: "Sales Pipeline Development",
    body: "We deliver qualified opportunities and a structured process to move technical evaluations toward closed business.",
  },
  {
    title: "Digital Visibility & Authority",
    body: "We strengthen your online presence so buyers researching capabilities and certifications find and trust your brand.",
  },
];

const OUTCOMES = [
  {
    title: "Reach Technical Decision-Makers",
    body: "Engage the engineers, quality heads, and procurement leaders who influence supplier selection.",
  },
  {
    title: "Build a Predictable Pipeline",
    body: "Replace unpredictable referrals with a consistent flow of qualified engineering opportunities.",
  },
  {
    title: "Win Higher-Value Contracts",
    body: "Focus sales effort on the accounts and specifications where you compete best.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Which buyers matter in precision manufacturing?",
    a: "Sourcing and supplier development managers, quality heads, design engineers, and programme managers at OEMs and tier-one suppliers who control part allocation.",
  },
  {
    q: "How do you communicate tolerance and quality capability?",
    a: "We build outreach around the proof points buyers care about — tolerance bands, inspection capability, certifications, and validated part histories — rather than generic capability claims.",
  },
  {
    q: "Do you target specific end markets?",
    a: "Yes. We segment by end market such as automotive, aerospace, medical, and industrial automation, because qualification standards and buying processes differ sharply between them.",
  },
  {
    q: "Can you help enter export markets?",
    a: "We can extend research and outreach to overseas OEMs and their India sourcing offices, prioritising markets where your certifications and lead times are competitive.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "B2B Lead Generation for Precision Manufacturing and Engineering Companies",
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

export const Route = createFileRoute("/industries/precision-manufacturing-engineering")({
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
  component: PrecisionManufacturingPage,
});

function PrecisionManufacturingPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <IndustryHero
          eyebrow="Precision Manufacturing & Engineering"
          h1="B2B Lead Generation Agency for Precision Manufacturing and Engineering Companies"
          h1Accent="Precision Manufacturing and Engineering"
          h2="Win High-Value Engineering Contracts With Data-Driven Sales Growth"
          body="Precision manufacturing and engineering firms sell to technically demanding buyers across long, specification-driven purchase cycles. We help you reach the right technical and procurement decision-makers, build a qualified pipeline, and win high-value contracts through targeted lead generation, account-based marketing, and precise market research."
          ctaLabel="Get More Engineering Opportunities"
          image={{
            src: "/hero-precision-engineering.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: precision engineering hero — upload",
            alt: "Inspecting precision machined components on a shop floor — Precision Manufacturing & Engineering — MOTSB2B",
          }}
        />

        <TrustStrip />

        <IndustryNarrative
          title="Winning in a Specification-Driven Buying Cycle"
          body="Precision engineering purchases rarely close on price alone. Buyers evaluate tolerances, certifications, capacity, and reliability across multiple technical stakeholders before a single order is placed. Success depends on being present early—when specifications are being written—and staying engaged through evaluation, sampling, and approval. We map this entire cycle for your business, identify where opportunities are won or lost, and build outreach that positions you as a credible technical partner from the first conversation."
        />

        <IndustryCardGrid
          title="How We Help Precision Manufacturing and Engineering Companies Grow"
          items={HOW_WE_HELP}
          numbered
        />

        <IndustryNarrative
          title="Built for Technically Demanding, Standards-Driven Buyers"
          body="We understand that engineering buyers evaluate suppliers on certifications, quality systems, and proven capability. Our outreach and messaging are built to communicate your technical credibility clearly—so you're shortlisted for the opportunities that fit your strengths."
        />

        <IndustryCardGrid
          title="Growth Outcomes We Help Precision Engineering Companies Achieve"
          items={OUTCOMES}
          numbered
        />

        <IndustryCaseStudies
          title="Proven B2B Precision Engineering Lead Generation Results"
          imageAlt="Reviewing precision engineering campaign results with a client team — Precision Manufacturing & Engineering — MOTSB2B"
        />

        <IndustryDepth current="/industries/precision-manufacturing-engineering" />

        <IndustryFaqs title="Frequently Asked Questions" items={FAQS} />

        <RelatedLinks current="/industries/precision-manufacturing-engineering" />

        <IndustryFinalCta
          heading="Discuss Your Growth Opportunities With Our Experts"
          ctaLabel="Discuss Your Growth Opportunities With Our Experts"
        />
      </main>
      <Footer />
    </div>
  );
}
