import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { getCurrentUserId } from "../../../lib/auth";
import { getUsageForToday, incrementAudioCount } from "../../../lib/usage";
import { canCreateAudio } from "../../../lib/limits";
import { getAudioRetentionExpiry } from "../../../lib/retention";

export async function POST(request: Request) {
  const userId = await getCurrentUserId(request.headers);
  const body = await request.json();
  const { workspaceType, durationSec } = body;

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return NextResponse.json({ error: "USER_NOT_FOUND" }, { status: 404 });

  const usage = await getUsageForToday(userId);
  const limit = canCreateAudio({
    plan: user.plan,
    audioCount: usage.audioCount,
    durationSec: durationSec ?? 0,
  });
  if (!limit.allowed) {
    return NextResponse.json({ error: limit.reason ?? "LIMIT" }, { status: 402 });
  }

  const actionCard = await prisma.actionCard.create({
    data: {
      userId,
      workspaceType,
      audioDurationSec: durationSec,
      audioExpiresAt: getAudioRetentionExpiry(user.plan),
      status: "uploading",
    },
  });

  await incrementAudioCount(userId);

  return NextResponse.json({ actionCard });
}

export async function GET(request: Request) {
  const userId = await getCurrentUserId(request.headers);
  const { searchParams } = new URL(request.url);
  const cursor = searchParams.get("cursor");
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return NextResponse.json({ error: "USER_NOT_FOUND" }, { status: 404 });
  const actionCards = await prisma.actionCard.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 20,
    skip: cursor ? 1 : 0,
    cursor: cursor ? { id: cursor } : undefined,
  });
  if (user.plan === "FREE") {
    const usage = await getUsageForToday(userId);
    if (usage.interstitialsShown < 1) {
      return NextResponse.json({
        actionCards: actionCards.map((card) => ({ ...card, outputA: null })),
      });
    }
  }
  return NextResponse.json({ actionCards });
}
