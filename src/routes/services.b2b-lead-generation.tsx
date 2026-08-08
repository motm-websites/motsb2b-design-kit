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
  ServiceFaqs,
  ServiceFinalCta,
  ServiceHero,
  ServiceRevealSplit,
  ServiceTestimonials,
} from "@/components/service/sections";
import { Section, Rise } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";

const TITLE = "B2B Lead Generation Services | India | MOTSB2B";
const DESCRIPTION =
  "Get more qualified B2B leads through targeted outreach, verified prospect data, and personalized campaigns designed to grow your pipeline.";
const PATH = "https://glass-foundation.lovable.app/services/b2b-lead-generation";

const CHIPS = [
  "ICP definition",
  "Account research",
  "Decision-maker identification",
  "Outreach",
  "Qualification",
  "Meeting generation",
  "Sales feedback",
];

const INTRO = [
  "B2B lead generation is the process of identifying, researching, and engaging the companies most likely to need what you offer — and turning that interest into qualified sales conversations. For manufacturers, engineering firms, and complex B2B businesses across India, the challenge is rarely a shortage of potential buyers. It's knowing which accounts are worth pursuing, who the real decision-makers are inside them, and how to reach those people with a message that earns a response.",
  "That's exactly what our outsourced lead generation service is built to solve. We act as an extension of your sales team, handling the time-consuming work of research, prospecting, outreach, and qualification — so your team receives a steady flow of sales-ready opportunities instead of chasing cold, unqualified leads. Whether you're entering a new market, launching a new product, or simply need a more reliable pipeline, we build the system that makes growth predictable.",
];

const WHY_IT_MATTERS =
  "Ultimately, lead generation is not about sending more emails — it's about building a repeatable system that reliably fills your pipeline with the right opportunities. When targeting, outreach, and qualification work together, growth stops being unpredictable and starts becoming something you can plan around. That predictability is what lets you forecast confidently, invest in your team, and scale with certainty. Our role is to build and run that engine for you, so your business always has a steady flow of qualified conversations moving toward revenue.";

const CHIP_BODY =
  "We create opportunities through personalized outreach — not purchased databases or generic cold emails. Bulk lists are stale, poorly targeted, and easy for buyers to ignore, which is why they rarely produce meaningful pipeline. Our approach is the opposite: every account is chosen deliberately, every contact is verified, and every message is written for the specific person receiving it. This is what separates genuine lead generation from spray-and-pray activity that looks busy but delivers nothing. Our approach includes ICP definition, account research, decision-maker identification, outreach, qualification, meeting generation, and sales feedback — a connected process where each step feeds the next. By combining disciplined research with personalized, multi-channel engagement, we consistently open doors to the buyers who matter most to your business.";

