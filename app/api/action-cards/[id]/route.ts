import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { getCurrentUserId } from "../../../../lib/auth";
import { getUsageForToday } from "../../../../lib/usage";

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const userId = await getCurrentUserId(request.headers);
  const actionCard = await prisma.actionCard.findFirst({
    where: { id: params.id, userId },
  });
  if (!actionCard) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return NextResponse.json({ error: "USER_NOT_FOUND" }, { status: 404 });

  let outputA = actionCard.outputA;
  if (user.plan === "FREE") {
    const usage = await getUsageForToday(userId);
    if (usage.interstitialsShown < 1) {
      outputA = null;
    }
  }

  return NextResponse.json({ actionCard: { ...actionCard, outputA } });
}
