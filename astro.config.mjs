// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// The live site is on Netlify at the custom domain. Canonical URLs, the sitemap, robots.txt and
// llms.txt are all built from `site`, so it must be the real public address.
// SITE_URL overrides it; BASE_PATH is only needed when hosting under a sub-path.
const site = process.env.SITE_URL || "https://www.deepakbhavsar.com";
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site,
  base,
  output: "static",
  trailingSlash: "ignore",
  // filter drops the duplicate "/repo" entry that appears next to "/repo/" when a base path is set
  integrations: [sitemap({ filter: (page) => page.endsWith("/") })],
  vite: { plugins: [tailwindcss()] },
});
