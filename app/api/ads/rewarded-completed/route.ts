import { NextResponse } from "next/server";
import { getCurrentUserId } from "../../../../lib/auth";
import { incrementRewardedUsed } from "../../../../lib/usage";

export async function POST(request: Request) {
  const userId = await getCurrentUserId(request.headers);
  await incrementRewardedUsed(userId);
  return NextResponse.json({ ok: true });
}
