/**
 * Blog posts: the list shown on /blog and the pages under /blog/[slug].
 * Article text lives in lib/blog-content.ts. To publish a post, add it here and
 * its body there; the sitemap, the article page and the 410 guard in proxy.ts
 * all pick it up from this list.
 */
export type Post = {
  slug: string;
  title: string;
  /** Part of the title shown in blue on the featured card. */
  highlight?: string;
  /** One or two sentences for cards, meta descriptions and search snippets. */
  description: string;
  tags: string[];
  /** ISO date, e.g. "2026-12-08". */
  date: string;
  image: { src: string; alt: string; width: number; height: number; fit?: "cover" | "contain"; bg?: string };
  featured?: boolean;
};

export const POSTS: Post[] = [
  {
    slug: "automate-customer-support-for-ecommerce",
    title: "How to Automate Customer Support for E-commerce (Step-by-Step Guide)",
    highlight: "Customer Support",
    description:
      "A practical, step-by-step guide to automating e-commerce customer support with AI agents: what to automate first, what knowledge to prepare, and when to bring your team in.",
    tags: ["E-commerce", "Automation", "Guides"],
    date: "2026-12-08",
    image: {
      src: "/figma/blog/blog-image.png",
      alt: "A friendly support robot helping with shopping bags and a trolley in a store doorway",
      width: 2000,
      height: 1416,
    },
    featured: true,
  },
  {
    slug: "slow-response-times-cost-sales",
    title: "How Slow Response Times Are Costing You Sales (And How to Fix It)",
    description:
      "Customers who wait for answers often buy somewhere else. Here is how slow replies quietly cost you sales, and practical ways to respond faster without hiring a bigger team.",
    tags: ["E-commerce", "Sales", "Customer Experience"],
    date: "2026-12-08",
    image: {
      src: "/figma/blog/card-preview.png",
      alt: "A stressed shop owner beside falling sales charts while a support robot points to a rising chart",
      width: 1448,
      height: 1086,
    },
  },
  {
    slug: "whatsapp-customer-support-for-small-businesses",
    title: "WhatsApp Customer Support for Small Businesses: A Practical Guide",
    description:
      "Your customers are already on WhatsApp. A practical guide to handling enquiries there without losing messages, repeating yourself or replying at midnight.",
    tags: ["WhatsApp", "SMEs", "Guides"],
    date: "2026-12-08",
    image: {
      src: "/figma/industries/left-shop.jpg",
      alt: "A shop owner serving a smiling customer at the counter of a small grocery store",
      width: 1400,
      height: 933,
    },
  },
  {
    slug: "when-ai-should-hand-over-to-a-human",
    title: "When Should AI Hand a Conversation to a Human? A Guide to Escalation",
    description:
      "AI agents handle routine questions well, but some conversations need a person. How to decide which ones, and how to hand over without making customers repeat themselves.",
    tags: ["Human Escalation", "AI Agents", "Customer Experience"],
    date: "2026-12-08",
    image: {
      src: "/img/phone-escalation.webp",
      alt: "A phone showing a customer conversation and an 'Escalate to Human Agent' panel",
      width: 785,
      height: 937,
      fit: "contain",
      bg: "#eaf2ff",
    },
  },
  {
    slug: "one-inbox-for-every-customer-channel",
    title: "One Inbox for WhatsApp, Instagram, Email and Web Chat: Why It Matters",
    description:
      "When customer messages are spread across apps, things slip. Why bringing every channel into one omnichannel inbox makes support faster and more consistent.",
    tags: ["Omnichannel", "Support Teams", "Operations"],
    date: "2026-12-08",
    image: {
      src: "/figma/services/unified-inbox.png",
      alt: "WhatsApp, email and web chat conversations flowing into one shared inbox",
      width: 1536,
      height: 1024,
      fit: "contain",
      bg: "#eaf2ff",
    },
  },
  {
    slug: "ai-agent-vs-chatbot",
    title: "AI Agent vs Chatbot: What’s the Difference for Customer Support?",
    description:
      "Chatbots follow scripts; AI agents understand context and answer from your knowledge. What the difference means for your customers, your team and what you should look for.",
    tags: ["AI Agents", "Chatbots", "Guides"],
    date: "2026-12-08",
    image: {
      src: "/figma/services/ui-ai-agent.png",
      alt: "The Providiustech inbox with an AI agent recommending products and explaining each step it takes",
      width: 1536,
      height: 1024,
      fit: "contain",
      bg: "#eaf2ff",
    },
  },
  {
    slug: "build-a-knowledge-base-for-ai-support",
    title: "How to Build a Knowledge Base Your AI Support Agent Can Use",
    description:
      "An AI agent is only as accurate as the knowledge behind it. What to include, how to write it and how to keep it current, so your AI gives answers you would give yourself.",
    tags: ["Knowledge Base", "AI Agents", "Guides"],
    date: "2026-12-08",
    image: {
      src: "/img/phone-knowledge.webp",
      alt: "A phone showing the Knowledge screen, where documents and a website are added for the AI agent",
      width: 930,
      height: 892,
      fit: "contain",
      bg: "#eaf2ff",
    },
  },
  {
    slug: "customer-support-for-fintech",
    title: "Customer Support for Fintech: Answering KYC, Payment and Fraud Questions",
    description:
      "Fintech customers expect fast, accurate answers about accounts, fees, verification and payments. How to automate the routine questions and handle the sensitive ones safely.",
    tags: ["Fintech", "Financial Services", "Human Escalation"],
    date: "2026-12-08",
    image: {
      src: "/img/ind-fintech.webp",
      alt: "Support agents with headsets working at a financial services company",
      width: 900,
      height: 507,
    },
  },
  {
    slug: "reduce-where-is-my-order-messages",
    title: "How Delivery and Logistics Companies Can Cut “Where Is My Order?” Messages",
    description:
      "Tracking and delivery questions flood logistics support teams. Practical ways to answer them faster, prevent repeat messages and keep your team for the deliveries that go wrong.",
    tags: ["Logistics", "Delivery", "Customer Experience"],
    date: "2026-12-08",
    image: {
      src: "/figma/industries/right-courier.jpg",
      alt: "A smiling courier handing a parcel to a customer at a logistics counter",
      width: 1400,
      height: 788,
    },
  },
  {
    slug: "instagram-dm-customer-service-guide",
    title: "Instagram DM Customer Service: A Guide for Online Brands",
    description:
      "When Instagram is your shop window, DMs are your sales desk. How to answer price, product and delivery questions quickly and turn interested followers into customers.",
    tags: ["Instagram", "E-commerce", "Guides"],
    date: "2026-12-08",
    image: {
      src: "/figma/services/instagram-card.png",
      alt: "An Instagram message asking about the price of a premium plan",
      width: 1533,
      height: 1026,
      fit: "contain",
      bg: "#eaf2ff",
    },
  },
  {
    slug: "handling-customer-voice-notes",
    title: "Customers Love Voice Notes. Here’s How to Handle Them in Support",
    description:
      "Many customers would rather speak than type. Why voice notes matter in customer support, the problems they create for busy teams, and how to handle them well.",
    tags: ["Voice Notes", "WhatsApp", "Customer Experience"],
    date: "2026-12-08",
    image: {
      src: "/img/ch-voice.webp",
      alt: "A voice channel card with a phone icon and a sound wave",
      width: 450,
      height: 509,
      fit: "contain",
      bg: "#eaf2ff",
    },
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

/** "December 8th 2026", matching the date style in the blog design. */
export function formatPostDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  const day = d.getUTCDate();
  const suffix = day % 10 === 1 && day !== 11 ? "st" : day % 10 === 2 && day !== 12 ? "nd" : day % 10 === 3 && day !== 13 ? "rd" : "th";
  const month = d.toLocaleString("en-US", { month: "long", timeZone: "UTC" });
  return `${month} ${day}${suffix} ${d.getUTCFullYear()}`;
}
