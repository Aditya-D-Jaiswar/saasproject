// import { PrismaClient } from '@prisma/client'

// Mock Prisma client for build environment
const mockPrisma = {
  user: {
    findMany: async () => [],
    create: async (data: any) => ({ id: 'mock', ...data }),
  },
};

const globalForPrisma = globalThis as unknown as {
  prisma: any | undefined
}

export const prisma =
  globalForPrisma.prisma ??
  (process.env.NODE_ENV === 'production' ? mockPrisma : mockPrisma)

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma