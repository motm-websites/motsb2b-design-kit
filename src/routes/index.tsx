import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MOTSB2B — B2B Lead Generation Design System" },
      {
        name: "description",
        content:
          "The MOTSB2B visual foundation: dark warm glass surfaces, glossy orange accents, and reusable components for a premium B2B lead-gen site.",
      },
      { property: "og:title", content: "MOTSB2B — B2B Lead Generation Design System" },
      {
        property: "og:description",
        content:
          "Dark warm glass surfaces, glossy orange accents, and reusable components for a premium B2B lead-gen site.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <div className="mesh-bg" aria-hidden />
      <div className="noise-overlay" aria-hidden />

      <Nav />

      <main className="pt-24">
        <Section innerClassName="flex flex-col items-center gap-10 text-center">
          <Rise>
            <Pill>
              <Sparkles className="size-3.5 text-accent" />
              Design foundation preview
            </Pill>
          </Rise>
          <Rise>
            <h1 className="max-w-4xl text-balance">
              Pipeline that compounds,
              <br className="hidden sm:block" /> built on outbound that lands.
            </h1>
          </Rise>
          <Rise>
            <p className="max-w-xl text-[1.0625rem] text-text-body">
              This is the visual constitution — surfaces, type, motion and controls. Real content
              comes next.
            </p>
          </Rise>
          <Rise>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button variant="primary">Book a call</Button>
              <Button variant="glass">See the system</Button>
              <Button variant="ghost">Ghost action</Button>
            </div>
          </Rise>
        </Section>

        <Section innerClassName="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Surfaces"
            title="Glass, gloss and ambient warmth"
            sub="Depth comes from light and shadow — never from heavy borders or clutter."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { t: "Glass card", d: "Blurred fill, inner top highlight, soft depth shadow." },
              { t: "Hover lift", d: "Border strengthens and the surface rises 2px over 300ms." },
              { t: "Warm accent", d: "One token drives every glow, gloss and highlight." },
            ].map((c) => (
              <Rise key={c.t}>
                <GlassCard className="h-full p-7">
                  <div className="mb-6 inline-flex size-10 items-center justify-center rounded-[14px] bg-white/5">
                    <Sparkles className="size-4 text-accent glow-accent" />
                  </div>
                  <h3 className="mb-2">{c.t}</h3>
                  <p className="text-text-body">{c.d}</p>
                </GlassCard>
              </Rise>
            ))}
          </div>
        </Section>
      </main>

      <Footer />
    </>
  );
}
