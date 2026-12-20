/**
 * Every question on the form, in one place. The page draws from this list and
 * the server accepts only these ids and options, so changing a question here
 * changes both.
 *
 * Get started on the marketing site already asks for website, monthly
 * enquiries, industry and general help, so this form doesn't ask again.
 *
 * The readiness checks per channel follow the client onboarding checklist and
 * the owner link's readiness check in the dashboard (backend
 * app/services/owner_readiness.py uses the same WhatsApp, Instagram and
 * Messenger ids, except Instagram's Page admin check is page_admin_ig here
 * so it doesn't clash with Messenger's when both are picked).
 */

export type Channel = "whatsapp" | "instagram" | "messenger" | "telegram" | "webchat" | "email";

export const CHANNELS: { id: Channel; label: string }[] = [
  { id: "whatsapp", label: "WhatsApp" },
  { id: "instagram", label: "Instagram" },
  { id: "messenger", label: "Facebook Messenger" },
  { id: "telegram", label: "Telegram" },
  { id: "webchat", label: "Website chat" },
  { id: "email", label: "Email" },
];

export const READY_ANSWERS = ["Yes", "No", "Not sure"] as const;
export type ReadyAnswer = (typeof READY_ANSWERS)[number];

/** Yes / No / Not sure checks, shown only for the channels the owner picks. */
export const READINESS: Record<Channel, { id: string; label: string }[]> = {
  whatsapp: [
    { id: "wa_business_app", label: "The number you'll use is on the WhatsApp Business app (not regular WhatsApp)" },
    { id: "wa_app_version", label: "The app is updated to the latest version" },
    { id: "wa_second_screen", label: "You'll have that phone in hand and a laptop open during the call" },
    { id: "wa_not_other_provider", label: "The number isn't connected to another chatbot or WhatsApp provider" },
    { id: "fb_manages_business", label: "You have a Facebook login that manages your business" },
  ],
  instagram: [
    { id: "ig_professional", label: "Your Instagram is a professional (business or creator) account" },
    { id: "ig_linked_to_page", label: "It's linked to your Facebook Page" },
    { id: "ig_message_access", label: "\"Allow access to messages\" is switched on in Instagram settings" },
    { id: "page_admin_ig", label: "You have admin access to that Facebook Page" },
  ],
  messenger: [{ id: "page_admin", label: "You have admin access to your Facebook Page" }],
  telegram: [{ id: "tg_bot", label: "You've created a bot with @BotFather and have its token (don't send it to us)" }],
  webchat: [
    { id: "web_editor", label: "You, or someone you can reach, can edit your website" },
    { id: "web_brand", label: "You know your brand colour and what the chat should say first" },
  ],
  email: [
    { id: "email_domain", label: "You have a support address on your own domain (like support@yourcompany.com)" },
    { id: "email_admin", label: "You can sign in to that mailbox, or reach whoever manages your email" },
  ],
};

export const TEAM_SIZES = ["Just me", "2 to 5 people", "6 to 20 people", "More than 20"];

export const DAILY_MESSAGES = ["Fewer than 20 a day", "20 to 50 a day", "50 to 200 a day", "200 to 500 a day", "More than 500 a day"];

export const WHO_REPLIES = ["I reply myself", "A staff member or two", "A support team", "No one in particular"];

export const REPLY_SPEED = ["Within minutes", "Within an hour", "Same day", "Next day or later"];

export const WEBSITE_PLATFORMS = ["WordPress", "Shopify", "Wix", "Squarespace", "Custom built", "Other", "Not sure", "No website"];

export const GOALS = [
  "Answer questions about products, prices and availability",
  "Take orders or bookings",
  "Give order and delivery updates",
  "Collect leads and contact details",
  "Reply at night and on weekends",
  "Hand difficult chats to a person",
];

export const DOCUMENTS = [
  "Price list or catalogue",
  "Frequently asked questions",
  "Delivery, return or refund policy",
  "Opening hours and locations",
  "Our website has most of it",
  "Nothing written down yet",
];

export const HELP_NEEDED = [
  "Moving my number to the WhatsApp Business app",
  "Switching Instagram to a professional account",
  "Linking Instagram to my Facebook Page",
  "Getting admin access to our Facebook Page",
  "Creating a Telegram bot",
  "Writing our FAQs or price list",
  "No help needed",
];

/** Character limits, shared by the page (maxLength) and the server (trimming). */
export const LIMITS = {
  short: 120,
  email: 200,
  phone: 40,
  url: 300,
  medium: 500,
  long: 1500,
} as const;

/** Flattens the readiness ids, for checking answers on the server. */
export const READINESS_IDS = new Map(
  Object.entries(READINESS).flatMap(([ch, qs]) => qs.map((q) => [q.id, { channel: ch as Channel, label: q.label }] as const)),
);
