import { DASHBOARD_URL } from "./site";

/** Footer link columns, shared by the home page footer and the inner pages' footer. */
export const FOOTER_COLUMNS: { title: string; links: [label: string, href: string][] }[] = [
  {
    title: "Product",
    links: [
      ["Services", "/services"],
      ["Industries", "/industries"],
      ["Pricing", "/pricing"],
      ["Cost calculator", "/tools/support-cost-calculator"],
    ],
  },
  {
    title: "Channels",
    links: [
      ["WhatsApp support", "/channels/whatsapp-customer-support"],
      ["Instagram DMs", "/channels/instagram-dm-automation"],
      ["Website live chat", "/channels/website-live-chat"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", "/#about"],
      ["Blog", "/blog"],
      ["Get started", DASHBOARD_URL],
      ["Contact sales", "/contact-sales"],
    ],
  },
];
