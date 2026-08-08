import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/layout/legal-page";

const TITLE = "Terms of Service | MOTSB2B";
const DESCRIPTION =
  "Read the MOTSB2B Terms of Service covering the use of our website and B2B lead generation and sales execution services.";
const PATH = "https://glass-foundation.lovable.app/terms";

export const Route = createFileRoute("/terms")({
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
  }),
  component: () => (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      updated="1 August 2026"
      intro={[
        "These Terms of Service govern your use of the MOTSB2B website and any B2B lead generation, appointment setting, account-based marketing, sales outsourcing, market research, or digital visibility services we provide. By using this website or engaging us, you agree to these terms.",
        "MOTSB2B is operated from Pune, Maharashtra, India. Questions about these terms can be sent to hello@motm.tech.",
      ]}
      sections={[
        {
          heading: "1. Use of this website",
          body: [
            "You may browse, download, and print material from this website for your own business evaluation. You may not republish, resell, or systematically extract our content without written permission.",
            "You agree not to use the website in any way that disrupts its operation, attempts unauthorised access, or breaches applicable Indian law.",
          ],
        },
        {
          heading: "2. Services and engagement",
          body: [
            "The services described on this website are indicative. The precise scope, deliverables, timelines, and fees for any engagement are set out in a separate written proposal or agreement signed by both parties, which takes precedence over this website in the event of a conflict.",
            "Lead generation, appointment setting, and marketing outcomes depend on market conditions, your offering, pricing, and the responsiveness of your own sales team. Unless expressly stated in a signed agreement, we do not guarantee a specific number of leads, meetings, or revenue outcomes.",
          ],
        },
        {
          heading: "3. Client responsibilities",
          body: [
            "You are responsible for providing accurate information about your business, ideal customer profile, and offering, and for reviewing and approving outreach messaging before it is used.",
            "You confirm that any data you share with us has been lawfully obtained and may be processed for the purposes of the engagement.",
          ],
        },
        {
          heading: "4. Fees and payment",
          body: [
            "Fees, billing cycles, and payment terms are defined in your engagement agreement. Unless otherwise agreed, invoices are payable within the period stated on the invoice, and applicable taxes are charged in addition.",
            "We may suspend delivery on materially overdue accounts after giving written notice.",
          ],
        },
        {
          heading: "5. Confidentiality",
          body: [
            "Each party will keep the other's non-public business information confidential and use it only for the purposes of the engagement. This obligation continues after the engagement ends.",
          ],
        },
        {
          heading: "6. Intellectual property",
          body: [
            "All website content, brand assets, frameworks, templates, and methodologies remain the property of MOTSB2B. Research outputs, prospect lists, and campaign assets created specifically for you become yours on full payment of the related fees.",
          ],
        },
        {
          heading: "7. Data protection",
          body: [
            "Personal data collected through this website or during an engagement is handled in line with our Privacy Policy and applicable Indian data protection law, including the Digital Personal Data Protection Act, 2023.",
          ],
        },
        {
          heading: "8. Limitation of liability",
          body: [
            "To the maximum extent permitted by law, MOTSB2B is not liable for indirect, incidental, or consequential loss, including lost profits or lost business opportunity. Our total aggregate liability in connection with an engagement is limited to the fees paid by you for the three months preceding the event giving rise to the claim.",
          ],
        },
        {
          heading: "9. Termination",
          body: [
            "Either party may terminate an engagement in line with the notice period stated in the signed agreement. Fees for work completed up to the termination date remain payable.",
          ],
        },
        {
          heading: "10. Governing law and changes",
          body: [
            "These terms are governed by the laws of India, and the courts of Pune, Maharashtra have exclusive jurisdiction over any dispute.",
            "We may update these terms from time to time. The version published on this page is the version in force, and continued use of the website after an update constitutes acceptance.",
          ],
        },
      ]}
    />
  ),
});
