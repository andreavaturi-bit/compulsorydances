import { drizzle } from "drizzle-orm/mysql2";
import { dances } from "../drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

const sampleDances = [
  // Preliminary
  {
    name: "Dutch Waltz",
    slug: "dutch-waltz",
    level: "preliminary" as const,
    rhythm: "Waltz",
    timeSignature: "3/4",
    tempoBpm: 138,
    tempoMeasures: 46,
    durationSeconds: 42,
    sequencesRequired: 2,
    holdTypes: JSON.stringify(["closed"]),
    yearCreated: 1948,
    firstPerformance: "Colorado Springs, USA",
    inventorNames: "George Muller",
    description: "The Dutch Waltz is the first pattern dance in the preliminary level, featuring simple forward and backward skating with basic edges.",
    history: "Created by George Muller in 1948 in Colorado Springs, the Dutch Waltz was designed as an introductory dance to teach basic waltz rhythm and edges.",
    characteristics: "Features straightforward skating with strong knee lifts and an upbeat tempo. The dance emphasizes basic edges and simple turns.",
    keyElements: JSON.stringify(["forward-edges", "backward-edges", "simple-turns"]),
    difficultyRating: 1,
    featured: true,
  },
  {
    name: "Canasta Tango",
    slug: "canasta-tango",
    level: "preliminary" as const,
    rhythm: "Tango",
    timeSignature: "4/4",
    tempoBpm: 104,
    tempoMeasures: 26,
    durationSeconds: 32,
    sequencesRequired: 2,
    holdTypes: JSON.stringify(["closed"]),
    yearCreated: 1951,
    firstPerformance: "Toronto, Canada",
    inventorNames: "James B. Francis",
    description: "A beginner tango pattern featuring basic tango steps and closed hold throughout.",
    history: "Created by James B. Francis in Toronto in 1951, the Canasta Tango introduces skaters to the tango rhythm.",
    characteristics: "Sharp, staccato movements characteristic of tango, with emphasis on precise timing and edge control.",
    keyElements: JSON.stringify(["tango-steps", "closed-hold", "staccato-movement"]),
    difficultyRating: 1,
    featured: false,
  },
  {
    name: "Rhythm Blues",
    slug: "rhythm-blues",
    level: "preliminary" as const,
    rhythm: "Blues",
    timeSignature: "4/4",
    tempoBpm: 88,
    tempoMeasures: 22,
    durationSeconds: 44,
    sequencesRequired: 2,
    holdTypes: JSON.stringify(["closed"]),
    yearCreated: 1950,
    firstPerformance: "USA",
    inventorNames: "Unknown",
    description: "A slow blues pattern dance emphasizing deep edges and smooth flow.",
    history: "The Rhythm Blues (also known as Baby Blues) was developed in the mid-20th century as an introductory blues dance.",
    characteristics: "Slow, lyrical movement with emphasis on deep edges and continuous flow. The slower tempo allows beginners to focus on edge quality.",
    keyElements: JSON.stringify(["deep-edges", "slow-tempo", "continuous-flow"]),
    difficultyRating: 2,
    featured: false,
  },
  
  // Gold
  {
    name: "Golden Waltz",
    slug: "golden-waltz",
    level: "gold" as const,
    rhythm: "Viennese Waltz",
    timeSignature: "3/4",
    tempoBpm: 188,
    tempoMeasures: 62,
    durationSeconds: 118,
    sequencesRequired: 2,
    holdTypes: JSON.stringify(["various", "shoot-the-duck", "spreadeagle"]),
    yearCreated: 1987,
    firstPerformance: "Moscow Cup 1987, Moscow USSR",
    inventorNames: "Natalia Dubova, Marina Klimova, Sergei Ponomarenko",
    description: "A complex dance incorporating many new positions not previously used in Compulsory Dances, including shoot-the-duck and spreadeagle.",
    history: "Invented by legendary coach Natalia Dubova along with Olympic champions Marina Klimova and Sergei Ponomarenko, the Golden Waltz was first performed at the Moscow Cup in 1987. It represents the pinnacle of compulsory dance complexity and artistry.",
    characteristics: "Danced with long edges, interspersed with three-turns and twizzles. Dancers require extra control because of the intricate nature of the steps. The pattern is optional but must be skated with well-rounded lobes. Unison throughout is of particular importance.",
    culturalContext: "The Golden Waltz was the last compulsory dance performed at the Olympics (Vancouver 2010) and is considered one of the most beautiful and challenging pattern dances ever created.",
    keyElements: JSON.stringify(["three-turns", "twizzles", "shoot-the-duck", "spreadeagle", "long-edges"]),
    commonMistakes: "Tendency to cut off or flatten the lobes. Rocking forward and backwards on turns. Awkward transitions between positions.",
    tips: "Maintain consistent flow throughout. Keep weight over correct part of blade. Practice position transitions separately before combining with the dance.",
    difficultyRating: 5,
    featured: true,
  },
  {
    name: "Viennese Waltz",
    slug: "viennese-waltz",
    level: "gold" as const,
    rhythm: "Waltz",
    timeSignature: "3/4",
    tempoBpm: 156,
    tempoMeasures: 52,
    durationSeconds: 46,
    sequencesRequired: 2,
    holdTypes: JSON.stringify(["waltz"]),
    yearCreated: 1934,
    firstPerformance: "UK",
    inventorNames: "Eva Keats, Eric van der Weyden",
    description: "A fast-paced waltz requiring strong edges and excellent timing.",
    history: "Created by British ice dance pioneers Eva Keats and Eric van der Weyden in 1934, the Viennese Waltz brought the elegance of ballroom dancing to the ice.",
    characteristics: "Fast tempo with continuous flow. Requires strong edges and precise timing. The dance features long, flowing movements.",
    keyElements: JSON.stringify(["fast-tempo", "long-edges", "waltz-hold"]),
    difficultyRating: 4,
    featured: true,
  },
  
  // International
  {
    name: "Yankee Polka",
    slug: "yankee-polka",
    level: "international" as const,
    rhythm: "Polka",
    timeSignature: "2/4",
    tempoBpm: 120,
    tempoMeasures: 60,
    durationSeconds: 60,
    sequencesRequired: 2,
    holdTypes: JSON.stringify(["kilian", "hand-in-hand"]),
    yearCreated: 1969,
    firstPerformance: "USA",
    inventorNames: "Judy Schwomeyer, Jim Sladky",
    description: "An American-style polka with lively character and Western feel.",
    history: "Created by American champions Judy Schwomeyer and Jim Sladky in 1969, the Yankee Polka has a distinctly American Western character.",
    characteristics: "Lively polka rhythm with strong knee lifts and quick steps. Features Kilian hold and hand-in-hand positions.",
    keyElements: JSON.stringify(["polka-rhythm", "kilian-hold", "quick-steps"]),
    difficultyRating: 4,
    featured: false,
  },
  {
    name: "Tango Romantica",
    slug: "tango-romantica",
    level: "international" as const,
    rhythm: "Tango",
    timeSignature: "4/4",
    tempoBpm: 100,
    tempoMeasures: 25,
    durationSeconds: 60,
    sequencesRequired: 2,
    holdTypes: JSON.stringify(["tango"]),
    yearCreated: 1974,
    firstPerformance: "World Championships",
    inventorNames: "Lyudmila Pakhomova, Alexandr Gorshkov",
    description: "A romantic tango pattern created by Soviet Olympic champions.",
    history: "Created by legendary Soviet champions Lyudmila Pakhomova and Alexandr Gorshkov in 1974. This dance was used in the 2018 Olympics as part of the Short Dance pattern.",
    characteristics: "Romantic, flowing tango with deep edges and close holds. Emphasizes the dramatic character of tango.",
    culturalContext: "Used at the 2018 Pyeongchang Olympics, bringing compulsory dance elements back to Olympic competition.",
    keyElements: JSON.stringify(["tango-character", "deep-edges", "dramatic-movement"]),
    difficultyRating: 5,
    featured: true,
  },
  {
    name: "Finnstep",
    slug: "finnstep",
    level: "international" as const,
    rhythm: "Quickstep",
    timeSignature: "2/4",
    tempoBpm: 112,
    tempoMeasures: 56,
    durationSeconds: 60,
    sequencesRequired: 2,
    holdTypes: JSON.stringify(["various"]),
    yearCreated: 1995,
    firstPerformance: "Finland",
    inventorNames: "Susanna Rahkamo, Petri Kokko",
    description: "A modern quickstep pattern with Finnish character.",
    history: "Created by Finnish champions Susanna Rahkamo and Petri Kokko in 1995. The Finnstep was used at the 2014 Sochi Olympics.",
    characteristics: "Quick, energetic movements with complex footwork. Features modern choreographic elements.",
    culturalContext: "Used at the 2014 Sochi Olympics, representing the evolution of pattern dances in the modern era.",
    keyElements: JSON.stringify(["quickstep-rhythm", "complex-footwork", "modern-elements"]),
    difficultyRating: 5,
    featured: true,
  },
];

async function seed() {
  console.log("Seeding database with sample dances...");
  
  try {
    for (const dance of sampleDances) {
      await db.insert(dances).values(dance);
      console.log(`✓ Added ${dance.name}`);
    }
    
    console.log("\n✅ Database seeded successfully!");
    console.log(`Added ${sampleDances.length} dances`);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
  
  process.exit(0);
}

seed();
