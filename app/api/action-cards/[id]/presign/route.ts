import { NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";
import { getCurrentUserId } from "../../../../../lib/auth";
import { getPresignedUploadUrl } from "../../../../../lib/storage";

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const userId = await getCurrentUserId(request.headers);
  const body = await request.json();
  const { filename } = body;

  const actionCard = await prisma.actionCard.findFirst({
    where: { id: params.id, userId },
  });
  if (!actionCard) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  const { objectKey, url } = getPresignedUploadUrl({ filename });
  await prisma.actionCard.update({
    where: { id: actionCard.id },
    data: { audioObjectKey: objectKey },
  });

  return NextResponse.json({ objectKey, url });
}
