import { GlassCard } from "@/components/ui/glass-card";

/** Reusable trust badge strip (shared by home + service pages). */
export function TrustStrip() {
  return (
    <section className="bg-[var(--bg-light)] px-6 pb-[clamp(3rem,6vw,5rem)] md:px-8">
      <div className="mx-auto w-full max-w-[1200px]">
        <GlassCard
          className="grid gap-6 border-[var(--border-on-light)] bg-[var(--surface-card)] p-6 md:grid-cols-2 md:items-center"
          hover={false}
        >
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-body-dark)]">
              Our Experts
            </span>
            <span className="text-3xl font-semibold tracking-[-0.02em] text-[var(--text-dark)]">
              15+
            </span>
            <span className="text-xs text-[var(--text-body-dark)]">
              B2B &amp; industrial specialists
            </span>
          </div>

          <div className="flex flex-col gap-3 md:border-l md:border-[var(--border-on-light)] md:pl-8">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-body-dark)]">
              Industries We Worked
            </span>
            <div className="flex flex-wrap gap-2">
              {["Manufacturing", "Energy", "Electronics", "SaaS"].map((i) => (
                <span
                  key={i}
                  className="rounded-full border border-[var(--border-on-light)] bg-[var(--bg-light-2)] px-3 py-1.5 text-xs text-[var(--text-body-dark)]"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

