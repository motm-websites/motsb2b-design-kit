import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

// TODO: replace with your project URL once a project name or custom domain is set.
const BASE_URL = "";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const entries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/services", changefreq: "monthly", priority: "0.9" },
  { path: "/services/b2b-lead-generation", changefreq: "monthly", priority: "0.8" },
  { path: "/services/b2b-appointment-setting", changefreq: "monthly", priority: "0.8" },
  { path: "/services/account-based-marketing", changefreq: "monthly", priority: "0.8" },
  { path: "/services/sales-outsourcing", changefreq: "monthly", priority: "0.8" },
  { path: "/services/market-research-account-mapping", changefreq: "monthly", priority: "0.8" },
  { path: "/services/digital-visibility-authority", changefreq: "monthly", priority: "0.8" },
  { path: "/industries", changefreq: "monthly", priority: "0.9" },
  { path: "/industries/manufacturing-industrial-machinery", changefreq: "monthly", priority: "0.8" },
  { path: "/industries/engineering-products", changefreq: "monthly", priority: "0.8" },
  { path: "/industries/precision-manufacturing-engineering", changefreq: "monthly", priority: "0.8" },
  { path: "/industries/pumps-valves-compressors", changefreq: "monthly", priority: "0.8" },
  { path: "/industries/energy-renewables", changefreq: "monthly", priority: "0.8" },
  { path: "/industries/electronics-electricals", changefreq: "monthly", priority: "0.8" },
  { path: "/industries/industrial-professional-services", changefreq: "monthly", priority: "0.8" },
  { path: "/industries/b2b-technology-saas", changefreq: "monthly", priority: "0.8" },
  { path: "/industries/packaging-equipment", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.7" },
  { path: "/careers", changefreq: "monthly", priority: "0.6" },
  { path: "/case-studies", changefreq: "monthly", priority: "0.7" },
  { path: "/case-studies/industrial-machinery-predictable-pipeline", changefreq: "monthly", priority: "0.6" },
  { path: "/case-studies/engineering-products-technical-buyers", changefreq: "monthly", priority: "0.6" },
  { path: "/case-studies/b2b-saas-outbound-without-hiring", changefreq: "monthly", priority: "0.6" },
  { path: "/insights", changefreq: "weekly", priority: "0.7" },
  { path: "/insights/why-b2b-lead-generation-fails", changefreq: "monthly", priority: "0.6" },
  { path: "/insights/build-predictable-b2b-pipeline-90-days", changefreq: "monthly", priority: "0.6" },
  { path: "/insights/abm-vs-lead-generation", changefreq: "monthly", priority: "0.6" },
  { path: "/model-comparison", changefreq: "monthly", priority: "0.7" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
