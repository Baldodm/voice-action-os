import { NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";
import { getCurrentUserId } from "../../../../../lib/auth";
import { enqueueTranscription } from "../../../../../lib/queue";

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const userId = await getCurrentUserId(request.headers);
  const body = await request.json();
  const { durationSec } = body;

  const actionCard = await prisma.actionCard.findFirst({
    where: { id: params.id, userId },
  });
  if (!actionCard) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  await prisma.actionCard.update({
    where: { id: actionCard.id },
    data: { status: "transcribing", audioDurationSec: durationSec },
  });

  await enqueueTranscription(actionCard.id);

  return NextResponse.json({ ok: true });
}
