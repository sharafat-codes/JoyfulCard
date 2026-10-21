import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

// Prisma 7: the runtime client connects through a driver adapter instead of a
// URL in schema.prisma. The MariaDB adapter speaks to MySQL 8 as well, which is
// what Hostinger provides and what Laragon runs locally.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const url = new URL(process.env.DATABASE_URL || "mysql://root:@localhost:3306/joyfulcard");

const adapter = new PrismaMariaDb({
  host: url.hostname,
  port: url.port ? Number(url.port) : 3306,
  user: decodeURIComponent(url.username),
  password: decodeURIComponent(url.password),
  database: url.pathname.replace(/^\//, ""),
  // Shared hosting caps connections per user; a handful is plenty for one
  // Node process serving pages.
  connectionLimit: 5,
});

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
