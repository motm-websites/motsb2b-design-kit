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

const TITLE = "B2B Lead Generation Services | India | MOTSB2B";
const DESCRIPTION =
  "Get more qualified B2B leads through targeted outreach, verified prospect data, and personalized campaigns designed to grow your pipeline.";
const PATH = "/services/b2b-lead-generation";

const CHIPS = [
  "ICP definition",
  "Account research",
  "Decision-maker identification",
  "Outreach",
  "Qualification",
  "Meeting generation",
  "Sales feedback",
];

const FRAMEWORK = [
  {
    title: "Understand Your Business",
    body: "We Learn about your products, target industries, pain points, revenue and competitors.",
  },
  {
    title: "Identify your ICP",
    body: "Define your ideal customer profile, build a targeted account list, and identify the key decision-makers within each account.",
  },
  {
    title: "Build High Quality Prospects",
    body: "We manually research and verify every prospect using trusted B2B data sources and research tools. Every contact is validated before outreach for maximum accuracy.",
  },
  {
    title: "Multi Channel Outreach",
    body: "We engage prospects through personalized email, LinkedIn, cold calling, and follow-ups. Every touchpoint is personalized to maximize responses.",
  },
  {
    title: "Lead Qualification",
    body: "We qualify every lead before passing only sales-ready opportunities to your team.",
  },
  {
    title: "Reporting and Optimization",
    body: "We continuously optimize every campaign based on key performance metrics to maximize results.",
  },
];

const DELIVERABLES = [
  { label: "Strategic Planning", text: "Tailored lead generation strategy for your goals" },
  { label: "Prospect Research", text: "Verified contact data with key decision-maker details." },
  { label: "Email Copywriting", text: "Personalized outreach that drives replies." },
  { label: "LinkedIn Outreach", text: "Professional outreach to your ideal buyers." },
  { label: "CRM Updates", text: "Organized lead management with clear reporting." },
  { label: "Performance Reports", text: "Weekly and monthly performance reports." },
];

const PARTNER = [
  {
    title: "Dedicated Specialists",
    body: "A team of experienced researchers and outreach experts working as an extension of your business.",
  },
  {
    title: "Tailored Strategy",
    body: "Every campaign is customized to your goals, industry, and ideal customers.",
  },
  {
    title: "Transparent Reporting",
    body: "Clear, consistent reporting with actionable insights and measurable results.",
  },
  {
    title: "Scalable Growth",
    body: "From a handful of meetings to a predictable pipeline, we scale as your business grows.",
  },
];

const FAQS = [
  {
    q: "What is B2B lead generation?",
    a: "B2B lead generation is the process of researching, contacting, and qualifying decision-makers at companies that match your ideal customer profile, so your sales team speaks only with relevant buyers.",
  },
  {
    q: "How do you find and verify prospects?",
    a: "We manually research and verify every prospect using trusted B2B data sources and research tools. Every contact is validated before outreach for maximum accuracy.",
  },
  {
    q: "Which channels do you use for outreach?",
    a: "We engage prospects through personalized email, LinkedIn, cold calling, and follow-ups. Every touchpoint is personalized to maximize responses.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "B2B Lead Generation Services",
  serviceType: "B2B Lead Generation",
  description: DESCRIPTION,
  areaServed: "IN",
  url: PATH,
  provider: {
    "@type": "Organization",
    name: "MOTSB2B",
    url: "/",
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

export const Route = createFileRoute("/services/b2b-lead-generation")({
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
      { type: "application/ld+json", children: JSON.stringify(FAQ_SCHEMA) },
    ],
  }),
  component: LeadGenerationPage,
});

function LeadGenerationPage() {
  const [active, setActive] = useState(0);

  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <ServiceHero
          eyebrow="B2B Lead Generation · India"
          h1="Top B2B Lead Generation Services in India"
          h1Accent="B2B Lead Generation"
          h2="Find the Right Sales Prospects and Improve Conversion Rates"
          body="Finding the right buyers shouldn't be difficult. We research, verify, and connect you with decision-makers who genuinely match your ideal customer profile, helping your team build a stronger, more predictable sales pipeline."
          ctaLabel="Get Qualified Leads"
          image={{
            src: "/hero-lead-generation.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: lead-gen graph — upload",
            alt: "Tracking pipeline growth on a lead generation graph — Lead Generation — MOTSB2B",
          }}
        />

        <TrustStrip />

        <ServiceChipRow
          title="Why Businesses Choose Our Outsourced Lead Generation"
          body="We create opportunities through personalized outreach—not purchased databases or generic cold emails."
          chips={CHIPS}
        />

        <ServiceCardGrid title="Our B2B Sales Leads Framework" items={FRAMEWORK} numbered />

        <ServiceRevealSplit
          title="What We Deliver"
          sub="Everything you need to generate qualified leads and accelerate growth."
          items={DELIVERABLES}
          active={active}
          onSelect={setActive}
        />

        <ServiceCardGrid title="Why Partner With Us?" items={PARTNER} columns={2} />

        <ServiceCaseStudies title="Proven B2B Lead Generation Results" />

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
