import { LEVELS, type Level } from "./types";

export const LEVEL_LABELS: Record<Level, string> = {
  preliminary: "Preliminary",
  "pre-bronze": "Pre-Bronze",
  bronze: "Bronze",
  "pre-silver": "Pre-Silver",
  silver: "Silver",
  "pre-gold": "Pre-Gold",
  gold: "Gold",
  international: "International",
};

/** Badge colours carried over from the Manus LevelBadge component. */
export const LEVEL_BADGE_CLASSES: Record<Level, string> = {
  preliminary: "bg-[#5C5449] text-cream border-bronze",
  "pre-bronze": "bg-[#6B5D4F] text-cream border-bronze",
  bronze: "bg-bronze text-cream border-[#9B8365]",
  "pre-silver": "bg-[#7A7A7A] text-cream border-[#9A9A9A]",
  silver: "bg-[#A0A0A0] text-ink border-[#B0B0B0]",
  "pre-gold": "bg-[#B8941F] text-ink border-gold",
  gold: "bg-gold text-ink border-[#E4BF47]",
  international: "bg-[#8B1538] text-cream border-[#9B2548]",
};

export const levelList = LEVELS.map((slug, index) => ({
  slug,
  label: LEVEL_LABELS[slug],
  number: index + 1,
}));
