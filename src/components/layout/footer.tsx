import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Lead Generation", href: "/services/b2b-lead-generation" },
      { label: "Appointment Setting", href: "/services/b2b-appointment-setting" },
      { label: "Account-Based Marketing", href: "/services/account-based-marketing" },
      { label: "Sales Outsourcing", href: "/services/sales-outsourcing" },
      { label: "Market Research", href: "/services/market-research-account-mapping" },
      { label: "Digital Visibility", href: "/services/digital-visibility-authority" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Manufacturing", href: "/industries/manufacturing-industrial-machinery" },
      { label: "Precision Engineering", href: "/industries/precision-manufacturing-engineering" },
      { label: "Energy & Renewables", href: "/industries/energy-renewables" },
      { label: "B2B Technology & SaaS", href: "/industries/b2b-technology-saas" },
      { label: "All industries", href: "/industries" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Case Studies", href: "/case-studies" },
      { label: "Model Comparison", href: "/model-comparison" },
      { label: "Insights", href: "/insights" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/about#team" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];

const SOCIALS = [
  { label: "Facebook", href: "https://facebook.com", Icon: Facebook },
  { label: "Instagram", href: "https://instagram.com", Icon: Instagram },
  { label: "X (Twitter)", href: "https://x.com", Icon: Twitter },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: Linkedin },
];

export function Footer() {
  return (
    <footer className="bg-[var(--bg-light)] px-6 pb-10 md:px-8">
      <div className="mx-auto w-full max-w-[1200px] border-t border-[var(--border-on-light)] pt-14">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2.5">
              <span className="size-2.5 rounded-full bg-accent" />
              <span className="text-[1rem] font-bold tracking-[-0.03em] text-text">
                MOTSB2B
              </span>
            </div>
            <p className="max-w-xs text-sm text-text-body">
              Targeted B2B lead generation and sales execution across India.
            </p>

            <div className="flex flex-col gap-3 text-sm">
              <a
                href="mailto:hello@motsb2b.com"
                className="flex items-center gap-2.5 text-text-body transition-colors hover:text-text"
              >
                <Mail className="size-4 text-accent" /> hello@motsb2b.com
              </a>
              <a
                href="tel:+910000000000"
                className="flex items-center gap-2.5 text-text-body transition-colors hover:text-text"
              >
                <Phone className="size-4 text-accent" /> +91 00000 00000
              </a>
              <span className="flex items-start gap-2.5 text-text-body">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                [REPLACE — office address]
              </span>
            </div>

            <div className="glass-card flex h-40 items-center justify-center p-4 text-center text-xs text-text-muted">
              [REPLACE — Google Map embed slot]
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-text-muted">
                  {col.title}
                </h3>
                {col.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className="text-sm text-text-body transition-colors duration-200 hover:text-text"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-[var(--border-soft)] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} MOTSB2B. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="glass-card glass-hover flex size-9 items-center justify-center rounded-full text-text-body hover:text-text"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
