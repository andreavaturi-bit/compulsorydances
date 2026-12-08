import { SITE } from "../data/site";

/** 54 -> "0:54" */
export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/** 54 -> "PT54S" (ISO 8601, for structured data) */
export function isoDuration(seconds: number): string {
  return `PT${seconds}S`;
}

/** "/dances/" -> "https://compulsorydances.com/dances/" */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE.url).href;
}

export function danceUrl(slug: string): string {
  return `/dances/${slug}/`;
}

/** JSON-LD must not be able to close its own <script> tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
