import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { ProcessStrip } from "@/components/layout/process-strip";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { ServiceFaqs, ServiceFinalCta, ServiceProse } from "@/components/service/sections";

const TITLE = "B2B Sales & Lead Generation Services in India | MOTSB2B";
const DESCRIPTION =
  "Explore MOTSB2B's B2B services in India — lead generation, appointment setting, ABM, sales outsourcing, market research, and digital visibility.";
const PATH = "https://glass-foundation.lovable.app/services";

const SERVICES = [
  {
    title: "B2B Lead Generation",
    body: "Qualified B2B leads from targeted outreach and verified prospect data.",
    href: "/services/b2b-lead-generation",
  },
  {
    title: "B2B Appointment Setting",
    body: "Booked, qualified meetings with real decision-makers.",
    href: "/services/b2b-appointment-setting",
  },
  {
    title: "Account-Based Marketing",
    body: "Personalized campaigns that win high-value accounts.",
    href: "/services/account-based-marketing",
  },
  {
    title: "Sales Outsourcing",
    body: "An expert B2B sales team, without the overhead.",
    href: "/services/sales-outsourcing",
  },
  {
    title: "Market Research & Account Mapping",
    body: "Target the right accounts with data, not guesswork.",
    href: "/services/market-research-account-mapping",
  },
  {
    title: "Digital Visibility & Authority",
    body: "Build trust and attract qualified inbound demand.",
    href: "/services/digital-visibility-authority",
  },
];

const INTRO = [
  "Most B2B companies in India do not have a demand problem — they have an execution problem. The market is there, the product works, and referrals arrive occasionally, but nothing about the pipeline is predictable enough to plan a year around.",
  "Our services exist to fix that. Each one addresses a specific point in the B2B growth journey: finding the right accounts, reaching the people who decide, converting interest into meetings, and building the credibility that makes every other conversation easier. They work individually, and they compound when combined.",
];

const CHOOSE = [
  {
    title: "You need more qualified leads",
    body: "Start with B2B Lead Generation. We define your ideal customer profile, build a verified prospect list, and run multi-channel outreach that surfaces genuine requirements rather than raw contacts.",
  },
  {
    title: "You have leads but not enough meetings",
    body: "Choose B2B Appointment Setting. We qualify prospects against your criteria, handle scheduling and reminders, and hand your reps fully briefed conversations that are likely to convert.",
  },
  {
    title: "You are chasing a small list of big accounts",
    body: "Account-Based Marketing is the right fit. We engage every stakeholder in the buying committee with personalised messaging instead of hoping a single contact champions you internally.",
  },
  {
    title: "You do not know which accounts to pursue",
    body: "Begin with Market Research & Account Mapping. Targeting decisions drive every downstream result, so we map the market, score accounts, and identify the people who influence each purchase.",
  },
  {
    title: "You lack sales capacity in-house",
    body: "Sales Outsourcing gives you a trained B2B sales function without hiring, onboarding, and managing a team — running your process, using your messaging, reporting into your leadership.",
  },
  {
    title: "Buyers do not recognise your brand",
    body: "Digital Visibility & Authority builds the credibility B2B buyers check before they reply, so outbound lands warmer and inbound enquiries arrive better informed.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Which service should we start with?",
    a: "It depends on where your pipeline breaks. If you lack qualified prospects, start with lead generation. If prospects exist but meetings do not, start with appointment setting. If you are unsure which accounts to pursue at all, begin with market research and account mapping.",
  },
  {
    q: "Can services be combined?",
    a: "Yes, and they usually are. Research feeds targeting, targeting feeds outreach, outreach feeds appointments, and visibility improves response rates across all of them. Most engagements begin with one service and expand once early results are clear.",
  },
  {
    q: "Do you work with companies outside India?",
    a: "Our team is based in Pune and we run campaigns for Indian companies selling domestically as well as those targeting international buyers. Targeting, messaging, and calling windows are adjusted to the market you sell into.",
  },
  {
    q: "How quickly do engagements start producing results?",
    a: "Research and list building typically take the first one to two weeks. Conversations begin shortly after outreach starts, and meeting volume builds as messaging is refined against real responses over the following weeks.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MOTSB2B",
  url: "https://glass-foundation.lovable.app/",
  description: DESCRIPTION,
};

const ITEM_LIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "B2B Sales & Lead Generation Services",
  itemListElement: SERVICES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.title,
    url: s.href,
  })),
};

export const Route = createFileRoute("/services/")({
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
      { type: "application/ld+json", children: JSON.stringify(ORGANIZATION_SCHEMA) },
      { type: "application/ld+json", children: JSON.stringify(ITEM_LIST_SCHEMA) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_SCHEMA) },
    ],
  }),
  component: ServicesHubPage,
});

function ServicesHubPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        {/* 1 — HERO */}
        <Section className="pt-[clamp(8rem,14vw,11rem)]" innerClassName="flex flex-col items-start gap-6">
          <Rise>
            <Pill>
              <span className="size-1.5 rounded-full bg-accent glow-accent" />
              Our Services
            </Pill>
          </Rise>
          <Rise>
            <h1 className="text-balance">
              B2B Lead Generation &amp; Sales Execution Services in India
            </h1>
          </Rise>
          <Rise>
            <h2 className="text-balance text-[1.35rem] font-medium text-text-body md:text-[1.6rem]">
              Everything you need to build a predictable sales pipeline
            </h2>
          </Rise>
          <Rise>
            <p className="max-w-xl text-[1.0625rem] text-text-body">
              From finding the right prospects to booking qualified meetings and closing revenue,
              our services cover the full B2B growth journey. Explore how we help you grow.
            </p>
          </Rise>
        </Section>

        <ServiceProse paragraphs={INTRO} />

        {/* 2 — SERVICES GRID */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading title="Our Services" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Rise key={s.title}>
                <a href={s.href} className="block h-full">
                  <GlassCard className="flex h-full flex-col gap-3 p-7">
                    <h3 className="text-[1.1rem]">{s.title}</h3>
                    <p className="text-sm text-text-body">{s.body}</p>
                  </GlassCard>
                </a>
              </Rise>
            ))}
          </div>
        </Section>

        {/* 2b — HOW TO CHOOSE */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Choosing a service"
            title="Which Service Is Right for You?"
            subline="Pick the starting point that matches where your pipeline currently breaks."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CHOOSE.map((c) => (
              <Rise key={c.title}>
                <GlassCard className="flex h-full flex-col gap-3 p-7">
                  <h3 className="text-[1.1rem]">{c.title}</h3>
                  <p className="text-sm text-text-body">{c.body}</p>
                </GlassCard>
              </Rise>
            ))}
          </div>
        </Section>

        {/* 3 — EXECUTION PROCESS */}
        <ProcessStrip eyebrow="How we run it" title="Our Execution Process" />

        <ServiceFaqs title="Frequently Asked Questions" items={FAQS} />

        {/* 4 — FINAL CTA */}
        <ServiceFinalCta heading="Build Your B2B Pipeline" ctaLabel="Get a B2B Pipeline" />
      </main>
      <Footer />
    </div>
  );
}
