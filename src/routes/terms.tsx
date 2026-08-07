import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/layout/legal-page";

const TITLE = "Terms of Service | MOTSB2B";
const DESCRIPTION =
  "Read the MOTSB2B Terms of Service covering the use of our website and B2B lead generation and sales execution services.";
const PATH = "/terms";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PATH },
      { property: "og:image", content: "/og-default.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/og-default.png" },
    ],
    links: [{ rel: "canonical", href: PATH }],
  }),
  component: () => (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      bodyLabel="[REPLACE — legal terms; have reviewed by legal counsel]"
    />
  ),
});
