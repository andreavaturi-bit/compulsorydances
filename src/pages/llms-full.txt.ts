import type { APIRoute } from "astro";
import { SITE } from "../data/site";
import { LEVEL_LABELS } from "../data/levels";
import { dances } from "../lib/dances";
import { absoluteUrl, danceUrl, formatDuration } from "../lib/format";

// The full text of every dance page in one Markdown document.
export const GET: APIRoute = () => {
  const lines = [`# ${SITE.name} — full text`, "", `> ${SITE.description}`];
  for (const d of dances) {
    lines.push(
      "",
      `## ${d.name}`,
      "",
      `URL: ${absoluteUrl(danceUrl(d.slug))}`,
      "",
      `- Level: ${LEVEL_LABELS[d.level]}`,
      `- Rhythm: ${d.rhythm}`,
      `- Tempo: ${d.tempoBpm} BPM`,
      `- Duration: ${formatDuration(d.durationSeconds)}`,
      `- Year introduced: ${d.yearIntroduced}`,
      `- Difficulty: ${d.difficultyRating}/5`,
      "",
      d.description,
      "",
      `History: ${d.history}`,
      "",
      "Key points:",
      ...d.keyPoints.map(p => `- ${p}`)
    );
  }
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
