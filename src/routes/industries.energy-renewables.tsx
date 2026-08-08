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

const TITLE = "B2B Lead Generation for Energy and Renewables Companies | MOTSB2B";
const DESCRIPTION =
  "Generate qualified B2B leads for energy and renewables companies in India. Reach project developers, EPCs, and decision-makers driving the energy transition.";
const PATH = "https://glass-foundation.lovable.app/industries/energy-renewables";

const HOW_WE_HELP = [
  {
    title: "B2B Lead Generation",
    body: "We identify and engage developers, EPCs, and utilities through targeted research and personalized outreach.",
  },
  {
    title: "Account-Based Marketing",
    body: "We pursue high-value project accounts with campaigns tailored to technical and commercial stakeholders.",
  },
  {
    title: "Market Research & Account Mapping",
    body: "We map projects, players, and buying organizations across the energy value chain.",
  },
  {
    title: "Sales Pipeline Development",
    body: "We deliver qualified opportunities and a structured process to convert long-cycle projects into business.",
  },
  {
    title: "Digital Visibility & Authority",
    body: "We position your brand as a credible partner for buyers researching energy solutions online.",
  },
];

const OUTCOMES = [
  {
    title: "Reach Project Decision-Makers",
    body: "Engage developers, EPCs, and utilities driving energy investment.",
  },
  {
    title: "Build an Early-Stage Pipeline",
    body: "Identify and engage projects before competitors do.",
  },
  {
    title: "Win Higher-Value Projects",
    body: "Focus effort on the opportunities that fit your capabilities best.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Which energy and renewables buyers do you target?",
    a: "We reach EPC contractors, IPPs, utilities, O&M providers, and industrial energy users, engaging project heads, procurement, and technical evaluators inside each organisation.",
  },
  {
    q: "How do you handle long project cycles?",
    a: "Energy procurement often runs over several quarters, so we nurture accounts across the cycle with staged, relevant follow-up rather than a single outreach burst, and flag accounts as they move toward tender stage.",
  },
  {
    q: "Can you support both solar and conventional energy portfolios?",
    a: "Yes. We build separate targeting and messaging tracks for solar, wind, storage, and conventional power so each conversation reflects the buyer's actual technology and compliance context.",
  },
  {
    q: "What does a qualified energy lead look like?",
    a: "A named decision-maker at a company that matches your project size, geography, and technology fit, with a confirmed requirement or evaluation timeline agreed with your sales team before the meeting is booked.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "B2B Lead Generation for Energy and Renewables Companies",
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

export const Route = createFileRoute("/industries/energy-renewables")({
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
  component: EnergyRenewablesPage,
});

function EnergyRenewablesPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <IndustryHero
          eyebrow="Energy & Renewables"
          h1="B2B Lead Generation Agency for Energy and Renewables Companies"
          h1Accent="Energy and Renewables"
          h2="Power Your Pipeline With Qualified Energy Sector Opportunities"
          body="The energy and renewables sector moves fast, but its buying cycles are complex—spanning developers, EPC contractors, utilities, and government-linked stakeholders. We help energy companies reach these decision-makers, build a qualified pipeline, and win projects through targeted lead generation, account-based marketing, and market intelligence."
          ctaLabel="Get More Energy Sector Opportunities"
          image={{
            src: "/hero-energy-renewables.png",
            eager: true,
            width: 1280,
            height: 960,
            caption: "IMG: energy renewables hero — upload",
            alt: "Surveying a solar and wind energy project site — Energy & Renewables — MOTSB2B",
          }}
        />

        <TrustStrip />

        <IndustryNarrative
          title="Navigating Long Project and Tender Cycles"
          body="Energy and renewables deals are won through relationships built long before a tender is issued. Multiple stakeholders—technical, commercial, financial, and regulatory—shape every decision, and timing is everything. We help you identify active and upcoming projects, engage the right decision-makers early, and stay present throughout extended evaluation cycles, so your business is positioned to win when opportunities move forward."
        />

        <IndustryCardGrid
          title="How We Help Energy and Renewables Companies Grow"
          items={HOW_WE_HELP}
          numbered
        />

        <IndustryNarrative
          title="Built for a Regulated, Multi-Stakeholder Sector"
          body="Energy purchases involve regulatory, technical, and commercial scrutiny across many stakeholders. Our outreach is built to engage each of these audiences with relevant, credible messaging—so you build trust across the full decision-making group, not just a single contact."
        />

        <IndustryCardGrid
          title="Growth Outcomes We Help Energy and Renewables Companies Achieve"
          items={OUTCOMES}
          numbered
        />

        <IndustryCaseStudies
          title="Proven B2B Energy and Renewables Lead Generation Results"
          imageAlt="Reviewing energy sector campaign results with a client team — Energy & Renewables — MOTSB2B"
        />

        <IndustryDepth current="/industries/energy-renewables" />

        <IndustryFaqs title="Frequently Asked Questions" items={FAQS} />

        <RelatedLinks current="/industries/energy-renewables" />

        <IndustryFinalCta
          heading="Discuss Your Growth Opportunities With Our Experts"
          ctaLabel="Discuss Your Growth Opportunities With Our Experts"
        />
      </main>
      <Footer />
    </div>
  );
}
