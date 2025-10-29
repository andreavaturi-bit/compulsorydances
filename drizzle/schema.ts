import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Dances table - Compulsory/Pattern Dances
 */
export const dances = mysqlTable("dances", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  level: mysqlEnum("level", ["preliminary", "pre-bronze", "bronze", "pre-silver", "silver", "pre-gold", "gold", "international"]).notNull(),
  rhythm: varchar("rhythm", { length: 100 }).notNull(), // Waltz, Tango, Foxtrot, etc.
  tempoBpm: int("tempoBpm").notNull(), // Beats per minute
  durationSeconds: int("durationSeconds").notNull(), // Duration in seconds
  description: text("description"),
  history: text("history"),
  keyPoints: text("keyPoints"), // JSON string of key technical points
  difficultyRating: int("difficultyRating"), // 1-5 stars
  yearIntroduced: int("yearIntroduced"),
  featured: int("featured").default(0).notNull(), // boolean: 0 or 1
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Dance = typeof dances.$inferSelect;
export type InsertDance = typeof dances.$inferInsert;

/**
 * Dance Videos table - Tutorial and demonstration videos
 */
export const danceVideos = mysqlTable("dance_videos", {
  id: int("id").autoincrement().primaryKey(),
  danceId: int("danceId").notNull(), // FK to dances
  title: varchar("title", { length: 255 }).notNull(),
  videoUrl: varchar("videoUrl", { length: 500 }).notNull(),
  thumbnailUrl: varchar("thumbnailUrl", { length: 500 }),
  duration: int("duration"), // in seconds
  videoType: mysqlEnum("videoType", ["tutorial", "demonstration", "competition", "practice"]).notNull(),
  skaters: varchar("skaters", { length: 255 }), // Names of skaters in video
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type DanceVideo = typeof danceVideos.$inferSelect;
export type InsertDanceVideo = typeof danceVideos.$inferInsert;

/**
 * Memorable Performances - Video iconici di grandi coppie storiche
 */
export const memorablePerformances = mysqlTable("memorable_performances", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  skaterNames: varchar("skaterNames", { length: 255 }).notNull(), // e.g. "Jayne Torvill & Christopher Dean"
  country: varchar("country", { length: 100 }),
  competition: varchar("competition", { length: 255 }), // e.g. "1984 Olympics"
  year: int("year"),
  danceId: int("danceId"), // FK to dances table (nullable)
  videoUrl: varchar("videoUrl", { length: 500 }).notNull(),
  thumbnailUrl: varchar("thumbnailUrl", { length: 500 }),
  duration: int("duration"), // in seconds
  era: mysqlEnum("era", ["1920s", "1930s", "1940s", "1950s", "1960s", "1970s", "1980s", "1990s", "2000s", "2010s"]),
  featured: int("featured").default(0).notNull(),
  viewCount: int("viewCount").default(0).notNull(),
  likeCount: int("likeCount").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type MemorablePerformance = typeof memorablePerformances.$inferSelect;
export type InsertMemorablePerformance = typeof memorablePerformances.$inferInsert;

/**
 * Performance Comments - Commenti degli utenti sulle performance
 */
export const performanceComments = mysqlTable("performance_comments", {
  id: int("id").autoincrement().primaryKey(),
  performanceId: int("performanceId").notNull(), // FK to memorable_performances
  userId: int("userId").notNull(), // FK to users
  content: text("content").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PerformanceComment = typeof performanceComments.$inferSelect;
export type InsertPerformanceComment = typeof performanceComments.$inferInsert;

/**
 * Performance Likes - Likes degli utenti sulle performance
 */
export const performanceLikes = mysqlTable("performance_likes", {
  id: int("id").autoincrement().primaryKey(),
  performanceId: int("performanceId").notNull(), // FK to memorable_performances
  userId: int("userId").notNull(), // FK to users
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PerformanceLike = typeof performanceLikes.$inferSelect;
export type InsertPerformanceLike = typeof performanceLikes.$inferInsert;

/**
 * Inventors table - Creators of pattern dances
 */
export const inventors = mysqlTable("inventors", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  country: varchar("country", { length: 100 }),
  bio: text("bio"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Inventor = typeof inventors.$inferSelect;
export type InsertInventor = typeof inventors.$inferInsert;

/**
 * Dance Inventors junction table - Many-to-many relationship
 */
export const danceInventors = mysqlTable("dance_inventors", {
  id: int("id").autoincrement().primaryKey(),
  danceId: int("danceId").notNull(), // FK to dances
  inventorId: int("inventorId").notNull(), // FK to inventors
});

export type DanceInventor = typeof danceInventors.$inferSelect;
export type InsertDanceInventor = typeof danceInventors.$inferInsert;

/**
 * Historical Events table - Timeline of compulsory dance history
 */
export const historicalEvents = mysqlTable("historical_events", {
  id: int("id").autoincrement().primaryKey(),
  year: int("year").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  eventType: mysqlEnum("eventType", ["introduction", "rule_change", "competition", "milestone"]).notNull(),
  danceId: int("danceId"), // FK to dances (nullable)
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type HistoricalEvent = typeof historicalEvents.$inferSelect;
export type InsertHistoricalEvent = typeof historicalEvents.$inferInsert;

/**
 * User Progress table - Track user's learning progress
 */
export const userProgress = mysqlTable("user_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(), // FK to users
  danceId: int("danceId").notNull(), // FK to dances
  status: mysqlEnum("status", ["not_started", "learning", "practicing", "mastered"]).default("not_started").notNull(),
  notes: text("notes"),
  lastPracticed: timestamp("lastPracticed"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = typeof userProgress.$inferInsert;
