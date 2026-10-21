import "dotenv/config";
import { defineConfig } from "prisma/config";

// Prisma 7 keeps the connection URL out of schema.prisma. The CLI (migrate,
// db push, studio) reads it from here; the runtime client uses a driver
// adapter (see lib/prisma.ts).
//
// The fallback keeps `prisma generate` from throwing when DATABASE_URL is not
// set at build time — generate never connects.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL ?? "mysql://root:@localhost:3306/joyfulcard",
  },
});
