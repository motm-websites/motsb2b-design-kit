/**
 * Industry* section components.
 *
 * Thin, reusable wrappers over the existing Service* template sections so the
 * remaining industry pages can be cloned from these without restyling the
 * foundation. Tokens and primitives are unchanged.
 */
import {
  ServiceCardGrid,
  ServiceCaseStudies,
  ServiceComparisonTable,
  ServiceFaqs,
  ServiceFinalCta,
  ServiceHero,
} from "@/components/service/sections";
import { Section, Rise } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";

export function IndustryHero(props: React.ComponentProps<typeof ServiceHero>) {
  return <ServiceHero {...props} />;
}

export function IndustryCardGrid(props: React.ComponentProps<typeof ServiceCardGrid>) {
  return <ServiceCardGrid {...props} />;
}

export function IndustryTable(props: React.ComponentProps<typeof ServiceComparisonTable>) {
  return <ServiceComparisonTable {...props} />;
}

export function IndustryCaseStudies(props: React.ComponentProps<typeof ServiceCaseStudies>) {
  return <ServiceCaseStudies {...props} />;
}

export function IndustryFaqs(props: React.ComponentProps<typeof ServiceFaqs>) {
  return <ServiceFaqs {...props} />;
}

export function IndustryFinalCta(props: React.ComponentProps<typeof ServiceFinalCta>) {
  return <ServiceFinalCta {...props} />;
}

/** Narrative / callout block: heading plus a single body paragraph on glass. */
export function IndustryNarrative({ title, body }: { title: string; body: string }) {
  return (
    <Section>
      <Rise>
        <GlassCard hover={false} className="flex flex-col gap-5 p-10 md:p-14">
          <h2 className="max-w-3xl text-balance">{title}</h2>
          <p className="max-w-3xl text-[1.0625rem] text-text-body">{body}</p>
        </GlassCard>
      </Rise>
    </Section>
  );
}
