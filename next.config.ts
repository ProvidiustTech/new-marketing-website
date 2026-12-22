import type { NextConfig } from "next";
import { DASHBOARD_URL } from "./lib/site";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The old sign-up form page. Sign-up now happens on the dashboard, so old links go straight there.
  // Temporary (307) so browsers don't cache it forever if the page ever comes back.
  redirects() {
    return [{ source: "/get-started", destination: DASHBOARD_URL, permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
