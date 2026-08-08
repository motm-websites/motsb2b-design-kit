import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { ImageSlot } from "@/components/ui/image-slot";
import { ServiceFinalCta } from "@/components/service/sections";
import { INSIGHT_POSTS } from "@/content/insights";

const TITLE = "B2B Growth Insights | Lead Generation Blog — MOTSB2B";
const DESCRIPTION =
  "Strategies, trends, and lessons in B2B lead generation, appointment setting, and sales execution from the MOTSB2B team.";
const PATH = "https://glass-foundation.lovable.app/insights";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MOTSB2B",
  url: "https://glass-foundation.lovable.app/",
  description: DESCRIPTION,
};

const BLOG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "B2B Growth Insights",
  description: DESCRIPTION,
  url: PATH,
  blogPost: INSIGHT_POSTS.map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.dateISO,
    url: `/insights/${p.slug}`,
    author: { "@type": "Organization", name: "MOTSB2B" },
    publisher: { "@type": "Organization", name: "MOTSB2B" },
  })),
};

export const Route = createFileRoute("/insights/")({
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
      { type: "application/ld+json", children: JSON.stringify(BLOG_SCHEMA) },
    ],
  }),
  component: InsightsPage,
});

function InsightsPage() {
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
              Insights
            </Pill>
          </Rise>
          <Rise>
            <h1 className="text-balance">B2B Growth Insights</h1>
          </Rise>
          <Rise>
            <h2 className="text-balance text-[1.35rem] font-medium text-text-body md:text-[1.6rem]">
              Strategies, trends, and lessons in B2B lead generation
            </h2>
          </Rise>
          <Rise className="w-full">
            <GlassCard hover={false} className="w-full p-8 md:p-10">
              <p className="text-[1.0625rem] leading-relaxed text-text-body">
                Practical strategies, frameworks, and lessons on B2B lead generation, sales
                pipelines, and account-based growth — written for Indian manufacturers, engineers,
                and B2B teams.
              </p>
            </GlassCard>
          </Rise>
        </Section>

        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading title="Latest Posts" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INSIGHT_POSTS.map((post) => (
              <Rise key={post.slug}>
                <GlassCard className="flex h-full flex-col gap-5 p-6">
                  <ImageSlot
                    caption="IMG: post cover"
                    src={post.thumb}
                    alt={post.coverAlt}
                    width={800}
                    height={500}
                  />
                  <h3 className="text-[1.1rem]">{post.title}</h3>
                  <p className="text-sm text-text-muted">{post.date}</p>
                  <p className="text-sm text-text-body">{post.excerpt}</p>
                  <Link
                    to="/insights/$slug"
                    params={{ slug: post.slug }}
                    className="mt-auto text-sm font-medium text-accent"
                  >
                    Read more →
                  </Link>
                </GlassCard>
              </Rise>
            ))}
          </div>
        </Section>


        <ServiceFinalCta heading="Build Your B2B Pipeline" ctaLabel="Get a B2B Pipeline" />
      </main>
      <Footer />
    </div>
  );
}
