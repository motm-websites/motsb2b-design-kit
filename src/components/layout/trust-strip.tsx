import { GlassCard } from "@/components/ui/glass-card";

/** Reusable trust badge strip (shared by home + service pages). */
export function TrustStrip() {
  return (
    <section className="px-6 pb-[clamp(3rem,6vw,5rem)] md:px-8">
      <div className="mx-auto w-full max-w-[1200px]">
        <GlassCard className="grid gap-6 p-6 md:grid-cols-3 md:items-center" hover={false}>
          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
              Clients
            </span>
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="flex h-9 w-24 items-center justify-center rounded-full border border-dashed border-[var(--border-strong)] text-[0.65rem] uppercase tracking-[0.1em] text-text-muted"
                >
                  Logo
                </span>
              ))}
            </div>
            <span className="text-xs text-text-muted">[REPLACE — client logos]</span>
          </div>

          <div className="flex flex-col gap-2 md:border-l md:border-[var(--border-soft)] md:pl-8">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
              Our Experts
            </span>
            <span className="text-3xl font-semibold tracking-[-0.02em] text-text">[00]+</span>
            <span className="text-xs text-text-muted">[REPLACE — expert count]</span>
          </div>

          <div className="flex flex-col gap-3 md:border-l md:border-[var(--border-soft)] md:pl-8">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
              Industries We Worked
            </span>
            <div className="flex flex-wrap gap-2">
              {["Manufacturing", "Energy", "Electronics", "SaaS"].map((i) => (
                <span
                  key={i}
                  className="rounded-full border border-[var(--border-soft)] bg-white/[0.045] px-3 py-1.5 text-xs text-text-body"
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
