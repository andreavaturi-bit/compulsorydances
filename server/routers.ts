import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ===== DANCES ROUTER =====
  dances: router({
    getAll: publicProcedure.query(async () => {
      const { getAllDances } = await import("./db");
      return getAllDances();
    }),
    
    getByLevel: publicProcedure
      .input(z.string())
      .query(async ({ input }) => {
        const { getDancesByLevel } = await import("./db");
        return getDancesByLevel(input);
      }),
    
    getBySlug: publicProcedure
      .input(z.string())
      .query(async ({ input }) => {
        const { getDanceBySlug, getVideosByDanceId } = await import("./db");
        const dance = await getDanceBySlug(input);
        if (!dance) return null;
        
        const videos = await getVideosByDanceId(dance.id);
        
        return { ...dance, videos };
      }),
    
    search: publicProcedure
      .input(z.string())
      .query(async ({ input }) => {
        const { searchDances } = await import("./db");
        return searchDances(input);
      }),
    
    getFeatured: publicProcedure.query(async () => {
      const { getFeaturedDances } = await import("./db");
      return getFeaturedDances();
    }),
  }),
  
  // ===== MEMORABLE PERFORMANCES ROUTER =====
  performances: router({
    getAll: publicProcedure.query(async () => {
      const { getAllPerformances } = await import("./db");
      return getAllPerformances();
    }),
    
    getById: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        const { getPerformanceById } = await import("./db");
        return getPerformanceById(input);
      }),
    
    getFeatured: publicProcedure.query(async () => {
      const { getFeaturedPerformances } = await import("./db");
      return getFeaturedPerformances();
    }),
    
    // Comments
    getComments: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        const { getCommentsByPerformanceId } = await import("./db");
        return getCommentsByPerformanceId(input);
      }),
    
    addComment: protectedProcedure
      .input(z.object({
        performanceId: z.number(),
        content: z.string().min(1).max(2000),
      }))
      .mutation(async ({ ctx, input }) => {
        const { addComment } = await import("./db");
        return addComment(input.performanceId, ctx.user.id, input.content);
      }),
    
    // Likes
    toggleLike: protectedProcedure
      .input(z.number())
      .mutation(async ({ ctx, input }) => {
        const { toggleLike } = await import("./db");
        return toggleLike(input, ctx.user.id);
      }),
    
    hasUserLiked: protectedProcedure
      .input(z.number())
      .query(async ({ ctx, input }) => {
        const { hasUserLiked } = await import("./db");
        return hasUserLiked(input, ctx.user.id);
      }),
  }),
});

export type AppRouter = typeof appRouter;
