import { NextResponse } from "next/server";

import { incrementViewCount } from "@/lib/view-counter";

/**
 * POST /api/views — the home page beacons here once per load (see
 * src/components/view-counter.tsx) and gets back the new total. No auth on
 * purpose: it's a public vanity counter; the worst a bot can do is inflate it.
 */
export async function POST() {
  const views = await incrementViewCount();
  return NextResponse.json(
    { views },
    { status: views === null ? 503 : 200 },
  );
}
