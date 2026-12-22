import { HELP_NEEDED } from "./precall-questions";

/**
 * Step-by-step guides sent to a business owner for each "help before the
 * call" item they tick on the pre-call form (one email, one section per item).
 * Keys must match HELP_NEEDED exactly; a missing or misspelt key fails the type check.
 *
 * Menu names follow Meta's current apps (Dec 2026). Meta renames menus now and
 * then, so check these when a client says a step doesn't match.
 */
export type Guide = { title: string; steps: string[]; note?: string };

export const HELP_GUIDES: Record<(typeof HELP_NEEDED)[number], Guide> = {
  "Getting admin access to our Facebook Page": {
    title: "Getting admin access to your Facebook Page",
    steps: [
      "Check first: open Facebook, tap your profile photo and switch into the business Page. Go to Settings and privacy > Settings > Page setup > Page access. If your name is under \"People with Facebook access\" with full control, you're already set.",
      "If someone else manages the Page, ask them to add you. On a computer, they switch into the Page and go to Settings and privacy > Settings > Page setup > Page access.",
      "Under \"People with Facebook access\" they click Add New, then Next, and type your name or the email on your Facebook account.",
      "They switch on full control, click Give access and confirm with their Facebook password.",
      "You'll get an invite in your Facebook notifications. Accept it, and the Page will show when you tap your profile photo.",
    ],
    note: "If nobody with full control can be reached, contact Meta Business Support from Meta Business Suite (Help > Get support). Meta usually asks for an ID and proof that you own the business, such as your CAC certificate. Tell us on the call and we'll help you with it.",
  },
  "Switching Instagram to a professional account": {
    title: "Switching Instagram to a professional account",
    steps: [
      "In the Instagram app, go to your profile and tap the menu (three lines) at the top right.",
      "Tap Account type and tools, then Switch to professional account.",
      "Pick the category that fits your business, then choose Business and tap Done.",
      "If you see Switch to personal account there instead, you're already on a professional account.",
    ],
    note: "Your posts and followers stay the same after switching.",
  },
  "Linking Instagram to my Facebook Page": {
    title: "Linking Instagram to your Facebook Page",
    steps: [
      "You need full control of the Facebook Page first (see the Page admin steps if you don't have it yet), and Instagram must be a professional account.",
      "Easiest, in the Instagram app: go to your profile, tap Edit profile, then under Public business information tap Page (it may say Connect or create).",
      "Log in to Facebook if asked, pick your business Page and tap Connect.",
      "Or on a computer: in Facebook, switch into the Page, go to Settings and privacy > Settings > Linked accounts > Instagram, click Connect account and log in to Instagram.",
      "Then in the Instagram app open Settings and activity > Messages and story replies, and turn on Allow access to messages (it may sit under Connected tools).",
      "To check it worked: open Meta Business Suite. Your Facebook Page and Instagram account should both show at the top left.",
    ],
  },
  "Moving my number to the WhatsApp Business app": {
    title: "Moving your number to the WhatsApp Business app",
    steps: [
      "Back up your chats first: in WhatsApp go to Settings > Chats > Chat backup and tap Back up.",
      "Install WhatsApp Business (green icon with a B) from the Play Store or App Store, on the same phone.",
      "Open it and enter your business number. It will spot your existing WhatsApp and offer to use that number. Confirm with the code sent by SMS.",
      "When asked, move or restore your chats so you keep your history.",
      "Add your business name, profile photo and category.",
      "Keep the app updated, version 2.24.17 or newer (Settings > Help > App info).",
    ],
    note: "Once the number is on WhatsApp Business, the regular WhatsApp app on that phone stops using it.",
  },
  "Writing our FAQs or price list": {
    title: "Writing your FAQs or price list",
    steps: [
      "Write down the 10 to 20 questions customers ask you most, each with the answer you'd give.",
      "Add your prices or packages, delivery areas and fees, opening hours, and your refund or return rules.",
      "Plain text is fine: a Word document, PDF, Google Doc, or even a WhatsApp note.",
      "Reply to this email with it before the call, or have it ready to share on the call.",
    ],
  },
};

/** The guides for the ticked items, in the order above (Page admin first, since linking Instagram needs it). */
export const guidesFor = (help: readonly string[]) =>
  (Object.keys(HELP_GUIDES) as (keyof typeof HELP_GUIDES)[]).filter((h) => help.includes(h)).map((h) => HELP_GUIDES[h]);
