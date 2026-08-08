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

const TITLE = "B2B Appointment Setting Services in India | Book Qualified Sales Meetings";
const DESCRIPTION =
  "Generate qualified meetings with B2B appointment setting services in India. We connect with decision-makers, qualify prospects, and grow your sales pipeline.";
const PATH = "/services/b2b-appointment-setting";

const SERVICES = [
  {
    title: "Discovery & Sales Strategy",
    body: "We learn your business and goals to create a tailored appointment-setting strategy.",
  },
  {
    title: "Define your ICP",
    body: "We identify the right companies and decision-makers for your business.",
  },
  {
    title: "Build Your Target Prospect List",
    body: "Our team builds a verified list of target accounts and key decision-makers using trusted data sources and manual research.",
  },
  {
    title: "Reach the Right Decision-Makers",
    body: "We connect with prospects through personalized email, LinkedIn, calls, and follow-ups to start meaningful sales conversations.",
  },
  {
    title: "Identify Sales-Ready Prospects",
    body: "Every prospect is qualified before a meeting is booked, ensuring your team only speaks with sales-ready opportunities.",
  },
  {
    title: "Schedule Qualified Appointments",
    body: "We book qualified meetings directly on your calendar, so your team can focus on closing deals.",
  },
  {
    title: "Performance Insights",
    body: "We continuously optimize your campaigns using key performance metrics to increase qualified meetings and pipeline growth.",
  },
];

const PARTNER = [
  {
    title: "Experienced Appointment Setting Specialists",
    body: "Our team understands B2B buying behavior and engages decision-makers with a professional approach.",
  },
  {
    title: "Qualified Leads, Not Just Contacts",
    body: "We deliver qualified meetings—not just calendar bookings.",
  },
  {
    title: "Data-Driven Reporting",
    body: "Get clear reports and insights into campaign performance.",
  },
  {
    title: "Scalable Appointment Setting",
    body: "Flexible campaigns designed to scale with your business.",
  },
];

/** [REPLACE — FAQ items]. JSON-LD below is wired to whatever items exist here. */
const FAQS: { q: string; a: string }[] = [];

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

export const Route = createFileRoute("/services/b2b-appointment-setting")({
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

        <ServiceFinalCta
          heading="Book a Growth Consultation"
          ctaLabel="Book a Growth Consultation"
        />
      </main>
      <Footer />
    </div>
  );
}
