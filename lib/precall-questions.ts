/**
 * Every question on the pre-call form, in one place. The page draws from this
 * list and the server accepts only these ids and options, so changing a
 * question here changes both.
 *
 * Kept short on purpose (about two minutes). It doesn't ask again what Get
 * started already collects (website, monthly enquiries, industry, general
 * help), and it doesn't ask the per-channel readiness checks: the dashboard's
 * Connect screen asks those right before the Facebook login.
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

export const DOCUMENTS = [
  "Price list or catalogue",
  "Frequently asked questions",
  "Delivery, return or refund policy",
  "Our website has most of it",
];

export const HELP_NEEDED = [
  "Moving my number to the WhatsApp Business app",
  "Switching Instagram to a professional account",
  "Linking Instagram to my Facebook Page",
  "Getting admin access to our Facebook Page",
  "Writing our FAQs or price list",
];

/** Character limits, shared by the page (maxLength) and the server (trimming). */
export const LIMITS = {
  short: 120,
  email: 200,
  phone: 40,
  long: 1500,
} as const;
