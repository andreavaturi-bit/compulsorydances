import type { APIRoute } from "astro";
import { SITE } from "../data/site";
import { dances, levelsWithDances } from "../lib/dances";
import { absoluteUrl, danceUrl, formatDuration } from "../lib/format";

// https://llmstxt.org - a Markdown index of the site for language models.
export const GET: APIRoute = () => {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `${SITE.domain} is a static reference site. It lists ${dances.length} compulsory (pattern) dances grouped in ${levelsWithDances.length} levels. Each dance has its own page with level, rhythm, tempo (BPM), duration, year introduced, a difficulty rating (1-5), a short description, a history note and key technical points. Pattern diagrams, videos, music tracks and detailed judging criteria are not published yet and are marked "Coming soon" on the pages.`,
    "",
    "## Main pages",
    "",
    `- [Home](${absoluteUrl("/")}): Introduction, levels and featured dances`,
    `- [All dances](${absoluteUrl("/dances/")}): The complete list, filterable by level and searchable`,
    `- [Full text](${absoluteUrl("/llms-full.txt")}): Every dance page as one Markdown file`,
  ];
  for (const level of levelsWithDances) {
    lines.push("", `## ${level.label} dances`, "");
    for (const d of level.dances) {
      lines.push(
        `- [${d.name}](${absoluteUrl(danceUrl(d.slug))}): ${d.rhythm}, ${d.tempoBpm} BPM, ${formatDuration(d.durationSeconds)}. ${d.description}`
      );
    }
  }
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
