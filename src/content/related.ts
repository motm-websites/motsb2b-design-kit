/**
 * Cross-linking + industry depth content.
 *
 * RELATED powers the "Where to go next" block on every service and industry
 * page (services <-> industries <-> case studies). INDUSTRY_DEPTH supplies the
 * sector stats strip and closing narrative used to give industry pages the
 * same depth as the service pages.
 */

export type RelatedLink = { label: string; body: string; href: string };

export const SITE_URL = "https://glass-foundation.lovable.app";

export const RELATED: Record<string, { title: string; items: RelatedLink[] }> = {
  /* ------------------------------------------------------------ SERVICES */
  "/services/b2b-lead-generation": {
    title: "Where to Go Next",
    items: [
      {
        label: "B2B Appointment Setting",
        body: "Turn the qualified leads we generate into confirmed meetings on your sales calendar.",
        href: "/services/b2b-appointment-setting",
      },
      {
        label: "Manufacturing & Industrial Machinery",
        body: "See how lead generation works for long-cycle capital equipment buyers.",
        href: "/industries/manufacturing-industrial-machinery",
      },
      {
        label: "Client Results",
        body: "Read how Indian B2B teams built predictable pipeline with our outreach programmes.",
        href: "/case-studies",
      },
    ],
  },
  "/services/b2b-appointment-setting": {
    title: "Where to Go Next",
    items: [
      {
        label: "B2B Lead Generation",
        body: "Build the qualified prospect base that appointment setting converts into meetings.",
        href: "/services/b2b-lead-generation",
      },
      {
        label: "B2B Technology & SaaS",
        body: "Meeting-led growth for software teams selling into multi-stakeholder buying groups.",
        href: "/industries/b2b-technology-saas",
      },
      {
        label: "Client Results",
        body: "See the meeting volume and show rates our appointment programmes deliver.",
        href: "/case-studies",
      },
    ],
  },
  "/services/account-based-marketing": {
    title: "Where to Go Next",
    items: [
      {
        label: "Market Research & Account Mapping",
        body: "The research layer that decides which accounts your ABM programme should pursue.",
        href: "/services/market-research-account-mapping",
      },
      {
        label: "Pumps, Valves & Compressors",
        body: "ABM applied to technical buying committees in process and flow equipment.",
        href: "/industries/pumps-valves-compressors",
      },
      {
        label: "Client Results",
        body: "Examples of focused account programmes converting into named-account pipeline.",
        href: "/case-studies",
      },
    ],
  },
  "/services/sales-outsourcing": {
    title: "Where to Go Next",
    items: [
      {
        label: "B2B Appointment Setting",
        body: "Start with booked meetings if you want a lighter-touch engagement before full outsourcing.",
        href: "/services/b2b-appointment-setting",
      },
      {
        label: "Industrial & Professional Services",
        body: "Outsourced sales execution for service businesses selling on expertise and trust.",
        href: "/industries/industrial-professional-services",
      },
      {
        label: "Client Results",
        body: "See what an outsourced B2B sales function delivered for growing Indian companies.",
        href: "/case-studies",
      },
    ],
  },
  "/services/market-research-account-mapping": {
    title: "Where to Go Next",
    items: [
      {
        label: "Account-Based Marketing",
        body: "Activate your mapped accounts with personalised, multi-channel campaigns.",
        href: "/services/account-based-marketing",
      },
      {
        label: "Precision Manufacturing & Engineering",
        body: "Account mapping for niche, specification-driven manufacturing buyers.",
        href: "/industries/precision-manufacturing-engineering",
      },
      {
        label: "Insights",
        body: "Frameworks we use for ICP definition, account scoring, and territory planning.",
        href: "/insights",
      },
    ],
  },
  "/services/digital-visibility-authority": {
    title: "Where to Go Next",
    items: [
      {
        label: "B2B Lead Generation",
        body: "Pair inbound credibility with proactive outbound so demand does not depend on one channel.",
        href: "/services/b2b-lead-generation",
      },
      {
        label: "Electronics & Electricals",
        body: "How visibility shortens evaluation for component and electrical equipment buyers.",
        href: "/industries/electronics-electricals",
      },
      {
        label: "Insights",
        body: "Our published thinking on B2B positioning, content, and buyer research behaviour.",
        href: "/insights",
      },
    ],
  },

  /* ---------------------------------------------------------- INDUSTRIES */
  "/industries/manufacturing-industrial-machinery": {
    title: "Where to Go Next",
    items: [
      {
        label: "B2B Lead Generation",
        body: "Qualified machinery enquiries from verified plant, projects, and procurement contacts.",
        href: "/services/b2b-lead-generation",
      },
      {
        label: "Account-Based Marketing",
        body: "Win named OEM and plant accounts with campaigns built for technical committees.",
        href: "/services/account-based-marketing",
      },
      {
        label: "Client Results",
        body: "Pipeline outcomes from industrial and machinery growth programmes.",
        href: "/case-studies",
      },
    ],
  },
  "/industries/engineering-products": {
    title: "Where to Go Next",
    items: [
      {
        label: "Market Research & Account Mapping",
        body: "Map the OEMs, EPCs, and distributors that buy your engineering products.",
        href: "/services/market-research-account-mapping",
      },
      {
        label: "B2B Appointment Setting",
        body: "Convert mapped accounts into technical discussions with the right engineers.",
        href: "/services/b2b-appointment-setting",
      },
      {
        label: "Client Results",
        body: "See how engineering exporters and suppliers grew qualified enquiry volume.",
        href: "/case-studies",
      },
    ],
  },
  "/industries/precision-manufacturing-engineering": {
    title: "Where to Go Next",
    items: [
      {
        label: "Account-Based Marketing",
        body: "Pursue a short list of high-value precision accounts with tailored messaging.",
        href: "/services/account-based-marketing",
      },
      {
        label: "B2B Lead Generation",
        body: "Reach sourcing and quality teams evaluating precision suppliers.",
        href: "/services/b2b-lead-generation",
      },
      {
        label: "Client Results",
        body: "Proof of qualified pipeline in specification-led manufacturing niches.",
        href: "/case-studies",
      },
    ],
  },
  "/industries/pumps-valves-compressors": {
    title: "Where to Go Next",
    items: [
      {
        label: "B2B Lead Generation",
        body: "Engage process, maintenance, and projects buyers across plants and EPCs.",
        href: "/services/b2b-lead-generation",
      },
      {
        label: "Sales Outsourcing",
        body: "Add trained B2B sales capacity without expanding your internal team.",
        href: "/services/sales-outsourcing",
      },
      {
        label: "Client Results",
        body: "Flow-equipment growth programmes and the outcomes they produced.",
        href: "/case-studies",
      },
    ],
  },
  "/industries/energy-renewables": {
    title: "Where to Go Next",
    items: [
      {
        label: "Market Research & Account Mapping",
        body: "Track projects, developers, and EPCs before tenders reach the market.",
        href: "/services/market-research-account-mapping",
      },
      {
        label: "Account-Based Marketing",
        body: "Stay present with priority project accounts across long evaluation cycles.",
        href: "/services/account-based-marketing",
      },
      {
        label: "Client Results",
        body: "Energy and infrastructure pipeline built through structured outreach.",
        href: "/case-studies",
      },
    ],
  },
  "/industries/electronics-electricals": {
    title: "Where to Go Next",
    items: [
      {
        label: "Digital Visibility & Authority",
        body: "Be found and trusted by buyers researching components and electrical systems.",
        href: "/services/digital-visibility-authority",
      },
      {
        label: "B2B Appointment Setting",
        body: "Book design-in and sourcing conversations with the engineers who specify.",
        href: "/services/b2b-appointment-setting",
      },
      {
        label: "Client Results",
        body: "How electronics suppliers converted outreach into qualified meetings.",
        href: "/case-studies",
      },
    ],
  },
  "/industries/industrial-professional-services": {
    title: "Where to Go Next",
    items: [
      {
        label: "Sales Outsourcing",
        body: "A dedicated B2B sales function for service firms without in-house capacity.",
        href: "/services/sales-outsourcing",
      },
      {
        label: "Digital Visibility & Authority",
        body: "Build the credibility that service buyers check before they respond.",
        href: "/services/digital-visibility-authority",
      },
      {
        label: "Client Results",
        body: "Service businesses that moved from referrals to a repeatable pipeline.",
        href: "/case-studies",
      },
    ],
  },
  "/industries/b2b-technology-saas": {
    title: "Where to Go Next",
    items: [
      {
        label: "B2B Appointment Setting",
        body: "Fill your demo calendar with qualified, well-briefed buying conversations.",
        href: "/services/b2b-appointment-setting",
      },
      {
        label: "Account-Based Marketing",
        body: "Land and expand inside target logos with committee-wide engagement.",
        href: "/services/account-based-marketing",
      },
      {
        label: "Insights",
        body: "Our thinking on B2B SaaS pipeline building in the Indian market.",
        href: "/insights",
      },
    ],
  },
  "/industries/packaging-equipment": {
    title: "Where to Go Next",
    items: [
      {
        label: "B2B Lead Generation",
        body: "Reach FMCG, pharma, and contract packers evaluating new packaging lines.",
        href: "/services/b2b-lead-generation",
      },
      {
        label: "Market Research & Account Mapping",
        body: "Identify plants planning capacity additions and line upgrades.",
        href: "/services/market-research-account-mapping",
      },
      {
        label: "Client Results",
        body: "Packaging equipment pipeline built from targeted, research-led outreach.",
        href: "/case-studies",
      },
    ],
  },
};

