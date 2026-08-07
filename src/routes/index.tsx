import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarCheck,
  Cpu,
  Factory,
  Fuel,
  Gauge,
  Globe,
  Handshake,
  Layers,
  ListChecks,
  Package,
  Quote,
  Search,
  Settings2,
  Target,
  Wrench,
} from "lucide-react";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { ProcessStrip } from "@/components/layout/process-strip";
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
    q: "What is B2B lead generation?",
    a: "B2B lead generation is the process of identifying, reaching and qualifying companies that may need your product or service. A complete programme includes market selection, account research, decision-maker mapping, outreach, qualification and follow-up — not just sharing contact data.",
  },
  {
    q: "How is MOTSB2B different from a database provider?",
    a: "A database gives you contacts. We build pipeline. We research accounts, personalize outreach, qualify interest, and hand your team meetings that are actually ready for a sales conversation.",
  },
  {
    q: "Which industries does MOTSB2B serve?",
    a: "We focus on manufacturing, engineering, industrial, energy, electronics, packaging, professional services, and B2B technology companies with complex, multi-stakeholder sales.",
  },
  {
    q: "How soon can we expect results?",
    a: "Setup and research take the first few weeks. Most engagements begin generating qualified conversations within the first 30–90 days, depending on market and targeting.",
  },
  {
    q: "Do you work with our existing sales team?",
    a: "Yes. We operate as an extension of your team — we generate and qualify opportunities, and hand them over for your team to close.",
  },
];

const WHY_POINTS = [
  {
    Icon: Factory,
    title: "Industrial & Technical Understanding",
    body: "We speak the language of engineers, procurement, and technical buyers, not generic sales scripts.",
  },
  {
    Icon: Layers,
    title: "One Accountable System",
    body: "Research, outreach, qualification, and reporting run as a single connected process, not disconnected tasks.",
  },
  {
    Icon: Cpu,
    title: "Human + AI-Enabled Execution",
    body: "Automation adds speed and consistency while human judgment protects relevance and quality.",
  },
  {
    Icon: CalendarCheck,
    title: "Weekly Accountability",
    body: "Targeting, activity, meetings, and next actions are reviewed with you every week.",
  },
];

