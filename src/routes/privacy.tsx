import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/layout/legal-page";

const TITLE = "Privacy Policy | MOTSB2B";
const DESCRIPTION =
  "Read the MOTSB2B Privacy Policy explaining how we collect, use, and protect personal data across our website and services.";
const PATH = "https://glass-foundation.lovable.app/privacy";

export const Route = createFileRoute("/privacy")({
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
      title="Privacy Policy"
      updated="1 August 2026"
      intro={[
        "This Privacy Policy explains how MOTSB2B collects, uses, shares, and protects personal data when you visit our website, submit an enquiry, or engage us for B2B lead generation and sales services.",
        "We are based in Pune, Maharashtra, India. For any privacy question or request, contact hello@motm.tech.",
      ]}
      sections={[
        {
          heading: "1. Data we collect",
          body: [
            "Enquiry data: the name, work email, phone number, company, service interest, and message you submit through our contact form or send us directly.",
            "Usage data: standard technical information such as IP address, browser type, pages viewed, and referring source, collected to keep the site secure and understand which content is useful.",
            "Engagement data: business contact details and campaign information processed on behalf of clients during a lead generation or research project.",
          ],
        },
        {
          heading: "2. How we use your data",
          body: [
            "We use personal data to respond to enquiries, prepare proposals, deliver contracted services, send service-related updates, improve our website and content, and meet legal or accounting obligations.",
            "We do not sell personal data, and we do not use website enquiry data for unrelated marketing without your consent.",
          ],
        },
        {
          heading: "3. Legal basis",
          body: [
            "We process personal data on the basis of your consent (for enquiries and marketing communication), the performance of a contract (for client engagements), our legitimate business interests (for site security and B2B outreach to relevant professional contacts), and legal obligations.",
          ],
        },
        {
          heading: "4. Sharing and processors",
          body: [
            "We share data only with service providers who help us operate the business — including website hosting, email delivery, CRM, and analytics providers — under confidentiality obligations and only to the extent needed.",
            "We may disclose data where required by law or to protect our legal rights.",
          ],
        },
        {
          heading: "5. B2B outreach data",
          body: [
            "In the course of client campaigns we research publicly available business contact information such as names, job titles, company details, and work email addresses. This data is used solely for relevant business-to-business communication.",
            "If you receive outreach from us and do not want further contact, reply with an opt-out request or email hello@motm.tech and we will remove you and suppress your details from future campaigns.",
          ],
        },
        {
          heading: "6. Retention",
          body: [
            "Enquiry data is kept for up to 24 months from last contact unless you ask us to delete it sooner. Client engagement records are kept for the duration of the contract and for as long as required for legal, tax, and audit purposes.",
          ],
        },
        {
          heading: "7. Security",
          body: [
            "We apply reasonable technical and organisational safeguards, including access controls, encrypted transmission, and restricted use of client data. No system is completely secure, so we cannot guarantee absolute protection.",
          ],
        },
        {
          heading: "8. Your rights",
          body: [
            "You may request access to the personal data we hold about you, ask for correction or deletion, withdraw consent, or object to specific processing. Requests can be sent to hello@motm.tech and are handled within a reasonable period in line with the Digital Personal Data Protection Act, 2023.",
          ],
        },
        {
          heading: "9. Cookies",
          body: [
            "We use essential cookies to run the website and may use analytics cookies to understand aggregate usage. You can block or delete cookies through your browser settings; essential functionality may be affected.",
          ],
        },
        {
          heading: "10. Changes to this policy",
          body: [
            "We may update this policy as our services or legal obligations change. The version published on this page is the current version, and the date above reflects the most recent update.",
          ],
        },
      ]}
    />
  ),
});
