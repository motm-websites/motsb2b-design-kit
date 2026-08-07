import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  Cpu,
  Factory,
  Filter,
  Fuel,
  Gauge,
  Globe,
  Handshake,
  Layers,
  ListChecks,
  Package,
  Quote,
  Search,
  Send,
  Settings2,
  Target,
  Users,
  Wrench,
} from "lucide-react";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { Placeholder } from "@/components/ui/placeholder";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroPipeline from "@/assets/hero-pipeline.jpg";

const FAQS = [
  {
    q: "[REPLACE] How long does it take to start seeing qualified B2B leads?",
    a: "[REPLACE] Most engagements begin outreach within two to three weeks of kickoff, after ICP definition and prospect list build are signed off.",
  },
  {
    q: "[REPLACE] Which industries do you run lead generation for?",
    a: "[REPLACE] We focus on manufacturing, industrial engineering, energy, electronics, industrial services and B2B technology across India.",
  },
  {
    q: "[REPLACE] How is a qualified lead or meeting defined?",
    a: "[REPLACE] Qualification criteria are agreed with you before launch, covering company profile, decision-maker seniority, budget signals and stated intent.",
  },
];

const SERVICES = [
  {
    label: "Lead Generation",
    sub: "Qualified B2B leads from targeted outreach.",
    href: "/services/b2b-lead-generation",
    Icon: Target,
  },
  {
    label: "Appointment Setting",
    sub: "Booked meetings with real decision-makers.",
    href: "/services/b2b-appointment-setting",
    Icon: CalendarCheck,
  },
  {
    label: "Account-Based Marketing",
    sub: "Personalized campaigns for high-value accounts.",
    href: "/services/account-based-marketing",
    Icon: Layers,
  },
  {
    label: "Sales Outsourcing",
    sub: "An expert B2B sales team, on demand.",
    href: "/services/sales-outsourcing",
    Icon: Handshake,
  },
  {
    label: "Market Research & Account Mapping",
    sub: "Know your market and target accounts.",
    href: "/services/market-research-account-mapping",
    Icon: Search,
  },
  {
    label: "Digital Visibility & Authority",
    sub: "Build trust and inbound demand online.",
    href: "/services/digital-visibility-authority",
    Icon: Globe,
  },
];

const PROCESS = [
  { label: "Understand", Icon: Users },
  { label: "Identify ICP", Icon: Target },
  { label: "Build Prospects", Icon: Layers },
  { label: "Outreach", Icon: Send },
  { label: "Qualify", Icon: Filter },
  { label: "Report", Icon: BarChart3 },
];

