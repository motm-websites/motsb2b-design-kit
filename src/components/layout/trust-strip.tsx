import { GlassCard } from "@/components/ui/glass-card";

const STATS = [
  { value: "15+", label: "B2B & industrial specialists" },
  { value: "100+", label: "Decision-makers reached monthly" },
  { value: "140+", label: "Businesses Supported" },
  { value: "Multi-channel", label: "Email · LinkedIn · Calls" },
];

/** Reusable trust badge strip (shared by home + service pages). */
export function TrustStrip() {
  return (
    <section className="bg-[var(--bg-light)] px-6 pb-[clamp(3rem,6vw,5rem)] md:px-8">
      <div className="mx-auto w-full max-w-[1200px]">
        <GlassCard
          className="flex flex-col gap-8 border-[var(--border-on-light)] bg-[var(--surface-card)] p-8"
          hover={false}
        >
          <div className="flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-body-dark)]">
              Our Experts
            </span>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col gap-1.5">
                  <span className="text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--text-dark)]">
                    {s.value}
                  </span>
                  <span className="text-xs text-[var(--text-body-dark)]">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--border-on-light)] pt-6">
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
