import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

export async function POST(request: Request) {
  const body = await request.json();
  const user = await prisma.user.upsert({
    where: { email: body.email ?? "demo@example.com" },
    create: {
      email: body.email ?? "demo@example.com",
      name: body.name ?? "Demo User",
    },
    update: {
      name: body.name ?? "Demo User",
    },
  });
  return NextResponse.json({ user });
}
