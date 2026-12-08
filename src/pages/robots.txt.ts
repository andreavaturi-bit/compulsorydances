import type { APIRoute } from "astro";
import { absoluteUrl } from "../lib/format";

// Everything is public reference content: all crawlers are welcome, including
// AI search and AI training crawlers. They are named explicitly so the intent
// is unambiguous to anyone (or any bot) reading this file.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
  "Bingbot",
  "CCBot",
  "DuckAssistBot",
  "meta-externalagent",
  "MistralAI-User",
];

export const GET: APIRoute = () => {
  const body =
    `User-agent: *\nAllow: /\n\n` +
    AI_CRAWLERS.map(bot => `User-agent: ${bot}`).join("\n") +
    `\nAllow: /\n\n` +
    `Sitemap: ${absoluteUrl("/sitemap.xml")}\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
