import { initTRPC } from '@trpc/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

// Create context
export const createTRPCContext = async (opts: {
  headers: Headers;
}) => {
  return {
    prisma,
    ...opts,
  };
};

const t = initTRPC.context<typeof createTRPCContext>().create();

export const router = t.router;
export const publicProcedure = t.procedure;