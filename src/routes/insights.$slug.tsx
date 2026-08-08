import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { ImageSlot } from "@/components/ui/image-slot";
import { ServiceFinalCta } from "@/components/service/sections";
import { getInsightPost, type Block } from "@/content/insights";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const post = getInsightPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    const path = `https://glass-foundation.lovable.app/insights/${params.slug}`;
    if (!loaderData) {
      return { meta: [{ title: "Unavailable" }, { name: "robots", content: "noindex" }] };
    }
    const { post } = loaderData;
    return {
      meta: [
        { title: post.metaTitle },
        { name: "description", content: post.metaDescription },
        { property: "og:title", content: post.metaTitle },
        { property: "og:description", content: post.metaDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: path },
        { property: "og:image", content: "/insight-hero-123.png" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: "/insight-hero-123.png" },
      ],
      links: [{ rel: "canonical", href: path }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.metaDescription,
            datePublished: post.dateISO,
            url: path,
            author: { "@type": "Organization", name: "MOTSB2B" },
            publisher: { "@type": "Organization", name: "MOTSB2B" },
          }),
        },
      ],
    };
  },
  component: InsightPostPage,
});

function InsightPostPage() {
  const { post } = Route.useLoaderData();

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
            <h1 className="text-balance">{post.title}</h1>
          </Rise>
          <Rise className="w-full">
            <p className="text-sm text-text-muted">{post.date}</p>
          </Rise>
          <Rise className="w-full">
            <ImageSlot
              caption="IMG: post hero"
              src="/insight-hero-123.png"
              eager
              alt={post.coverAlt}
              width={1280}
              height={720}
            />
          </Rise>
        </Section>

        <Section innerClassName="flex flex-col gap-8">
          <Rise>
            <GlassCard hover={false} className="p-8 md:p-12">
              <article className="flex flex-col gap-5">
                {post.body.map((block: Block, i: number) =>
                  block.type === "h2" ? (
                    <h2 key={i} className="mt-4 text-[1.35rem] md:text-[1.6rem]">
                      {block.text}
                    </h2>
                  ) : (
                    <p key={i} className="text-[1.0625rem] leading-relaxed text-text-body">
                      {block.text}
                    </p>
                  ),
                )}
              </article>
            </GlassCard>
          </Rise>
          <Rise>
            <Link to="/insights" className="text-sm font-medium text-accent">
              ← Back to Insights
            </Link>
          </Rise>
        </Section>

        <ServiceFinalCta heading="Build Your B2B Pipeline" ctaLabel="Get a B2B Pipeline" />
      </main>
      <Footer />
    </div>
  );
}
