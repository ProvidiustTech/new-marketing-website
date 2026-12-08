import type { MetadataRoute } from "next";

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
}[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
  { path: "/industries", priority: 0.8, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/get-started", priority: 0.7, changeFrequency: "yearly" },
  { path: "/contact-sales", priority: 0.6, changeFrequency: "yearly" },
];

/** Generated routes without a file extension that are not pages. */
export const OTHER_ROUTES = ["/opengraph-image"];
