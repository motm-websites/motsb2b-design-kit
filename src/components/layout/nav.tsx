import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NavLink = { label: string; href: string; children?: { label: string; href: string }[] };

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  {
    label: "Resources",
    href: "/case-studies",
    children: [
      { label: "Case Studies", href: "/case-studies" },
      { label: "Model Comparison", href: "/model-comparison" },
      { label: "Insights", href: "/insights" },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our Team", href: "/about#team" },
      { label: "Careers", href: "/careers" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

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
        style={{ backdropFilter: `blur(${scrolled ? 24 : 18}px) saturate(140%)` }}
        aria-label="Primary"
      >
        <Link to="/" className="flex items-center gap-2.5">
          <span className="size-2.5 rounded-full bg-accent glow-accent" />
          <span className="text-[0.95rem] font-semibold tracking-[-0.02em] text-text">MOTSB2B</span>
        </Link>

        <div
          className="hidden items-center gap-0.5 lg:flex"
          onMouseLeave={() => setOpen(null)}
        >
          {NAV_LINKS.map((l) =>
            l.children ? (
              <div key={l.label} className="relative" onMouseEnter={() => setOpen(l.label)}>
                <button
                  type="button"
                  aria-expanded={open === l.label}
                  onClick={() => setOpen(open === l.label ? null : l.label)}
                  className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm text-text-body transition-colors duration-200 hover:bg-[var(--hover-tint)] hover:text-text"
                >
                  {l.label}
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform duration-200",
                      open === l.label && "rotate-180",
                    )}
                  />
                </button>
                {open === l.label ? (
                  <div className="absolute left-1/2 top-full w-56 -translate-x-1/2 pt-3">
                    <div
                      className="glass-card animate-fade-in border-[var(--border-strong)] bg-[color-mix(in_oklab,var(--bg)_92%,transparent)] p-2 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.10),0_18px_48px_-12px_rgba(0,0,0,0.85)]"
                      style={{ backdropFilter: "blur(32px) saturate(160%)" }}
                    >
                      {l.children.map((c) => (
                        <a
                          key={c.label}
                          href={c.href}
                          className="block rounded-[10px] px-3 py-2 text-sm text-text-body transition-colors duration-200 hover:bg-[var(--hover-tint)] hover:text-text"
                        >
                          {c.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : l.href === "/" ? (
              <Link
                key={l.label}
                to="/"
                className="rounded-full px-3.5 py-2 text-sm text-text-body transition-colors duration-200 hover:bg-[var(--hover-tint)] hover:text-text"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.label}
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm text-text-body transition-colors duration-200 hover:bg-[var(--hover-tint)] hover:text-text"
              >
                {l.label}
              </a>
            ),
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="primary" size="pillSm" asChild>
            <a href="/contact">Get a B2B Pipeline</a>
          </Button>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-full p-2 text-text-body transition-colors hover:bg-[var(--hover-tint)] hover:text-text lg:hidden"
          >
            {mobileOpen ? <Menu className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen ? (
        <div className="mx-auto mt-3 w-full max-w-[1200px] lg:hidden">
          <div className="glass-card animate-fade-in p-3">
            <div className="mb-1 flex justify-end">
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="rounded-full p-1.5 text-text-muted hover:text-text"
              >
                <X className="size-4" />
              </button>
            </div>
            {NAV_LINKS.map((l) => (
              <div key={l.label}>
                <a
                  href={l.href}
                  className="block rounded-[10px] px-3 py-2 text-sm text-text-body hover:bg-[var(--hover-tint)] hover:text-text"
                >
                  {l.label}
                </a>
                {l.children?.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className="block rounded-[10px] py-1.5 pl-7 pr-3 text-sm text-text-muted hover:text-text"
                  >
                    {c.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
