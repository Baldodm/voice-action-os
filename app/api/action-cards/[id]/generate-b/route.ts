import { NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";
import { getCurrentUserId } from "../../../../../lib/auth";
import { canGenerateOutputB } from "../../../../../lib/limits";
import { generateOutputB } from "../../../../../lib/outputGenerator";
import { getUsageForToday, incrementExpandCount, incrementRewardedUsed } from "../../../../../lib/usage";

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const userId = await getCurrentUserId(request.headers);
  const body = await request.json();
  const rewardedCompleted = Boolean(body.rewardedCompleted);

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return NextResponse.json({ error: "USER_NOT_FOUND" }, { status: 404 });

  const usage = await getUsageForToday(userId);
  const limit = canGenerateOutputB({
    plan: user.plan,
    expandCount: usage.expandCount,
    rewardedAdsUsed: usage.rewardedAdsUsed,
    rewardedCompleted,
  });

  if (!limit.allowed) {
    return NextResponse.json({ error: limit.reason ?? "LIMIT" }, { status: 402 });
  }

  const actionCard = await prisma.actionCard.findFirst({
    where: { id: params.id, userId },
  });
  if (!actionCard) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  const outputB = generateOutputB({
    transcript: actionCard.transcriptText ?? "",
    language: (user.uiLanguage as "it" | "en" | "es") ?? "it",
    workspace: actionCard.workspaceType,
  });

  await prisma.actionCard.update({
    where: { id: actionCard.id },
    data: { outputB },
  });

  await incrementExpandCount(userId);
  if (limit.useRewarded) {
    await incrementRewardedUsed(userId);
  }

  return NextResponse.json({ outputB });
}
