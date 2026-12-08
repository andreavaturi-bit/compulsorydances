import { dances } from "../data/dances";
import { levelList } from "../data/levels";
import type { Level } from "../data/types";

export { dances };

export const featuredDances = dances.filter(d => d.featured);

export function dancesByLevel(level: Level) {
  return dances.filter(d => d.level === level);
}

export const levelsWithDances = levelList.map(level => ({
  ...level,
  dances: dancesByLevel(level.slug),
}));
