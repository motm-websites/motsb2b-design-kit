import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { ImageSlot } from "@/components/ui/image-slot";
import { Placeholder } from "@/components/ui/placeholder";
import { ServiceFinalCta } from "@/components/service/sections";

const DESCRIPTION =
  "Strategies, trends, and lessons in B2B lead generation, appointment setting, and sales execution from the MOTSB2B team.";

export const Route = createFileRoute("/insights/$slug")({
  head: ({ params }) => {
    const path = `/insights/${params.slug}`;
    const title = "B2B Growth Insights — MOTSB2B";
    return {
      meta: [
        { title },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: title },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:type", content: "article" },
        { property: "og:url", content: path },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: path }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: title,
            description: DESCRIPTION,
            url: path,
            publisher: { "@type": "Organization", name: "MOTSB2B" },
          }),
        },
      ],
    };
  },
  component: InsightPostPage,
});

function InsightPostPage() {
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
          <Rise className="w-full">
            <Placeholder label="[REPLACE — post title]" className="w-full" />
          </Rise>
          <Rise className="w-full">
            <Placeholder label="[REPLACE — post date and author]" className="w-full" />
          </Rise>
          <Rise className="w-full">
            <ImageSlot
              caption="IMG: post hero — upload"
              alt="Illustrating a B2B growth topic — Insights — MOTSB2B"
              width={1280}
              height={720}
            />
          </Rise>
        </Section>

        <Section innerClassName="flex flex-col gap-8">
          <Rise>
            <GlassCard hover={false} className="p-8 md:p-12">
              <Placeholder label="[REPLACE — post body]" className="min-h-72" />
            </GlassCard>
          </Rise>
        </Section>

        <ServiceFinalCta heading="Build Your B2B Pipeline" ctaLabel="Get a B2B Pipeline" />
      </main>
      <Footer />
    </div>
  );
}
