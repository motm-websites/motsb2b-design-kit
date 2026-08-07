export type Block = { type: "h2"; text: string } | { type: "p"; text: string };

export interface InsightPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  date: string;
  dateISO: string;
  coverAlt: string;
  thumb: string;
  excerpt: string;
  body: Block[];
}

export const INSIGHT_POSTS: InsightPost[] = [
  {
    slug: "why-b2b-lead-generation-fails",
    title: "Why Most B2B Lead Generation Fails (And What Actually Works in India)",
    metaTitle: "Why Most B2B Lead Generation Fails in India | MOTSB2B",
    metaDescription:
      "Buying email lists rarely builds pipeline. Learn why spray-and-pray B2B lead generation fails in India and the targeted approach that fills your calendar.",
    date: "August 7, 2026",
    dateISO: "2026-08-07",
    coverAlt: "Reading a B2B lead generation strategy article — Insights — MOTSB2B",
    thumb: "/insight-thumb-1.png",
    excerpt:
      "Buying email lists and blasting cold emails feels like lead generation — but it rarely builds pipeline. Here's why the spray-and-pray approach fails for Indian B2B, and the targeted method that actually fills your calendar.",
    body: [
      {
        type: "p",
        text: "Most B2B companies in India don't have a lead generation problem. They have a targeting problem.",
      },
      {
        type: "p",
        text: "They buy a database of 10,000 contacts, send the same email to everyone, and wonder why the reply rate is 0.2%. The activity looks like lead generation. The results look like nothing.",
      },
      { type: "p", text: "Here's what's actually going wrong — and what works instead." },
      { type: "h2", text: "The three reasons spray-and-pray fails" },
      {
        type: "p",
        text: "First, purchased databases are stale and generic. The contacts didn't ask to hear from you, half the emails bounce, and the ones that land don't match your ideal customer. You're paying to interrupt the wrong people.",
      },
      {
        type: "p",
        text: "Second, generic messaging gets ignored. A decision-maker at a manufacturing firm can spot a mass email in two seconds. If your message doesn't reference their industry, their challenge, or their world, it goes straight to trash.",
      },
      {
        type: "p",
        text: "Third, there's no qualification. Even when someone replies, there's no process to separate a genuine buyer from a tyre-kicker. Your sales team wastes hours chasing conversations that were never going to close.",
      },
      { type: "h2", text: "What actually works: targeted, verified, personalized" },
      { type: "p", text: "Predictable pipeline comes from doing the opposite of spray-and-pray." },
      {
        type: "p",
        text: "It starts with a clearly defined ideal customer profile — the exact industries, company sizes, and roles worth pursuing. From there, every prospect is manually researched and verified, not pulled from a bulk list. Outreach is personalized to the buyer's context across email, LinkedIn, and calls. And every lead is qualified before it reaches your sales team, so they only spend time on real opportunities.",
      },
      { type: "p", text: "It's slower to set up. It's dramatically more effective to run." },
      { type: "h2", text: "The bottom line" },
      {
        type: "p",
        text: "Lead generation isn't about volume — it's about reaching the right buyers with the right message and filtering hard for intent. Do that, and you stop chasing leads and start building a pipeline you can count on.",
      },
      {
        type: "p",
        text: "If your current approach feels like activity without results, it may be time to rethink the targeting, not the volume.",
      },
    ],
  },
  {
    slug: "build-predictable-b2b-pipeline-90-days",
    title: "How to Build a Predictable B2B Sales Pipeline in 90 Days",
    metaTitle: "How to Build a Predictable B2B Sales Pipeline in 90 Days | MOTSB2B",
    metaDescription:
      "A predictable B2B pipeline is a system, not luck. Follow this 90-day framework to move from referral-based sales to a steady flow of qualified opportunities.",
    date: "August 4, 2026",
    dateISO: "2026-08-04",
    coverAlt: "Reading a B2B sales pipeline framework article — Insights — MOTSB2B",
    thumb: "/insight-thumb-2.png",
    excerpt:
      "A predictable pipeline isn't luck — it's a system. Here's the 90-day framework we use to take a business from unpredictable, referral-based sales to a steady flow of qualified opportunities.",
    body: [
      {
        type: "p",
        text: "Ask most founders where their next deal is coming from, and the honest answer is \"not sure.\" A referral might land. A trade-show contact might reply. Sales feel like weather — something that happens to the business rather than something it controls.",
      },
      {
        type: "p",
        text: "A predictable pipeline changes that. And it can be built in about 90 days if you follow a system. Here's the one that works.",
      },
      { type: "h2", text: "Days 1–30: Understand and define" },
      {
        type: "p",
        text: "The first month is about clarity, not outreach. You define exactly who you're selling to — the industries, company profiles, and decision-makers that make an ideal customer. You study your own strengths, your competitors, and the pain points your buyers actually feel. Without this, everything downstream is guesswork.",
      },
      {
        type: "p",
        text: "By the end of month one, you should have a sharp ideal customer profile and a target account list — not a vague \"anyone who'll buy.\"",
      },
      { type: "h2", text: "Days 31–60: Build and reach" },
      {
        type: "p",
        text: "Month two is about prospects and outreach. You build a verified list of real decision-makers inside your target accounts, validating every contact before you engage. Then you reach them with personalized, multi-channel outreach — email, LinkedIn, and calls — where each message speaks to their world, not a generic pitch.",
      },
      {
        type: "p",
        text: "This is where consistency matters most. A predictable pipeline comes from consistent activity, not occasional bursts.",
      },
      { type: "h2", text: "Days 61–90: Qualify and optimize" },
      {
        type: "p",
        text: "By month three, conversations are happening — and now the job is filtering. Every lead gets qualified so your sales team only meets genuinely sales-ready buyers. You track what's working, double down on the channels and messages that convert, and cut what doesn't.",
      },
      {
        type: "p",
        text: "At the end of 90 days, you're not hoping for deals. You have a repeatable engine: defined targets, verified prospects, consistent outreach, qualified meetings, and data telling you how to improve.",
      },
      { type: "h2", text: "The bottom line" },
      {
        type: "p",
        text: "Predictability isn't a personality trait of \"good\" salespeople. It's the output of a system anyone can build — understand, identify, build, outreach, qualify, optimize. Run it for 90 days and sales stop feeling like weather.",
      },
    ],
  },
  {
    slug: "abm-vs-lead-generation",
    title: "ABM vs Lead Generation: Which One Does Your B2B Business Actually Need?",
    metaTitle: "ABM vs Lead Generation: Which Does Your B2B Need? | MOTSB2B",
    metaDescription:
      "ABM and lead generation solve different problems. Learn when to use each for your B2B business — and why the strongest growth engines use both together.",
    date: "July 30, 2026",
    dateISO: "2026-07-30",
    coverAlt: "Reading an ABM versus lead generation comparison article — Insights — MOTSB2B",
    thumb: "/insight-thumb-3.png",
    excerpt:
      "Account-based marketing and lead generation get used interchangeably — but they solve different problems. Here's a clear breakdown of when to use each, and why the best B2B growth often needs both.",
    body: [
      {
        type: "p",
        text: "\"Should we do ABM or lead generation?\" is one of the most common questions B2B teams ask us. It's also slightly the wrong question — because they're not competitors. They're tools for different jobs.",
      },
      { type: "p", text: "Here's how to know which one fits where you are." },
      { type: "h2", text: "What lead generation does best" },
      {
        type: "p",
        text: "Lead generation casts a focused net across your ideal customer profile to find and qualify buyers at scale. It's the right approach when you have a wide market, a shorter sales cycle, and you need a steady flow of qualified opportunities coming in.",
      },
      {
        type: "p",
        text: "If you sell to hundreds or thousands of potential companies and your priority is filling the top of the funnel with real, qualified leads, lead generation is your engine.",
      },
      { type: "h2", text: "What ABM does best" },
      {
        type: "p",
        text: "Account-based marketing flips the model. Instead of casting a net, you pick a small set of high-value target accounts and pursue them with deeply personalized, multi-touch campaigns aimed at the specific decision-makers inside each one.",
      },
      {
        type: "p",
        text: "ABM shines when you have a smaller number of high-value accounts, a longer and more complex sales cycle, and multiple stakeholders to win over. If landing ten specific enterprise accounts would transform your year, that's an ABM problem, not a volume problem.",
      },
      { type: "h2", text: "Why the best strategy often uses both" },
      {
        type: "p",
        text: "Here's what most guides miss: mature B2B growth engines run both together. Lead generation keeps a broad, qualified pipeline flowing for the wider market. ABM concentrates firepower on the handful of dream accounts worth extraordinary effort.",
      },
      {
        type: "p",
        text: "Used together, you get breadth and depth — a steady stream of opportunities plus focused pursuit of the accounts that move the needle most.",
      },
      { type: "h2", text: "The bottom line" },
      {
        type: "p",
        text: "Don't choose based on which sounds more advanced. Choose based on your market. Wide market, need volume, faster cycles — lead generation. Few high-value accounts, long complex cycles — ABM. Serious about scaling — both, working together.",
      },
      {
        type: "p",
        text: "The right answer isn't \"ABM or lead generation.\" It's \"which one, for which part of your market, right now.\"",
      },
    ],
  },
];

export function getInsightPost(slug: string) {
  return INSIGHT_POSTS.find((p) => p.slug === slug);
}
