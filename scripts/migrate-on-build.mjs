// Applies pending Prisma migrations during the build, so a deploy never runs
// new code against an old schema and nobody has to SSH in to migrate.
// Skipped when DATABASE_URL is absent (e.g. a build with no database) — the
// build itself never needs the database.
import { execSync } from "node:child_process";

if (!process.env.DATABASE_URL) {
  console.log("[migrate] DATABASE_URL not set — skipping prisma migrate deploy");
} else {
  console.log("[migrate] applying pending migrations…");
  execSync("npx prisma migrate deploy", { stdio: "inherit" });
}
