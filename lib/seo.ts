import type { Metadata } from "next";
import { EMAIL, PHONE_DISPLAY, SOCIALS } from "./site";

/**
 * Search and AI-engine settings for the whole site.
 * Change SITE_URL if the domain ever changes; every canonical link, the
 * sitemap, robots.txt and the structured data all build on it.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.providiustech.com").replace(/\/$/, "");
export const SITE_NAME = "Providiustech";
export const LEGAL_NAME = "Providiustech";
/** Other ways people write the name; kept only so searches for them still find the site. */
export const NAME_ALIASES = ["Providius Tech", "ProvidiusTech", "Providius"];
export const DASHBOARD_URL = "https://dashboard.providiustech.com";

export const SITE_DESCRIPTION =
  "Providiustech gives your business AI-powered customer support agents that handle everyday conversations across WhatsApp, web chat, Instagram, Telegram, Facebook and email, so you can serve more customers without constantly growing your support team.";

/** Only phrases that appear in the site's own copy. */
export const KEYWORDS = [
  "AI customer support",
  "AI-powered customer support agents",
  "AI agents",
  "omnichannel inbox",
  "WhatsApp customer support",
  "web chat",
  "human escalation",
  "centralised conversation management",
  "agentic systems for SMEs",
  "Providiustech",
  "Providius Tech",
];

/** The generated share card (app/opengraph-image.tsx). A page that sets its own openGraph must list it again. */
const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Providiustech: AI customer support agents for WhatsApp, web chat, Instagram, Telegram, Facebook and email",
};

/** Per-page metadata with a canonical link and matching Open Graph / X card text. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      site: "@providiustech",
      title,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}

/** Escapes "<" so page content can never close the script tag early. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const ORG_ID = `${SITE_URL}/#organization`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      alternateName: NAME_ALIASES,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png`, width: 512, height: 512 },
      description: SITE_DESCRIPTION,
      email: EMAIL,
      telephone: PHONE_DISPLAY,
      sameAs: [SOCIALS.facebook.split("?")[0], "https://www.instagram.com/providiustech", "https://x.com/providiustech"],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: "sales@providiustech.com",
          telephone: PHONE_DISPLAY,
        },
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: EMAIL,
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: NAME_ALIASES,
      description: SITE_DESCRIPTION,
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
    },
  ],
};

export const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_NAME,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "AI customer support platform",
  operatingSystem: "Web",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  publisher: { "@id": ORG_ID },
  featureList: [
    "AI agents that answer customers from your business knowledge",
    "WhatsApp, web chat, Instagram, Telegram, Facebook and email channels",
    "Voice note support",
    "Omnichannel inbox for your team",
    "Human escalation with full conversation context",
  ],
  offers: [
    {
      "@type": "Offer",
      name: "Free trial",
      price: "0",
      priceCurrency: "NGN",
      description: "Free for 15 days.",
      url: `${SITE_URL}/pricing`,
    },
    {
      "@type": "Offer",
      name: "Pay as you go",
      price: "15000",
      priceCurrency: "NGN",
      description: "500 customer conversations. No monthly subscription.",
      url: `${SITE_URL}/pricing`,
    },
    {
      "@type": "Offer",
      name: "Annual subscription",
      price: "200000",
      priceCurrency: "NGN",
      description: "Fixed annual package, billed yearly.",
      url: `${SITE_URL}/pricing`,
    },
  ],
};

/** FAQPage structured data from the same questions the page shows. */
export function faqJsonLd(items: { q: string; a: string[] }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a.map((s) => s.trim()).join(" ") },
    })),
  };
}

export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}
