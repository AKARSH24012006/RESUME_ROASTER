import { PrismaClient } from '@prisma/client';

// Standard Next.js pattern: reuse one PrismaClient across hot reloads in dev
// so we don't exhaust the DB connection pool.
const globalForPrisma = globalThis;

const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

export default prisma;
