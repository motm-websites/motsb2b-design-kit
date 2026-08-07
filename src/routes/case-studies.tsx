import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { ServiceFinalCta } from "@/components/service/sections";

const TITLE = "B2B Case Studies | Proven Growth Results — MOTSB2B";
const DESCRIPTION =
  "Explore MOTSB2B case studies showing real B2B pipelines and revenue outcomes across manufacturing, engineering, energy, and technology companies.";
const CASE_STUDIES = [
  {
    metric: "40+ qualified meetings",
    title: "Industrial Machinery Manufacturer Builds a Predictable Pipeline",
    body: "A mid-sized industrial machinery manufacturer relied heavily on referrals and trade shows. We defined their ideal customer profile, mapped decision-makers across target plants, and ran multi-channel outreach \u2014 generating a steady flow of qualified meetings with procurement and technical buyers over the engagement.",
    image: "/case-study-thumb-1.png",
    alt: "Reviewing a qualified meetings pipeline \u2014 Manufacturing and Industrial Machinery \u2014 MOTSB2B",
  },
  {
    metric: "3x reply rate",
    title: "Engineering Products Supplier Reaches the Right Technical Buyers",
    body: "An engineering products supplier struggled to get past gatekeepers. By personalizing outreach to engineers and quality teams and validating every contact before contact, we significantly improved response rates and opened conversations with accounts they couldn't previously reach.",
    image: "/case-study-thumb-2.png",
    alt: "Personalising outreach to technical buyers \u2014 Engineering Products \u2014 MOTSB2B",
  },
  {
    metric: "Full sales pipeline in 90 days",
    title: "B2B SaaS Company Scales Outbound Without Hiring",
    body: "A B2B SaaS company needed pipeline but wanted to avoid the cost of building an internal SDR team. We deployed an outsourced outreach engine \u2014 prospecting, qualifying, and booking demos with high-fit accounts \u2014 giving them a working pipeline within the first 90 days.",
    image: "/case-study-thumb-3.png",
    alt: "Scaling outbound demos without hiring \u2014 B2B Technology and SaaS \u2014 MOTSB2B",
  },
];

const PATH = "/case-studies";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MOTSB2B",
  url: "/",
  description: DESCRIPTION,
};

const ITEM_LIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "MOTSB2B Case Studies",
  url: PATH,
  itemListElement: [],
};

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PATH },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: PATH }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ORGANIZATION_SCHEMA) },
      { type: "application/ld+json", children: JSON.stringify(ITEM_LIST_SCHEMA) },
    ],
  }),
  component: CaseStudiesPage,
});

function CaseStudiesPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <Section
          className="pt-[clamp(8rem,14vw,11rem)]"
          innerClassName="flex flex-col items-start gap-6"
        >
          <Rise>
            <Pill>
              <span className="size-1.5 rounded-full bg-accent glow-accent" />
              Case Studies
            </Pill>
          </Rise>
          <Rise>
            <h1 className="text-balance">Proven B2B Growth Results</h1>
          </Rise>
          <Rise>
            <h2 className="text-balance text-[1.35rem] font-medium text-text-body md:text-[1.6rem]">
              Real pipelines, real revenue
            </h2>
          </Rise>
          <Rise className="w-full">
            <GlassCard hover={false} className="w-full p-8 md:p-10">
              <p className="text-[1.0625rem] text-text-body">
                Selected engagements across manufacturing, engineering and B2B technology, showing
                how a single accountable execution system turns scattered activity into qualified
                meetings and predictable pipeline.
              </p>
            </GlassCard>
          </Rise>
        </Section>

        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading title="Case Studies" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <Rise key={cs.title}>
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
                </GlassCard>
              </Rise>
            ))}
          </div>
        </Section>

        <ServiceFinalCta
          heading="Discuss Your Growth Opportunities With Our Experts"
          ctaLabel="Get a B2B Pipeline"
        />
      </main>
      <Footer />
    </div>
  );
}
