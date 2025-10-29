import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// TODO: add feature queries here as your schema grows.

// ===== DANCES QUERIES =====

export async function getAllDances() {
  const db = await getDb();
  if (!db) return [];
  
  const { dances } = await import("../drizzle/schema");
  return await db.select().from(dances);
}

export async function getDanceBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  
  const { dances } = await import("../drizzle/schema");
  const result = await db.select().from(dances).where(eq(dances.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getDancesByLevel(level: string) {
  const db = await getDb();
  if (!db) return [];
  
  const { dances } = await import("../drizzle/schema");
  return await db.select().from(dances).where(eq(dances.level, level as any));
}

export async function getFeaturedDances() {
  const db = await getDb();
  if (!db) return [];
  
  const { dances } = await import("../drizzle/schema");
  return await db.select().from(dances).where(eq(dances.featured, 1)).limit(6);
}

export async function searchDances(query: string) {
  const db = await getDb();
  if (!db) return [];
  
  const { dances } = await import("../drizzle/schema");
  const { like, or } = await import("drizzle-orm");
  
  return await db.select().from(dances).where(
    or(
      like(dances.name, `%${query}%`),
      like(dances.description, `%${query}%`),
      like(dances.rhythm, `%${query}%`)
    )
  );
}

// ===== MEMORABLE PERFORMANCES QUERIES =====

export async function getAllPerformances() {
  const db = await getDb();
  if (!db) return [];
  
  const { memorablePerformances } = await import("../drizzle/schema");
  const { desc } = await import("drizzle-orm");
  return await db.select().from(memorablePerformances).orderBy(desc(memorablePerformances.year));
}

export async function getPerformanceById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const { memorablePerformances } = await import("../drizzle/schema");
  const result = await db.select().from(memorablePerformances).where(eq(memorablePerformances.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getFeaturedPerformances() {
  const db = await getDb();
  if (!db) return [];
  
  const { memorablePerformances } = await import("../drizzle/schema");
  return await db.select().from(memorablePerformances).where(eq(memorablePerformances.featured, 1)).limit(6);
}

// ===== PERFORMANCE COMMENTS QUERIES =====

export async function getCommentsByPerformanceId(performanceId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const { performanceComments, users } = await import("../drizzle/schema");
  const { desc } = await import("drizzle-orm");
  
  // Join with users to get commenter info
  const result = await db
    .select({
      id: performanceComments.id,
      content: performanceComments.content,
      createdAt: performanceComments.createdAt,
      updatedAt: performanceComments.updatedAt,
      userId: performanceComments.userId,
      userName: users.name,
    })
    .from(performanceComments)
    .leftJoin(users, eq(performanceComments.userId, users.id))
    .where(eq(performanceComments.performanceId, performanceId))
    .orderBy(desc(performanceComments.createdAt));
  
  return result;
}

export async function addComment(performanceId: number, userId: number, content: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const { performanceComments } = await import("../drizzle/schema");
  const result = await db.insert(performanceComments).values({
    performanceId,
    userId,
    content,
  });
  
  return result;
}

// ===== PERFORMANCE LIKES QUERIES =====

export async function getLikeCount(performanceId: number) {
  const db = await getDb();
  if (!db) return 0;
  
  const { performanceLikes } = await import("../drizzle/schema");
  const { count } = await import("drizzle-orm");
  
  const result = await db
    .select({ count: count() })
    .from(performanceLikes)
    .where(eq(performanceLikes.performanceId, performanceId));
  
  return result[0]?.count || 0;
}

export async function hasUserLiked(performanceId: number, userId: number) {
  const db = await getDb();
  if (!db) return false;
  
  const { performanceLikes } = await import("../drizzle/schema");
  const { and } = await import("drizzle-orm");
  
  const result = await db
    .select()
    .from(performanceLikes)
    .where(
      and(
        eq(performanceLikes.performanceId, performanceId),
        eq(performanceLikes.userId, userId)
      )
    )
    .limit(1);
  
  return result.length > 0;
}

export async function toggleLike(performanceId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const { performanceLikes, memorablePerformances } = await import("../drizzle/schema");
  const { and } = await import("drizzle-orm");
  
  const hasLiked = await hasUserLiked(performanceId, userId);
  
  if (hasLiked) {
    // Remove like
    await db.delete(performanceLikes).where(
      and(
        eq(performanceLikes.performanceId, performanceId),
        eq(performanceLikes.userId, userId)
      )
    );
    
    // Decrement like count
    const { sql } = await import("drizzle-orm");
    await db
      .update(memorablePerformances)
      .set({ likeCount: sql`${memorablePerformances.likeCount} - 1` })
      .where(eq(memorablePerformances.id, performanceId));
    
    return { liked: false };
  } else {
    // Add like
    await db.insert(performanceLikes).values({
      performanceId,
      userId,
    });
    
    // Increment like count
    const { sql } = await import("drizzle-orm");
    await db
      .update(memorablePerformances)
      .set({ likeCount: sql`${memorablePerformances.likeCount} + 1` })
      .where(eq(memorablePerformances.id, performanceId));
    
    return { liked: true };
  }
}

// ===== DANCE VIDEOS QUERIES =====

export async function getVideosByDanceId(danceId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const { danceVideos } = await import("../drizzle/schema");
  return await db.select().from(danceVideos).where(eq(danceVideos.danceId, danceId));
}