const FRAMEWORK = [
  {
    title: "Understand Your Business",
    body: "We begin by learning your products, target industries, pain points, revenue goals, and competitors in depth. This foundation ensures every campaign is grounded in your real commercial priorities rather than assumptions. The sharper our understanding of what makes a good customer for you, the more precisely we can target the accounts most likely to convert.",
  },
  {
    title: "Identify Your ICP",
    body: "We define your ideal customer profile, build a targeted account list, and identify the key decision-makers within each account. Rather than casting a wide, unfocused net, we concentrate effort on the companies that genuinely fit your offering. This focus means your outreach reaches the right organizations and the right people inside them from the very first touch.",
  },
  {
    title: "Build High-Quality Prospects",
    body: "We manually research and verify every prospect using trusted B2B data sources and research tools. Every contact is validated before outreach for maximum accuracy, reducing bounces and wasted effort. This commitment to quality over quantity is what keeps your campaigns credible and your reply rates high.",
  },
  {
    title: "Multi-Channel Outreach",
    body: "We engage prospects through personalized email, LinkedIn, cold calling, and follow-ups. Every touchpoint is personalized to the recipient's role, industry, and challenges to maximize responses. Because B2B buyers rarely respond to a single message, we maintain consistent, professional follow-up that keeps you top of mind throughout their decision process.",
  },
  {
    title: "Lead Qualification",
    body: "We qualify every lead before passing only sales-ready opportunities to your team. This means your salespeople spend their time on prospects who have genuine interest and fit, not on chasing dead ends. By filtering rigorously, we protect your team's most valuable resource — their selling time.",
  },
  {
    title: "Reporting and Optimization",
    body: "We continuously optimize every campaign based on key performance metrics to maximize results. You receive clear, regular reporting on activity, responses, and pipeline, so you always know what's working. This feedback loop lets us refine targeting and messaging over time, improving results as the engagement matures.",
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
    body: "A team of experienced researchers and outreach experts working as an extension of your business. They bring proven B2B prospecting skills without the cost and delay of hiring, training, and managing an internal team.",
  },
  {
    title: "Tailored Strategy",
    body: "Every campaign is customized to your goals, industry, and ideal customers. Nothing is templated or recycled — your outreach reflects your specific market and buyers.",
  },
  {
    title: "Transparent Reporting",
    body: "Clear, consistent reporting with actionable insights and measurable results. You always have full visibility into activity, pipeline, and outcomes.",
  },
  {
    title: "Scalable Growth",
    body: "From a handful of meetings to a predictable pipeline, we scale as your business grows. Campaigns flex up or down to match your capacity and ambitions.",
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
    url: "https://glass-foundation.lovable.app/",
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
      { property: "og:image", content: "https://glass-foundation.lovable.app/og-default.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://glass-foundation.lovable.app/og-default.png" },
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
          body="Finding the right buyers shouldn't be difficult, yet for most B2B companies in India it remains the single biggest barrier to growth. We research, verify, and connect you with decision-makers who genuinely match your ideal customer profile — not random contacts from a purchased list. Every prospect is validated before outreach, every message is personalized to the buyer's industry and role, and every lead is qualified before it reaches your sales team. The result is a stronger, more predictable sales pipeline built on genuine fit rather than volume, so your team spends its time on conversations that can actually close."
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

        <Section>
          <Rise>
            <GlassCard hover={false} className="flex flex-col gap-5 p-10 md:p-14">
              {INTRO.map((para) => (
                <p key={para.slice(0, 32)} className="max-w-4xl text-[1.0625rem] text-text-body">
                  {para}
                </p>
              ))}
            </GlassCard>
          </Rise>
        </Section>

        <ServiceChipRow
          title="Why Businesses Choose Our Outsourced Lead Generation"
          body={CHIP_BODY}
          chips={CHIPS}
        />

        <ServiceCardGrid title="Our B2B Sales Leads Framework" items={FRAMEWORK} numbered />

        <ServiceRevealSplit
          title="What We Deliver"
          sub="Everything you need to generate qualified leads and accelerate growth — delivered as a complete, managed service rather than a set of disconnected tasks. From the first strategy session to weekly performance reporting, every element works together to build and sustain your pipeline. Click each area below to see how it contributes to your results."
          items={DELIVERABLES}
          active={active}
          onSelect={setActive}
        />

        <ServiceCardGrid title="Why Partner With Us?" items={PARTNER} columns={2} />

        <ServiceCaseStudies title="Proven B2B Lead Generation Results" />

        <ServiceTestimonials title="Success Stories From Our Clients" />

        <ServiceFaqs title="Frequently Asked Questions" items={FAQS} />

        <Section>
          <Rise>
            <GlassCard hover={false} className="flex flex-col gap-5 p-10 md:p-14">
              <h2 className="max-w-3xl text-balance">Why It Matters</h2>
              <p className="max-w-4xl text-[1.0625rem] text-text-body">{WHY_IT_MATTERS}</p>
            </GlassCard>
          </Rise>
        </Section>

        <RelatedLinks current="/services/b2b-lead-generation" />

        <ServiceFinalCta
          heading="Book a Growth Consultation"
          ctaLabel="Book a Growth Consultation"
        />
      </main>
      <Footer />
    </div>
  );
}
