import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { TrustStrip } from "@/components/layout/trust-strip";
import {
  ServiceCardGrid,
  ServiceComparisonTable,
  ServiceFaqs,
  ServiceFinalCta,
  ServiceHero,
  ServiceTestimonials,
} from "@/components/service/sections";

const TITLE = "Digital Visibility & Authority Support in India | MOTSB2B";
const DESCRIPTION =
  "Build B2B digital visibility and authority in India with SEO, content, LinkedIn, and thought leadership that attracts qualified inbound demand.";
const PATH = "/services/digital-visibility-authority";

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
    body: "We target the keywords your buyers use and build a plan to rank for them.",
  },
  {
    title: "Content Creation",
    body: "Authority-building content that educates buyers and earns trust.",
  },
  {
    title: "LinkedIn Presence",
    body: "Thought-leadership content that grows your brand where B2B buyers are active.",
  },
  {
    title: "Website Optimization",
    body: "Improve on-page structure and messaging to convert visitors.",
  },
  {
    title: "Search Visibility",
    body: "Technical and on-page improvements that strengthen rankings.",
  },
  {
    title: "Reporting & Insights",
    body: "Track visibility, traffic, and inbound demand over time.",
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

/** [REPLACE — FAQ items]. JSON-LD below is wired to whatever items exist here. */
const FAQS: { q: string; a: string }[] = [];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Visibility & Authority Support",
  serviceType: "Digital Visibility and Authority",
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

export const Route = createFileRoute("/services/digital-visibility-authority")({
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

        <ServiceComparisonTable
          title="The Old Way vs The MOTSB2B Way"
          leftHeader="The Old Way"
          rightHeader="The MOTSB2B Way"
          data={COMPARISON}
        />

        <ServiceCardGrid title="How We Build Your Digital Authority" items={DELIVER} numbered />

        <ServiceCardGrid title="Why Partner With Us?" items={PARTNER} columns={2} />

        <ServiceTestimonials title="Success Stories From Our Clients" />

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
