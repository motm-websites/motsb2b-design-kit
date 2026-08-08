import type { ComponentProps, ReactNode } from "react";
import { CASE_STUDIES, TESTIMONIALS } from "@/content/proof";
import { Section, Rise } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { Button } from "@/components/ui/button";
import { ImageSlot } from "@/components/ui/image-slot";
import { Placeholder } from "@/components/ui/placeholder";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------- HERO -- */

export function ServiceHero({
  eyebrow,
  h1,
  h1Accent,
  h2,
  body,
  ctaLabel,
  ctaHref = "/contact",
  image,
}: {
  eyebrow: string;
  h1: string;
  /** Phrase inside h1 rendered in the orange accent colour. */
  h1Accent?: string;
  h2: string;
  body: string;
  ctaLabel: string;
  ctaHref?: string;
  image: ComponentProps<typeof ImageSlot>;
}) {
  const idx = h1Accent ? h1.indexOf(h1Accent) : -1;
  const heading =
    h1Accent && idx >= 0 ? (
      <>
        {h1.slice(0, idx)}
        <span className="text-accent">{h1Accent}</span>
        {h1.slice(idx + h1Accent.length)}
      </>
    ) : (
      h1
    );

  return (
    <Section
      className="pt-[clamp(5.5rem,8vw,7rem)]"
      innerClassName="grid items-center gap-12 lg:grid-cols-2"
    >
      <div className="flex flex-col items-start gap-6">
        <Rise>
          <Pill>
            <span className="size-1.5 rounded-full bg-accent glow-accent" />
            {eyebrow}
          </Pill>
        </Rise>
        <Rise>
          <h1 className="text-balance text-[clamp(2.25rem,3.6vw,3.5rem)]">{heading}</h1>
        </Rise>

        <Rise>
          <h2 className="text-balance text-[1.35rem] font-medium text-text-body md:text-[1.6rem]">
            {h2}
          </h2>
        </Rise>
        <Rise>
          <p className="max-w-xl text-[1.0625rem] text-text-body">{body}</p>
        </Rise>
        <Rise>
          <Button variant="primary" size="pill" asChild>
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
        </Rise>
      </div>
      <Rise>
        <ImageSlot {...image} />
      </Rise>
    </Section>
  );
}

/* ------------------------------------------------------------ CHIP ROW -- */

