import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { Button } from "@/components/ui/button";
import { ServiceFinalCta } from "@/components/service/sections";

const TITLE = "Careers at MOTSB2B | B2B Sales & Growth Jobs in India";
const DESCRIPTION =
  "Explore careers at MOTSB2B. Build your career in B2B sales, lead generation, and growth with a team that runs pipeline programmes across India.";
const PATH = "https://glass-foundation.lovable.app/careers";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MOTSB2B",
  url: "https://glass-foundation.lovable.app/",
  description: DESCRIPTION,
};

export const Route = createFileRoute("/careers")({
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
    scripts: [{ type: "application/ld+json", children: JSON.stringify(ORGANIZATION_SCHEMA) }],
  }),
  component: CareersPage,
});

const INTRO = [
  "MOTSB2B is a B2B growth partner for manufacturers, engineering firms, and technology companies across India. Our work is research-led and outcome-driven: we find the accounts worth pursuing, reach the people who decide, and hand our clients conversations that can actually close.",
  "We hire people who are curious about how businesses buy, comfortable with detail, and willing to be measured on results. In return you get direct exposure to senior decision-makers, structured training on B2B sales systems, and a team that documents what works instead of guessing.",
];

const ROLES = [
  {
    title: "B2B Lead Generation Executive",
    location: "Pune, Maharashtra (Hybrid)",
    type: "Full-time",
    body: "Research target accounts, build verified prospect lists, and run personalised email and LinkedIn outreach for client campaigns. Suited to someone with 0–2 years of experience who writes clearly and enjoys structured research.",
  },
  {
    title: "Appointment Setting Specialist",
    location: "Pune, Maharashtra (Hybrid)",
    type: "Full-time",
    body: "Own multi-channel follow-up and qualification calls, confirm meetings against agreed criteria, and keep CRM records clean. Requires 1–3 years of B2B calling or inside-sales experience and confident spoken English.",
  },
  {
    title: "Market Research Analyst",
    location: "Remote (India)",
    type: "Full-time / Contract",
    body: "Size markets, map account hierarchies and decision-makers, and turn findings into sales-ready briefs. Strong secondary research skills and comfort with spreadsheets and data validation are essential.",
  },
];

const CULTURE = [
  {
    title: "Learn the whole system",
    body: "Everyone sees the full pipeline — ICP definition, research, outreach, qualification, and reporting — not just one isolated task.",
  },
  {
    title: "Measured on outcomes",
    body: "Performance is judged on qualified conversations and client results, with clear targets and weekly feedback rather than activity theatre.",
  },
  {
    title: "Industrial depth",
    body: "You will work across manufacturing, energy, electronics, and technology accounts, and build genuine domain knowledge that transfers anywhere in B2B.",
  },
];

function CareersPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        {/* 1 — HERO */}
        <Section
          className="pt-[clamp(8rem,14vw,11rem)]"
          innerClassName="flex flex-col items-start gap-6"
        >
          <Rise>
            <Pill>
              <span className="size-1.5 rounded-full bg-accent glow-accent" />
              Careers
            </Pill>
          </Rise>
          <Rise>
            <h1 className="text-balance">Careers at MOTSB2B</h1>
          </Rise>
          <Rise>
            <h2 className="text-balance text-[1.35rem] font-medium text-text-body md:text-[1.6rem]">
              Build your career in B2B sales and growth
            </h2>
          </Rise>
          <Rise className="w-full">
            <GlassCard hover={false} className="flex w-full flex-col gap-4 p-8 md:p-10">
              {INTRO.map((p) => (
                <p key={p} className="max-w-3xl text-[1.0625rem] text-text-body">
                  {p}
                </p>
              ))}
            </GlassCard>
          </Rise>
        </Section>

        {/* 2 — WHY JOIN */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading title="Why Work With Us" />
          <div className="grid gap-4 md:grid-cols-3">
            {CULTURE.map((c) => (
              <Rise key={c.title}>
                <GlassCard className="flex h-full flex-col gap-3 p-6 md:p-8">
                  <h3 className="text-[1.25rem]">{c.title}</h3>
                  <p className="text-[1.0625rem] text-text-body">{c.body}</p>
                </GlassCard>
              </Rise>
            ))}
          </div>
        </Section>

        {/* 3 — OPEN ROLES */}
        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading title="Open Roles" />
          <div className="flex flex-col gap-4">
            {ROLES.map((r) => (
              <Rise key={r.title}>
                <GlassCard className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
                  <div className="flex flex-1 flex-col gap-3">
                    <h3 className="text-[1.35rem]">{r.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      <Pill>{r.location}</Pill>
                      <Pill>{r.type}</Pill>
                    </div>
                    <p className="max-w-2xl text-[1.0625rem] text-text-body">{r.body}</p>
                  </div>
                  <Button variant="primary" size="pill" asChild>
                    <a href="/contact">Apply</a>
                  </Button>
                </GlassCard>
              </Rise>
            ))}
          </div>
        </Section>


        {/* 3 — FINAL CTA */}
        <ServiceFinalCta
          heading="Don't see your role? Get in touch"
          ctaLabel="Get in touch"
          ctaHref="/contact"
        />
      </main>
      <Footer />
    </div>
  );
}