const INDUSTRIES = [
  {
    label: "Manufacturing and Industrial Machinery",
    href: "/industries/manufacturing-industrial-machinery",
    Icon: Factory,
  },
  {
    label: "Precision Manufacturing and Engineering",
    href: "/industries/precision-manufacturing-engineering",
    Icon: Settings2,
  },
  { label: "Pumps, Valves and Compressors", href: "/industries/pumps-valves-compressors", Icon: Gauge },
  { label: "Energy and Renewables", href: "/industries/energy-renewables", Icon: Fuel },
  { label: "Electronics and Electricals", href: "/industries/electronics-electricals", Icon: Cpu },
  {
    label: "Industrial and Professional Services",
    href: "/industries/industrial-professional-services",
    Icon: Wrench,
  },
  { label: "B2B Technology and SaaS", href: "/industries/b2b-technology-saas", Icon: Globe },
  { label: "Packaging Equipment", href: "/industries/packaging-equipment", Icon: Package },
  { label: "Engineering Products", href: "/industries/engineering-products", Icon: ListChecks },
];

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MOTSB2B",
  url: "/",
  description:
    "B2B lead generation, appointment setting and sales execution for industrial and technology companies across India.",
  areaServed: "IN",
  sameAs: [
    "https://www.linkedin.com",
    "https://x.com",
    "https://www.facebook.com",
    "https://www.instagram.com",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "hello@motsb2b.com",
      telephone: "+91-00000-00000",
      areaServed: "IN",
      availableLanguage: ["en"],
    },
  ],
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "B2B Lead Generation & Sales Execution in India | MOTSB2B" },
      {
        name: "description",
        content:
          "MOTSB2B builds predictable sales pipelines with targeted B2B lead generation, appointment setting and sales execution across India.",
      },
      { property: "og:title", content: "B2B Lead Generation & Sales Execution in India | MOTSB2B" },
      {
        property: "og:description",
        content:
          "Targeted B2B lead generation, appointment setting and sales execution for industrial and technology companies across India.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ORGANIZATION_SCHEMA) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_SCHEMA) },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <div className="mesh-bg" aria-hidden />
      <div className="noise-overlay" aria-hidden />

      <Nav />

      <main className="pt-24">
        {/* 1 — HERO */}
        <Section innerClassName="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col items-start gap-7">
            <Rise>
              <Pill>
                <span className="size-1.5 rounded-full bg-accent glow-accent" />
                B2B Lead Generation · India
              </Pill>
            </Rise>
            <Rise>
              <h1 className="max-w-2xl text-balance text-[clamp(2.25rem,3.6vw,3.5rem)]">
                Build a Predictable Sales Pipeline with Targeted B2B Lead Generation and Sales
                Execution Across India
              </h1>
            </Rise>
            <Rise>
              <Button variant="primary" size="pillLg" asChild>
                <a href="/contact">
                  Get a B2B Pipeline
                  <ArrowRight className="size-4" />
                </a>
              </Button>
            </Rise>
          </div>

          <Rise>
            <GlassCard className="overflow-hidden p-2" hover={false}>
              <img
                src={heroPipeline}
                width={1200}
                height={912}
                alt="Visualising a qualified sales pipeline — B2B Lead Generation — MOTSB2B"
                className="aspect-[4/3] w-full rounded-[14px] object-cover"
              />
            </GlassCard>
          </Rise>
        </Section>

        {/* Trust badge strip */}
        <section className="px-6 pb-[clamp(3rem,6vw,5rem)] md:px-8">
          <div className="mx-auto w-full max-w-[1200px]">
            <GlassCard className="grid gap-6 p-6 md:grid-cols-3 md:items-center" hover={false}>
              <div className="flex flex-col gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
                  Clients
                </span>
                <div className="flex flex-wrap gap-2">
                  {[1, 2, 3, 4].map((i) => (
                    <span
                      key={i}
                      className="flex h-9 w-24 items-center justify-center rounded-full border border-dashed border-[var(--border-strong)] text-[0.65rem] uppercase tracking-[0.1em] text-text-muted"
                    >
                      Logo
                    </span>
                  ))}
                </div>
                <span className="text-xs text-text-muted">[REPLACE — client logos]</span>
              </div>

              <div className="flex flex-col gap-2 md:border-l md:border-[var(--border-soft)] md:pl-8">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
                  Our Experts
                </span>
                <span className="text-3xl font-semibold tracking-[-0.02em] text-text">[00]+</span>
                <span className="text-xs text-text-muted">[REPLACE — expert count]</span>
              </div>

              <div className="flex flex-col gap-3 md:border-l md:border-[var(--border-soft)] md:pl-8">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
                  Industries We Worked
                </span>
                <div className="flex flex-wrap gap-2">
                  {["Manufacturing", "Energy", "Electronics", "SaaS"].map((i) => (
                    <span
                      key={i}
                      className="rounded-full border border-[var(--border-soft)] bg-white/[0.045] px-3 py-1.5 text-xs text-text-body"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* 2 — existing landing content slot */}
        <Section>
          <Rise>
            <GlassCard className="p-10" hover={false}>
              <h2 className="text-[1.75rem]">Section 2 — existing landing content</h2>
              <Placeholder
                className="mt-6"
                label="Existing Section 2 landing content — paste here"
              />
            </GlassCard>
          </Rise>
        </Section>

        {/* 3 — SERVICES */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading eyebrow="What we do" title="Our Services" />
          <div className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-3 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
            {SERVICES.map(({ label, sub, href, Icon }) => (
              <Rise key={label} className="min-w-[80%] snap-start sm:min-w-[55%] md:min-w-0">
                <a href={href} className="block h-full">
                  <GlassCard className="group flex h-full flex-col gap-4 p-7">
                    <span className="inline-flex size-10 items-center justify-center rounded-[14px] bg-white/5">
                      <Icon className="size-4 text-accent glow-accent" />
                    </span>
                    <h3 className="text-[1.25rem]">{label}</h3>
                    <p className="text-sm text-text-body">{sub}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm text-accent">
                      Explore
                      <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </GlassCard>
                </a>
              </Rise>
            ))}
          </div>
        </Section>

        {/* 4 — EXECUTION PROCESS */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading eyebrow="How we run it" title="Our Execution Process" />
          <div className="-mx-6 flex items-stretch gap-2 overflow-x-auto px-6 pb-3 md:mx-0 md:justify-between md:overflow-visible md:px-0 md:pb-0">
            {PROCESS.map(({ label, Icon }, i) => (
              <Rise key={label} className="flex shrink-0 items-center gap-2 md:min-w-0 md:flex-1 md:shrink">
                <GlassCard className="flex min-w-[9.5rem] flex-1 flex-col items-center gap-3 px-4 py-6 text-center md:min-w-0">
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-white/5">
                    <Icon className="size-4 text-accent glow-accent" />
                  </span>
                  <span className="text-sm font-semibold tracking-[-0.01em] text-text">
                    {label}
                  </span>
                </GlassCard>
                {i < PROCESS.length - 1 ? (
                  <ArrowRight className="size-4 shrink-0 text-text-muted" aria-hidden />
                ) : null}
              </Rise>
            ))}
          </div>
        </Section>

        {/* 5 — INDUSTRIES */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading eyebrow="Where we operate" title="Industries We Serve" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map(({ label, href, Icon }) => (
              <Rise key={label}>
                <a href={href} className="block h-full">
                  <GlassCard className="flex h-full items-center gap-4 p-5">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[14px] bg-white/5">
                      <Icon className="size-4 text-accent glow-accent" />
                    </span>
                    <span className="text-sm font-medium text-text">{label}</span>
                  </GlassCard>
                </a>
              </Rise>
            ))}
          </div>
        </Section>

        {/* 6 — WHY MOTSB2B */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading eyebrow="The difference" title="Why MOTSB2B" />
          <Rise>
            <GlassCard className="grid gap-6 p-8 md:grid-cols-2" hover={false}>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex gap-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[14px] bg-white/5">
                    <span className="size-2 rounded-full bg-accent glow-accent" />
                  </span>
                  <Placeholder
                    className="w-full items-start text-left"
                    label={`Why MOTSB2B point ${i} — icon + short point from current landing page`}
                  />
                </div>
              ))}
            </GlassCard>
          </Rise>
        </Section>

        {/* 7 — CASE STUDIES */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Proof"
            title="Case Studies"
            sub="Selected engagements and the pipeline they produced."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Rise key={i}>
                <a href="/case-studies" className="block h-full">
                  <GlassCard className="flex h-full flex-col gap-5 p-6">
                    <div className="flex aspect-[16/10] items-center justify-center rounded-[14px] border border-dashed border-[var(--border-strong)] bg-white/[0.02] text-xs text-text-muted">
                      [REPLACE — thumbnail]
                    </div>
                    <span className="text-3xl font-semibold tracking-[-0.02em] text-text">
                      [Metric]
                    </span>
                    <Placeholder
                      className="items-start text-left"
                      label={`Case study ${i} — title and outcome`}
                    />
                    <span className="mt-auto inline-flex items-center gap-1.5 text-sm text-accent">
                      View case studies <ArrowRight className="size-3.5" />
                    </span>
                  </GlassCard>
                </a>
              </Rise>
            ))}
          </div>
        </Section>

        {/* 8 — LATEST INSIGHTS */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading eyebrow="Reading" title="Latest Insights" />
          <div className="grid gap-5 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Rise key={i}>
                <a href="/insights" className="block h-full">
                  <GlassCard className="flex h-full flex-col gap-5 p-6">
                    <div className="flex aspect-[16/9] items-center justify-center rounded-[14px] border border-dashed border-[var(--border-strong)] bg-white/[0.02] text-xs text-text-muted">
                      [REPLACE — post thumbnail]
                    </div>
                    <span className="text-xs uppercase tracking-[0.14em] text-text-muted">
                      [Date]
                    </span>
                    <Placeholder
                      className="items-start text-left"
                      label={`Insight ${i} — post title`}
                    />
                  </GlassCard>
                </a>
              </Rise>
            ))}
          </div>
        </Section>

        {/* 9 — CLIENT REVIEWS */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading eyebrow="Voices" title="Client Reviews" />
          <div className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-3 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
            {[1, 2, 3].map((i) => (
              <Rise key={i} className="min-w-[85%] snap-start md:min-w-0">
                <GlassCard className="flex h-full flex-col gap-5 p-7">
                  <Quote className="size-5 text-accent glow-accent" />
                  <Placeholder
                    className="items-start text-left"
                    label={`Testimonial ${i} — quote text`}
                  />
                  <div className="mt-auto flex items-center gap-3 pt-2">
                    <span className="flex size-10 items-center justify-center rounded-full border border-dashed border-[var(--border-strong)] text-[0.6rem] text-text-muted">
                      Logo
                    </span>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-text">[Name]</span>
                      <span className="text-xs text-text-muted">[Company]</span>
                    </div>
                  </div>
                </GlassCard>
              </Rise>
            ))}
          </div>
        </Section>

        {/* 10 — FAQs */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading eyebrow="Answers" title="Frequently Asked Questions" />
          <Rise>
            <GlassCard className="px-7 py-2" hover={false}>
              <Accordion type="single" collapsible className="w-full">
                {FAQS.map((f, i) => (
                  <AccordionItem
                    key={f.q}
                    value={`faq-${i}`}
                    className="border-[var(--border-soft)]"
                  >
                    <AccordionTrigger className="text-left text-base text-text hover:no-underline">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-text-body">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </GlassCard>
          </Rise>
        </Section>

        {/* 11 — FINAL CTA */}
        <Section>
          <Rise>
            <GlassCard
              hover={false}
              className="relative overflow-hidden px-8 py-[clamp(3.5rem,7vw,6rem)] text-center"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-80 w-[70%] rounded-full opacity-70 blur-[90px]"
                style={{ background: "var(--accent-glow)" }}
              />
              <div className="relative flex flex-col items-center gap-7">
                <h2 className="max-w-2xl text-balance">Build Your B2B Pipeline</h2>
                <Button variant="primary" size="pillLg" asChild>
                  <a href="/contact">
                    Get a B2B Pipeline
                    <ArrowRight className="size-4" />
                  </a>
                </Button>
              </div>
            </GlassCard>
          </Rise>
        </Section>
      </main>

      <Footer />
    </>
  );
}