export function ServiceChipRow({
  title,
  body,
  chips,
}: {
  title: string;
  body?: string;
  chips: string[];
}) {
  return (
    <Section innerClassName="flex flex-col gap-10">
      <SectionHeading title={title} sub={body} />
      <Rise>
        <div className="-mx-6 overflow-x-auto px-6 pb-2 md:mx-0 md:px-0">
          <div className="flex min-w-max items-center gap-2.5 md:min-w-0 md:flex-wrap">
            {chips.map((c, i) => (
              <div key={c} className="flex items-center gap-2.5">
                <Pill className="whitespace-nowrap px-4 py-2 text-sm">{c}</Pill>
                {i < chips.length - 1 ? (
                  <span className="text-text-muted" aria-hidden>
                    ·
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </Rise>
    </Section>
  );
}

/* --------------------------------------------------------- CARD GRID --- */

export function ServiceCardGrid({
  title,
  sub,
  items,
  numbered = false,
  columns = 3,
}: {
  title: string;
  sub?: string;
  items: { title: string; body: string }[];
  numbered?: boolean;
  columns?: 2 | 3;
}) {
  return (
    <Section innerClassName="flex flex-col gap-12">
      <SectionHeading title={title} sub={sub} />
      <div
        className={cn(
          "grid gap-5 sm:grid-cols-2",
          columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
        )}
      >
        {items.map((item, i) => (
          <Rise key={item.title}>
            <GlassCard className="flex h-full flex-col gap-3 p-7">
              {numbered ? (
                <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
              ) : null}
              <h3 className="text-[1.1rem]">{item.title}</h3>
              <p className="text-sm text-text-body">{item.body}</p>
            </GlassCard>
          </Rise>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------- FINAL CTA ---- */

export function ServiceFinalCta({
  heading,
  ctaLabel,
  ctaHref = "/contact",
}: {
  heading: string;
  ctaLabel: string;
  ctaHref?: string;
}) {
  return (
    <Section>
      <Rise>
        <GlassCard
          hover={false}
          className="relative overflow-hidden p-10 text-center md:p-16"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[120px]"
          />
          <div className="relative flex flex-col items-center gap-7">
            <h2 className="max-w-2xl text-balance">{heading}</h2>
            <Button variant="primary" size="pill" asChild>
              <a href={ctaHref}>{ctaLabel}</a>
            </Button>
          </div>
        </GlassCard>
      </Rise>
    </Section>
  );
}

/* ------------------------------------------------ CASE STUDIES / QUOTES */

export function ServiceCaseStudies({ title }: { title: string; imageAlt?: string }) {
  return (
    <Section innerClassName="flex flex-col gap-12">
      <SectionHeading title={title} />
      <div className="grid gap-5 md:grid-cols-3">
        {CASE_STUDIES.map((cs) => (
          <Rise key={cs.title}>
            <a href="/case-studies" className="block h-full">
              <GlassCard className="flex h-full flex-col gap-4 p-5">
                <img
                  src={cs.image}
                  loading="lazy"
                  width={800}
                  height={500}
                  alt={cs.alt}
                  className="aspect-[16/10] w-full rounded-[14px] object-cover"
                />
                <span className="text-2xl font-semibold tracking-[-0.02em] text-text">
                  {cs.metric}
                </span>
                <h3 className="text-[1.05rem]">{cs.title}</h3>
                <p className="text-sm text-text-body">{cs.body}</p>
              </GlassCard>
            </a>
          </Rise>
        ))}
      </div>
    </Section>
  );
}

export function ServiceTestimonials({ title }: { title: string }) {
  return (
    <Section innerClassName="flex flex-col gap-12">
      <SectionHeading title={title} />
      <div className="grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <Rise key={t.quote}>
            <GlassCard className="flex h-full flex-col gap-4 p-7">
              <span className="text-3xl leading-none text-accent" aria-hidden>
                &ldquo;
              </span>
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
  );
}

/* ------------------------------------------------ CLICK-TO-REVEAL SPLIT */

export function ServiceRevealSplit({
  title,
  sub,
  items,
  active,
  onSelect,
}: {
  title: string;
  sub?: string;
  items: { label: string; text: string }[];
  active: number;
  onSelect: (i: number) => void;
}): ReactNode {
  return (
    <Section innerClassName="flex flex-col gap-12">
      <SectionHeading title={title} sub={sub} />
      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-2.5">
          {items.map((item, i) => (
            <Rise key={item.label}>
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-pressed={active === i}
                className={cn(
                  "glass-card glass-hover w-full px-6 py-5 text-left transition-colors duration-200",
                  active === i && "border-accent/40 bg-accent/[0.09]",
                )}
              >
                <h3
                  className={cn(
                    "text-[1.05rem]",
                    active === i ? "text-accent" : "text-text",
                  )}
                >
                  {item.label}
                </h3>
              </button>
            </Rise>
          ))}
        </div>
        <Rise className="h-full">
          <GlassCard hover={false} className="flex h-full min-h-[220px] flex-col justify-center gap-4 p-10">
            <h3 className="text-[1.35rem]">{items[active]?.label}</h3>
            <p className="text-[1.0625rem] text-text-body">{items[active]?.text}</p>

          </GlassCard>
        </Rise>
      </div>
    </Section>
  );
}

/* ------------------------------------------------- COMPARISON TABLE ---- */

export function ServiceStatsStrip({
  title,
  items,
}: {
  title: string;
  items: { metric: string; label: string; body: string }[];
}) {
  return (
    <Section innerClassName="flex flex-col gap-12">
      <SectionHeading title={title} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <Rise key={item.label}>
            <GlassCard className="flex h-full flex-col gap-3 p-7">
              <span className="text-4xl font-semibold tracking-tight text-accent">
                {item.metric}
              </span>
              <h3 className="text-[1.05rem]">{item.label}</h3>
              <p className="text-sm text-text-body">{item.body}</p>
            </GlassCard>
          </Rise>
        ))}
      </div>
    </Section>
  );
}

export function ServiceComparisonTable({
  title,
  leftHeader,
  rightHeader,
  rows = 5,
  leftRowLabel,
  rightRowLabel,
  data,
}: {
  title: string;
  leftHeader: string;
  rightHeader: string;
  rows?: number;
  leftRowLabel?: string;
  rightRowLabel?: string;
  data?: { left: string; right: string }[];
}) {
  return (
    <Section innerClassName="flex flex-col gap-12">
      <SectionHeading title={title} />
      <Rise>
        <GlassCard hover={false} className="overflow-hidden p-0">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border-soft)]">
                <th className="w-1/2 px-6 py-5 text-sm font-semibold text-text md:px-8">
                  {leftHeader}
                </th>
                <th className="w-1/2 border-l border-[var(--border-soft)] bg-accent/[0.07] px-6 py-5 text-sm font-semibold text-accent md:px-8">
                  {rightHeader}
                </th>
              </tr>
            </thead>
            <tbody>
              {data
                ? data.map((row) => (
                    <tr key={row.left} className="border-b border-[var(--border-soft)] last:border-b-0">
                      <td className="px-6 py-5 align-top text-sm text-text md:px-8">{row.left}</td>
                      <td className="border-l border-[var(--border-soft)] bg-accent/[0.03] px-6 py-5 align-top text-sm text-text-body md:px-8">
                        {row.right}
                      </td>
                    </tr>
                  ))
                : Array.from({ length: rows }).map((_, i) => (
                    <tr key={i} className="border-b border-[var(--border-soft)] last:border-b-0">
                      <td className="px-6 py-5 align-top md:px-8">
                        <Placeholder label={`[REPLACE — row ${i + 1}: ${leftRowLabel ?? "generic agencies"}]`} />
                      </td>
                      <td className="border-l border-[var(--border-soft)] bg-accent/[0.03] px-6 py-5 align-top md:px-8">
                        <Placeholder label={`[REPLACE — row ${i + 1}: ${rightRowLabel ?? "our approach"}]`} />
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </GlassCard>
      </Rise>
    </Section>
  );
}



/* ------------------------------------------------------------- FAQS --- */

export function ServiceFaqs({
  title,
  items,
}: {
  title: string;
  items: { q: string; a: string }[];
}) {
  return (
    <Section innerClassName="flex flex-col gap-12">
      <SectionHeading title={title} />
      <Rise>
        <GlassCard hover={false} className="p-6 md:p-8">
          {items.length ? (
            <Accordion type="single" collapsible className="w-full">
              {items.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`} className="border-[var(--border-soft)]">
                  <AccordionTrigger className="text-left text-base text-text hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-text-body">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="flex flex-col gap-3">
              {[1, 2, 3, 4].map((i) => (
                <Placeholder key={i} label={`[REPLACE — FAQ item ${i}: question and answer]`} />
              ))}
            </div>
          )}
        </GlassCard>
      </Rise>
    </Section>
  );
}


/* ------------------------------------------------------------- PROSE --- */

/** Narrative intro / closing block: optional heading plus body paragraphs. */
export function ServiceProse({
  title,
  paragraphs,
}: {
  title?: string;
  paragraphs: string[];
}) {
  return (
    <Section>
      <Rise>
        <GlassCard hover={false} className="flex flex-col gap-5 p-10 md:p-14">
          {title ? <h2 className="max-w-3xl text-balance">{title}</h2> : null}
          {paragraphs.map((p) => (
            <p key={p.slice(0, 40)} className="max-w-4xl text-[1.0625rem] text-text-body">
              {p}
            </p>
          ))}
        </GlassCard>
      </Rise>
    </Section>
  );
}
