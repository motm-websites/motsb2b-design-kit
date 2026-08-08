import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { RelatedLinks } from "@/components/layout/related-links";
import { TrustStrip } from "@/components/layout/trust-strip";
import {
  ServiceCardGrid,
  ServiceCaseStudies,
  ServiceChipRow,
  ServiceFinalCta,
  ServiceFaqs,
  ServiceHero,
  ServiceProse,
  ServiceRevealSplit,
  ServiceTestimonials,
} from "@/components/service/sections";

const TITLE = "Sales Outsourcing Services in India | MOTSB2B";
const DESCRIPTION =
  "Scale your sales with outsourced B2B sales professionals in India who manage prospecting, qualification, follow-ups, and pipeline growth.";
const PATH = "https://glass-foundation.lovable.app/services/sales-outsourcing";

const INTRO = [
  "Sales outsourcing gives you a working B2B sales function without the months of recruiting, training, and management that building one internally demands. You get experienced professionals, a defined process, and the tooling to run it — operating under your brand and reporting into your team.",
  "This is particularly valuable for manufacturers, engineering firms, and growing B2B companies where technical founders or a small commercial team are already stretched. We take on prospecting, outreach, qualification, and pipeline hygiene so your senior people spend their time on the conversations only they can have.",
];

const CLOSING = [
  "The real cost of an unfilled sales seat is not salary — it is the pipeline that never gets built while the role stays open. Outsourcing removes that delay and gives you a predictable level of activity from the first month.",
  "As your business grows, the model flexes with it: increase capacity when demand allows, scale back when it does not, and keep full visibility into every activity and outcome along the way.",
];

const FRAMEWORK = [
  {
    title: "Understand Your Business",
    body: "We learn your product, market, ideal customers, and sales goals to align on strategy before any outreach begins. Understanding how you win deals today is what allows us to repeat it at greater scale.",
  },
  {
    title: "Build Your Playbook",
    body: "We create a tailored outreach and qualification playbook mapped to your buyers, covering messaging, objection handling, and the criteria that define a genuine opportunity. The playbook becomes a shared standard your team can review and refine.",
  },
  {
    title: "Prospect & Research",
    body: "We build verified target lists and research decision-makers before outreach, validating every contact against trusted sources. Accurate data protects your reputation and keeps reply rates healthy.",
  },
  {
    title: "Multi-Channel Outreach",
    body: "Trained SDRs engage prospects across email, LinkedIn, and calls with personalized messaging tailored to each buyer’s role and sector. Consistent, professional follow-up keeps you present throughout a long decision process.",
  },
  {
    title: "Qualify & Book",
    body: "We qualify every lead and pass only sales-ready opportunities and booked meetings to your team, complete with the context gathered during the conversation. Your closers start each call already informed.",
  },
  {
    title: "Report & Optimize",
    body: "You get clear reporting and continuous optimization based on performance data, reviewed on a regular cadence. Targeting and messaging are adjusted as evidence accumulates, so results improve over the life of the engagement.",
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
    body: "Proven B2B sales professionals, without the hiring overhead of recruitment fees, onboarding time, and ongoing management. You gain capability immediately rather than in six months.",
  },
  {
    title: "Faster Time to Pipeline",
    body: "Skip months of recruiting and training and start generating opportunities sooner. Campaigns are typically live within weeks, so pipeline building begins while an internal hire would still be in notice period.",
  },
  {
    title: "Flexible & Scalable",
    body: "Scale your outsourced team up or down as your goals change, without restructuring headcount. Capacity follows your commercial plan rather than constraining it.",
  },
  {
    title: "Transparent Reporting",
    body: "Full visibility into activity, pipeline, and results, with regular reporting and access to the underlying data. Nothing about the engagement is a black box.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "What does an outsourced sales team actually handle?",
    a: "We take on prospect research, list building, multi-channel outreach, follow-up, qualification, and pipeline hygiene. Your team stays responsible for demos, negotiation, and closing.",
  },
  {
    q: "Do your SDRs represent our brand?",
    a: "Yes. We work under your brand with messaging you approve, so prospects experience a consistent, professional extension of your own sales team.",
  },
  {
    q: "How quickly can a campaign go live?",
    a: "Onboarding, playbook creation, and list building usually take two to three weeks, after which outreach begins and pipeline starts to build.",
  },
  {
    q: "Can we scale the team up or down?",
    a: "Yes. Capacity is adjusted as your goals and delivery capability change, so you are never paying for activity you cannot service.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Sales Outsourcing Services",
  serviceType: "Sales Outsourcing",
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

export const Route = createFileRoute("/services/sales-outsourcing")({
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

        <ServiceProse paragraphs={INTRO} />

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

        <ServiceFaqs title="Frequently Asked Questions" items={FAQS} />

        <ServiceProse title="Why It Matters" paragraphs={CLOSING} />

        <RelatedLinks current="/services/sales-outsourcing" />

        <ServiceFinalCta
          heading="Book a Growth Consultation"
          ctaLabel="Book a Growth Consultation"
        />
      </main>
      <Footer />
    </div>
  );
}
