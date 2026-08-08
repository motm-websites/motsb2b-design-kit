import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { RelatedLinks } from "@/components/layout/related-links";
import { TrustStrip } from "@/components/layout/trust-strip";
import {
  ServiceCardGrid,
  ServiceComparisonTable,
  ServiceFaqs,
  ServiceFinalCta,
  ServiceCaseStudies,
  ServiceHero,
  ServiceProse,
  ServiceTestimonials,
} from "@/components/service/sections";

const TITLE = "Digital Visibility & Authority Support in India | MOTSB2B";
const DESCRIPTION =
  "Build B2B digital visibility and authority in India with SEO, content, LinkedIn, and thought leadership that attracts qualified inbound demand.";
const PATH = "https://glass-foundation.lovable.app/services/digital-visibility-authority";

const INTRO = [
  "By the time a B2B buyer contacts a supplier, most of their evaluation is already done. They have searched, read, compared, and formed a shortlist — often without speaking to anyone. If your business is not visible and credible during that research, you are excluded from the decision before it is made.",
  "Digital visibility and authority support closes that gap. We strengthen how your brand appears in search, publish content that answers the questions your buyers are actually asking, and build a consistent professional presence on the channels where B2B decision-makers spend their time.",
];

const CLOSING = [
  "Visibility is a compounding asset. Every well-targeted page, article, and post continues working long after it is published, attracting buyers who are already in-market and warming those who are not yet ready.",
  "Paired with outbound, it changes the economics of growth: your team spends less effort explaining who you are and more time responding to buyers who arrived already convinced you are worth talking to.",
];

const COMPARISON = [
  {
    left: "Invisible in search when buyers are looking",
    right: "Ranking for the terms your buyers actually search.",
  },
  {
    left: "Generic content that doesn't build trust",
    right: "Authority content that positions you as the expert.",
  },
  {
    left: "Sporadic, inconsistent posting",
    right: "A consistent, strategic content engine.",
  },
  {
    left: "No connection between content and pipeline",
    right: "Content mapped to demand and sales opportunities.",
  },
  {
    left: "Guesswork on what's working",
    right: "Clear reporting on visibility and inbound results.",
  },
];

const DELIVER = [
  {
    title: "SEO Strategy",
    body: "We target the keywords your buyers use and build a plan to rank for them, prioritising commercial intent over vanity traffic. The aim is qualified visitors from your target industries, not raw visitor counts.",
  },
  {
    title: "Content Creation",
    body: "Authority-building content that educates buyers and earns trust, written around the technical and commercial questions that arise during a real evaluation. Content is planned against the buying journey rather than published at random.",
  },
  {
    title: "LinkedIn Presence",
    body: "Thought-leadership content that grows your brand where B2B buyers are active. Consistent presence on LinkedIn keeps your business visible to decision-makers between outreach cycles.",
  },
  {
    title: "Website Optimization",
    body: "Improve on-page structure and messaging to convert visitors into enquiries. Clearer positioning, stronger proof, and better calls to action turn existing traffic into pipeline.",
  },
  {
    title: "Search Visibility",
    body: "Technical and on-page improvements that strengthen rankings, covering site structure, speed, internal linking, and schema. These fundamentals determine how well the rest of the work performs.",
  },
  {
    title: "Reporting & Insights",
    body: "Track visibility, traffic, and inbound demand over time, with reporting that connects search performance to enquiries and opportunities rather than stopping at impressions.",
  },
];

const PARTNER = [
  {
    title: "B2B-Focused Strategy",
    body: "Visibility built for complex B2B buying, not vanity metrics.",
  },
  {
    title: "Authority-First Content",
    body: "Content designed to build trust and win consideration.",
  },
  {
    title: "Integrated With Pipeline",
    body: "Digital presence connected to real sales opportunities.",
  },
  {
    title: "Transparent Reporting",
    body: "Clear reporting on rankings, traffic, and inbound demand.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "How long before we see results from SEO and content?",
    a: "Technical and on-page improvements can shift rankings within weeks, while content-led authority typically takes three to six months to compound into consistent inbound demand.",
  },
  {
    q: "Do you write technical content for industrial businesses?",
    a: "Yes. We work with your subject-matter experts to produce content that is accurate for technical buyers while remaining readable for commercial decision-makers.",
  },
  {
    q: "How does this work alongside outbound campaigns?",
    a: "Visibility makes outbound easier. Prospects who recognise your brand and can verify your expertise online are significantly more likely to reply and to progress to a meeting.",
  },
  {
    q: "What do you report on?",
    a: "We report on keyword visibility, qualified traffic, content performance, and the inbound enquiries and opportunities generated, rather than impressions alone.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Visibility & Authority Support",
  serviceType: "Digital Visibility and Authority",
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

export const Route = createFileRoute("/services/digital-visibility-authority")({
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
  component: DigitalVisibilityPage,
});

function DigitalVisibilityPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <ServiceHero
          eyebrow="Digital Visibility & Authority · India"
          h1="Digital Visibility & Authority Support in India"
          h1Accent="Digital Visibility & Authority"
          h2="Become the B2B Brand Buyers Trust and Find First"
          body="Buyers research long before they reach out. We strengthen your digital presence through SEO, content, and thought leadership—so your brand shows up, builds trust, and attracts qualified inbound demand from the accounts that matter."
          ctaLabel="Grow My Authority"
          image={{
            src: "/hero-digital-visibility.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: digital visibility graph — upload",
            alt: "Tracking search visibility and inbound demand on a graph — Digital Visibility & Authority — MOTSB2B",
          }}
        />

        <TrustStrip />

        <ServiceProse paragraphs={INTRO} />

        <ServiceComparisonTable
          title="The Old Way vs The MOTSB2B Way"
          leftHeader="The Old Way"
          rightHeader="The MOTSB2B Way"
          data={COMPARISON}
        />

        <ServiceCardGrid title="How We Build Your Digital Authority" items={DELIVER} numbered />

        <ServiceCardGrid title="Why Partner With Us?" items={PARTNER} columns={2} />

        <ServiceCaseStudies
          title="Proven Digital Visibility Results"
          imageAlt="Reviewing search visibility and inbound demand growth with a client team — Digital Visibility & Authority — MOTSB2B"
        />

        <ServiceTestimonials title="Success Stories From Our Clients" />

        <ServiceFaqs title="Frequently Asked Questions" items={FAQS} />

        <ServiceProse title="Why It Matters" paragraphs={CLOSING} />

        <RelatedLinks current="/services/digital-visibility-authority" />

        <ServiceFinalCta
          heading="Book a Growth Consultation"
          ctaLabel="Book a Growth Consultation"
        />
      </main>
      <Footer />
    </div>
  );
}
