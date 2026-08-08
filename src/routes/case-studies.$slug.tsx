import { createFileRoute, notFound } from "@tanstack/react-router";
import { CASE_STUDIES } from "@/content/proof";
import type { CaseStudySection } from "@/content/proof";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/case-studies/$slug")({
  loader: ({ params }) => {
    const study = CASE_STUDIES.find((c) => c.slug === params.slug);
    if (!study) throw notFound();
    return { study };
  },
  head: ({ params, loaderData }) => {
    const path = `https://glass-foundation.lovable.app/case-studies/${params.slug}`;
    if (!loaderData) {
      return {
        meta: [{ title: "Case study unavailable — MOTSB2B" }, { name: "robots", content: "noindex" }],
      };
    }
    const { study } = loaderData;
    return {
      meta: [
        { title: study.metaTitle },
        { name: "description", content: study.metaDescription },
        { property: "og:title", content: study.metaTitle },
        { property: "og:description", content: study.metaDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: path },
        { property: "og:image", content: study.image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: study.image },
      ],
      links: [{ rel: "canonical", href: path }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: study.title,
            description: study.metaDescription,
            image: study.image,
            url: path,
            author: { "@type": "Organization", name: "MOTSB2B" },
            publisher: { "@type": "Organization", name: "MOTSB2B" },
          }),
        },
      ],
    };
  },
  component: CaseStudyDetail,
});

function CaseStudyDetail() {
  const { study } = Route.useLoaderData();

  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <Section
          className="pt-[clamp(8rem,14vw,11rem)]"
          innerClassName="flex flex-col items-start gap-6"
        >
          <Rise className="w-full">
            <img
              src={study.image}
              alt={study.alt}
              width={1280}
              height={800}
              className="aspect-[16/9] w-full rounded-[14px] object-cover"
            />
          </Rise>
          <Rise>
            <Pill>
              <span className="size-1.5 rounded-full bg-accent glow-accent" />
              Case Study
            </Pill>
          </Rise>
          <Rise>
            <span className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.02em] text-accent">
              {study.metric}
            </span>
          </Rise>
          <Rise>
            <h1 className="text-balance">{study.title}</h1>
          </Rise>
        </Section>

        <Section innerClassName="flex flex-col gap-6">
          <Rise>
            <GlassCard hover={false} className="flex flex-col gap-8 p-8 md:p-12">
              {study.sections.map((s: CaseStudySection) => (
                <div key={s.heading} className="flex flex-col gap-3">
                  <h2 className="text-[1.35rem] md:text-[1.6rem]">{s.heading}</h2>
                  <p className="text-[1.0625rem] leading-relaxed text-text-body">{s.body}</p>
                </div>
              ))}
            </GlassCard>
          </Rise>
          <Rise>
            <Button variant="primary" size="pill" asChild>
              <a href="/contact">Book a Growth Consultation</a>
            </Button>
          </Rise>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
