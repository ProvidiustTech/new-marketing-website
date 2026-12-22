/**
 * Single place to change contact details for the whole site.
 *
 * To switch the number that receives form submissions, change
 * `WHATSAPP_NUMBER` below. Local Nigerian format is fine ("0913 465 7970");
 * it is converted to international format (234…) automatically.
 */
export const WHATSAPP_NUMBER = "0913 465 7970"; // Providiustech Sales

/** How the number is shown on the site. */
export const PHONE_DISPLAY = "+234 913 465 7970";

export const EMAIL = "support@providiustech.com";

/**
 * Sales inbox: receives Get Started sign-ups, Contact Sales messages and demo requests.
 * Used only on the server, so the browser can never choose where mail goes.
 */
export const SALES_EMAIL = "sales@providiustech.com";

export const SOCIALS = {
  facebook: "https://www.facebook.com/share/1E19DrpDTg/?mibextid=wwXIfr",
  instagram:
    "https://www.instagram.com/providiustech?xtok=MWRhOXZ2bHppZWN0dQ%3D%3D&utm_source=qr",
  x: "https://x.com/providiustech?s=11",
} as const;

/** Digits only, in international form, e.g. "2349030987132". */
export function whatsappDigits(local: string = WHATSAPP_NUMBER): string {
  const digits = local.replace(/\D/g, "");
  return digits.startsWith("0") ? `234${digits.slice(1)}` : digits;
}

/** Opens a WhatsApp chat with the business, optionally pre-filled with a message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${whatsappDigits()}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Providia, the AI chat widget. Messages go to the Providiustech platform's
 * webchat endpoint under this organisation, and the platform's AI replies.
 * The org id is a public identifier (it ships in the page anyway). The site's
 * domain must be registered in the dashboard (Settings -> API Keys -> Webchat
 * -> Website Domain) or the browser blocks the request (CORS).
 */
export const CHAT_WIDGET = {
  apiUrl: process.env.NEXT_PUBLIC_CHAT_API_URL ?? "https://backend.providiustech.com",
  orgId:
    process.env.NEXT_PUBLIC_CHAT_ORG_ID ?? "791a2e38-d43e-4f36-b513-1ad32a2b7e03",
  color: "#146EF5",
  botName: "Providia",
  greeting: "Hi! I'm Providia. How can we help you today?",
  position: "right" as "left" | "right",
};

/** The platform. Its home page is the sign-up form for the 15-day free trial; every Get started button goes here. */
export const DASHBOARD_URL = "https://dashboard.providiustech.com";
