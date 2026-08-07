export interface CaseStudy {
  metric: string;
  title: string;
  body: string;
  image: string;
  alt: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    metric: "40+ qualified meetings",
    title: "Industrial Machinery Manufacturer Builds a Predictable Pipeline",
    body: "A mid-sized industrial machinery manufacturer relied heavily on referrals and trade shows. We defined their ideal customer profile, mapped decision-makers across target plants, and ran multi-channel outreach — generating a steady flow of qualified meetings with procurement and technical buyers over the engagement.",
    image: "/case-study-thumb-1.png",
    alt: "Reviewing a qualified meetings pipeline — Manufacturing and Industrial Machinery — MOTSB2B",
  },
  {
    metric: "3x reply rate",
    title: "Engineering Products Supplier Reaches the Right Technical Buyers",
    body: "An engineering products supplier struggled to get past gatekeepers. By personalizing outreach to engineers and quality teams and validating every contact before contact, we significantly improved response rates and opened conversations with accounts they couldn't previously reach.",
    image: "/case-study-thumb-2.png",
    alt: "Personalising outreach to technical buyers — Engineering Products — MOTSB2B",
  },
  {
    metric: "Full sales pipeline in 90 days",
    title: "B2B SaaS Company Scales Outbound Without Hiring",
    body: "A B2B SaaS company needed pipeline but wanted to avoid the cost of building an internal SDR team. We deployed an outsourced outreach engine — prospecting, qualifying, and booking demos with high-fit accounts — giving them a working pipeline within the first 90 days.",
    image: "/case-study-thumb-3.png",
    alt: "Scaling outbound demos without hiring — B2B Technology and SaaS — MOTSB2B",
  },
];

export interface Testimonial {
  quote: string;
  role: string;
  sector: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "They understood our technical buyers better than agencies we'd worked with before. The meetings were genuinely qualified, not just numbers.",
    role: "Sales Head",
    sector: "Industrial Manufacturing",
  },
  {
    quote: "For the first time our pipeline feels predictable. We know what's coming and why.",
    role: "Founder",
    sector: "Engineering Products",
  },
  {
    quote:
      "The weekly reporting made everything transparent. We always knew exactly where things stood.",
    role: "Director",
    sector: "B2B Technology",
  },
];
