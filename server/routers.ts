import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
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

  dances: router({
    getAll: publicProcedure.query(async () => {
      const { getAllDances } = await import("./db");
      return getAllDances();
    }),
    
    getByLevel: publicProcedure
      .input((val: unknown) => {
        if (typeof val === "string") return val;
        throw new Error("Invalid level");
      })
      .query(async ({ input }) => {
        const { getDancesByLevel } = await import("./db");
        return getDancesByLevel(input);
      }),
    
    getBySlug: publicProcedure
      .input((val: unknown) => {
        if (typeof val === "string") return val;
        throw new Error("Invalid slug");
      })
      .query(async ({ input }) => {
        const { getDanceBySlug, getDanceVideos, getDanceImages } = await import("./db");
        const dance = await getDanceBySlug(input);
        if (!dance) return null;
        
        const [videos, images] = await Promise.all([
          getDanceVideos(dance.id),
          getDanceImages(dance.id)
        ]);
        
        return { ...dance, videos, images };
      }),
    
    search: publicProcedure
      .input((val: unknown) => {
        if (typeof val === "object" && val !== null) return val as any;
        return {};
      })
      .query(async ({ input }) => {
        const { searchDances } = await import("./db");
        return searchDances(input);
      }),
    
    getFeatured: publicProcedure.query(async () => {
      const { getFeaturedDances } = await import("./db");
      return getFeaturedDances();
    }),
  }),
  
  inventors: router({
    getAll: publicProcedure.query(async () => {
      const { getInventors } = await import("./db");
      return getInventors();
    }),
  }),
  
  history: router({
    getEvents: publicProcedure.query(async () => {
      const { getHistoricalEvents } = await import("./db");
      return getHistoricalEvents();
    }),
  }),
  
  userProgress: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      const { getUserProgress } = await import("./db");
      return getUserProgress(ctx.user.id);
    }),
    
    update: protectedProcedure
      .input((val: unknown) => {
        if (typeof val === "object" && val !== null) return val as any;
        throw new Error("Invalid input");
      })
      .mutation(async ({ ctx, input }) => {
        const { upsertUserProgress } = await import("./db");
        await upsertUserProgress({
          userId: ctx.user.id,
          ...input,
        });
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
