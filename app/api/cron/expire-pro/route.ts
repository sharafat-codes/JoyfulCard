import { NextResponse, type NextRequest } from "next/server";

import { expireProPasses } from "@/lib/paddle";
import { remindExpiringPasses } from "@/lib/pass-emails";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Daily job: downgrade ended passes, then send "ends soon" reminders. Point a
// cron (Hostinger, or cron-job.org) at this once a day with ?secret=CRON_SECRET.
async function handle(req: NextRequest) {
  const secret = process.env.CRON_SECRET?.trim();
  const provided = req.nextUrl.searchParams.get("secret") ?? req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!secret || provided !== secret) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const downgraded = await expireProPasses();

  // Isolated from the downgrade: an email problem must never stop expired
  // passes being downgraded.
  let reminders: Awaited<ReturnType<typeof remindExpiringPasses>> | { error: string };
  try {
    reminders = await remindExpiringPasses();
  } catch (e) {
    console.error("[cron/expire-pro] pass reminders failed", e);
    reminders = { error: "reminders failed — see server logs" };
  }

  return NextResponse.json({ ok: true, downgraded, reminders });
}

export const GET = handle;
export const POST = handle;
