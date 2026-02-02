import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { getCurrentUserId } from "../../../lib/auth";

export async function DELETE(request: Request) {
  const userId = await getCurrentUserId(request.headers);
  await prisma.user.delete({ where: { id: userId } });
  return NextResponse.json({ ok: true, export: "TODO" });
}
