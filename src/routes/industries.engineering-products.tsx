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

const TITLE = "B2B Lead Generation for Engineering Products Companies | MOTSB2B";
const DESCRIPTION =
  "Accelerate sales for your engineering products business with B2B lead generation, appointment setting, ABM, sales outsourcing, and market research services across India.";
const PATH = "https://glass-foundation.lovable.app/industries/engineering-products";

const SOLUTIONS = [
  {
    title: "B2B Lead Generation",
    body: "We identify target companies, build verified prospect lists, and generate qualified B2B leads that match your ideal customer profile.",
  },
  {
    title: "Appointment Setting",
    body: "We engage target prospects through personalized outreach and schedule meetings with key decision-makers, so your sales team can focus on closing deals.",
  },
  {
    title: "Account Based Marketing",
    body: "We create personalized ABM campaigns that engage key decision-makers and accelerate complex B2B sales.",
  },
  {
    title: "Market Research & Account Mapping",
    body: "Gain actionable insights into target industries, competitors, and buying organizations with data-driven market research and account mapping.",
  },
  {
    title: "Sales Outsourcing",
    body: "Expand your sales team with experienced B2B professionals who manage prospecting, lead qualification, follow-ups, and pipeline management.",
  },
  {
    title: "Digital Visibility & Authority",
    body: "Strengthen your online presence with SEO, content marketing, LinkedIn, and thought leadership that positions your engineering brand as a trusted industry partner.",
  },
];

const OUTCOMES = [
  {
    title: "Generate More Qualified Leads",
    body: "Reach the right engineering decision-makers and create a predictable pipeline of high-intent opportunities.",
  },
  {
    title: "Accelerate Sales Cycles",
    body: "Build stronger positioning and targeted campaigns that move prospects from awareness to purchase faster.",
  },
  {
    title: "Increase Market Visibility",
    body: "Strengthen brand presence among engineering leaders, buyers, and industry stakeholders.",
  },
  {
    title: "Drive Sustainable Revenue Growth",
    body: "Create scalable demand generation strategies that improve customer acquisition and long-term growth.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "What kinds of engineering product companies do you work with?",
    a: "Component manufacturers, assembly and sub-assembly suppliers, industrial equipment makers, and specialised engineering product firms selling into OEMs and large plants.",
  },
  {
    q: "How do you qualify OEM opportunities?",
    a: "We confirm application fit, approximate volumes, current supplier situation, and the evaluation stage before a meeting is booked, so your team is not spending time on enquiries that cannot convert.",
  },
  {
    q: "Do you support vendor registration and approval processes?",
    a: "Yes. Many engineering sales cycles start with vendor registration, so we identify the right procurement contacts and help open that process alongside the technical conversation.",
  },
  {
    q: "How quickly can a campaign start producing meetings?",
    a: "Research and list building typically take two to three weeks, with the first qualified meetings usually landing in weeks four to six depending on the account set.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "B2B Lead Generation for Engineering Products Companies",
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

export const Route = createFileRoute("/industries/engineering-products")({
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
  component: EngineeringProductsPage,
});

function EngineeringProductsPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <IndustryHero
          eyebrow="Engineering Products"
          h1="B2B Growth Solutions for Engineering Products Companies"
          h1Accent="Engineering Products"
          h2="Drive Qualified B2B Leads & Accelerate Sales for Your Engineering Products Business"
          body="Engineering products companies need a steady pipeline of qualified B2B buyers to grow. Our solutions help manufacturers and suppliers generate qualified leads, engage target accounts, and accelerate sales through lead generation, ABM, appointment setting, and sales outsourcing."
          ctaLabel="Find New Business Opportunities"
          image={{
            src: "/hero-engineering-products.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: engineering products hero — upload",
            alt: "Reviewing engineering product sales pipeline data — Engineering Products — MOTSB2B",
          }}
        />

        <TrustStrip />

        <IndustryTable
          title="Key Decision-Makers in Engineering Product Companies"
          leftHeader="Role"
          rightHeader="What They Care About"
          rows={5}
          leftRowLabel="role"
          rightRowLabel="what they care about"
        />

        <IndustryCardGrid
          title="B2B Lead Generation & Sales Solutions for Engineering Products"
          items={SOLUTIONS}
          numbered
        />

        <IndustryCardGrid
          title="Growth Outcomes We Help Engineering Product Companies Achieve"
          items={OUTCOMES}
          numbered
          columns={2}
        />

        <IndustryCaseStudies
          title="Proven B2B Engineering Products Lead Generation Results"
          imageAlt="Reviewing engineering products campaign results with a client team — Engineering Products — MOTSB2B"
        />

        <IndustryDepth current="/industries/engineering-products" />

        <IndustryFaqs title="Frequently Asked Questions" items={FAQS} />

        <RelatedLinks current="/industries/engineering-products" />

        <IndustryFinalCta
          heading="Discuss Your Growth Opportunities With Our Experts"
          ctaLabel="Discuss Your Growth Opportunities With Our Experts"
        />
      </main>
      <Footer />
    </div>
  );
}
