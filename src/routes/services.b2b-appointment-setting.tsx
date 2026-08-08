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
  ServiceHero,
  ServiceProse,
  ServiceTestimonials,
} from "@/components/service/sections";

const TITLE = "B2B Appointment Setting Services in India | Book Qualified Sales Meetings";
const DESCRIPTION =
  "Generate qualified meetings with B2B appointment setting services in India. We connect with decision-makers, qualify prospects, and grow your sales pipeline.";
const PATH = "https://glass-foundation.lovable.app/services/b2b-appointment-setting";

const INTRO = [
  "B2B appointment setting is the work of turning a target account list into confirmed conversations with people who can actually buy. For most B2B companies in India the bottleneck is not interest in the market — it is the time and discipline required to research accounts, reach the right person, and follow up consistently until a meeting is agreed.",
  "We take that workload off your sales team. From defining your ideal customer profile through to a confirmed slot in your calendar, we manage research, outreach, qualification, and scheduling — so your reps spend their time in conversations instead of chasing contacts who were never a fit.",
];

const CLOSING = [
  "Consistent appointment setting is what turns sales from a series of pushes into a predictable rhythm. When qualified meetings arrive week after week, your team can forecast with confidence, invest in the right accounts, and grow without depending on referrals or one-off campaigns.",
  "Our role is to run that engine on your behalf — researching, engaging, qualifying, and booking — so your calendar stays full of conversations that can realistically close.",
];

const SERVICES = [
  {
    title: "Discovery & Sales Strategy",
    body: "We learn your business and goals to create a tailored appointment-setting strategy. That means understanding what you sell, who buys it, how long your sales cycle runs, and what a genuinely good meeting looks like for your team. The strategy is then built around those realities rather than a generic outreach template.",
  },
  {
    title: "Define your ICP",
    body: "We identify the right companies and decision-makers for your business, using firmographic fit, buying signals, and your own best-customer patterns. Defining this upfront prevents wasted outreach and keeps your calendar filled with relevant conversations.",
  },
  {
    title: "Build Your Target Prospect List",
    body: "Our team builds a verified list of target accounts and key decision-makers using trusted data sources and manual research. Every record is checked before it enters a campaign, which protects your sender reputation and keeps bounce rates low. Quality here directly determines the quality of the meetings you receive.",
  },
  {
    title: "Reach the Right Decision-Makers",
    body: "We connect with prospects through personalized email, LinkedIn, calls, and follow-ups to start meaningful sales conversations. Messaging is written for the recipient’s role and industry, not blasted to a list. Because most B2B buyers respond only after several touches, we maintain professional, sequenced follow-up throughout.",
  },
  {
    title: "Identify Sales-Ready Prospects",
    body: "Every prospect is qualified before a meeting is booked, ensuring your team only speaks with sales-ready opportunities. We check fit, need, timing, and authority so your reps are never sent into a conversation that was never going to convert.",
  },
  {
    title: "Schedule Qualified Appointments",
    body: "We book qualified meetings directly on your calendar, so your team can focus on closing deals. We handle scheduling, confirmations, and reminders to reduce no-shows, and pass across full context on the prospect before the call.",
  },
  {
    title: "Performance Insights",
    body: "We continuously optimize your campaigns using key performance metrics to increase qualified meetings and pipeline growth. Reply rates, meeting rates, and show rates are reviewed regularly so targeting and messaging improve as the engagement matures.",
  },
];

const PARTNER = [
  {
    title: "Experienced Appointment Setting Specialists",
    body: "Our team understands B2B buying behavior and engages decision-makers with a professional approach that reflects well on your brand. Every conversation is handled as an extension of your own sales team.",
  },
  {
    title: "Qualified Leads, Not Just Contacts",
    body: "We deliver qualified meetings—not just calendar bookings. A booking that doesn’t fit your criteria costs your team time, so we filter rigorously before anything reaches your calendar.",
  },
  {
    title: "Data-Driven Reporting",
    body: "Get clear reports and insights into campaign performance, covering activity, responses, meetings booked, and pipeline created. You always know what is working and where the next improvement will come from.",
  },
  {
    title: "Scalable Appointment Setting",
    body: "Flexible campaigns designed to scale with your business. Volume can be increased as your team’s capacity grows, or dialled back during busy periods, without renegotiating the whole engagement.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "What counts as a qualified appointment?",
    a: "A meeting is only booked when the prospect matches your ideal customer profile, has a relevant need, and has agreed to a specific time with a decision-maker or key influencer present. Anything short of that is not passed to your team.",
  },
  {
    q: "Which channels do you use to book meetings?",
    a: "We combine personalized email, LinkedIn outreach, and cold calling, supported by structured follow-up. Using several channels together significantly increases the chance of reaching busy B2B decision-makers.",
  },
  {
    q: "How long before we start seeing meetings?",
    a: "Research and list building typically take the first one to two weeks, with initial conversations beginning shortly after outreach starts. Meeting volume then builds as messaging is refined against real responses.",
  },
  {
    q: "How do you reduce no-shows?",
    a: "Every meeting is confirmed with the prospect, added to your calendar with full context, and supported by reminders before the call. Because prospects are qualified first, they are also far more likely to attend.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "B2B Appointment Setting Services",
  serviceType: "B2B Appointment Setting",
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

export const Route = createFileRoute("/services/b2b-appointment-setting")({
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
  component: AppointmentSettingPage,
});

function AppointmentSettingPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <ServiceHero
          eyebrow="Appointment Setting · India"
          h1="Top B2B Appointment Setting Services in India"
          h1Accent="B2B Appointment Setting"
          h2="Turn Qualified Prospects into Sales Meetings"
          body="We help you book more qualified meetings with the right decision-makers by connecting you with prospects who genuinely match your ideal customer profile. Our targeted outreach and lead qualification process ensure your sales team spends less time chasing unqualified leads and more time having meaningful conversations that drive revenue and long-term business growth."
          ctaLabel="Book Qualified Meetings"
          image={{
            src: "/hero-appointment-setting.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: appointment setting graph — upload",
            alt: "Reviewing booked sales meetings on an appointment setting graph — Appointment Setting — MOTSB2B",
          }}
        />

        <TrustStrip />

        <ServiceProse paragraphs={INTRO} />

        <ServiceComparisonTable
          title="Why Generic Lead Generation Agencies Don't Work for B2B Appointment Setting"
          leftHeader="Generic Lead Gen Agencies"
          rightHeader="Our B2B Appointment Setting Approach"
          rows={5}
        />

        <ServiceCardGrid title="Our Sales Appointment Setting Services" items={SERVICES} numbered />

        <ServiceCardGrid title="Why Partner With Us?" items={PARTNER} columns={2} />

        <ServiceTestimonials title="Success Stories From Our Clients" />

        <ServiceFaqs title="Frequently Asked Questions" items={FAQS} />

        <ServiceProse title="Why It Matters" paragraphs={CLOSING} />

        <RelatedLinks current="/services/b2b-appointment-setting" />

        <ServiceFinalCta
          heading="Book a Growth Consultation"
          ctaLabel="Book a Growth Consultation"
        />
      </main>
      <Footer />
    </div>
  );
}
