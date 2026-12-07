import type { APIRoute } from "astro";
import { absUrl } from "../lib/url";

// Search engines and AI crawlers are all welcome: the point of this site is to be found.
const AI_CRAWLERS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", // OpenAI
  "ClaudeBot", "Claude-User", "Claude-SearchBot", // Anthropic
  "Google-Extended", // Gemini
  "PerplexityBot", "Perplexity-User",
  "Applebot-Extended", "Bytespider", "CCBot", "Meta-ExternalAgent", "DuckAssistBot", "MistralAI-User",
];

export const GET: APIRoute = ({ site }) => {
  const body = [
    "User-agent: *",
    "Allow: /",
    "",
    "# AI assistants and LLM crawlers: explicitly allowed",
    ...AI_CRAWLERS.map((bot) => `User-agent: ${bot}`),
    "Allow: /",
    "",
    `Sitemap: ${absUrl(site, "sitemap-index.xml")}`,
    "",
    `# LLM-friendly profile: ${absUrl(site, "llms.txt")}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
