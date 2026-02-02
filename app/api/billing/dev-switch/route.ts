import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { getCurrentUserId } from "../../../../lib/auth";

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const userId = await getCurrentUserId(request.headers);
  const body = await request.json();
  const plan = body.plan ?? "FREE";
  const user = await prisma.user.update({ where: { id: userId }, data: { plan } });
  return NextResponse.json({ user });
}
