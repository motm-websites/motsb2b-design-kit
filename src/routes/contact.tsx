import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Section, Rise } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";
import { Pill } from "@/components/ui/pill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendContactEmail } from "@/lib/contact.functions";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


const TITLE = "Contact MOTSB2B | B2B Lead Generation & Sales Execution in India";
const DESCRIPTION =
  "Get in touch with MOTSB2B to build a predictable B2B sales pipeline. Book a growth consultation with our lead generation and sales experts in India.";
const PATH = "https://glass-foundation.lovable.app/contact";

const SERVICES = [
  "Lead Generation",
  "Appointment Setting",
  "ABM",
  "Sales Outsourcing",
  "Market Research & Account Mapping",
  "Digital Visibility & Authority",
];

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MOTSB2B",
  url: "https://glass-foundation.lovable.app/",
  description: DESCRIPTION,
};

const CONTACT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: TITLE,
  description: DESCRIPTION,
  url: PATH,
};

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PATH },
      { property: "og:image", content: "https://glass-foundation.lovable.app/og-default.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://glass-foundation.lovable.app/og-default.png" },
    ],
    links: [{ rel: "canonical", href: PATH }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ORGANIZATION_SCHEMA) },
      { type: "application/ld+json", children: JSON.stringify(CONTACT_PAGE_SCHEMA) },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        {/* 1 — HERO */}
        <Section className="pt-[clamp(8rem,14vw,11rem)]" innerClassName="flex flex-col items-start gap-6">
          <Rise>
            <Pill>
              <span className="size-1.5 rounded-full bg-accent glow-accent" />
              Contact Us
            </Pill>
          </Rise>
          <Rise>
            <h1 className="text-balance">Let&rsquo;s Build Your B2B Pipeline</h1>
          </Rise>
          <Rise>
            <h2 className="text-balance text-[1.35rem] font-medium text-text-body md:text-[1.6rem]">
              Book a growth consultation with our team
            </h2>
          </Rise>
          <Rise>
            <p className="max-w-xl text-[1.0625rem] text-text-body">
              Tell us about your business and goals. We&rsquo;ll show you how targeted B2B lead
              generation and sales execution can build a predictable pipeline for your company.
            </p>
          </Rise>
        </Section>

        {/* 2 — CONTACT SPLIT */}
        <Section innerClassName="grid items-start gap-6 lg:grid-cols-[1.15fr_1fr]">
          <Rise>
            <GlassCard hover={false} className="flex flex-col gap-6 p-8 md:p-10">
              <ContactForm />
            </GlassCard>
          </Rise>


          <Rise>
            <GlassCard hover={false} className="flex flex-col gap-5 p-8 md:p-10">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  Email
                </span>
                <a
                  href="mailto:hello@motm.tech"
                  className="text-[1.0625rem] text-text-body transition-colors hover:text-accent"
                >
                  hello@motm.tech
                </a>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  Phone
                </span>
                <a
                  href="tel:+918885831688"
                  className="text-[1.0625rem] text-text-body transition-colors hover:text-accent"
                >
                  +91 8885831688
                </a>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  Address
                </span>
                <address className="not-italic text-[1.0625rem] leading-relaxed text-text-body">
                  Beside Mahindra Showroom, First Floor, Reality Warehousing Pvt Ltd, Gat
                  No.-1337/1, Pune-Nagar Road, Wagholi, Pune-412207
                </address>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  Map
                </span>
                <iframe
                  title="MOTSB2B office location — Wagholi, Pune — MOTSB2B"
                  src="https://www.google.com/maps?q=Reality%20Warehousing%20Pvt%20Ltd%2C%20Pune-Nagar%20Road%2C%20Wagholi%2C%20Pune-412207&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[240px] w-full rounded-[14px] border border-[var(--border-soft)]"
                />
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  Social
                </span>
                <div className="flex items-center gap-3">
                  {[
                    { Icon: Facebook, label: "Facebook" },
                    { Icon: Instagram, label: "Instagram" },
                    { Icon: Twitter, label: "X/Twitter" },
                    { Icon: Linkedin, label: "LinkedIn" },
                  ].map(({ Icon, label }) => (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      className="inline-flex size-10 items-center justify-center rounded-full bg-[var(--hover-tint)] text-text-body transition-colors hover:text-accent"
                    >
                      <Icon className="size-4" />
                    </a>
                  ))}
                </div>
              </div>
            </GlassCard>
          </Rise>

        </Section>
      </main>
      <Footer />
    </div>
  );
}

function ContactForm() {
  const send = useServerFn(sendContactEmail);
  const [service, setService] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      await send({
        data: {
          fullName: String(fd.get("fullName") ?? ""),
          workEmail: String(fd.get("workEmail") ?? ""),
          phone: String(fd.get("phone") ?? ""),
          company: String(fd.get("company") ?? ""),
          website: String(fd.get("website") ?? ""),
          service,
          message: String(fd.get("message") ?? ""),
        },
      });
      setStatus("sent");
      form.reset();
      setService("");
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error && err.message
          ? err.message
          : "Something went wrong. Please email hello@motm.tech.",
      );
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col gap-3">
        <h3>Thank you — your message is on its way.</h3>
        <p className="text-[1.0625rem] text-text-body">
          Our team will get back to you shortly to schedule your growth consultation.
        </p>
        <Button
          variant="glass"
          size="pill"
          className="self-start"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={onSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" name="fullName" autoComplete="name" required maxLength={100} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="workEmail">Work Email</Label>
          <Input
            id="workEmail"
            name="workEmail"
            type="email"
            autoComplete="email"
            required
            maxLength={255}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" autoComplete="organization" maxLength={150} />
        </div>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="website">Website (optional)</Label>
          <Input id="website" name="website" autoComplete="url" maxLength={255} />
        </div>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="service">Service Interested In</Label>
          <Select value={service} onValueChange={setService}>
            <SelectTrigger id="service">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              {SERVICES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" name="message" rows={5} required maxLength={4000} />
        </div>
      </div>

      {status === "error" ? (
        <p role="alert" className="text-sm font-medium text-[var(--accent)]">
          {error}
        </p>
      ) : null}

      <Button
        variant="primary"
        size="pill"
        type="submit"
        className="self-start"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Book a Growth Consultation"}
      </Button>
    </form>
  );
}

