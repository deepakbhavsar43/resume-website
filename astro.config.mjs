// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// SITE_URL / BASE_PATH are set by the GitHub Pages workflow.
// For Netlify / Vercel / Cloudflare / a custom domain, leave BASE_PATH empty.
const site = process.env.SITE_URL || "https://deepakbhavsar43.github.io";
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site,
  base,
  output: "static",
  trailingSlash: "ignore",
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