export type IndustryDepthContent = {
  statsTitle: string;
  stats: { metric: string; label: string; body: string }[];
  closingTitle: string;
  closing: string[];
};

export const INDUSTRY_DEPTH: Record<string, IndustryDepthContent> = {
  "/industries/manufacturing-industrial-machinery": {
    statsTitle: "What Manufacturing Growth Programmes Look Like",
    stats: [
      { metric: "6–18", label: "Month Buying Cycles", body: "Capital machinery decisions run across quarters, so outreach is built for sustained presence." },
      { metric: "4–7", label: "Stakeholders Per Deal", body: "Plant heads, maintenance, production, quality, and procurement all shape the final call." },
      { metric: "100%", label: "Verified Contact Data", body: "Every plant and procurement contact is validated before it enters a campaign." },
      { metric: "3", label: "Channels Per Account", body: "Email, LinkedIn, and calling used together to reach hard-to-access industrial buyers." },
    ],
    closingTitle: "Why It Matters for Manufacturers",
    closing: [
      "Machinery and industrial equipment are rarely bought on impulse. Buyers evaluate capability, service reach, spares availability, and total cost of ownership before a shortlist is even drawn up, and the supplier already in the conversation at that point has a structural advantage.",
      "Our role is to keep you in that conversation. We identify plants and OEMs with genuine requirements, engage the technical and commercial stakeholders who influence the purchase, and maintain relevant follow-up until the enquiry becomes an opportunity your sales team can close.",
    ],
  },
  "/industries/engineering-products": {
    statsTitle: "How We Build Engineering Product Pipelines",
    stats: [
      { metric: "50–200", label: "Target Accounts Mapped", body: "OEMs, EPCs, and distributors matched to your product range and capacity." },
      { metric: "3x", label: "Follow-Up Depth", body: "Sequenced touches, because most engineering enquiries convert after several contacts." },
      { metric: "90%", label: "ICP Fit Accuracy", body: "Targeting built on application fit, order size, and geography rather than raw lists." },
      { metric: "2–4", label: "Weeks to First Meetings", body: "Research and list building complete before outreach, so conversations start quickly." },
    ],
    closingTitle: "Why It Matters for Engineering Suppliers",
    closing: [
      "Engineering products are specified, not simply purchased. Design engineers, sourcing managers, and quality teams each apply different criteria, and a supplier who only speaks to one of them will usually lose to a competitor engaging all three.",
      "We build outreach around that reality — mapping the buying group inside each target account, tailoring the message to each role, and delivering enquiries where fit, volume, and timeline have already been checked.",
    ],
  },
  "/industries/precision-manufacturing-engineering": {
    statsTitle: "Precision Manufacturing Pipeline Benchmarks",
    stats: [
      { metric: "±", label: "Tolerance-Led Targeting", body: "Accounts selected on capability match, not broad industry codes." },
      { metric: "20–50", label: "Strategic Accounts", body: "A focused list is more valuable than volume in specialised manufacturing niches." },
      { metric: "4", label: "Qualification Checks", body: "Fit, need, timing, and authority confirmed before any meeting is passed over." },
      { metric: "100%", label: "Manual Research", body: "Every account and contact reviewed by a researcher before outreach begins." },
    ],
    closingTitle: "Why It Matters for Precision Manufacturers",
    closing: [
      "Precision work is won on credibility. Buyers are assessing whether you can hold tolerance, document quality, and deliver repeatably — and that assessment starts long before a formal RFQ is issued.",
      "We position your capability with the right accounts early, using research-led targeting and technically credible messaging, so your team spends its time quoting work you are genuinely equipped to win.",
    ],
  },
  "/industries/pumps-valves-compressors": {
    statsTitle: "Flow Equipment Growth Metrics We Track",
    stats: [
      { metric: "3", label: "Buyer Groups Engaged", body: "Projects, maintenance, and procurement each approached with relevant messaging." },
      { metric: "60%+", label: "Replacement Demand", body: "A large share of flow equipment spend is driven by upgrades and MRO cycles." },
      { metric: "12+", label: "Touches Per Account", body: "Consistent, professional follow-up across the full evaluation period." },
      { metric: "100%", label: "Meeting Context Shared", body: "Full account background handed to your team before every conversation." },
    ],
    closingTitle: "Why It Matters for Pump, Valve & Compressor Suppliers",
    closing: [
      "Flow equipment demand is continuous but rarely announced. Plants replace, upgrade, and expand on their own schedules, and suppliers only hear about it if they are already in regular contact with the right people.",
      "We build that contact for you — identifying plants and EPCs in your served industries, engaging maintenance and projects teams consistently, and surfacing requirements as they emerge rather than after a tender closes.",
    ],
  },
  "/industries/energy-renewables": {
    statsTitle: "Energy Sector Pipeline Benchmarks",
    stats: [
      { metric: "2–4", label: "Quarters Per Cycle", body: "Energy procurement runs long, so engagement is planned across the whole cycle." },
      { metric: "5+", label: "Stakeholders Per Project", body: "Technical, commercial, financial, and regulatory voices all shape the decision." },
      { metric: "100%", label: "Project-Level Targeting", body: "Accounts prioritised by project stage, technology, and capacity fit." },
      { metric: "3", label: "Outreach Channels", body: "Email, LinkedIn, and calling combined to reach busy project decision-makers." },
    ],
    closingTitle: "Why It Matters for Energy & Renewables Companies",
    closing: [
      "In energy, the supplier who shows up at tender stage is usually too late. Specifications, shortlists, and preferences form during earlier project development, when relationships and credibility are established.",
      "We keep your business visible during that window — tracking projects and developers, engaging decision-makers early, and maintaining contact through extended evaluations so you are considered before requirements are locked down.",
    ],
  },
  "/industries/electronics-electricals": {
    statsTitle: "Electronics & Electricals Growth Indicators",
    stats: [
      { metric: "3", label: "Decision Roles Targeted", body: "Design, sourcing, and quality engaged with role-specific messaging." },
      { metric: "90%", label: "Data Accuracy", body: "Contacts verified before outreach to protect deliverability and reputation." },
      { metric: "2x", label: "Design-In Focus", body: "Priority placed on early specification, where component decisions are actually made." },
      { metric: "100%", label: "Qualified Handovers", body: "Only prospects with confirmed fit and requirement reach your sales team." },
    ],
    closingTitle: "Why It Matters for Electronics Suppliers",
    closing: [
      "Component and electrical equipment decisions are locked in at the design stage. Once a part is designed in, switching costs rise sharply — which means the commercial opportunity sits with whoever reaches the engineer first.",
      "We target that moment directly, combining research on active development programmes with credible technical outreach, so your products are evaluated while the specification is still open.",
    ],
  },
  "/industries/industrial-professional-services": {
    statsTitle: "Professional Services Pipeline Benchmarks",
    stats: [
      { metric: "70%+", label: "Research Before Contact", body: "B2B service buyers evaluate credibility online before they ever reply." },
      { metric: "3–6", label: "Month Sales Cycles", body: "Service engagements are trust-led and need consistent nurturing." },
      { metric: "4", label: "Qualification Criteria", body: "Fit, need, timing, and authority verified before a meeting is booked." },
      { metric: "100%", label: "Brand-Safe Outreach", body: "Every conversation handled as a professional extension of your firm." },
    ],
    closingTitle: "Why It Matters for Service Businesses",
    closing: [
      "Industrial and professional services are bought on confidence. Buyers are choosing a team they will work alongside, so the quality of the first conversation matters more than the volume of outreach behind it.",
      "We build pipeline that reflects that — fewer, better-qualified conversations with organisations that match your expertise, supported by messaging that demonstrates competence rather than pushing for a quick call.",
    ],
  },
  "/industries/b2b-technology-saas": {
    statsTitle: "B2B SaaS Pipeline Benchmarks",
    stats: [
      { metric: "6–10", label: "Buying Committee Members", body: "Enterprise software decisions involve users, IT, security, finance, and leadership." },
      { metric: "3x", label: "Multi-Channel Lift", body: "Email, LinkedIn, and calling together outperform any single channel." },
      { metric: "100%", label: "ICP-Filtered Meetings", body: "Only accounts matching your segment, size, and stack reach your calendar." },
      { metric: "2", label: "Weeks to Launch", body: "Research, messaging, and sequences built and live inside the first fortnight." },
    ],
    closingTitle: "Why It Matters for Technology Companies",
    closing: [
      "SaaS growth stalls when pipeline depends on inbound alone. Demand can be strong and still leave the best-fit accounts untouched, because those companies are rarely searching at the moment you need them to.",
      "Outbound closes that gap. We identify accounts that match your ICP, engage the full buying committee with role-relevant messaging, and deliver demos with buyers who have already been qualified against your criteria.",
    ],
  },
  "/industries/packaging-equipment": {
    statsTitle: "Packaging Equipment Growth Metrics",
    stats: [
      { metric: "3", label: "Core Buyer Segments", body: "FMCG, pharma, and contract packers approached with distinct messaging." },
      { metric: "100%", label: "Compliance-Aware Messaging", body: "Hygiene, validation, and regulatory requirements reflected in every conversation." },
      { metric: "50–200", label: "Plants Mapped", body: "Facilities identified by output, line type, and expansion activity." },
      { metric: "4", label: "Qualification Checks", body: "Requirement, timeline, budget authority, and fit confirmed before handover." },
    ],
    closingTitle: "Why It Matters for Packaging Equipment Suppliers",
    closing: [
      "Packaging line investment follows capacity planning, new SKUs, and compliance pressure — events that are visible to suppliers who are actively tracking their target plants and invisible to everyone else.",
      "We monitor those signals and open conversations at the right moment, so your equipment is evaluated during planning rather than after a competitor has already shaped the specification.",
    ],
  },
};
