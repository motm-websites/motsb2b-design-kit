import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NavLink = { label: string; href: string; children?: { label: string; href: string }[] };

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "B2B Lead Generation", href: "/services/b2b-lead-generation" },
      { label: "B2B Appointment Setting", href: "/services/b2b-appointment-setting" },
      { label: "Account-Based Marketing", href: "/services/account-based-marketing" },
      { label: "Sales Outsourcing", href: "/services/sales-outsourcing" },
      {
        label: "Market Research & Account Mapping",
        href: "/services/market-research-account-mapping",
      },
      { label: "Digital Visibility & Authority", href: "/services/digital-visibility-authority" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "All Industries", href: "/industries" },
      {
        label: "Manufacturing and Industrial Machinery",
        href: "/industries/manufacturing-industrial-machinery",
      },
      {
        label: "Precision Manufacturing and Engineering",
        href: "/industries/precision-manufacturing-engineering",
      },
      { label: "Pumps, Valves and Compressors", href: "/industries/pumps-valves-compressors" },
      { label: "Energy and Renewables", href: "/industries/energy-renewables" },
      { label: "Electronics and Electricals", href: "/industries/electronics-electricals" },
      {
        label: "Industrial and Professional Services",
        href: "/industries/industrial-professional-services",
      },
      { label: "B2B Technology and SaaS", href: "/industries/b2b-technology-saas" },
      { label: "Packaging Equipment", href: "/industries/packaging-equipment" },
      { label: "Engineering Products", href: "/industries/engineering-products" },
    ],
  },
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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border-on-light)] bg-[var(--bg-light)]">
      <nav
        className={cn(
          "mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 transition-all duration-200 md:px-8",
          scrolled ? "py-2" : "py-3",
        )}
        aria-label="Primary"
      >
        <Link to="/" className="flex items-center">
          <img
            src="/motsb2b-logo.png"
            alt="MOTSB2B logo — B2B Lead Generation — MOTSB2B"
            width={160}
            height={40}
            className="h-10 w-auto"
          />
        </Link>

        <div
          className="hidden items-center gap-0.5 lg:flex"
          onMouseLeave={() => setOpen(null)}
        >
          {NAV_LINKS.map((l) =>
            l.children ? (
              <div key={l.label} className="relative" onMouseEnter={() => setOpen(l.label)}>
                <a
                  href={l.href}
                  aria-expanded={open === l.label}
                  className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm text-text-body transition-colors duration-200 hover:bg-[var(--hover-tint)] hover:text-text"
                >
                  {l.label}
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform duration-200",
                      open === l.label && "rotate-180",
                    )}
                  />
                </a>
                {open === l.label ? (
                  <div className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3">
                    <div className="animate-fade-in rounded-[16px] border border-[var(--border-on-light)] bg-[var(--bg-light)] p-2 shadow-[0_18px_48px_-18px_rgba(0,0,0,0.25)]">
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
            <Menu className="size-5" />
          </button>
        </div>
      </nav>

      {mobileOpen ? (
        <div className="mx-auto mt-3 w-full max-w-[1200px] px-6 pb-4 lg:hidden">
          <div className="glass-card max-h-[70vh] animate-fade-in overflow-y-auto p-3">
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
