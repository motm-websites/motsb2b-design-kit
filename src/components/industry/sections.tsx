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
