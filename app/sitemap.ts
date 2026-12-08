import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/routes";
import { SITE_URL } from "@/lib/seo";

/** Bump this when page content changes, so Google knows to recrawl. */
const lastModified = "2026-12-08";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, priority, changeFrequency, lastModified: modified }) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: modified ?? lastModified,
    changeFrequency,
    priority,
  }));
}
