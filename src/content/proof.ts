export interface CaseStudySection {
  heading: string;
  body: string;
}

export interface CaseStudy {
  slug: string;
  metric: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  metaTitle: string;
  metaDescription: string;
  sections: CaseStudySection[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "industrial-machinery-predictable-pipeline",
    metric: "40+ qualified meetings",
    title: "Industrial Machinery Manufacturer Builds a Predictable Pipeline",
    body: "A mid-sized industrial machinery manufacturer relied heavily on referrals and trade shows. We defined their ideal customer profile, mapped decision-makers across target plants, and ran multi-channel outreach — generating a steady flow of qualified meetings with procurement and technical buyers over the engagement.",
    image: "/case-study-thumb-1.png",
    alt: "Reviewing a qualified meetings pipeline — Manufacturing and Industrial Machinery — MOTSB2B",
    metaTitle: "Industrial Machinery Manufacturer Case Study | 40+ Meetings — MOTSB2B",
    metaDescription:
      "How a mid-sized industrial machinery manufacturer moved from referral-dependent sales to a predictable pipeline of 40+ qualified meetings with MOTSB2B.",
    sections: [
      {
        heading: "The Challenge",
        body: "A mid-sized industrial machinery manufacturer had strong products and a solid reputation, but almost all of their new business came from referrals, repeat buyers, and the occasional trade show. When those channels went quiet, so did the pipeline. Leadership had no reliable way to forecast the next quarter, and their sales team spent more time waiting for inbound interest than actively opening new opportunities. They needed a system that could generate qualified conversations consistently, not just in bursts.",
      },
      {
        heading: "Our Approach",
        body: "Rather than buying a bulk database and blasting it, we started by understanding exactly who they should be selling to. We worked with their team to define a sharp ideal customer profile — the industries, plant types, and buyer roles that represented genuine fit — and mapped the decision-making units inside each target account, from procurement heads to technical evaluators.",
      },
      {
        heading: "What We Did",
        body: "Our team manually researched and verified every prospect before any outreach began, ensuring accuracy over volume. We then ran a personalized, multi-channel campaign across email, LinkedIn, and calls, with messaging tailored to the specific concerns of procurement and technical buyers rather than a generic pitch. Every response was qualified before being passed to the client, so their sales team only spent time on conversations worth having.",
      },
      {
        heading: "The Result",
        body: "Over the engagement, we generated a steady flow of qualified meetings with the right decision-makers across their target markets. More importantly, the manufacturer moved from an unpredictable, referral-dependent model to a repeatable pipeline they could actually plan around — giving leadership visibility into what was coming and why.",
      },
    ],
  },
  {
    slug: "engineering-products-technical-buyers",
    metric: "3x reply rate",
    title: "Engineering Products Supplier Reaches the Right Technical Buyers",
    body: "An engineering products supplier struggled to get past gatekeepers. By personalizing outreach to engineers and quality teams and validating every contact before contact, we significantly improved response rates and opened conversations with accounts they couldn't previously reach.",
    image: "/case-study-thumb-2.png",
    alt: "Personalising outreach to technical buyers — Engineering Products — MOTSB2B",
    metaTitle: "Engineering Products Supplier Case Study | 3x Reply Rate — MOTSB2B",
    metaDescription:
      "How an engineering products supplier tripled reply rates by reaching engineers, quality teams, and technical evaluators with personalized outreach.",
    sections: [
      {
        heading: "The Challenge",
        body: "An engineering products supplier had the capability and quality to compete for larger accounts, but they kept hitting the same wall: they couldn't get past gatekeepers to reach the engineers, quality teams, and technical evaluators who actually influenced buying decisions. Their previous outreach had been generic and easy to ignore, and response rates were low enough that the team had begun to question whether outbound worked for them at all.",
      },
      {
        heading: "Our Approach",
        body: "We treated their technical audience as exactly that — technical. Instead of broad, salesy messaging, we built outreach designed to speak the language of engineers and quality stakeholders, referencing the applications, specifications, and problems those buyers genuinely care about. We also tightened targeting so effort went only toward accounts that fit their capability profile.",
      },
      {
        heading: "What We Did",
        body: "We built verified prospect lists and validated every contact before outreach, cutting the wasted effort of chasing wrong or outdated details. Each touchpoint — across email and LinkedIn — was personalized to the recipient's role and context, positioning the supplier as a credible technical partner rather than another vendor. Follow-up was consistent and patient, matched to the longer rhythm of technical evaluation.",
      },
      {
        heading: "The Result",
        body: "Reply rates improved to roughly three times their previous baseline, and the team began opening conversations with high-value accounts they simply couldn't reach before. The shift wasn't about sending more messages — it was about sending the right message to the right buyer.",
      },
    ],
  },
  {
    slug: "b2b-saas-outbound-without-hiring",
    metric: "Full sales pipeline in 90 days",
    title: "B2B SaaS Company Scales Outbound Without Hiring",
    body: "A B2B SaaS company needed pipeline but wanted to avoid the cost of building an internal SDR team. We deployed an outsourced outreach engine — prospecting, qualifying, and booking demos with high-fit accounts — giving them a working pipeline within the first 90 days.",
    image: "/case-study-thumb-3.png",
    alt: "Scaling outbound demos without hiring — B2B Technology and SaaS — MOTSB2B",
    metaTitle: "B2B SaaS Outbound Case Study | Pipeline in 90 Days — MOTSB2B",
    metaDescription:
      "How a growing B2B SaaS company built a qualified outbound pipeline in 90 days without recruiting, onboarding, or managing an internal SDR team.",
    sections: [
      {
        heading: "The Challenge",
        body: "A growing B2B SaaS company knew it needed a reliable outbound pipeline to hit its targets, but building one in-house meant months of recruiting, onboarding, and training SDRs — plus the fixed cost and management overhead of a team they weren't sure how to run yet. They needed pipeline quickly, without committing to a large internal hire before they had a proven process.",
      },
      {
        heading: "Our Approach",
        body: "We positioned ourselves as their outbound engine — an extension of their team rather than an external vendor. We aligned closely on their ideal customer profile, category, and buyer personas, then built a tailored playbook so outreach reflected their product and value from day one.",
      },
      {
        heading: "What We Did",
        body: "Our team handled the full outbound motion: researching and building high-fit account lists, prospecting and qualifying, running personalized multi-channel outreach, and booking demos directly onto their calendar. Every lead was qualified before hand-off, so their closers spent time only on prospects that were genuinely sales-ready. Weekly reporting kept the client fully informed on activity, pipeline, and results.",
      },
      {
        heading: "The Result",
        body: "Within the first 90 days, the company had a working, qualified pipeline — without the cost, delay, or risk of building an internal SDR team from scratch. They gained a repeatable outbound system they could scale as they grew, on their own timeline.",
      },
    ],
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
