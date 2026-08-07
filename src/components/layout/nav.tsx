import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { label: "Services", to: "/" },
  { label: "How it works", to: "/" },
  { label: "Results", to: "/" },
  { label: "Pricing", to: "/" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <nav
        className={cn(
          "mx-auto flex w-full max-w-[1200px] items-center justify-between rounded-full border border-[var(--border-soft)] px-4 transition-all duration-300 md:px-6",
          scrolled
            ? "bg-[var(--glass-fill-2)] py-2.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.10),0_10px_36px_-10px_rgba(0,0,0,0.75)]"
            : "bg-[var(--glass-fill)] py-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]",
        )}
        style={{
          backdropFilter: `blur(${scrolled ? 24 : 18}px) saturate(140%)`,
        }}
      >
        <Link to="/" className="flex items-center gap-2.5">
          <span className="size-2.5 rounded-full bg-accent glow-accent" />
          <span className="text-[0.95rem] font-semibold tracking-[-0.02em] text-text">MOTSB2B</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="rounded-full px-3.5 py-2 text-sm text-text-body transition-colors duration-200 hover:bg-white/5 hover:text-text"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <Button variant="primary" size="pillSm">
          Book a call
        </Button>
      </nav>
    </header>
  );
}
