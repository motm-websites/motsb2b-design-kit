import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Users,
  Target,
  Repeat,
  MessageSquare,
  ShieldCheck,
  Database,
  CheckCircle2,
} from "lucide-react";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";

import { ServiceFinalCta } from "@/components/service/sections";

const TITLE = "About MOTSB2B | Your B2B Growth Partner in India";
const DESCRIPTION =
  "Learn about MOTSB2B, a B2B growth partner in India delivering lead generation, appointment setting, and sales execution for industrial and technology companies.";
const PATH = "https://glass-foundation.lovable.app/about";

const WORKING_MODEL = [
  { Icon: Users, label: "Align with your internal team" },
  { Icon: Target, label: "Understand your priorities" },
  { Icon: Repeat, label: "Execute consistently" },
  { Icon: MessageSquare, label: "Maintain regular communication" },
];

const ENSURES = [
  { Icon: ShieldCheck, label: "Work continues without disruption" },
  { Icon: Database, label: "Knowledge is retained within the system" },
  { Icon: CheckCircle2, label: "Execution remains consistent" },
];

const STATS = [
  { label: "Clients Served", value: "20+" },
  { label: "Meetings Booked", value: "500+" },
  { label: "Industries Served", value: "9" },
  { label: "Pipeline Generated", value: "Growing" },
];

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MOTSB2B",
  url: "https://glass-foundation.lovable.app/",
  description: DESCRIPTION,
};

const ABOUT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: TITLE,
  description: DESCRIPTION,
  url: PATH,
};

export const Route = createFileRoute("/about")({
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
      { type: "application/ld+json", children: JSON.stringify(ABOUT_PAGE_SCHEMA) },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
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
              About Us
            </Pill>
          </Rise>
          <Rise>
            <h1 className="text-balance">About MOTSB2B</h1>
          </Rise>
          <Rise>
            <h2 className="text-balance text-[1.35rem] font-medium text-text-body md:text-[1.6rem]">
              Your B2B Growth Partner in India
            </h2>
          </Rise>
          <Rise className="w-full">
            <GlassCard hover={false} className="w-full p-8 md:p-10">
              <p className="text-[1.0625rem] leading-relaxed text-text-body">
                MOTSB2B is the B2B growth division of MOTM Technologies, built to help Indian
                manufacturers, engineering companies, and complex B2B businesses grow through
                targeted lead generation and sales execution. We combine industrial and technical
                understanding with a disciplined, accountable process — research, outreach,
                qualification, and reporting operating as one connected system. Our goal is simple:
                turn scattered sales activity into a predictable pipeline of qualified
                opportunities.
              </p>
            </GlassCard>
          </Rise>
        </Section>

        {/* 2 — STATS STRIP */}
        <Section innerClassName="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map(({ label, value }) => (
            <Rise key={label}>
              <GlassCard className="flex h-full flex-col gap-3 p-7">
                <span className="text-4xl font-semibold tracking-tight text-accent">{value}</span>
                <h3 className="text-[1.05rem]">{label}</h3>
              </GlassCard>
            </Rise>
          ))}
        </Section>

        {/* 3 — TEAM (structured team) */}
        <Section id="team" innerClassName="flex flex-col gap-14">
          <SectionHeading
            eyebrow="Team"
            title="A Team That Functions As Your Internal Growth Engine"
            sub="Behind every execution is a structured team that understands industrial businesses, markets, and buying behavior."
          />

          <Rise className="w-full">
            <GlassCard hover={false} className="flex w-full flex-col gap-4 p-8 md:p-10">
              <Pill>Structured Team</Pill>
              <h3>Not Dependent On Individuals. Built For Consistency.</h3>
              <p className="text-[1.0625rem] leading-relaxed text-text-body">
                Growth cannot depend on one person. It requires a structured team that can
                understand your business, execute consistently, and manage multiple activities
                together without gaps. A single individual cannot handle the complexity of
                continuous execution, which is why a system-driven approach becomes critical to
                ensure stability and continuity. With a structured team, it becomes possible to
                maintain continuity without disruption, even when multiple activities run in
                parallel — keeping execution consistent and aligned with your business needs.
              </p>
            </GlassCard>
          </Rise>

          <div className="flex flex-col gap-8">
            <Rise>
              <div className="flex flex-col gap-3">
                <Pill>Working Model</Pill>
                <h3>Working As Your Extended Team</h3>
                <p className="max-w-3xl text-[1.0625rem] text-text-body">
                  To overcome growth challenges, businesses need a structured, connected approach
                  that aligns every aspect of execution.
                </p>
              </div>
            </Rise>
            <Rise className="w-full">
              <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
                {WORKING_MODEL.map(({ Icon, label }, i) => (
                  <div key={label} className="flex items-center gap-3 lg:flex-1">
                    <div className="glass-card flex w-full items-center gap-3 p-5">
                      <Icon className="size-5 shrink-0 text-accent" />
                      <span className="text-sm font-semibold text-text">{label}</span>
                    </div>
                    {i < WORKING_MODEL.length - 1 ? (
                      <ArrowRight className="size-5 shrink-0 rotate-90 text-accent lg:rotate-0" />
                    ) : null}
                  </div>
                ))}
              </div>
            </Rise>
          </div>

          <div className="flex flex-col gap-6">
            <Rise>
              <Pill>What Our Team Structure Ensures</Pill>
            </Rise>
            <div className="grid gap-5 sm:grid-cols-3">
              {ENSURES.map(({ Icon, label }) => (
                <Rise key={label}>
                  <GlassCard className="flex h-full flex-col gap-3 p-7">
                    <Icon className="size-5 text-accent" />
                    <span className="text-[1.05rem] font-semibold text-text">{label}</span>
                  </GlassCard>
                </Rise>
              ))}
            </div>
          </div>
        </Section>



        {/* 4 — FINAL CTA */}
        <ServiceFinalCta heading="Build Your B2B Pipeline" ctaLabel="Get a B2B Pipeline" />
      </main>
      <Footer />
    </div>
  );
}
