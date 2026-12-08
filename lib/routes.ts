import type { MetadataRoute } from "next";
import { POSTS } from "./blog";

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
  // Blog articles, from lib/blog.ts.
  ...POSTS.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.7, changeFrequency: "monthly" as const, lastModified: p.date })),
];

/** Generated routes without a file extension that are not pages. */
export const OTHER_ROUTES = ["/opengraph-image"];
