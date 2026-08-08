import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { TrustStrip } from "@/components/layout/trust-strip";
import {
  ServiceCardGrid,
  ServiceCaseStudies,
  ServiceChipRow,
  ServiceFinalCta,
  ServiceHero,
  ServiceRevealSplit,
  ServiceTestimonials,
} from "@/components/service/sections";

const TITLE = "Sales Outsourcing Services in India | MOTSB2B";
const DESCRIPTION =
  "Scale your sales with outsourced B2B sales professionals in India who manage prospecting, qualification, follow-ups, and pipeline growth.";
const PATH = "/services/sales-outsourcing";

const FRAMEWORK = [
  {
    title: "Understand Your Business",
    body: "We learn your product, market, ideal customers, and sales goals to align on strategy.",
  },
  {
    title: "Build Your Playbook",
    body: "We create a tailored outreach and qualification playbook mapped to your buyers.",
  },
  {
    title: "Prospect & Research",
    body: "We build verified target lists and research decision-makers before outreach.",
  },
  {
    title: "Multi-Channel Outreach",
    body: "Trained SDRs engage prospects across email, LinkedIn, and calls with personalized messaging.",
  },
  {
    title: "Qualify & Book",
    body: "We qualify every lead and pass only sales-ready opportunities and booked meetings to your team.",
  },
  {
    title: "Report & Optimize",
    body: "You get clear reporting and continuous optimization based on performance data.",
  },
];

const DELIVERABLES = [
  { label: "Dedicated SDR Team", text: "Trained sales reps working as an extension of your team." },
  { label: "Sales Playbook", text: "A tailored outreach and qualification process for your buyers." },
  { label: "Verified Prospecting", text: "Researched, validated target accounts and contacts." },
  { label: "Multi-Channel Outreach", text: "Email, LinkedIn, and calling handled end to end." },
  {
    label: "Pipeline Management",
    text: "Organized follow-ups and CRM hygiene with clear reporting.",
  },
  {
    label: "Performance Reporting",
    text: "Weekly and monthly reporting on activity and results.",
  },
];

const PARTNER = [
  {
    title: "Experienced Sales Talent",
    body: "Proven B2B sales professionals, without the hiring overhead.",
  },
  {
    title: "Faster Time to Pipeline",
    body: "Skip months of recruiting and training and start generating opportunities sooner.",
  },
  {
    title: "Flexible & Scalable",
    body: "Scale your outsourced team up or down as your goals change.",
  },
  {
    title: "Transparent Reporting",
    body: "Full visibility into activity, pipeline, and results.",
  },
];

/** [REPLACE — FAQ items]. JSON-LD below is wired to whatever items exist here. */
const FAQS: { q: string; a: string }[] = [];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Sales Outsourcing Services",
  serviceType: "Sales Outsourcing",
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

export const Route = createFileRoute("/services/sales-outsourcing")({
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
  component: SalesOutsourcingPage,
});

function SalesOutsourcingPage() {
  const [active, setActive] = useState(0);

  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <ServiceHero
          eyebrow="Sales Outsourcing · India"
          h1="Top Sales Outsourcing Services in India"
          h1Accent="Sales Outsourcing"
          h2="Scale Your Sales Team Without the Overhead"
          body="Building an in-house sales team takes time, budget, and constant management. We give you experienced B2B sales professionals who work as an extension of your business—handling prospecting, qualification, follow-ups, and pipeline management so your team can focus on closing revenue."
          ctaLabel="Build My Sales Engine"
          image={{
            src: "/hero-sales-outsourcing.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: sales outsourcing graph — upload",
            alt: "Reviewing outsourced sales pipeline performance on a graph — Sales Outsourcing — MOTSB2B",
          }}
        />

        <TrustStrip />

        <ServiceChipRow
          title="Why Businesses Outsource Their B2B Sales to Us"
          body="We plug proven sales talent and process into your business—without the cost and delay of hiring, training, and managing an internal team."
          chips={[
            "Trained SDRs",
            "Proven process",
            "Faster ramp-up",
            "Lower cost",
            "Flexible scaling",
            "Full transparency",
          ]}
        />

        <ServiceCardGrid title="How Our Sales Outsourcing Works" items={FRAMEWORK} numbered />

        <ServiceRevealSplit
          title="What We Deliver"
          sub="A complete outsourced sales engine, built around your goals."
          items={DELIVERABLES}
          active={active}
          onSelect={setActive}
        />

        <ServiceCardGrid title="Why Partner With Us?" items={PARTNER} columns={2} />

        <ServiceCaseStudies
          title="Proven Sales Outsourcing Results"
          imageAlt="Reviewing outsourced sales campaign results with a client team — Sales Outsourcing — MOTSB2B"
        />

        <ServiceTestimonials title="Success Stories From Our Clients" />

        <ServiceFinalCta
          heading="Book a Growth Consultation"
          ctaLabel="Book a Growth Consultation"
        />
      </main>
      <Footer />
    </div>
  );
}
