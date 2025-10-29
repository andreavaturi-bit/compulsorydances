import { drizzle } from "drizzle-orm/mysql2";
import { dances } from "../drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

const allDances = [
  // PRELIMINARY LEVEL (3 dances)
  {
    name: "Dutch Waltz",
    slug: "dutch-waltz",
    level: "preliminary",
    rhythm: "Waltz",
    tempoBpm: 138,
    durationSeconds: 54,
    description: "The Dutch Waltz is the first pattern dance skaters learn. It features simple forward and backward progressives with a flowing waltz rhythm, teaching fundamental edges and timing.",
    history: "Created in the 1940s, the Dutch Waltz has been a cornerstone of ice dance education for decades, introducing beginners to the grace and precision required in pattern dances.",
    keyPoints: JSON.stringify([
      "Forward and backward progressives",
      "3-beat waltz timing",
      "Simple edge work",
      "Foundation for all pattern dances"
    ]),
    difficultyRating: 1,
    yearIntroduced: 1948,
    featured: 1,
  },
  {
    name: "Canasta Tango",
    slug: "canasta-tango",
    level: "preliminary",
    rhythm: "Tango",
    tempoBpm: 104,
    durationSeconds: 46,
    description: "A simple tango introducing skaters to the distinctive staccato rhythm and sharp movements characteristic of tango dances.",
    history: "Introduced in the 1950s as an accessible entry point to tango skating.",
    keyPoints: JSON.stringify([
      "Staccato tango rhythm",
      "Forward progressives",
      "Basic tango posture",
      "Sharp, precise movements"
    ]),
    difficultyRating: 1,
    yearIntroduced: 1952,
    featured: 0,
  },
  {
    name: "Rhythm Blues",
    slug: "rhythm-blues",
    level: "preliminary",
    rhythm: "Blues",
    tempoBpm: 88,
    durationSeconds: 55,
    description: "A slow, expressive dance teaching skaters to move with musicality and control at a relaxed tempo.",
    history: "Added to the preliminary level to provide variety in rhythm and tempo for beginning skaters.",
    keyPoints: JSON.stringify([
      "Slow, controlled movements",
      "Musical expression",
      "Forward and backward skating",
      "Basic edge control"
    ]),
    difficultyRating: 1,
    yearIntroduced: 1956,
    featured: 0,
  },

  // PRE-BRONZE LEVEL (3 dances)
  {
    name: "Swing Dance",
    slug: "swing-dance",
    level: "pre-bronze",
    rhythm: "Swing",
    tempoBpm: 112,
    durationSeconds: 48,
    description: "An upbeat dance with a lively swing rhythm, introducing more complex footwork and timing variations.",
    history: "Created in the 1960s to capture the energy of swing music on ice.",
    keyPoints: JSON.stringify([
      "Swing rhythm and timing",
      "Chassés and progressives",
      "Upbeat tempo",
      "More complex footwork"
    ]),
    difficultyRating: 2,
    yearIntroduced: 1962,
    featured: 0,
  },
  {
    name: "Cha Cha",
    slug: "cha-cha",
    level: "pre-bronze",
    rhythm: "Cha Cha",
    tempoBpm: 104,
    durationSeconds: 44,
    description: "A Latin-inspired dance with syncopated rhythm and playful character, requiring precise timing and footwork.",
    history: "Introduced in the 1970s, bringing Latin dance styles to the ice.",
    keyPoints: JSON.stringify([
      "Syncopated cha-cha rhythm",
      "Latin dance character",
      "Quick footwork",
      "Precise timing"
    ]),
    difficultyRating: 2,
    yearIntroduced: 1974,
    featured: 0,
  },
  {
    name: "Fiesta Tango",
    slug: "fiesta-tango",
    level: "pre-bronze",
    rhythm: "Tango",
    tempoBpm: 104,
    durationSeconds: 50,
    description: "A more advanced tango with dramatic flair and complex footwork patterns.",
    history: "Developed as a progression from the Canasta Tango, adding complexity and drama.",
    keyPoints: JSON.stringify([
      "Dramatic tango character",
      "Complex footwork patterns",
      "Strong edges",
      "Tango hold and posture"
    ]),
    difficultyRating: 2,
    yearIntroduced: 1968,
    featured: 0,
  },

  // BRONZE LEVEL (4 dances)
  {
    name: "Hickory Hoedown",
    slug: "hickory-hoedown",
    level: "bronze",
    rhythm: "March",
    tempoBpm: 132,
    durationSeconds: 52,
    description: "A lively American folk-inspired dance with march rhythm and energetic character.",
    history: "Created in the 1970s to add variety and fun to the bronze level repertoire.",
    keyPoints: JSON.stringify([
      "March rhythm",
      "Folk dance character",
      "Energetic movements",
      "American style"
    ]),
    difficultyRating: 3,
    yearIntroduced: 1976,
    featured: 0,
  },
  {
    name: "Willow Waltz",
    slug: "willow-waltz",
    level: "bronze",
    rhythm: "Waltz",
    tempoBpm: 138,
    durationSeconds: 58,
    description: "An elegant waltz with flowing movements and graceful edge work, more sophisticated than the Dutch Waltz.",
    history: "Introduced as a progression in waltz technique, emphasizing grace and flow.",
    keyPoints: JSON.stringify([
      "Flowing waltz movements",
      "Graceful edge work",
      "3-beat timing",
      "Elegant character"
    ]),
    difficultyRating: 3,
    yearIntroduced: 1970,
    featured: 0,
  },
  {
    name: "Ten Fox",
    slug: "ten-fox",
    level: "bronze",
    rhythm: "Foxtrot",
    tempoBpm: 100,
    durationSeconds: 60,
    description: "A smooth foxtrot introducing skaters to the distinctive foxtrot rhythm and gliding quality.",
    history: "Named for its ten-step pattern, this dance has been a bronze staple since the 1960s.",
    keyPoints: JSON.stringify([
      "Foxtrot rhythm",
      "Smooth gliding movements",
      "Ten-step pattern",
      "Edge quality"
    ]),
    difficultyRating: 3,
    yearIntroduced: 1965,
    featured: 0,
  },
  {
    name: "Fourteen Step",
    slug: "fourteen-step",
    level: "bronze",
    rhythm: "March",
    tempoBpm: 112,
    durationSeconds: 50,
    description: "A classic march dance with fourteen steps per sequence, emphasizing precision and timing.",
    history: "One of the oldest pattern dances still in use, dating back to the early days of ice dance.",
    keyPoints: JSON.stringify([
      "March rhythm",
      "Fourteen-step pattern",
      "Precise timing",
      "Historical significance"
    ]),
    difficultyRating: 3,
    yearIntroduced: 1889,
    featured: 0,
  },

  // PRE-SILVER LEVEL (3 dances)
  {
    name: "European Waltz",
    slug: "european-waltz",
    level: "pre-silver",
    rhythm: "Waltz",
    tempoBpm: 138,
    durationSeconds: 62,
    description: "A sophisticated waltz with European elegance, featuring complex edge work and refined movements.",
    history: "Developed in the 1950s to showcase European waltz traditions on ice.",
    keyPoints: JSON.stringify([
      "European waltz style",
      "Complex edge work",
      "Refined movements",
      "Sophisticated timing"
    ]),
    difficultyRating: 3,
    yearIntroduced: 1954,
    featured: 0,
  },
  {
    name: "Foxtrot",
    slug: "foxtrot",
    level: "pre-silver",
    rhythm: "Foxtrot",
    tempoBpm: 100,
    durationSeconds: 64,
    description: "The classic foxtrot pattern, smooth and elegant with characteristic slow-quick-quick timing.",
    history: "A cornerstone of ice dance, this pattern has been performed since the 1930s.",
    keyPoints: JSON.stringify([
      "Classic foxtrot rhythm",
      "Slow-quick-quick timing",
      "Smooth gliding",
      "Elegant character"
    ]),
    difficultyRating: 3,
    yearIntroduced: 1933,
    featured: 0,
  },
  {
    name: "American Waltz",
    slug: "american-waltz",
    level: "pre-silver",
    rhythm: "Waltz",
    tempoBpm: 138,
    durationSeconds: 60,
    description: "An American interpretation of the waltz with open, flowing movements and distinctive character.",
    history: "Created to showcase American skating style within the waltz tradition.",
    keyPoints: JSON.stringify([
      "American waltz style",
      "Open flowing movements",
      "Distinctive character",
      "3-beat waltz timing"
    ]),
    difficultyRating: 3,
    yearIntroduced: 1958,
    featured: 0,
  },

  // SILVER LEVEL (5 dances)
  {
    name: "Rocker Foxtrot",
    slug: "rocker-foxtrot",
    level: "silver",
    rhythm: "Foxtrot",
    tempoBpm: 100,
    durationSeconds: 66,
    description: "An advanced foxtrot featuring rocker turns and sophisticated edge work.",
    history: "Introduced in the 1960s to challenge skaters with more complex turn technique.",
    keyPoints: JSON.stringify([
      "Rocker turns",
      "Advanced edge work",
      "Foxtrot rhythm",
      "Technical precision"
    ]),
    difficultyRating: 4,
    yearIntroduced: 1964,
    featured: 0,
  },
  {
    name: "Quickstep",
    slug: "quickstep",
    level: "silver",
    rhythm: "Quickstep",
    tempoBpm: 112,
    durationSeconds: 52,
    description: "A fast, energetic dance with quick footwork and lively character, requiring speed and precision.",
    history: "Adapted from ballroom quickstep in the 1950s, bringing energy and excitement to ice dance.",
    keyPoints: JSON.stringify([
      "Fast tempo",
      "Quick footwork",
      "Energetic character",
      "Speed and precision"
    ]),
    difficultyRating: 4,
    yearIntroduced: 1952,
    featured: 0,
  },
  {
    name: "Paso Doble",
    slug: "paso-doble",
    level: "silver",
    rhythm: "Paso Doble",
    tempoBpm: 112,
    durationSeconds: 58,
    description: "A dramatic Spanish-inspired dance with bold, powerful movements and march-like rhythm.",
    history: "Introduced in the 1970s, bringing the drama of Spanish bullfighting to the ice.",
    keyPoints: JSON.stringify([
      "Dramatic character",
      "Spanish style",
      "Bold movements",
      "March-like rhythm"
    ]),
    difficultyRating: 4,
    yearIntroduced: 1972,
    featured: 0,
  },
  {
    name: "Blues",
    slug: "blues",
    level: "silver",
    rhythm: "Blues",
    tempoBpm: 88,
    durationSeconds: 68,
    description: "A slow, expressive dance emphasizing deep edges, control, and musical interpretation.",
    history: "The classic blues pattern has been a silver level staple since the 1930s.",
    keyPoints: JSON.stringify([
      "Slow tempo",
      "Deep edges",
      "Musical expression",
      "Control and precision"
    ]),
    difficultyRating: 4,
    yearIntroduced: 1934,
    featured: 0,
  },
  {
    name: "Westminster Waltz",
    slug: "westminster-waltz",
    level: "silver",
    rhythm: "Waltz",
    tempoBpm: 138,
    durationSeconds: 64,
    description: "An elegant, refined waltz with British character and sophisticated movements.",
    history: "Named after Westminster, this dance embodies British elegance and tradition.",
    keyPoints: JSON.stringify([
      "British character",
      "Elegant movements",
      "Sophisticated waltz",
      "Refined technique"
    ]),
    difficultyRating: 4,
    yearIntroduced: 1938,
    featured: 0,
  },

  // PRE-GOLD LEVEL (4 dances)
  {
    name: "Starlight Waltz",
    slug: "starlight-waltz",
    level: "pre-gold",
    rhythm: "Waltz",
    tempoBpm: 138,
    durationSeconds: 66,
    description: "A romantic, flowing waltz with sweeping movements and graceful character.",
    history: "Created in the 1960s to showcase romantic expression in waltz skating.",
    keyPoints: JSON.stringify([
      "Romantic character",
      "Sweeping movements",
      "Graceful flow",
      "Advanced waltz technique"
    ]),
    difficultyRating: 4,
    yearIntroduced: 1963,
    featured: 0,
  },
  {
    name: "Kilian",
    slug: "kilian",
    level: "pre-gold",
    rhythm: "March",
    tempoBpm: 116,
    durationSeconds: 60,
    description: "A classic march dance in Kilian hold, featuring strong edges and precise timing.",
    history: "One of the oldest pattern dances, the Kilian has been performed since the late 1800s.",
    keyPoints: JSON.stringify([
      "Kilian hold",
      "March rhythm",
      "Strong edges",
      "Historical significance"
    ]),
    difficultyRating: 4,
    yearIntroduced: 1909,
    featured: 0,
  },
  {
    name: "Tango",
    slug: "tango",
    level: "pre-gold",
    rhythm: "Tango",
    tempoBpm: 104,
    durationSeconds: 62,
    description: "The classic tango pattern with dramatic character, sharp movements, and distinctive tango hold.",
    history: "Adapted from Argentine tango in the 1930s, this remains one of the most iconic pattern dances.",
    keyPoints: JSON.stringify([
      "Classic tango character",
      "Sharp, dramatic movements",
      "Tango hold",
      "Staccato rhythm"
    ]),
    difficultyRating: 4,
    yearIntroduced: 1932,
    featured: 0,
  },
  {
    name: "Harris Tango",
    slug: "harris-tango",
    level: "pre-gold",
    rhythm: "Tango",
    tempoBpm: 104,
    durationSeconds: 58,
    description: "A sophisticated tango variation with complex footwork and refined technique.",
    history: "Named after its creator, this tango showcases advanced technique within the tango style.",
    keyPoints: JSON.stringify([
      "Sophisticated tango",
      "Complex footwork",
      "Refined technique",
      "Tango character"
    ]),
    difficultyRating: 4,
    yearIntroduced: 1956,
    featured: 0,
  },

  // GOLD LEVEL (6 dances)
  {
    name: "Golden Waltz",
    slug: "golden-waltz",
    level: "gold",
    rhythm: "Waltz",
    tempoBpm: 138,
    durationSeconds: 70,
    description: "A majestic waltz showcasing the pinnacle of waltz technique with sweeping movements and elegant flow.",
    history: "Considered the crown jewel of waltz pattern dances, introduced in the 1960s to showcase mastery.",
    keyPoints: JSON.stringify([
      "Majestic character",
      "Advanced waltz technique",
      "Sweeping movements",
      "Elegant flow"
    ]),
    difficultyRating: 5,
    yearIntroduced: 1960,
    featured: 1,
  },
  {
    name: "Viennese Waltz",
    slug: "viennese-waltz",
    level: "gold",
    rhythm: "Waltz",
    tempoBpm: 168,
    durationSeconds: 54,
    description: "A fast, exhilarating waltz at Viennese tempo, requiring speed, control, and continuous rotation.",
    history: "Adapted from the traditional Viennese ballroom waltz, this pattern demands exceptional skill and stamina.",
    keyPoints: JSON.stringify([
      "Fast Viennese tempo",
      "Continuous rotation",
      "Speed and control",
      "Exhilarating character"
    ]),
    difficultyRating: 5,
    yearIntroduced: 1934,
    featured: 1,
  },
  {
    name: "Argentine Tango",
    slug: "argentine-tango",
    level: "gold",
    rhythm: "Tango",
    tempoBpm: 100,
    durationSeconds: 64,
    description: "An authentic Argentine tango with passionate character, complex footwork, and dramatic expression.",
    history: "Introduced in the 1970s to bring authentic Argentine tango style to competitive ice dance.",
    keyPoints: JSON.stringify([
      "Authentic Argentine style",
      "Passionate character",
      "Complex footwork",
      "Dramatic expression"
    ]),
    difficultyRating: 5,
    yearIntroduced: 1974,
    featured: 0,
  },
  {
    name: "Ravensburger Waltz",
    slug: "ravensburger-waltz",
    level: "gold",
    rhythm: "Waltz",
    tempoBpm: 138,
    durationSeconds: 68,
    description: "A German waltz with precise technique and sophisticated movements, emphasizing control and elegance.",
    history: "Named after the German city of Ravensburg, this dance showcases German precision and elegance.",
    keyPoints: JSON.stringify([
      "German waltz style",
      "Precise technique",
      "Sophisticated movements",
      "Control and elegance"
    ]),
    difficultyRating: 5,
    yearIntroduced: 1973,
    featured: 0,
  },
  {
    name: "Quickstep (Gold)",
    slug: "quickstep-gold",
    level: "gold",
    rhythm: "Quickstep",
    tempoBpm: 116,
    durationSeconds: 56,
    description: "An advanced quickstep with intricate footwork, speed, and lively character at the gold level.",
    history: "A more complex version of the silver quickstep, demanding greater speed and precision.",
    keyPoints: JSON.stringify([
      "Advanced quickstep",
      "Intricate footwork",
      "High speed",
      "Lively character"
    ]),
    difficultyRating: 5,
    yearIntroduced: 1966,
    featured: 0,
  },
  {
    name: "Rhumba",
    slug: "rhumba",
    level: "gold",
    rhythm: "Rhumba",
    tempoBpm: 92,
    durationSeconds: 72,
    description: "A sensual Latin dance with slow, controlled movements and romantic character.",
    history: "Introduced in the 1960s to add Latin flavor and romantic expression to the gold level.",
    keyPoints: JSON.stringify([
      "Sensual Latin character",
      "Slow controlled movements",
      "Romantic expression",
      "Hip motion"
    ]),
    difficultyRating: 5,
    yearIntroduced: 1962,
    featured: 0,
  },

  // INTERNATIONAL/DIAMOND LEVEL (7 dances)
  {
    name: "Yankee Polka",
    slug: "yankee-polka",
    level: "international",
    rhythm: "Polka",
    tempoBpm: 120,
    durationSeconds: 48,
    description: "A lively American polka with energetic character, quick footwork, and playful spirit.",
    history: "Created in the 1950s to showcase American energy and spirit in pattern dance form.",
    keyPoints: JSON.stringify([
      "Lively polka rhythm",
      "American character",
      "Quick footwork",
      "Energetic and playful"
    ]),
    difficultyRating: 5,
    yearIntroduced: 1951,
    featured: 0,
  },
  {
    name: "Tango Romantica",
    slug: "tango-romantica",
    level: "international",
    rhythm: "Tango",
    tempoBpm: 100,
    durationSeconds: 66,
    description: "A romantic tango combining passion with elegance, featuring complex patterns and expressive character.",
    history: "Developed in the 1980s as a more romantic interpretation of tango for international competition.",
    keyPoints: JSON.stringify([
      "Romantic tango character",
      "Complex patterns",
      "Passionate yet elegant",
      "Expressive movements"
    ]),
    difficultyRating: 5,
    yearIntroduced: 1984,
    featured: 1,
  },
  {
    name: "Finnstep",
    slug: "finnstep",
    level: "international",
    rhythm: "Quickstep",
    tempoBpm: 120,
    durationSeconds: 52,
    description: "A modern, athletic quickstep with Finnish character, featuring powerful movements and speed.",
    history: "Created in Finland in the 1970s, this dance brought a new level of athleticism to pattern dances.",
    keyPoints: JSON.stringify([
      "Athletic and powerful",
      "Finnish character",
      "High speed",
      "Modern style"
    ]),
    difficultyRating: 5,
    yearIntroduced: 1974,
    featured: 1,
  },
  {
    name: "Midnight Blues",
    slug: "midnight-blues",
    level: "international",
    rhythm: "Blues",
    tempoBpm: 84,
    durationSeconds: 74,
    description: "A deeply expressive blues with slow tempo, emphasizing edge quality, control, and musical interpretation.",
    history: "Introduced in the 1980s as the ultimate test of control and expression in blues skating.",
    keyPoints: JSON.stringify([
      "Very slow tempo",
      "Deep edge quality",
      "Maximum control",
      "Musical interpretation"
    ]),
    difficultyRating: 5,
    yearIntroduced: 1982,
    featured: 0,
  },
  {
    name: "Paso Doble (International)",
    slug: "paso-doble-international",
    level: "international",
    rhythm: "Paso Doble",
    tempoBpm: 112,
    durationSeconds: 62,
    description: "The ultimate paso doble with maximum drama, power, and Spanish character at the highest level.",
    history: "The international version adds complexity and drama to the silver paso doble pattern.",
    keyPoints: JSON.stringify([
      "Maximum drama",
      "Spanish character",
      "Powerful movements",
      "Complex footwork"
    ]),
    difficultyRating: 5,
    yearIntroduced: 1988,
    featured: 0,
  },
  {
    name: "Golden Waltz (International)",
    slug: "golden-waltz-international",
    level: "international",
    rhythm: "Waltz",
    tempoBpm: 138,
    durationSeconds: 72,
    description: "An extended, more complex version of the Golden Waltz for international competition.",
    history: "Created for the highest level of competition, showcasing ultimate waltz mastery.",
    keyPoints: JSON.stringify([
      "Ultimate waltz technique",
      "Extended pattern",
      "Maximum elegance",
      "Competition level"
    ]),
    difficultyRating: 5,
    yearIntroduced: 1990,
    featured: 0,
  },
  {
    name: "Rhumba (International)",
    slug: "rhumba-international",
    level: "international",
    rhythm: "Rhumba",
    tempoBpm: 88,
    durationSeconds: 76,
    description: "The most sophisticated rhumba pattern, emphasizing sensuality, control, and Latin character.",
    history: "The international rhumba represents the pinnacle of Latin ice dance expression.",
    keyPoints: JSON.stringify([
      "Ultimate Latin expression",
      "Sensual character",
      "Maximum control",
      "Sophisticated movements"
    ]),
    difficultyRating: 5,
    yearIntroduced: 1992,
    featured: 0,
  },
];

async function seedAllDances() {
  console.log("🌱 Seeding all 35 compulsory dances...");
  
  try {
    for (const dance of allDances) {
      await db.insert(dances).values(dance as any);
      console.log(`✅ Inserted: ${dance.name} (${dance.level})`);
    }
    
    console.log("\n🎉 Successfully seeded all dances!");
    console.log(`📊 Total: ${allDances.length} dances`);
    
    // Count by level
    const levels = allDances.reduce((acc, dance) => {
      acc[dance.level] = (acc[dance.level] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    console.log("\n📈 Breakdown by level:");
    Object.entries(levels).forEach(([level, count]) => {
      console.log(`   ${level}: ${count} dances`);
    });
    
  } catch (error) {
    console.error("❌ Error seeding dances:", error);
    throw error;
  }
}

seedAllDances()
  .then(() => {
    console.log("\n✨ Seeding complete!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  });
