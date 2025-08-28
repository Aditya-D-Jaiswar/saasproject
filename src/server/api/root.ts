import { z } from 'zod';
import { router, publicProcedure } from './trpc';
import { inngest } from '@/lib/inngest';

export const appRouter = router({
  hello: publicProcedure
    .input(z.object({ name: z.string().optional() }))
    .query(({ input }) => {
      return {
        greeting: `Hello ${input.name || 'World'}!`,
        timestamp: new Date().toISOString(),
      };
    }),

  getUsers: publicProcedure
    .query(async ({ ctx }) => {
      return ctx.prisma.user.findMany({
        select: {
          id: true,
          email: true,
          name: true,
          createdAt: true,
        },
      });
    }),

  createUser: publicProcedure
    .input(z.object({
      email: z.string().email(),
      name: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.user.create({
        data: input,
      });
    }),

  triggerHelloJob: publicProcedure
    .input(z.object({ name: z.string().optional() }))
    .mutation(async ({ input }) => {
      const result = await inngest.send({
        name: 'test/hello.world',
        data: { name: input.name || 'World' },
      });
      
      return {
        jobTriggered: true,
        eventId: result.ids[0],
        message: `Hello job triggered for ${input.name || 'World'}`,
      };
    }),

  triggerWebsiteGeneration: publicProcedure
    .input(z.object({
      userId: z.string(),
      projectId: z.string(),
      prompt: z.string(),
    }))
    .mutation(async ({ input }) => {
      const result = await inngest.send({
        name: 'website/generation.requested',
        data: input,
      });
      
      return {
        jobTriggered: true,
        eventId: result.ids[0],
        message: 'Website generation job triggered',
      };
    }),
});

export type AppRouter = typeof appRouter;