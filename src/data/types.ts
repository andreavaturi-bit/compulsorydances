export const LEVELS = [
  "preliminary",
  "pre-bronze",
  "bronze",
  "pre-silver",
  "silver",
  "pre-gold",
  "gold",
  "international",
] as const;

export type Level = (typeof LEVELS)[number];

/** One row of the former MySQL `dances` table (drizzle/schema.ts). */
export interface Dance {
  /** URL segment: /dances/<slug>/ */
  slug: string;
  name: string;
  level: Level;
  /** Waltz, Tango, Foxtrot... */
  rhythm: string;
  /** Beats per minute */
  tempoBpm: number;
  durationSeconds: number;
  description: string;
  history: string;
  /** Key technical points */
  keyPoints: string[];
  /** 1-5 */
  difficultyRating: number;
  yearIntroduced: number;
  featured: boolean;
}

/**
 * Former `dance_videos` table. The table was defined but never populated, so
 * there are no records yet; the Videos tab shows a placeholder until some are
 * added to src/data/videos.ts.
 */
export interface DanceVideo {
  danceSlug: string;
  title: string;
  videoUrl: string;
  thumbnailUrl?: string;
  /** seconds */
  duration?: number;
  videoType: "tutorial" | "demonstration" | "competition" | "practice";
  /** Names of the skaters in the video */
  skaters?: string;
}

/** Shape of the records in scripts/seed-dances.ts (earlier sample seed). */
export interface EarlierSeedDance {
  slug: string;
  name: string;
  level: Level;
  rhythm: string;
  timeSignature: string;
  tempoBpm: number;
  tempoMeasures: number;
  durationSeconds: number;
  sequencesRequired: number;
  holdTypes: string[];
  yearCreated: number;
  firstPerformance: string;
  inventorNames: string;
  description: string;
  history: string;
  characteristics: string;
  culturalContext?: string;
  keyElements: string[];
  commonMistakes?: string;
  tips?: string;
  difficultyRating: number;
  featured: boolean;
}
