import type { MetadataRoute } from "next";
import { POSTS } from "./blog";
import { CHANNELS } from "./channels";
import { INDUSTRIES } from "./industries";

/**
 * Every page this site serves. The sitemap is built from this list, and
 * proxy.ts answers "410 Gone" for any other page URL, so old URLs Google
 * still remembers from the previous site get dropped from search.
 * Add a page here when you add one under app/.
 */
export const PAGES: {
  path: string;
  priority: number;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  /** ISO date; pages without one use the sitemap's default. */
  lastModified?: string;
}[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
  { path: "/industries", priority: 0.8, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/get-started", priority: 0.7, changeFrequency: "yearly" },
  { path: "/contact-sales", priority: 0.6, changeFrequency: "yearly" },
  { path: "/tools/support-cost-calculator", priority: 0.7, changeFrequency: "yearly" },
  // Industry and channel pages, from lib/industries.ts and lib/channels.ts.
  ...INDUSTRIES.map((i) => ({ path: `/industries/${i.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  ...CHANNELS.map((c) => ({ path: `/channels/${c.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  // Blog articles, from lib/blog.ts.
  ...POSTS.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.7, changeFrequency: "monthly" as const, lastModified: p.date })),
];

/**
 * Pages shared by link only: served, but kept out of the sitemap and search
 * (each sets robots noindex).
 */
export const UNLISTED = ["/before-your-call"];

/** Generated routes without a file extension that are not pages. */
export const OTHER_ROUTES = ["/opengraph-image"];
