import { ServiceProse, ServiceStatsStrip } from "@/components/service/sections";
import { INDUSTRY_DEPTH } from "@/content/related";

/** Sector stats strip + closing narrative, keyed by industry route path. */
export function IndustryDepth({ current }: { current: string }) {
  const data = INDUSTRY_DEPTH[current];
  if (!data) return null;

  return (
    <>
      <ServiceStatsStrip title={data.statsTitle} items={data.stats} />
      <ServiceProse title={data.closingTitle} paragraphs={data.closing} />
    </>
  );
}