const CASE_STUDIES = [
  {
    metric: "40+ qualified meetings",
    title: "Industrial Machinery Manufacturer Builds a Predictable Pipeline",
    body: "A mid-sized industrial machinery manufacturer relied heavily on referrals and trade shows. We defined their ideal customer profile, mapped decision-makers across target plants, and ran multi-channel outreach — generating a steady flow of qualified meetings with procurement and technical buyers over the engagement.",
    image: "/case-study-thumb-1.png",
    alt: "Reviewing a qualified meetings pipeline — Manufacturing and Industrial Machinery — MOTSB2B",
  },
  {
    metric: "3x reply rate",
    title: "Engineering Products Supplier Reaches the Right Technical Buyers",
    body: "An engineering products supplier struggled to get past gatekeepers. By personalizing outreach to engineers and quality teams and validating every contact before contact, we significantly improved response rates and opened conversations with accounts they couldn't previously reach.",
    image: "/case-study-thumb-2.png",
    alt: "Personalising outreach to technical buyers — Engineering Products — MOTSB2B",
  },
  {
    metric: "Full sales pipeline in 90 days",
    title: "B2B SaaS Company Scales Outbound Without Hiring",
    body: "A B2B SaaS company needed pipeline but wanted to avoid the cost of building an internal SDR team. We deployed an outsourced outreach engine — prospecting, qualifying, and booking demos with high-fit accounts — giving them a working pipeline within the first 90 days.",
    image: "/case-study-thumb-3.png",
    alt: "Scaling outbound demos without hiring — B2B Technology and SaaS — MOTSB2B",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "They understood our technical buyers better than agencies we'd worked with before. The meetings were genuinely qualified, not just numbers.",
    role: "Sales Head",
    sector: "Industrial Manufacturing",
  },
  {
    quote: "For the first time our pipeline feels predictable. We know what's coming and why.",
    role: "Founder",
    sector: "Engineering Products",
  },
  {
    quote:
      "The weekly reporting made everything transparent. We always knew exactly where things stood.",
    role: "Director",
    sector: "B2B Technology",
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
                Build a Predictable Sales Pipeline with{" "}
                <span className="text-accent">Targeted B2B Lead Generation</span> and Sales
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
                      className="rounded-full border border-[var(--border-soft)] bg-[var(--surface-2)] px-3 py-1.5 text-xs text-text-body"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* 2 — WHY IT MATTERS */}
        <Section innerClassName="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Why it matters"
            title="Most B2B Companies Don't Lack Effort — They Lack a System"
          />
          <Rise>
            <p className="max-w-3xl text-[1.0625rem] text-text-body">
              Sales teams stay busy, but pipeline stays unpredictable. Leads arrive in bursts,
              follow-ups slip, and good opportunities go cold in long buying cycles. MOTSB2B
              replaces scattered activity with one accountable execution system — from choosing the
              right accounts to booking qualified meetings — so growth becomes repeatable instead of
              accidental.
            </p>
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
                    <span className="inline-flex size-10 items-center justify-center rounded-[14px] bg-[var(--hover-tint)]">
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
        <ProcessStrip />


        {/* 5 — INDUSTRIES */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading eyebrow="Where we operate" title="Industries We Serve" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map(({ label, href, Icon }) => (
              <Rise key={label}>
                <a href={href} className="block h-full">
                  <GlassCard className="flex h-full items-center gap-4 p-5">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[14px] bg-[var(--hover-tint)]">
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
              {WHY_POINTS.map(({ Icon, title, body }) => (
                <div key={title} className="flex gap-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[14px] bg-[var(--hover-tint)]">
                    <Icon className="size-4 text-accent glow-accent" />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-[1.0625rem]">{title}</h3>
                    <p className="text-sm text-text-body">{body}</p>
                  </div>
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
            {CASE_STUDIES.map((cs) => (
              <Rise key={cs.title}>
                <a href="/case-studies" className="block h-full">
                  <GlassCard className="flex h-full flex-col gap-5 p-6">
                    <img
                      src={cs.image}
                      loading="lazy"
                      width={800}
                      height={500}
                      alt={cs.alt}
                      className="aspect-[16/10] w-full rounded-[14px] object-cover"
                    />
                    <span className="text-3xl font-semibold tracking-[-0.02em] text-text">
                      {cs.metric}
                    </span>
                    <h3 className="text-[1.15rem]">{cs.title}</h3>
                    <p className="text-sm text-text-body">{cs.body}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm text-accent">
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
            {INSIGHT_POSTS.slice(0, 3).map((post, i) => (
              <Rise key={post.slug}>
                <a href={`/insights/${post.slug}`} className="block h-full">
                  <GlassCard className="flex h-full flex-col gap-5 p-6">
                    <img
                      src={`/insight-thumb-${i + 1}.png`}
                      loading="lazy"
                      width={800}
                      height={450}
                      alt={post.coverAlt}
                      className="aspect-[16/9] w-full rounded-[14px] object-cover"
                    />
                    <span className="text-xs uppercase tracking-[0.14em] text-text-muted">
                      {post.date}
                    </span>
                    <h3 className="text-[1.15rem]">{post.title}</h3>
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
            {TESTIMONIALS.map((t) => (
              <Rise key={t.quote} className="min-w-[85%] snap-start md:min-w-0">
                <GlassCard className="flex h-full flex-col gap-5 p-7">
                  <Quote className="size-5 text-accent glow-accent" />
                  <p className="text-[1.0625rem] text-text-body">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-auto flex flex-col pt-2">
                    <span className="text-sm font-medium text-text">{t.role}</span>
                    <span className="text-xs text-text-muted">{t.sector}</span>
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
