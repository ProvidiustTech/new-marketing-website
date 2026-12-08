import type { Card } from "./industries";

/**
 * Channel pages at /channels/[slug]. Statements about Providiustech only repeat
 * what the rest of the site says.
 */
export type Channel = {
  slug: string;
  name: string;
  seoTitle: string;
  description: string;
  title: string;
  body: string[];
  tags: string[];
  cards: Card[];
  image: { src: string; alt: string };
  faqs: { q: string; a: string }[];
  /** Blog post slugs to link to. */
  related: string[];
};

export const CHANNELS: Channel[] = [
  {
    slug: "whatsapp-customer-support",
    name: "WhatsApp",
    seoTitle: "WhatsApp Customer Support with AI Agents",
    description:
      "Answer customers on WhatsApp instantly with AI agents trained on your business knowledge. Voice notes supported, every chat in one inbox, and your team brought in when needed.",
    title: "Answer Every WhatsApp Message, Even When Your Team Is Offline.",
    body: [
      "Your customers already message you on WhatsApp. They ask about prices, availability, delivery and bookings, and they expect a quick reply. When one phone holds every chat, messages get buried and customers wait.",
      "Providiustech connects your WhatsApp to AI agents that answer from your own business knowledge, any time of day. Voice notes are supported, every conversation lands in one omnichannel inbox, and anything the AI is unsure about goes to the right person on your team with the full context.",
    ],
    tags: ["Online stores", "Service businesses", "Fintech", "Logistics", "SMEs"],
    cards: [
      { title: "Instant answers, any hour", body: "Routine questions about products, prices, policies and processes are answered straight away, including evenings and weekends.", tone: "hl" },
      { title: "Voice notes supported", body: "Many customers prefer to speak rather than type. Voice notes are supported across all channels, WhatsApp included.", tone: "plain" },
      { title: "Your knowledge, your answers", body: "Agents answer from the products, services, policies and FAQs you provide, so replies stay accurate and consistent.", tone: "accent" },
      { title: "One inbox for the whole team", body: "WhatsApp chats sit alongside web chat, Instagram, Telegram, Facebook and email, so your team sees every conversation in one place.", tone: "plain" },
      { title: "Human escalation with context", body: "When the AI is unsure, or a customer needs a person, the chat is passed to your team with the full history. No one repeats themselves.", tone: "hl" },
    ],
    image: { src: "/figma/services/whatsapp-card.png", alt: "A WhatsApp conversation card from the Providiustech inbox" },
    faqs: [
      { q: "Do I need technical skills to connect WhatsApp?", a: "No. You connect your channels, upload your documents or website, and your AI agent is ready. No code and no engineering team required." },
      { q: "Can customers send voice notes?", a: "Yes. Voice notes are supported across all channels, including WhatsApp." },
      { q: "What happens when the AI is unsure?", a: "It escalates. The conversation is passed to the right person on your team with the full context, so the customer never has to repeat themselves." },
    ],
    related: ["whatsapp-customer-support-for-small-businesses", "slow-response-times-cost-sales"],
  },
  {
    slug: "instagram-dm-automation",
    name: "Instagram",
    seoTitle: "Instagram DM Customer Support with AI Agents",
    description:
      "Reply to Instagram DMs instantly with AI agents that know your products and prices. Every message lands in one inbox with your other channels, and your team steps in when needed.",
    title: "Turn Instagram DMs Into Answers, Not Missed Sales.",
    body: [
      "For many brands, Instagram is where customers first discover you, and their first question arrives as a DM: “How much is this?”, “Do you have it in my size?”, “Do you deliver to me?”. When replies take hours, that interest fades.",
      "Providiustech connects Instagram to AI agents that answer from your business knowledge, so customers get a useful reply while they are still interested. Instagram messages sit in the same omnichannel inbox as WhatsApp, web chat and email, and conversations that need a person go to your team with the full context.",
    ],
    tags: ["Fashion", "Beauty and wellness", "Retail brands", "Lifestyle", "Product-based businesses"],
    cards: [
      { title: "Price and product questions", body: "Answer “how much?”, availability and product detail questions from the information you provide, the moment they arrive.", tone: "hl" },
      { title: "Ordering guidance", body: "Explain how to order, how to pay and what happens next, so interested followers become customers.", tone: "plain" },
      { title: "Delivery and returns", body: "Share delivery timelines, areas and your returns policy consistently, whoever is on shift.", tone: "accent" },
      { title: "Same inbox as every other channel", body: "Instagram DMs appear next to WhatsApp, web chat, Telegram, Facebook and email, with the full conversation history.", tone: "plain" },
      { title: "Your team for the rest", body: "Custom requests, complaints and anything the AI is unsure about are handed to the right person with context.", tone: "hl" },
    ],
    image: { src: "/figma/services/instagram-card.png", alt: "An Instagram message asking about pricing in the Providiustech inbox" },
    faqs: [
      { q: "Which channels can I connect besides Instagram?", a: "WhatsApp, web chat, Instagram, Telegram, Facebook and email, with voice notes supported across all channels. Everything lands in one omnichannel inbox." },
      { q: "Will the AI understand my products?", a: "Yes. Your agents answer from the business knowledge you provide: your products, services, policies and FAQs. Keep that knowledge up to date and your agents stay accurate." },
      { q: "How long does setup take?", a: "Most teams are live in minutes. Add your knowledge, connect a channel and your AI agent starts answering customers right away." },
    ],
    related: ["slow-response-times-cost-sales", "one-inbox-for-every-customer-channel"],
  },
  {
    slug: "website-live-chat",
    name: "Web chat",
    seoTitle: "AI Live Chat for Your Website",
    description:
      "Add AI live chat to your website that answers visitors from your business knowledge, around the clock, and hands conversations to your team in the same inbox as WhatsApp and email.",
    title: "A Website Chat That Actually Answers.",
    body: [
      "Visitors on your website are often one question away from buying, booking or signing up. A contact form or a chat that says “we’ll get back to you” loses many of them.",
      "Providiustech gives your website an AI chat that answers from your business knowledge immediately, and passes visitors to your team when a person is needed. The “Ask Providia” chat on this site runs on Providiustech. Web chat conversations land in the same omnichannel inbox as WhatsApp, Instagram, Telegram, Facebook and email.",
    ],
    tags: ["SaaS and tech", "Online stores", "Professional services", "Fintech", "Any business website"],
    cards: [
      { title: "Answers while visitors are on the page", body: "Questions about your products, services, pricing and policies are answered instantly, so visitors don’t leave to wait for an email.", tone: "hl" },
      { title: "Trained on your website and documents", body: "Upload your documents or add your website, and your agent answers from that knowledge.", tone: "plain" },
      { title: "Always on", body: "Your web chat keeps answering outside working hours, and your team picks up anything that needs them the next morning.", tone: "accent" },
      { title: "One inbox, every channel", body: "Website conversations sit alongside WhatsApp, Instagram, Telegram, Facebook and email, so nothing is handled in isolation.", tone: "plain" },
      { title: "Smooth handover", body: "When a visitor needs a person, the conversation goes to the right member of your team with the full history attached.", tone: "hl" },
    ],
    image: { src: "/figma/services/webchat-card.png", alt: "A web chat conversation card from the Providiustech inbox" },
    faqs: [
      { q: "Is this just another chatbot?", a: "No. Providiustech goes beyond basic automated chatbots. It understands context, uses your knowledge, and improves over time so conversations feel more natural and accurate." },
      { q: "Do I need a developer to add it?", a: "No code and no engineering team required. Connect the channel, add your knowledge, and your AI agent is ready." },
      { q: "Is my customers’ data safe?", a: "Conversations and knowledge are kept private to your workspace, and you stay in control of what your AI agents can access and share." },
    ],
    related: ["one-inbox-for-every-customer-channel", "when-ai-should-hand-over-to-a-human"],
  },
];

export function getChannel(slug: string): Channel | undefined {
  return CHANNELS.find((c) => c.slug === slug);
}
