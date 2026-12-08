import type { Metadata } from "next";
import { EMAIL, PHONE_DISPLAY, SOCIALS } from "./site";

/**
 * Search and AI-engine settings for the whole site.
 * Change SITE_URL if the domain ever changes; every canonical link, the
 * sitemap, robots.txt and the structured data all build on it.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.providiustech.com").replace(/\/$/, "");
export const SITE_NAME = "ProvidiusTech";
export const LEGAL_NAME = "Providius Tech";
export const DASHBOARD_URL = "https://dashboard.providiustech.com";

export const SITE_DESCRIPTION =
  "ProvidiusTech gives your business AI-powered customer support agents that handle everyday conversations across WhatsApp, web chat, Instagram, Telegram, Facebook and email, so you can serve more customers without constantly growing your support team.";

export const KEYWORDS = [
  "AI customer support",
  "AI customer service agents",
  "WhatsApp AI chatbot",
  "WhatsApp customer support automation",
  "omnichannel inbox",
  "AI support for SMEs",
  "customer support software Nigeria",
  "AI chatbot for business Nigeria",
  "Instagram DM automation",
  "Telegram customer support bot",
  "web chat AI agent",
  "agentic AI customer support",
  "ProvidiusTech",
  "Providius Tech",
];

/** The generated share card (app/opengraph-image.tsx). A page that sets its own openGraph must list it again. */
const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "ProvidiusTech: AI customer support agents for WhatsApp, web chat, Instagram, Telegram, Facebook and email",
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
      alternateName: [LEGAL_NAME, "Providius"],
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png`, width: 512, height: 512 },
      description: SITE_DESCRIPTION,
      email: EMAIL,
      telephone: PHONE_DISPLAY,
      areaServed: "Worldwide",
      address: { "@type": "PostalAddress", addressCountry: "NG" },
      sameAs: [SOCIALS.facebook.split("?")[0], "https://www.instagram.com/providiustech", "https://x.com/providiustech"],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: "sales@providiustech.com",
          telephone: PHONE_DISPLAY,
          availableLanguage: ["English"],
        },
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: EMAIL,
          availableLanguage: ["English"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: LEGAL_NAME,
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
      name: "Early Access Package",
      price: "0",
      priceCurrency: "NGN",
      description: "Free for 14 days.",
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
